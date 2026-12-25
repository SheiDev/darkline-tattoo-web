import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { enviar } from "./api";
import { usePagina } from "./pagina";

export function Rueda() {
  return <span className="rueda" aria-hidden="true" />;
}

export type IdiomaUi = "es" | "en";

export function PestanasIdioma({ lang, onChange }: { lang: IdiomaUi; onChange: (lang: IdiomaUi) => void }) {
  return (
    <div className="idioma-tabs" role="tablist" aria-label="Idioma">
      <button type="button" role="tab" aria-selected={lang === "es"} onClick={() => onChange("es")}>ES</button>
      <button type="button" role="tab" aria-selected={lang === "en"} onClick={() => onChange("en")}>EN</button>
    </div>
  );
}

function enPantalla(el: Element) {
  const caja = el.getBoundingClientRect();
  const alto = window.innerHeight || document.documentElement.clientHeight;
  const ancho = window.innerWidth || document.documentElement.clientWidth;
  return caja.bottom > 0 && caja.right > 0 && caja.top < alto && caja.left < ancho;
}

const REVELAR_OJO = { threshold: 0, rootMargin: "0px 0px -8px 0px" } as const;

export function useMarcarEntrada() {
  useEffect(() => {
    const animar = document.documentElement.classList.contains("anima") && "IntersectionObserver" in window;
    const ojo = animar ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("entro");
        ojo?.unobserve(entry.target);
      });
    }, REVELAR_OJO) : null;

    function registrar(el: Element) {
      if (el.classList.contains("entro")) return;
      if (!ojo) { el.classList.add("entro"); return; }
      const hermanos = [...(el.parentElement?.children || [])].filter((nodo) => nodo.classList.contains("revelar"));
      const idx = hermanos.indexOf(el);
      const nodo = el as HTMLElement;
      if (idx > 0 && !nodo.style.transitionDelay) nodo.style.transitionDelay = Math.min(idx, 5) * 70 + "ms";
      ojo.observe(el);
    }

    document.querySelectorAll(".revelar").forEach(registrar);
    const cambios = new MutationObserver((registros) => {
      registros.forEach((registro) => registro.addedNodes.forEach((nodo) => {
        if (!(nodo instanceof Element)) return;
        if (nodo.matches(".revelar")) registrar(nodo);
        nodo.querySelectorAll(".revelar").forEach(registrar);
      }));
    });
    cambios.observe(document.body, { childList: true, subtree: true });
    return () => { cambios.disconnect(); ojo?.disconnect(); };
  }, []);
}

export function useEntrada<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (delay) el.style.transitionDelay = delay + "ms";
    if (!document.documentElement.classList.contains("anima")) {
      el.classList.add("entro");
      return;
    }
    if (enPantalla(el)) {
      el.classList.add("entro");
      return;
    }
    const ojo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("entro");
        ojo.unobserve(entry.target);
      });
    }, REVELAR_OJO);
    ojo.observe(el);
    return () => {
      ojo.disconnect();
    };
  }, [delay]);
  return ref;
}

