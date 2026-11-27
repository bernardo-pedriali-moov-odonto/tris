import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { leadSchema } from "@shared/lead-schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Keep campaign leads in the existing PostgreSQL store, never in ephemeral
  // server files. Only return a reference, not the visitor's personal details.
  app.post("/api/leads", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const parsed = leadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: parsed.error.issues[0].message,
        field: parsed.error.issues[0].path.join("."),
      });
    }

    try {
      const { name, phone, interest, period } = parsed.data;
      const saved = await storage.createInquiry({
        name,
        phone,
        service: interest,
        message: JSON.stringify({
          campaign: "TRIS · Final de Ano 2026 / 2027",
          period,
          consent: true,
          consentAt: new Date().toISOString(),
        }),
      });
      return res.status(201).json({
        success: true,
        id: String(saved.id),
        message: "Sua solicitação foi recebida. A equipe entrará em contato para combinar sua avaliação.",
      });
    } catch (error) {
      console.error("Não foi possível salvar a solicitação TRIS.", error instanceof Error ? error.name : "UnknownError");
      return res.status(503).json({
        message: "Não foi possível salvar sua solicitação agora. Tente novamente em instantes.",
      });
    }
  });

  // Simple form submission for contact
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
