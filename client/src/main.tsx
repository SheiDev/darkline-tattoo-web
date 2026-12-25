import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { PaginaProvider } from "./pagina";
import "./estilos/base.css";
import "../../preview/web/style.css";

const raiz = document.getElementById("raiz");
if (raiz) {
  createRoot(raiz).render(
    <StrictMode>
      <PaginaProvider>
        <App />
      </PaginaProvider>
    </StrictMode>
  );
}
