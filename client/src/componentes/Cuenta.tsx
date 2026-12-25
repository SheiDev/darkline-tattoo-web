import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type TouchEvent } from "react";
import { ACCEPT_FOTO, archivoValido, enviar, prepararFotoParaRecorte, reglasClave } from "../api";
import { FormularioSolicitud } from "./Solicitud";
import { usePagina, type Hoja } from "../pagina";
import { Hoja as Marco, PestanasIdioma, Rueda, type IdiomaUi } from "../ui";
import { CODIGOS_PAIS, nombrePais } from "../paises";

const RETRATO_ANCHO = 540;
const RETRATO_ALTO = 960;
const PIEZA_ANCHO = 540;
const PIEZA_ALTO = 960;
const PIEZA_SALIDA = 1080;
const PIEZA_CALIDAD = 0.82;
const ESTUDIO_ANCHO = 960;
const ESTUDIO_ALTO = 540;
const ESTUDIO_SALIDA = 1280;
const ESTUDIO_CALIDAD = 0.82;
const RECORTE_PIEZA = { ancho: PIEZA_ANCHO, alto: PIEZA_ALTO, salidaAncho: PIEZA_SALIDA, calidad: PIEZA_CALIDAD } as const;
const RECORTE_ESTUDIO = { ancho: ESTUDIO_ANCHO, alto: ESTUDIO_ALTO, salidaAncho: ESTUDIO_SALIDA, calidad: ESTUDIO_CALIDAD } as const;

function liberarBlob(url: string) {
  if (url.startsWith("blob:")) URL.revokeObjectURL(url);
}

function IconoLapiz() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20h4l10.5-10.5-4-4L4 16v4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M13.5 6.5l4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function useFotoRecorte(fotoInicial = "") {
  const { t } = usePagina();
  const [foto, setFoto] = useState(fotoInicial);
  const [fotoNueva, setFotoNueva] = useState(false);
  const [recorte, setRecorte] = useState("");
  const [error, setError] = useState("");

  function ponerRecorte(src: string) {
    setRecorte((prev) => {
      liberarBlob(prev);
      return src;
    });
  }

  async function elegir(archivo: File | undefined) {
    if (!archivo) return;
    if (!archivoValido(archivo)) {
      setError(t("tatuajeFoto"));
      return;
    }
    setError("");
    try {
      ponerRecorte(await prepararFotoParaRecorte(archivo));
    } catch {
      setError(t("tatuajeFoto"));
    }
  }

  function editarRecorte() {
    if (!foto) return;
    setError("");
    ponerRecorte(foto);
  }

  function alListoRecorte(data: string | null, opciones?: { marcarNueva?: boolean }) {
    liberarBlob(recorte);
    setRecorte("");
    if (!data) return;
    setFoto(data);
    if (opciones?.marcarNueva !== false) setFotoNueva(true);
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const archivo = input.files?.[0];
    input.value = "";
    void elegir(archivo);
  }

  return { foto, setFoto, fotoNueva, setFotoNueva, recorte, error, setError, elegir, editarRecorte, alListoRecorte, onFileChange };
}

