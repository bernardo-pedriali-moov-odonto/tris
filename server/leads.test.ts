import assert from "node:assert/strict";
import { test } from "node:test";
import express from "express";
import { createServer } from "node:http";
import { leadSchema } from "../shared/lead-schema";
import { registerRoutes } from "./routes";
import { storage } from "./storage";

const valid = {
  name: "Teste Campanha",
  phone: "(11) 99999-0000",
  interest: "Toxina Botulínica",
  period: "Manhã",
  consent: true,
};

test("lead validation requires full name, Brazilian phone, allowed options and consent", () => {
  const parsed = leadSchema.parse(valid);
  assert.equal(parsed.phone, "11999990000");
  for (const change of [
    { name: "Ana" }, { name: "  " }, { phone: "123" },
    { interest: "Qualquer coisa" }, { period: "Madrugada" },
    { consent: false }, { consent: undefined },
  ]) {
    assert.equal(leadSchema.safeParse({ ...valid, ...change }).success, false);
  }
});

test("lead endpoint confirms only after persistence and reports errors honestly", async () => {
  const original = storage.createInquiry;
  let captured: Parameters<typeof storage.createInquiry>[0] | undefined;
  let shouldFail = false;
  storage.createInquiry = async (inquiry) => {
    if (shouldFail) throw new Error("Simulated persistence failure");
    captured = inquiry;
    return { ...inquiry, service: inquiry.service ?? null, message: inquiry.message ?? null, id: 123, createdAt: new Date() };
  };
  const app = express();
  app.use(express.json());
  const server = createServer(app);
  try {
    await registerRoutes(server, app);
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const address = server.address();
    assert.ok(address && typeof address === "object");
    const url = `http://127.0.0.1:${address.port}/api/leads`;
    const post = (body: unknown) => fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const invalid = await post({ ...valid, consent: false });
    assert.equal(invalid.status, 400);
    assert.equal(captured, undefined);

    const success = await post(valid);
    assert.equal(success.status, 201);
    assert.equal(success.headers.get("cache-control"), "no-store");
    const result = await success.json();
    assert.equal(result.success, true);
    assert.equal(result.id, "123");
    assert.equal(result.phone, undefined);
    assert.equal(captured?.phone, "11999990000");
    assert.equal(captured?.service, "Toxina Botulínica");
    assert.equal(JSON.parse(captured!.message!).period, "Manhã");
    assert.equal(JSON.parse(captured!.message!).consent, true);

    shouldFail = true;
    const failed = await post(valid);
    assert.equal(failed.status, 503);
    assert.equal((await failed.json()).success, undefined);
  } finally {
    storage.createInquiry = original;
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});
