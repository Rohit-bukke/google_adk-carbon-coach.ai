import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

/**
 * Global error handler for unhandled promise rejections and uncaught exceptions.
 * Keeps the UI from silently dying on unexpected runtime errors.
 */
function installGlobalErrorHandler() {
  const handleError = (reason: unknown) => {
    console.error("[Carbon Coach] Unhandled error:", reason);
  };

  window.addEventListener("unhandledrejection", (event) => {
    handleError(event.reason);
    event.preventDefault();
  });

  window.addEventListener("error", (event) => {
    handleError(event.error ?? event.message);
  });
}

installGlobalErrorHandler();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