function Recorte({ src, onListo, ancho = RETRATO_ANCHO, alto = RETRATO_ALTO, salidaAncho, calidad = 0.9 }: { src: string; onListo: (data: string | null) => void; ancho?: number; alto?: number; salidaAncho?: number; calidad?: number }) {
  const marco = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const estado = useRef<{ natW: number; natH: number; viewW: number; viewH: number; base: number; scale: number; x: number; y: number } | null>(null);
  const arrastre = useRef<{ id: number; x: number; y: number; ox: number; oy: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const { t } = usePagina();
  const esTrabajo = ancho === PIEZA_ANCHO && alto === PIEZA_ALTO && salidaAncho === PIEZA_SALIDA;
  const esEstudio = ancho === ESTUDIO_ANCHO && alto === ESTUDIO_ALTO && salidaAncho === ESTUDIO_SALIDA;

  function clamp() {
    const actual = estado.current;
    if (!actual) return;
    actual.x = Math.min(0, Math.max(actual.viewW - actual.natW * actual.scale, actual.x));
    actual.y = Math.min(0, Math.max(actual.viewH - actual.natH * actual.scale, actual.y));
  }
  function pintar() {
    const actual = estado.current;
    const foto = img.current;
    if (!actual || !foto) return;
    foto.style.width = (actual.natW * actual.scale) + "px";
    foto.style.height = (actual.natH * actual.scale) + "px";
    foto.style.left = actual.x + "px";
    foto.style.top = actual.y + "px";
  }
  function centrar() {
    const actual = estado.current;
    if (!actual) return;
    actual.x = (actual.viewW - actual.natW * actual.scale) / 2;
    actual.y = (actual.viewH - actual.natH * actual.scale) / 2;
    clamp();
  }
  function aplicar(valor: number) {
    const actual = estado.current;
    if (!actual) return;
    const cx = actual.viewW / 2;
    const cy = actual.viewH / 2;
    const srcX = (cx - actual.x) / actual.scale;
    const srcY = (cy - actual.y) / actual.scale;
    actual.scale = actual.base * valor;
    actual.x = cx - srcX * actual.scale;
    actual.y = cy - srcY * actual.scale;
    clamp();
    pintar();
  }

  useEffect(() => {
    function tecla(event: KeyboardEvent) { if (event.key === "Escape") onListo(null); }
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [onListo]);

  function listo() {
    const actual = estado.current;
    const foto = img.current;
    if (!actual || !foto) return;
    const outW = salidaAncho || 1240;
    const outH = Math.round(outW * alto / ancho);
    const canvas = document.createElement("canvas");
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#101010";
    ctx.fillRect(0, 0, outW, outH);
    ctx.drawImage(foto, -actual.x / actual.scale, -actual.y / actual.scale, actual.viewW / actual.scale, actual.viewH / actual.scale, 0, 0, outW, outH);
    onListo(canvas.toDataURL("image/jpeg", calidad));
  }

  return (
    <div className="recorte" onClick={(event) => { if (event.target === event.currentTarget) onListo(null); }}>
      <div className="recorte-caja" role="dialog" aria-modal="true">
        <h3>{t("recortarTitulo")}</h3>
        <div className={esEstudio ? "recorte-marco estudio" : esTrabajo ? "recorte-marco trabajo" : "recorte-marco"} ref={marco}
          onPointerDown={(event) => {
            const actual = estado.current;
            if (!actual || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            arrastre.current = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: actual.x, oy: actual.y };
            event.currentTarget.classList.add("is-drag");
          }}
          onPointerMove={(event) => {
            const actual = estado.current;
            const drag = arrastre.current;
            if (!actual || !drag || drag.id !== event.pointerId) return;
            actual.x = drag.ox + (event.clientX - drag.x);
            actual.y = drag.oy + (event.clientY - drag.y);
            clamp();
            pintar();
          }}
          onPointerUp={(event) => {
            if (!arrastre.current || arrastre.current.id !== event.pointerId) return;
            arrastre.current = null;
            event.currentTarget.classList.remove("is-drag");
          }}>
          <img ref={img} alt="" src={src} onLoad={(event) => {
            const foto = event.currentTarget;
            const caja = marco.current;
            if (!caja || !foto.naturalWidth) { onListo(null); return; }
            const viewW = caja.clientWidth;
            const viewH = caja.clientHeight;
            const base = Math.max(viewW / foto.naturalWidth, viewH / foto.naturalHeight);
            estado.current = { natW: foto.naturalWidth, natH: foto.naturalHeight, viewW, viewH, base, scale: base, x: 0, y: 0 };
            centrar();
            pintar();
          }} />
        </div>
        <label className="recorte-zoom"><span>{t("zoomFoto")}</span><input type="range" min={1} max={3} step={0.01} value={zoom} onChange={(event) => { const valor = Number(event.target.value); setZoom(valor); aplicar(valor); }} /></label>
        <div className="acciones">
          <button type="button" className="btn sec" onClick={() => { centrar(); pintar(); }}>{t("centrarFoto")}</button>
          <button type="button" className="btn" onClick={listo}>{t("usarRecorte")}</button>
          <button type="button" className="btn sec" onClick={() => onListo(null)}>{t("cancelar")}</button>
        </div>
      </div>
    </div>
  );
}

function Clave({ name, etiqueta, value, onChange, autoComplete }: { name: string; etiqueta: string; value: string; onChange: (valor: string) => void; autoComplete: string }) {
  const { t } = usePagina();
  const [visible, setVisible] = useState(false);
  return (
    <label><span>{etiqueta}</span><span className="clave-campo">
      <input name={name} type={visible ? "text" : "password"} required maxLength={200} autoComplete={autoComplete} value={value} onChange={(event) => onChange(event.target.value)} />
      <button className={visible ? "ojo is-on" : "ojo"} type="button" aria-pressed={visible} aria-label={t(visible ? "ocultarClave" : "verClave")} onClick={() => setVisible((v) => !v)}>
        <svg viewBox="0 0 32 32" aria-hidden="true"><g className="ojo-abierto"><path d="M8 13 L6 8.2 M12.2 11.2 L11.2 6.2 M16 10.4 L16 5.2 M19.8 11.2 L20.8 6.2 M24 13 L26 8.2" /><path d="M4 18c2.6-5 6.2-7.5 12-7.5S25.4 13 28 18c-2.6 5-6.2 7.5-12 7.5S6.6 23 4 18z" /><circle cx="16" cy="18" r="2.2" fill="currentColor" stroke="none" /></g><g className="ojo-cerrado"><path d="M4 15.6 Q16 20.4 28 15.6" /><path d="M8.4 17 L6.2 21.8 M12.2 17.8 L10.8 22.6 M16 18.2 L16 23.2 M19.8 17.8 L21.2 22.6 M23.6 17 L25.8 21.8" /></g></svg>
      </button>
    </span></label>
  );
}

function Reglas({ actual, nueva, nueva2, conDistinta }: { actual: string; nueva: string; nueva2: string; conDistinta: boolean }) {
  const { t } = usePagina();
  const estado = reglasClave(actual, nueva, nueva2);
  const claves = conDistinta ? ["larga", "mayus", "minus", "numero", "simbolo", "distinta", "coincide"] : ["larga", "mayus", "minus", "numero", "simbolo", "coincide"];
  return (
    <ul className="clave-reglas">
      {claves.map((clave) => {
        const ok = estado[clave as keyof typeof estado];
        return <li key={clave} className={ok ? "is-ok" : ""}><span className="marca" aria-hidden="true">{ok ? "✓" : "×"}</span><span>{t("regla" + clave.charAt(0).toUpperCase() + clave.slice(1))}</span></li>;
      })}
    </ul>
  );
}

function SesionHoja({ modoInicial }: { modoInicial: "entrar" | "olvido" | "clave" }) {
  const { t, cerrarHoja, actualizarSesion, mostrarAviso, recargarSitio } = usePagina();
  const [modo, setModo] = useState(modoInicial);
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [actual, setActual] = useState("");
  const [nueva, setNueva] = useState("");
  const [nueva2, setNueva2] = useState("");
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState("");
  const [codigoListo, setCodigoListo] = useState(false);
  const titulo = modo === "clave" ? t("cambiarClave") : modo === "olvido" ? t("olvidoTitle") : t("sesionTitle");

  async function entrar(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const res = await enviar("/api/sesion", "POST", { correo, clave });
    if (!res.ok) { setError(t("sesionMal")); return; }
    const data = await res.json();
    actualizarSesion(data);
    cerrarHoja();
    await recargarSitio();
  }

  async function pedirCodigo(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!correo.trim()) { setError(t("olvidoVacio")); return; }
    const res = await enviar("/api/sesion/olvido", "POST", { correo });
    if (res.status === 429) { setError(t("olvidoEspera")); return; }
    if (!res.ok) { setError(t("olvidoCorreoMal")); return; }
    setCodigoListo(true);
  }

  async function restablecer(event: React.FormEvent) {
    event.preventDefault();
    const estado = reglasClave("", nueva, nueva2);
    if (!estado.larga || !estado.mayus || !estado.minus || !estado.numero || !estado.simbolo || !estado.coincide) return;
    setError("");
    const res = await enviar("/api/sesion/restablecer", "POST", { correo, codigo, nueva });
    if (!res.ok) { setError(t("olvidoCodigoMal")); return; }
    mostrarAviso(t("claveOk"));
    setModo("entrar");
    setCodigoListo(false);
  }

  async function cambiar(event: React.FormEvent) {
    event.preventDefault();
    const estado = reglasClave(actual, nueva, nueva2);
    if (Object.values(estado).some((ok) => !ok)) return;
    setError("");
    const res = await enviar("/api/sesion/clave", "POST", { actual, nueva });
    if (res.status === 401) { setError(t("claveActualMal")); return; }
    if (!res.ok) { setError(t("claveMal")); return; }
    mostrarAviso(t("claveOk"));
    cerrarHoja();
  }

  return (
    <Marco titulo={titulo} onClose={cerrarHoja}>
      {modo === "entrar" ? (
        <>
          <p className="nota" style={{ margin: "8px 0 0" }}>{t("sesionP")}</p>
          <form onSubmit={entrar}>
            <div className="fields">
              <label><span>{t("correo")}</span><input type="email" required autoComplete="username" value={correo} onChange={(event) => setCorreo(event.target.value)} /></label>
              <Clave name="clave" etiqueta={t("clave")} value={clave} onChange={setClave} autoComplete="current-password" />
            </div>
            {error ? <p className="nota">{error}</p> : null}
            <button className="btn sec full" type="submit">{t("entrar")}</button>
          </form>
          <button className="texto-btn" type="button" onClick={() => { setModo("olvido"); setError(""); }}>{t("olvido")}</button>
        </>
      ) : null}
      {modo === "olvido" ? (
        <>
          <p className="nota" style={{ margin: "8px 0 0" }}>{t("olvidoP")}</p>
          {codigoListo ? (
            <form onSubmit={restablecer}>
              <div className="fields">
                <label><span>{t("olvidoCodigo")}</span><input inputMode="numeric" autoComplete="one-time-code" maxLength={6} required value={codigo} onChange={(event) => setCodigo(event.target.value)} /></label>
                <Clave name="nueva" etiqueta={t("claveNueva")} value={nueva} onChange={setNueva} autoComplete="new-password" />
                <Clave name="nueva2" etiqueta={t("claveNueva2")} value={nueva2} onChange={setNueva2} autoComplete="new-password" />
                <Reglas actual="" nueva={nueva} nueva2={nueva2} conDistinta={false} />
              </div>
              {error ? <p className="nota">{error}</p> : null}
              <button className="btn sec full" type="submit">{t("olvidoGuardar")}</button>
            </form>
          ) : (
            <form onSubmit={pedirCodigo}>
              <div className="fields"><label><span>{t("correo")}</span><input type="email" required autoComplete="username" value={correo} onChange={(event) => setCorreo(event.target.value)} /></label></div>
              {error ? <p className="nota">{error}</p> : null}
              <button className="btn sec full" type="submit">{t("enviarCodigo")}</button>
            </form>
          )}
          <button className="texto-btn" type="button" onClick={() => { setModo("entrar"); setCodigoListo(false); setError(""); }}>{t("olvidoVolver")}</button>
        </>
      ) : null}
      {modo === "clave" ? (
        <form onSubmit={cambiar}>
          <div className="fields">
            <Clave name="actual" etiqueta={t("claveActual")} value={actual} onChange={setActual} autoComplete="current-password" />
            <Clave name="nueva" etiqueta={t("claveNueva")} value={nueva} onChange={setNueva} autoComplete="new-password" />
            <Clave name="nueva2" etiqueta={t("claveNueva2")} value={nueva2} onChange={setNueva2} autoComplete="new-password" />
            <Reglas actual={actual} nueva={nueva} nueva2={nueva2} conDistinta />
          </div>
          {error ? <p className="nota">{error}</p> : null}
          <button className="btn sec full" type="submit">{t("cambiarClave")}</button>
        </form>
      ) : null}
    </Marco>
  );
}

function FormularioTatuaje({ hoja }: { hoja: Extract<Hoja, { tipo: "tatuaje" }> }) {
  const { t, cerrarHoja, pedirSesion, recargarTrabajos, recargarArtistas, artistas, trabajos } = usePagina();
  const pieza = hoja.trabajoId ? trabajos.items.find((item) => item.id === hoja.trabajoId) : null;
  const [artistaId, setArtistaId] = useState<string>(() => {
    if (hoja.artistaId) return String(hoja.artistaId);
    if (pieza?.artista_id) return String(pieza.artista_id);
    return artistas[0] ? String(artistas[0].id) : "";
  });
  const { foto, fotoNueva, recorte, error, setError, editarRecorte, alListoRecorte, onFileChange } = useFotoRecorte(pieza?.foto || "");
  const [guardando, setGuardando] = useState(false);
  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!artistaId) { setError(t("tatuajeArtista")); return; }
    if (!hoja.trabajoId && !fotoNueva) { setError(t("tatuajeFoto")); return; }
    const cuerpo: Record<string, unknown> = { artista_id: Number(artistaId) };
    if (fotoNueva && foto) cuerpo.foto = foto;
    if (!hoja.trabajoId) {
      cuerpo.reciente = hoja.filtro !== "curado";
      cuerpo.curado = hoja.filtro === "curado";
    }
    setGuardando(true);
    try {
      const res = await enviar(hoja.trabajoId ? "/api/trabajos/" + hoja.trabajoId : "/api/trabajos", hoja.trabajoId ? "PUT" : "POST", cuerpo);
      if (res.status === 401) { pedirSesion(); return; }
      if (!res.ok) { setError(t("tatuajeMal")); return; }
      cerrarHoja();
      await Promise.all([recargarTrabajos(), recargarArtistas()]);
    } finally {
      setGuardando(false);
    }
  }
  return (
    <>
      <Marco titulo={hoja.trabajoId ? t("editarTatuaje") : t("agregarTatuaje")} onClose={cerrarHoja}>
        <form className="fields" onSubmit={guardar}>
          <label>
            <span>{t("tatuajeArtista")}</span>
            <select required value={artistaId} onChange={(event) => setArtistaId(event.target.value)} disabled={guardando}>
              <option value="" disabled>{t("tatuajeArtistaPh")}</option>
              {artistas.map((artista) => (
                <option key={artista.id} value={artista.id}>{artista.nombre}</option>
              ))}
            </select>
          </label>
          <label><span>{t("fotoTatuaje")}</span><input type="file" accept={ACCEPT_FOTO} required={!hoja.trabajoId && !fotoNueva} disabled={guardando} onChange={onFileChange} /></label>
          <p className="nota">{t("formatosFoto")}</p>
          {foto ? (
            <div className="foto-preview-trabajo">
              <img src={foto} alt="" />
              <button className="lapiz lapiz-foto" type="button" aria-label={t("recortarTitulo")} onClick={editarRecorte}>
                <IconoLapiz />
              </button>
            </div>
          ) : null}
          {error ? <p className="nota">{error}</p> : null}
          <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{t("guardarTatuaje")}</button>
        </form>
      </Marco>
      {recorte ? <Recorte src={recorte} {...RECORTE_PIEZA} onListo={alListoRecorte} /> : null}
    </>
  );
}

