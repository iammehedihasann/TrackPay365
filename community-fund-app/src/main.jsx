import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import FundProvider from "./context/FundContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./index.css";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <FundProvider>
        <App />
      </FundProvider>
    </AuthProvider>
  </StrictMode>
);
