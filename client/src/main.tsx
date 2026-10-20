import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { flushQueuedMutations } from "./lib/offlineQueue";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Offline enhancement is optional when the host blocks service workers.
    });
  });
}

window.addEventListener("online", () => void flushQueuedMutations());
void flushQueuedMutations();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