function FormularioArtista() {
  const { t, cerrarHoja, pedirSesion, recargarArtistas } = usePagina();
  const [nombre, setNombre] = useState("");
  const [estiloEs, setEstiloEs] = useState("");
  const [estiloEn, setEstiloEn] = useState("");
  const [bioEs, setBioEs] = useState("");
  const [bioEn, setBioEn] = useState("");
  const { foto, recorte, error, setError, alListoRecorte, onFileChange } = useFotoRecorte();
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");
  async function guardar(event: React.FormEvent) {
    event.preventDefault();
    if (!nombre.trim()) { setError(t("artistaMal")); return; }
    const cuerpo: Record<string, unknown> = { nombre, estilo_es: estiloEs, estilo_en: estiloEn, bio_es: bioEs, bio_en: bioEn };
    if (foto) cuerpo.foto = foto;
    setGuardando(true);
    try {
      const res = await enviar("/api/artistas", "POST", cuerpo);
      if (res.status === 401) { pedirSesion(); return; }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error === "repetido" ? t("artistaRepetido") : t("artistaMal"));
        return;
      }
      cerrarHoja();
      await recargarArtistas();
    } finally {
      setGuardando(false);
    }
  }
  return (
    <>
      <Marco titulo={t("agregarArtista")} onClose={cerrarHoja}>
        <form className="fields" onSubmit={guardar}>
          <label><span>{t("artistaNombre")}</span><input required maxLength={80} value={nombre} onChange={(event) => setNombre(event.target.value)} disabled={guardando} /></label>
          <PestanasIdioma lang={langUi} onChange={setLangUi} />
          {langUi === "es" ? (
            <>
              <label><span>Estilo</span><input maxLength={160} value={estiloEs} onChange={(event) => setEstiloEs(event.target.value)} disabled={guardando} /></label>
              <label><span>Descripción</span><textarea maxLength={2000} value={bioEs} onChange={(event) => setBioEs(event.target.value)} disabled={guardando} /></label>
            </>
          ) : (
            <>
              <label><span>Style</span><input maxLength={160} value={estiloEn} onChange={(event) => setEstiloEn(event.target.value)} disabled={guardando} /></label>
              <label><span>Description</span><textarea maxLength={2000} value={bioEn} onChange={(event) => setBioEn(event.target.value)} disabled={guardando} /></label>
            </>
          )}
          <label><span>{t("fotoTatuaje")}</span><input type="file" accept={ACCEPT_FOTO} disabled={guardando} onChange={onFileChange} /></label>
          <p className="nota">{t("formatosFoto")}</p>
          {foto ? <img id="artista-pagina-vista" src={foto} alt="" /> : null}
          {error ? <p className="nota">{error}</p> : null}
          <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{t("guardarArtista")}</button>
        </form>
      </Marco>
      {recorte ? <Recorte src={recorte} onListo={(data) => alListoRecorte(data, { marcarNueva: false })} /> : null}
    </>
  );
}

