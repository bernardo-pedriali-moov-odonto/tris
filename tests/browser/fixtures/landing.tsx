import React from "react";
import { createRoot } from "react-dom/client";
import Home from "@/pages/Home";
import "@/index.css";

// Render the real landing page without creating a test route in the app.
createRoot(document.getElementById("root")!).render(<Home />);
