import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { leerJson } from "./api";
import { textos } from "./textos";
import { ORDEN_BASE, PAGE_SIZE, PAGE_SIZE_MOBILE, type Artista, type Filtro, type Idioma, type ListaTrabajos, type Sesion, type Sitio } from "./tipos";

function pageSizeActual() {
  if (typeof window === "undefined") return PAGE_SIZE;
  return window.matchMedia("(max-width: 980px)").matches ? PAGE_SIZE_MOBILE : PAGE_SIZE;
}

export type Hoja =
  | { tipo: "sesion"; modo: "entrar" | "olvido" | "clave" }
  | { tipo: "ampliar"; fotos: { src: string; alt: string }[]; indice: number }
  | { tipo: "tatuaje"; trabajoId: number; artistaId: number | null; filtro: Filtro; de: string; tituloEs: string; tituloEn: string; detalleEs: string; detalleEn: string }
  | { tipo: "artista" }
  | { tipo: "estudio"; id: number; tituloEs: string; tituloEn: string; detalleEs: string; detalleEn: string }
  | { tipo: "viaje"; id: number; ciudad: string; pais: string; fecha: string; fechaFin: string; detalleEs: string; detalleEn: string }
  | { tipo: "asesoria" }
  | { tipo: "cita" }
  | { tipo: "pago" }
  | { tipo: "hero" };

type PaginaEstado = {
  idioma: Idioma;
  setIdioma: (idioma: Idioma) => void;
  claro: boolean;
  setClaro: (claro: boolean) => void;
  t: (clave: string) => string;
  leerTexto: (idioma: Idioma, clave: string) => string;
  sesion: Sesion;
  actualizarSesion: (sesion: Sesion) => void;
  sitio: Sitio | null;
  recargarSitio: () => Promise<void>;
  artistas: Artista[];
  piezas: ListaTrabajos["items"];
  recargarArtistas: () => Promise<void>;
  trabajos: ListaTrabajos;
  filtro: Filtro;
  artista: string;
  setFiltro: (filtro: Filtro) => void;
  setArtista: (artista: string) => void;
  setPaginaTrabajos: (pagina: number) => void;
  recargarTrabajos: () => Promise<void>;
  hoja: Hoja | null;
  abrirHoja: (hoja: Hoja) => void;
  cerrarHoja: () => void;
  pedirSesion: () => void;
  aviso: string;
  mostrarAviso: (texto: string) => void;
  visible: (clave: string) => boolean;
  orden: string[];
};

const Contexto = createContext<PaginaEstado | null>(null);

const vacia: ListaTrabajos = { items: [], page: 1, limit: PAGE_SIZE, total: 0 };

