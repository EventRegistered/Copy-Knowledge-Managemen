import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";
import { QueryProvider } from "./app/providers/QueryProvider";
import { ToastProvider } from "./shared/providers/ToastProvider";

ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
).render(
  <React.StrictMode>
    <QueryProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </QueryProvider>
  </React.StrictMode>
);