function FormularioEstudio({ hoja }: { hoja: Extract<Hoja, { tipo: "estudio" }> }) {
  const { t, cerrarHoja, pedirSesion, recargarSitio, sitio } = usePagina();
  const actual = hoja.id ? sitio?.estudio?.find((item) => item.id === hoja.id) : null;
  const [tituloEs, setTituloEs] = useState(hoja.tituloEs);
  const [tituloEn, setTituloEn] = useState(hoja.tituloEn);
  const [detalleEs, setDetalleEs] = useState(hoja.detalleEs);
  const [detalleEn, setDetalleEn] = useState(hoja.detalleEn);
  const { foto, fotoNueva, recorte, error, setError, editarRecorte, alListoRecorte, onFileChange } = useFotoRecorte(actual?.foto || "");
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");
  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hoja.id && !fotoNueva) { setError(t("tatuajeFoto")); return; }
    if (!tituloEs.trim() && !tituloEn.trim()) { setError(t("estudioMal")); return; }
    const cuerpo: Record<string, unknown> = { titulo_es: tituloEs, titulo_en: tituloEn, detalle_es: detalleEs, detalle_en: detalleEn };
    if (fotoNueva && foto) cuerpo.foto = foto;
    setGuardando(true);
    try {
      const res = await enviar(hoja.id ? "/api/estudio/" + hoja.id : "/api/estudio", hoja.id ? "PUT" : "POST", cuerpo);
      if (res.status === 401) { pedirSesion(); return; }
      if (!res.ok) { setError(t("estudioMal")); return; }
      cerrarHoja();
      await recargarSitio();
    } finally {
      setGuardando(false);
    }
  }
  return (
    <>
      <Marco titulo={hoja.id ? t("editarEstudio") : t("agregarEstudio")} onClose={cerrarHoja}>
        <form className="fields" onSubmit={guardar}>
          <PestanasIdioma lang={langUi} onChange={setLangUi} />
          {langUi === "es" ? (
            <>
              <label><span>Nombre</span><input maxLength={80} value={tituloEs} onChange={(event) => setTituloEs(event.target.value)} disabled={guardando} /></label>
              <label><span>Detalle</span><input maxLength={160} value={detalleEs} onChange={(event) => setDetalleEs(event.target.value)} disabled={guardando} /></label>
            </>
          ) : (
            <>
              <label><span>Name</span><input maxLength={80} value={tituloEn} onChange={(event) => setTituloEn(event.target.value)} disabled={guardando} /></label>
              <label><span>Detail</span><input maxLength={160} value={detalleEn} onChange={(event) => setDetalleEn(event.target.value)} disabled={guardando} /></label>
            </>
          )}
          <label><span>{t("fotoTatuaje")}</span><input type="file" accept={ACCEPT_FOTO} required={!hoja.id && !fotoNueva} disabled={guardando} onChange={onFileChange} /></label>
          <p className="nota">{t("formatosFoto")}</p>
          {foto ? (
            <div className="foto-preview-estudio">
              <img src={foto} alt="" />
              <button className="lapiz lapiz-foto" type="button" aria-label={t("recortarTitulo")} onClick={editarRecorte}>
                <IconoLapiz />
              </button>
            </div>
          ) : null}
          {error ? <p className="nota">{error}</p> : null}
          <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{t("guardarEstudio")}</button>
        </form>
      </Marco>
      {recorte ? <Recorte src={recorte} {...RECORTE_ESTUDIO} onListo={alListoRecorte} /> : null}
    </>
  );
}

