import { Agenda, ApartadoVista, Contacto, Estudio, Info, Pago, Resenas, Viajes, Videos } from "./componentes/Lugar";
import { Artistas, Trabajos } from "./componentes/Galeria";
import { Bio, Hero } from "./componentes/Inicio";
import { Encabezado } from "./componentes/Encabezado";
import { Capas } from "./componentes/Cuenta";
import { usePagina } from "./pagina";
import { Simbolos, useMarcarEntrada } from "./ui";
import { enlaceWhatsApp } from "./whatsapp";

function Bloque({ clave }: { clave: string }) {
  const { sitio } = usePagina();
  if (clave === "bio") return <Bio />;
  if (clave === "artistas") return <Artistas />;
  if (clave === "trabajos") return <Trabajos />;
  if (clave === "agenda") return <Agenda />;
  if (clave === "estudio") return <Estudio />;
  if (clave === "resenas") return <Resenas />;
  if (clave === "info") return <Info />;
  if (clave === "contacto") return <Contacto />;
  if (clave === "pago") return <Pago />;
  if (clave === "videos") return <Videos />;
  if (clave === "viajes") return <Viajes />;
  if (clave.startsWith("s-")) {
    const apartado = (sitio?.secciones || []).find((item) => String(item.id) === clave.slice(2));
    return apartado ? <ApartadoVista apartado={apartado} /> : null;
  }
  return null;
}

export function App() {
  const { t, orden, visible } = usePagina();
  const whatsapp = enlaceWhatsApp(t("contactoWhatsApp"), t("waMensaje"));
  useMarcarEntrada();
  const piezas: string[] = [];
  orden.forEach((clave) => {
    if (!clave.startsWith("s-") && !visible(clave)) return;
    piezas.push(clave);
  });
  return (
    <>
      <Simbolos />
      <Encabezado />
      <main id="inicio">
        <Hero />
        {piezas.map((clave) => <Bloque key={clave} clave={clave} />)}
      </main>
      <footer><div className="wrap">{t("footer")}</div></footer>
      {whatsapp && <a className="wa-burbuja" href={whatsapp} target="_blank" rel="noopener" aria-label={t("wa")}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2A8.7 8.7 0 0 0 4.6 16.3L3.6 20.4l4.2-1a8.7 8.7 0 1 0 4.2-16.2zm4.9 12.3c-.2.6-1.2 1.1-1.7 1.1-.4.1-.9.2-2.9-.6-2.4-.9-3.9-3.3-4-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.1 2.3 1.3.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.8c.2.1.4.2.4.4.1.1 0 .7-.2 1.3z" /></svg>
      </a>}
      <Capas />
    </>
  );
}
