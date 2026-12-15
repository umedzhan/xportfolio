import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
// Shriftlar saytning o'zidan yuklanadi (Google Fonts'ga so'rov ketmaydi)
import "@fontsource-variable/fira-code";
import "@fontsource/fira-sans/400.css";
import "@fontsource/fira-sans/500.css";
import "./index.css";
import "./i18n.js";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    {/* Vercel Web Analytics: cookie'siz, Vercel dashboard'da Analytics yoqilgan bo'lishi kerak */}
    <Analytics />
  </StrictMode>
);