function FormularioViaje({ hoja }: { hoja: Extract<Hoja, { tipo: "viaje" }> }) {
  const { t, cerrarHoja, pedirSesion, recargarSitio } = usePagina();
  const [ciudad, setCiudad] = useState(hoja.ciudad);
  const [pais, setPais] = useState(hoja.pais);
  const [fecha, setFecha] = useState(hoja.fecha);
  const [rango, setRango] = useState(Boolean(hoja.fechaFin));
  const [fechaFin, setFechaFin] = useState(hoja.fechaFin);
  const [detalleEs, setDetalleEs] = useState(hoja.detalleEs);
  const [detalleEn, setDetalleEn] = useState(hoja.detalleEn);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");
  const paises = CODIGOS_PAIS.map((codigo) => ({ codigo, nombre: nombrePais(codigo, langUi) }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, langUi === "en" ? "en" : "es"));
  async function guardar(event: React.FormEvent) {
    event.preventDefault();
    const fin = rango ? fechaFin : "";
    if (!ciudad.trim() || !pais || !fecha || (rango && !fin)) { setError(t("viajeMal")); return; }
    if (rango && fin < fecha) { setError(t("viajeFecha")); return; }
    setGuardando(true);
    try {
      const res = await enviar(hoja.id ? "/api/viajes/" + hoja.id : "/api/viajes", hoja.id ? "PUT" : "POST", { ciudad, pais, fecha, fecha_fin: fin, detalle_es: detalleEs, detalle_en: detalleEn });
      if (res.status === 401) { pedirSesion(); return; }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error === "fecha" ? t("viajeFecha") : t("viajeMal"));
        return;
      }
      cerrarHoja();
      await recargarSitio();
    } finally {
      setGuardando(false);
    }
  }
  return (
    <Marco titulo={hoja.id ? t("editarViaje") : t("agregarViaje")} onClose={cerrarHoja}>
      <form className="fields" onSubmit={guardar}>
        <label><span>{t("viajeCiudad")}</span><input required maxLength={80} value={ciudad} onChange={(event) => setCiudad(event.target.value)} disabled={guardando} /></label>
        <label><span>{t("viajePais")}</span><select required value={pais} onChange={(event) => setPais(event.target.value)} disabled={guardando}><option value="">{t("viajePaisBusca")}</option>{paises.map(({ codigo, nombre }) => <option key={codigo} value={codigo}>{nombre}</option>)}</select></label>
        <div className="viaje-fechas-campos">
          <label><span>{t("viajeDia")}</span><input type="date" required value={fecha} onChange={(event) => setFecha(event.target.value)} disabled={guardando} /></label>
          <label className="viaje-rango"><input type="checkbox" checked={rango} disabled={guardando} onChange={(event) => { setRango(event.target.checked); if (!event.target.checked) setFechaFin(""); }} /><span>{t("viajeRango")}</span></label>
          {rango ? <label className="viaje-hasta"><span>{t("viajeHasta")}</span><input type="date" required value={fechaFin} onChange={(event) => setFechaFin(event.target.value)} disabled={guardando} /></label> : null}
        </div>
        <PestanasIdioma lang={langUi} onChange={setLangUi} />
        {langUi === "es"
          ? <label><span>Detalle</span><input maxLength={240} value={detalleEs} onChange={(event) => setDetalleEs(event.target.value)} disabled={guardando} /></label>
          : <label><span>Detail</span><input maxLength={240} value={detalleEn} onChange={(event) => setDetalleEn(event.target.value)} disabled={guardando} /></label>}
        {error ? <p className="nota">{error}</p> : null}
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{t("guardarViaje")}</button>
      </form>
    </Marco>
  );
}