export function Lapiz({ clase, onClick }: { clase?: string; onClick: () => void }) {
  const { sesion, idioma } = usePagina();
  if (!sesion.activa) return null;
  return (
    <button className={"lapiz" + (clase ? " " + clase : "")} type="button" aria-label={idioma === "en" ? "Edit" : "Editar"} onClick={(event) => { event.preventDefault(); event.stopPropagation(); onClick(); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5-4-4L4 16v4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M13.5 6.5l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
    </button>
  );
}

function Confirma({ pregunta, onCerrar, onAceptar, ocupado }: { pregunta: string; onCerrar: () => void; onAceptar: () => void; ocupado: boolean }) {
  const { t } = usePagina();
  const cancelar = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    cancelar.current?.focus();
    function tecla(event: KeyboardEvent) {
      if (event.key === "Escape") onCerrar();
    }
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [onCerrar]);
  return createPortal(
    <div className="confirma" role="dialog" aria-modal="true" aria-labelledby="confirma-texto" onMouseDown={(event) => { if (event.target === event.currentTarget) onCerrar(); }}>
      <article>
        <p id="confirma-texto">{pregunta}</p>
        <div className="acciones">
          <button ref={cancelar} className="btn sec" type="button" onClick={onCerrar}>{t("cancelar")}</button>
          <button className={"btn" + (ocupado ? " is-loading" : "")} type="button" disabled={ocupado} aria-busy={ocupado} onClick={onAceptar}>{ocupado ? <Rueda /> : null}{t("borrar")}</button>
        </div>
      </article>
    </div>,
    document.body
  );
}

export function Quitar({ pregunta, url, alBorrar }: { pregunta: string; url: string; alBorrar: () => void }) {
  const { sesion, idioma, pedirSesion } = usePagina();
  const [abierto, setAbierto] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const cerrar = useCallback(() => { if (!ocupado) setAbierto(false); }, [ocupado]);
  if (!sesion.activa) return null;
  async function aceptar() {
    setOcupado(true);
    const res = await fetch(url, { method: "DELETE", credentials: "same-origin" });
    setOcupado(false);
    if (res.status === 401) { setAbierto(false); pedirSesion(); return; }
    if (!res.ok) return;
    setAbierto(false);
    alBorrar();
  }
  return (
    <>
      <button className="esquina-x solo-sesion" type="button" aria-label={idioma === "en" ? "Remove" : "Quitar"} onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setAbierto(true);
      }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
      {abierto ? <Confirma pregunta={pregunta} onCerrar={cerrar} onAceptar={aceptar} ocupado={ocupado} /> : null}
    </>
  );
}

export function Mas({ clase, etiqueta, onClick }: { clase: string; etiqueta: string; onClick: () => void }) {
  const { sesion } = usePagina();
  if (!sesion.activa) return null;
  return (
    <button className={clase} type="button" aria-label={etiqueta} onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
    </button>
  );
}

export function Hoja({ titulo, onClose, children }: { titulo: string; onClose: () => void; children: ReactNode }) {
  const { t } = usePagina();
  useEffect(() => {
    function tecla(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [onClose]);
  return (
    <div className="sheet is-open" role="dialog" aria-modal="true">
      <article>
        <header>
          <h3>{titulo}</h3>
          <button className="x" type="button" aria-label={t("cerrar")} onClick={onClose}>×</button>
        </header>
        {children}
      </article>
    </div>
  );
}

export function Simbolos() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }} aria-hidden="true">
      <symbol id="dagger" viewBox="0 0 200 260"><path d="M100 16 L116 148 L100 160 L84 148 Z" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M62 150 H138" stroke="currentColor" strokeWidth="3" /><path d="M92 158 H108 V214 H92 Z" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="100" cy="226" r="10" fill="none" stroke="currentColor" strokeWidth="3" /></symbol>
      <symbol id="snake" viewBox="0 0 200 260"><path d="M48 58 C110 20 150 70 132 108 C114 146 60 132 78 176 C96 220 150 206 154 236" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="46" cy="60" r="7" fill="currentColor" /><path d="M40 56 H32 M40 64 H30" stroke="currentColor" strokeWidth="3" /></symbol>
      <symbol id="rose" viewBox="0 0 200 260"><circle cx="100" cy="92" r="18" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M82 92 C70 60 110 48 118 78 C140 70 148 110 120 112 C130 140 80 142 86 112 C60 120 58 80 82 92" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M100 128 C100 170 80 190 70 230" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M98 160 C70 150 60 170 78 176" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M102 190 C130 180 140 200 122 208" fill="none" stroke="currentColor" strokeWidth="3" /></symbol>
      <symbol id="eye" viewBox="0 0 200 260"><path d="M28 130 C70 78 130 78 172 130 C130 182 70 182 28 130 Z" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="100" cy="130" r="24" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="100" cy="130" r="8" fill="currentColor" /></symbol>
      <symbol id="moth" viewBox="0 0 200 260"><path d="M100 70 C60 40 20 80 40 130 C55 170 90 150 100 150 C110 150 145 170 160 130 C180 80 140 40 100 70 Z" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M100 78 V200" stroke="currentColor" strokeWidth="3" /><circle cx="86" cy="110" r="8" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="114" cy="110" r="8" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M92 64 L80 30 M108 64 L120 30" stroke="currentColor" strokeWidth="3" /></symbol>
      <symbol id="key" viewBox="0 0 200 260"><circle cx="78" cy="78" r="28" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="78" cy="78" r="10" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M100 96 L150 176 H132 L124 164 H108 L100 176 H84" fill="none" stroke="currentColor" strokeWidth="3" /></symbol>
    </svg>
  );
}