export function PaginaProvider({ children }: { children: ReactNode }) {
  const [idioma, setIdiomaEstado] = useState<Idioma>(() => localStorage.getItem("darkline-lang") === "en" ? "en" : "es");
  const [claro, setClaroEstado] = useState(() => document.documentElement.classList.contains("claro"));
  const [sesion, setSesion] = useState<Sesion>({ activa: false });
  const [sitio, setSitio] = useState<Sitio | null>(null);
  const [artistas, setArtistas] = useState<Artista[]>([]);
  const [piezas, setPiezas] = useState<ListaTrabajos["items"]>([]);
  const [trabajos, setTrabajos] = useState<ListaTrabajos>(vacia);
  const [filtro, setFiltroEstado] = useState<Filtro>("todos");
  const [artista, setArtistaEstado] = useState("");
  const [pagina, setPagina] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeActual);
  const [hoja, setHoja] = useState<Hoja | null>(null);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 980px)");
    function sync() {
      const next = mq.matches ? PAGE_SIZE_MOBILE : PAGE_SIZE;
      setPageSize((prev) => {
        if (prev !== next) setPagina(1);
        return next;
      });
    }
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const setIdioma = useCallback((siguiente: Idioma) => {
    setIdiomaEstado(siguiente);
    localStorage.setItem("darkline-lang", siguiente);
    document.documentElement.lang = siguiente;
  }, []);

  const setClaro = useCallback((siguiente: boolean) => {
    setClaroEstado(siguiente);
    document.documentElement.classList.toggle("claro", siguiente);
    localStorage.setItem("darkline-tema", siguiente ? "claro" : "oscuro");
  }, []);

  const leerTexto = useCallback((lang: Idioma, clave: string) => {
    const propio = sitio?.textos?.[lang]?.[clave];
    if (propio) return propio;
    return textos[lang][clave] || textos.es[clave] || "";
  }, [sitio]);

  const t = useCallback((clave: string) => leerTexto(idioma, clave) || clave, [idioma, leerTexto]);

  const recargarSitio = useCallback(async () => {
    const data = await leerJson<Sitio>("/api/sitio");
    if (data?.horario) setSitio(data);
  }, []);

  const recargarArtistas = useCallback(async () => {
    const data = await leerJson<{ items: Artista[] }>("/api/artistas?lang=" + idioma);
    const items = (data?.items || []).slice().sort((a, b) => {
      const ao = Number(a.orden);
      const bo = Number(b.orden);
      const aOk = Number.isFinite(ao) ? ao : Number.MAX_SAFE_INTEGER;
      const bOk = Number.isFinite(bo) ? bo : Number.MAX_SAFE_INTEGER;
      if (aOk !== bOk) return aOk - bOk;
      return a.id - b.id;
    });
    setArtistas(items);
    const piezasData = await leerJson<ListaTrabajos>("/api/trabajos?page=1&limit=50");
    setPiezas(piezasData?.items || []);
  }, [idioma]);

  const recargarTrabajos = useCallback(async () => {
    const marca = filtro === "todos" ? "" : filtro;
    const url = "/api/trabajos?page=" + pagina + "&limit=" + pageSize + "&artista=" + encodeURIComponent(artista) + "&estilo=&filtro=" + encodeURIComponent(marca) + "&lang=" + idioma;
    const data = await leerJson<ListaTrabajos>(url);
    setTrabajos(data?.items ? data : { ...vacia, page: pagina, limit: pageSize });
  }, [pagina, pageSize, filtro, artista, idioma]);

  useEffect(() => {
    document.documentElement.lang = idioma;
    leerJson<Sesion>("/api/sesion").then((data) => { if (data) setSesion(data); });
  }, [idioma]);

  useEffect(() => { recargarSitio(); }, [recargarSitio]);
  useEffect(() => { recargarArtistas(); }, [recargarArtistas]);
  useEffect(() => { recargarTrabajos(); }, [recargarTrabajos]);

  useEffect(() => {
    if (!aviso) return;
    const id = window.setTimeout(() => setAviso(""), 5000);
    return () => window.clearTimeout(id);
  }, [aviso]);

  const pedirSesion = useCallback(() => setHoja({ tipo: "sesion", modo: "entrar" }), []);
  const visible = useCallback((clave: string) => sitio?.bloques?.[clave] !== false, [sitio]);
  const ordenGuardado = sitio?.orden?.length ? sitio.orden : ORDEN_BASE;
  const orden = ordenGuardado.includes("videos")
    ? ordenGuardado
    : (() => {
      const siguiente = ordenGuardado.slice();
      const indiceTrabajos = siguiente.indexOf("trabajos");
      siguiente.splice(indiceTrabajos >= 0 ? indiceTrabajos + 1 : siguiente.length, 0, "videos");
      return siguiente;
    })();

  const valor = useMemo<PaginaEstado>(() => ({
    idioma, setIdioma, claro, setClaro, t, leerTexto, sesion,
    actualizarSesion: setSesion,
    sitio, recargarSitio, artistas, piezas, recargarArtistas,
    trabajos, filtro, artista,
    setFiltro: (siguiente) => { setFiltroEstado(siguiente); setPagina(1); },
    setArtista: (siguiente) => { setArtistaEstado(siguiente); setPagina(1); },
    setPaginaTrabajos: setPagina,
    recargarTrabajos, hoja,
    abrirHoja: setHoja,
    cerrarHoja: () => setHoja(null),
    pedirSesion, aviso, mostrarAviso: setAviso, visible, orden
  }), [idioma, setIdioma, claro, setClaro, t, leerTexto, sesion, sitio, recargarSitio, artistas, piezas, recargarArtistas, trabajos, filtro, artista, recargarTrabajos, hoja, pedirSesion, aviso, visible, orden]);

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function usePagina() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("usePagina");
  return valor;
}
