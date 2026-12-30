import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react"
import "./index.css";
import "./App.css";
import App from "./App.jsx";
import { loadMangomint } from "./utils/mangomint.js";

loadMangomint();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <Analytics />
      <App />
    </Router>
  </StrictMode>
);