export function Pieza({ id }: { id: string }) {
  return <svg viewBox="0 0 200 260"><use href={"#" + id} /></svg>;
}

const SIMBOLOS = new Set(["dagger", "snake", "rose", "eye", "moth", "key"]);
export function simboloValido(id: string) {
  return SIMBOLOS.has(id);
}

const BLOQUES_FLAG = ["bio", "artistas", "trabajos", "viajes", "agenda", "estudio", "resenas", "info", "contacto", "pago"];

export function OcultarBloque({ clave, pregunta }: { clave: string; pregunta: string }) {
  const { sesion, idioma, sitio, recargarSitio, pedirSesion } = usePagina();
  const [abierto, setAbierto] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const cerrar = useCallback(() => { if (!ocupado) setAbierto(false); }, [ocupado]);
  if (!sesion.activa || !sitio) return null;
  const actual = sitio;

  async function aceptar() {
    setOcupado(true);
    const cuerpo: Record<string, unknown> = { orden: actual.orden.slice() };
    for (const bloque of BLOQUES_FLAG) cuerpo[bloque] = bloque === clave ? false : actual.bloques?.[bloque] !== false;
    const res = await enviar("/api/bloques", "PUT", cuerpo);
    setOcupado(false);
    if (res.status === 401) { setAbierto(false); pedirSesion(); return; }
    if (!res.ok) return;
    setAbierto(false);
    await recargarSitio();
  }

  return (
    <>
      <button className="esquina-x solo-sesion" type="button" aria-label={idioma === "en" ? "Hide section" : "Quitar sección"} onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setAbierto(true);
      }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
      {abierto ? <Confirma pregunta={pregunta} onCerrar={cerrar} onAceptar={aceptar} ocupado={ocupado} /> : null}
    </>
  );
}

export function Mover({ clave }: { clave: string }) {
  const { sesion, sitio, idioma, recargarSitio, visible } = usePagina();
  if (!sesion.activa || !sitio || !sitio.orden.length) return null;
  const ordenActual = sitio.orden;
  const bloques = sitio.bloques;
  const secciones = sitio.secciones || [];
  const visibles = ordenActual.filter((item) => {
    if (item.startsWith("s-")) {
      const id = item.slice(2);
      return secciones.some((sec) => String(sec.id) === id && sec.visible);
    }
    return visible(item);
  });
  const indice = visibles.indexOf(clave);
  if (indice < 0) return null;

  async function mover(delta: number) {
    const orden = ordenActual.slice();
    const vecino = visibles[indice + delta];
    const desde = orden.indexOf(clave);
    const hacia = vecino ? orden.indexOf(vecino) : -1;
    if (!vecino || desde < 0 || hacia < 0) return;
    orden[desde] = vecino;
    orden[hacia] = clave;
    const cuerpo: Record<string, unknown> = { orden };
    for (const bloque of BLOQUES_FLAG) cuerpo[bloque] = bloques?.[bloque] !== false;
    const res = await enviar("/api/bloques", "PUT", cuerpo);
    if (res.ok) await recargarSitio();
  }

  const subir = idioma === "en" ? "Move section up" : "Subir sección";
  const bajar = idioma === "en" ? "Move section down" : "Bajar sección";
  return (
    <>
      <button type="button" className="mover mover-subir" disabled={indice === 0} aria-label={subir} onClick={() => mover(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <button type="button" className="mover mover-bajar" disabled={indice === visibles.length - 1} aria-label={bajar} onClick={() => mover(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </>
  );
}
