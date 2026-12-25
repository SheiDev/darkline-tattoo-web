import { useEffect, useRef, useState } from "react";
import { campo } from "../api";
import { usePagina } from "../pagina";

const NAV = [
  { clave: "artistas", href: "#artistas", texto: "artistas" },
  { clave: "trabajos", href: "#trabajos", texto: "trabajos" },
  { clave: "agenda", href: "#proceso", texto: "proceso" },
  { clave: "contacto", href: "#contacto", texto: "contacto" }
];

export function Encabezado() {
  const { t, idioma, setIdioma, claro, setClaro, sesion, abrirHoja, actualizarSesion, sitio } = usePagina();
  const [menu, setMenu] = useState(false);
  const [oculta, setOculta] = useState(false);
  const [perfil, setPerfil] = useState(false);
  const [error, setError] = useState("");
  const menuRef = useRef(menu);
  const ocultaRef = useRef(false);
  menuRef.current = menu;
  const nombre = sesion.activa ? (sesion.nombre || "").trim() : "";
  const saludo = nombre ? (idioma === "en" ? "Hi, " : "Hola, ") + nombre : "";

  useEffect(() => {
    function cerrar(event: MouseEvent) {
      if (!(event.target as HTMLElement).closest?.("#perfil")) setPerfil(false);
    }
    function tecla(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenu(false);
      setPerfil(false);
    }
    document.addEventListener("click", cerrar);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("click", cerrar);
      document.removeEventListener("keydown", tecla);
    };
  }, []);

  useEffect(() => {
    if (!menu || !ocultaRef.current) return;
    ocultaRef.current = false;
    setOculta(false);
  }, [menu]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 980px)");
    let last = window.scrollY;
    let acumulado = 0;

    function aplicar(next: boolean) {
      if (ocultaRef.current === next) return;
      ocultaRef.current = next;
      setOculta(next);
    }

    function alScroll() {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      const barra = document.getElementById("top");
      const abierto = menuRef.current || !!barra?.classList.contains("is-open") || !!barra?.classList.contains("is-tools");
      if (!mq.matches || y <= 40 || abierto) {
        acumulado = 0;
        aplicar(false);
        return;
      }
      if (!delta) return;
      if ((acumulado > 0 && delta < 0) || (acumulado < 0 && delta > 0)) acumulado = 0;
      acumulado += delta;
      if (acumulado >= 10) {
        acumulado = 0;
        aplicar(true);
      } else if (acumulado <= -10) {
        acumulado = 0;
        aplicar(false);
      }
    }

    function alMq() {
      if (!mq.matches) {
        acumulado = 0;
        aplicar(false);
      }
    }

    window.addEventListener("scroll", alScroll, { passive: true });
    mq.addEventListener("change", alMq);
    return () => {
      window.removeEventListener("scroll", alScroll);
      mq.removeEventListener("change", alMq);
    };
  }, []);

  async function salir() {
    const res = await fetch("/api/sesion/cerrar", { method: "POST", credentials: "same-origin" });
    if (!res.ok) { setError(t("sesionSalirMal")); return; }
    actualizarSesion({ activa: false });
    setPerfil(false);
  }

  const extra = (sitio?.secciones || []).filter((seccion) => seccion.visible).map((seccion) => ({
    clave: "s-" + seccion.id,
    href: "#apartado-" + seccion.id,
    texto: campo(seccion, "titulo", idioma)
  }));

  function irAncla(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const id = href.startsWith("#") ? href.slice(1) : "";
    const destino = id ? document.getElementById(id) : null;
    const menuAbierto = menuRef.current;
    const mobile = window.matchMedia("(max-width: 980px)").matches;
    setMenu(false);
    setPerfil(false);
    ocultaRef.current = false;
    setOculta(false);
    if (!destino || !mobile || !menuAbierto) return;
    event.preventDefault();
    // Esperar el colapso del menú (max-height ~.28s) antes de medir el header sticky.
    window.setTimeout(() => {
      const barra = document.getElementById("top");
      const alto = Math.max(barra?.getBoundingClientRect().height || 0, 52);
      const y = window.scrollY + destino.getBoundingClientRect().top - alto - 8;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      if (id) {
        try { history.replaceState(null, "", "#" + id); } catch { /* ignore */ }
      }
    }, 320);
  }

  return (
    <header id="top" className={[menu ? "is-open" : "", perfil ? "is-perfil" : "", oculta && !menu ? "is-away" : ""].filter(Boolean).join(" ") || undefined}>
      <div className="wrap">
        <a href="#inicio" onClick={(event) => irAncla(event, "#inicio")}><img src="/logo.png" alt="Darkline Ink Gallery" /></a>
        <nav id="nav">
          {NAV.map((item) => <a key={item.clave} href={item.href} onClick={(event) => irAncla(event, item.href)}>{t(item.texto)}</a>)}
          {extra.map((item) => <a key={item.clave} href={item.href} onClick={(event) => irAncla(event, item.href)}>{item.texto}</a>)}
        </nav>
        <div className="barra-tools" id="tools">
          <button className="tool tool-icon" type="button" aria-label={idioma === "es" ? "Cambiar a inglés" : "Switch to Spanish"} onClick={() => setIdioma(idioma === "es" ? "en" : "es")}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" /><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M3 12h18" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
          <button className="tool tool-icon" type="button" aria-pressed={claro} aria-label={claro ? (idioma === "es" ? "Versión oscura" : "Dark version") : (idioma === "es" ? "Versión clara" : "Light version")} onClick={() => setClaro(!claro)}>
            <svg className="ico-sol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            <svg className="ico-luna" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3.5a7.5 7.5 0 1 0 5 12.5A6 6 0 0 1 15.5 3.5z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          </button>
          <div className="perfil" id="perfil">
            <button className={"tool tool-icon perfil-btn" + (sesion.activa ? " is-in" : "")} type="button" aria-label={saludo || t("entrar")} aria-expanded={perfil} aria-haspopup="menu" onClick={(event) => {
              event.stopPropagation();
              if (!sesion.activa) {
                abrirHoja({ tipo: "sesion", modo: "entrar" });
                return;
              }
              setPerfil((v) => {
                const next = !v;
                if (next) setMenu(true);
                return next;
              });
            }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.25" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M5.5 19.5c.85-3.35 3.2-5 6.5-5s5.65 1.65 6.5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              {saludo ? <span className="saludo">{saludo}</span> : null}
              {sesion.activa ? <svg className="perfil-caret" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg> : null}
            </button>
            <div className={"perfil-menu" + (perfil ? " is-open" : "")} role="menu" aria-hidden={!perfil}>
              <a role="menuitem" href="solicitudes.html" tabIndex={perfil ? 0 : -1}>{t("solicitudes")}</a>
              <a role="menuitem" href="panel.html" tabIndex={perfil ? 0 : -1}>{t("editarPagina")}</a>
              <button type="button" role="menuitem" tabIndex={perfil ? 0 : -1} onClick={() => { setPerfil(false); abrirHoja({ tipo: "sesion", modo: "clave" }); }}>{t("cambiarClave")}</button>
              <button type="button" role="menuitem" tabIndex={perfil ? 0 : -1} onClick={salir}>{t("salir")}</button>
              {error ? <p className="nota">{error}</p> : null}
            </div>
          </div>
        </div>
        <button className="menu" type="button" aria-label={t("menu")} aria-expanded={menu} aria-controls="nav tools" onClick={() => { setMenu((v) => !v); setPerfil(false); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