function esFondoAmpliar(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  if (target.closest(".ampliar-marco, .ampliar-atras, .ampliar-sigue, #ampliar > .x")) return false;
  return Boolean(target.closest("#ampliar"));
}

function Ampliar({ fotos, indice }: { fotos: { src: string; alt: string }[]; indice: number }) {
  const { abrirHoja, cerrarHoja, t } = usePagina();
  const toque = useRef<{ x: number; y: number } | null>(null);
  const actual = fotos[indice] || fotos[0];
  const varios = fotos.length > 1;
  function ir(delta: number) {
    if (!varios) return;
    const siguiente = (indice + delta + fotos.length) % fotos.length;
    abrirHoja({ tipo: "ampliar", fotos, indice: siguiente });
  }
  function alTocarInicio(event: TouchEvent<HTMLDivElement>) {
    const t0 = event.changedTouches[0];
    if (!t0) return;
    toque.current = { x: t0.clientX, y: t0.clientY };
  }
  function alTocarFin(event: TouchEvent<HTMLDivElement>) {
    const inicio = toque.current;
    toque.current = null;
    const t0 = event.changedTouches[0];
    if (!t0 || !inicio) return;
    const dx = t0.clientX - inicio.x;
    const dy = t0.clientY - inicio.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.2) {
      if (varios) ir(dx < 0 ? 1 : -1);
      return;
    }
    const bajo = document.elementFromPoint(t0.clientX, t0.clientY) || event.target;
    if (esFondoAmpliar(bajo)) cerrarHoja();
  }
  function alClicFondo(event: React.MouseEvent<HTMLDivElement>) {
    if (esFondoAmpliar(event.target)) cerrarHoja();
  }
  useEffect(() => {
    function tecla(event: KeyboardEvent) {
      if (event.key === "Escape") cerrarHoja();
      if (!varios) return;
      if (event.key === "ArrowRight") ir(1);
      if (event.key === "ArrowLeft") ir(-1);
    }
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [cerrarHoja, varios, indice, fotos]);
  if (!actual) return null;
  return (
    <div
      id="ampliar"
      className="sheet is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ampliar-title"
      onMouseDown={alClicFondo}
      onTouchStart={alTocarInicio}
      onTouchEnd={alTocarFin}
      onTouchCancel={() => { toque.current = null; }}
    >
      <h2 id="ampliar-title" className="sr">{t("verGrande")}</h2>
      <button className="x" type="button" aria-label={t("cerrar")} onClick={cerrarHoja}>×</button>
      <div className="ampliar-carril">
        <button className="galeria-paso galeria-atras ampliar-atras" type="button" aria-label={t("anterior")} hidden={!varios} onClick={() => ir(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="ampliar-marco">
          <img src={actual.src} alt={actual.alt} draggable={false} />
        </div>
        <button className="galeria-paso galeria-sigue ampliar-sigue" type="button" aria-label={t("siguiente")} hidden={!varios} onClick={() => ir(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}

function FormularioPago() {
  const { t, idioma, sitio, cerrarHoja } = usePagina();
  const [concepto, setConcepto] = useState<"deposito" | "flash">("deposito");
  const [nombre, setNombre] = useState("");
  const [solicitudId, setSolicitudId] = useState("");
  const [valor, setValor] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [pendiente, setPendiente] = useState(false);
  const pesos = Math.round(Number(sitio?.deposito_centavos || 10000000) / 100);
  const monto = "$" + pesos.toLocaleString(idioma === "en" ? "en-US" : "es-CO") + " COP";

  async function enviarPago(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPendiente(false);
    setEnviando(true);
    const cuerpo: Record<string, string> = {
      concepto,
      nombre: nombre.trim()
    };
    if (solicitudId.trim()) cuerpo.solicitud_id = solicitudId.trim();
    if (concepto === "flash") cuerpo.valor = valor.trim();
    const res = await enviar("/api/pagos/iniciar", "POST", cuerpo);
    const data = await res.json().catch(() => ({}));
    setEnviando(false);
    if (res.ok && data && data.listo && typeof data.url === "string" && data.url.startsWith("https://checkout.wompi.co/")) {
      window.location.assign(data.url);
      return;
    }
    if (res.ok && data && data.listo === false) {
      setPendiente(true);
      return;
    }
    setError(t("pagoMal"));
  }

  return (
    <Marco titulo={t("pago")} onClose={cerrarHoja}>
      <p className="nota">{t("pagoNota")}</p>
      {concepto === "deposito" ? (
        <>
          <p className="nota">{t("reservaTexto")}</p>
          <p className="nota">{t("reservaNota")}</p>
          <p className="nota">{t("pagoDepositoMonto")}: {monto}</p>
        </>
      ) : (
        <p className="nota">{t("pagoValorNota")}</p>
      )}
      <form onSubmit={enviarPago}>
        <label>
          {t("concepto")}
          <select value={concepto} onChange={(event) => setConcepto(event.target.value === "flash" ? "flash" : "deposito")}>
            <option value="deposito">{t("pagoAbono")}</option>
            <option value="flash">{t("flashFijo")}</option>
          </select>
        </label>
        <label>
          {t("tuNombre")}
          <input required maxLength={80} value={nombre} onChange={(event) => setNombre(event.target.value)} />
        </label>
        <label>
          {t("pagoSolicitudId")}
          <input inputMode="numeric" maxLength={10} placeholder={t("pagoSolicitudPh")} value={solicitudId} onChange={(event) => setSolicitudId(event.target.value.replace(/[^\d]/g, ""))} />
        </label>
        {concepto === "flash" ? (
          <label>
            {t("valor")}
            <input required inputMode="numeric" placeholder="$" value={valor} onChange={(event) => setValor(event.target.value)} />
          </label>
        ) : null}
        {pendiente ? <p className="nota">{t("depositoPendiente")}</p> : null}
        {error ? <p className="nota">{error}</p> : null}
        <button className={"btn full" + (enviando ? " is-loading" : "")} type="submit" disabled={enviando} aria-busy={enviando}>{enviando ? <Rueda /> : null}{t("pagarPse")}</button>
      </form>
    </Marco>
  );
}

function FormularioHero() {
  const { t, cerrarHoja, pedirSesion, recargarSitio, sitio } = usePagina();
  const { foto, fotoNueva, recorte, error, setError, editarRecorte, alListoRecorte, onFileChange } = useFotoRecorte(sitio?.hero_foto || "");
  const [guardando, setGuardando] = useState(false);
  async function guardar(event: FormEvent) {
    event.preventDefault();
    if (!fotoNueva || !foto) { setError(t("tatuajeFoto")); return; }
    setGuardando(true);
    try {
      const res = await enviar("/api/hero", "PUT", { foto });
      if (res.status === 401) { pedirSesion(); return; }
      if (!res.ok) { setError(t("heroMal")); return; }
      cerrarHoja();
      await recargarSitio();
    } finally {
      setGuardando(false);
    }
  }
  return (
    <>
      <Marco titulo={t("editarHero")} onClose={cerrarHoja}>
        <form className="fields" onSubmit={guardar}>
          <label>
            <span>{t("heroFoto")}</span>
            <input type="file" accept={ACCEPT_FOTO} required={!foto && !fotoNueva} disabled={guardando} onChange={onFileChange} />
          </label>
          <p className="nota">{t("formatosFoto")}</p>
          {foto ? (
            <div className="foto-preview-estudio">
              <img src={foto} alt="" />
              <button className="lapiz lapiz-foto" type="button" aria-label={t("recortarTitulo")} onClick={editarRecorte}>
                <IconoLapiz />
              </button>
            </div>
          ) : null}
          {error ? <p className="nota">{error}</p> : null}
          <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando || !fotoNueva} aria-busy={guardando}>{guardando ? <Rueda /> : null}{t("guardarHero")}</button>
        </form>
      </Marco>
      {recorte ? <Recorte src={recorte} {...RECORTE_ESTUDIO} onListo={alListoRecorte} /> : null}
    </>
  );
}

export function Capas() {
  const { hoja, aviso } = usePagina();
  return (
    <>
      {hoja?.tipo === "sesion" ? <SesionHoja modoInicial={hoja.modo} /> : null}
      {hoja?.tipo === "ampliar" ? <Ampliar fotos={hoja.fotos} indice={hoja.indice} /> : null}
      {hoja?.tipo === "tatuaje" ? <FormularioTatuaje hoja={hoja} /> : null}
      {hoja?.tipo === "artista" ? <FormularioArtista /> : null}
      {hoja?.tipo === "estudio" ? <FormularioEstudio hoja={hoja} /> : null}
      {hoja?.tipo === "viaje" ? <FormularioViaje hoja={hoja} /> : null}
      {hoja?.tipo === "asesoria" || hoja?.tipo === "cita" ? <FormularioSolicitud tipo={hoja.tipo} /> : null}
      {hoja?.tipo === "pago" ? <FormularioPago /> : null}
      {hoja?.tipo === "hero" ? <FormularioHero /> : null}
      <div className="aviso" role="status" hidden={!aviso}><p>{aviso}</p></div>
    </>
  );
}
