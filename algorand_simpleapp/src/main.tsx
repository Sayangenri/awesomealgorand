import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// 🔧 Polyfills for Algorand SDK
import { Buffer } from "buffer";
import process from "process";

(window as any).global = window;
(window as any).process = process;
(window as any).Buffer = Buffer;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
