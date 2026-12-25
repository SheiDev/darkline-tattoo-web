import { useEffect, useRef, useState, type FormEvent } from "react";
import { campo, diaIso, enviar, rangoViaje } from "../api";
import { usePagina } from "../pagina";
import { nombrePais, urlBanderaPais } from "../paises";
import { Lapiz, Mas, Mover, OcultarBloque, PestanasIdioma, Quitar, Rueda, useEntrada, type IdiomaUi } from "../ui";
import { DIAS, type Apartado, type FotoEstudio, type Viaje, type Video } from "../tipos";

const MAPS_CORTO = "https://maps.app.goo.gl/rhFuYfwMpdTk4qgo8";
const MAPS_EMBED =
  "https://maps.google.com/maps?q=Cra.+21+%23169-76,+Bogot%C3%A1,+Colombia&ll=4.74966,-74.04393&z=17&output=embed&iwloc=near";

type InfoVideo =
  | { tipo: "youtube"; id: string; thumb: string; host: string }
  | { tipo: "externo"; host: string; url: string };

function nombreHost(host: string) {
  if (host.includes("instagram")) return "Instagram";
  if (host.includes("tiktok")) return "TikTok";
  if (host.includes("vimeo")) return "Vimeo";
  if (host.includes("facebook") || host === "fb.watch") return "Facebook";
  return host || "Video";
}

function parseVideoEnlace(valor: string): InfoVideo | null {
  const crudo = String(valor || "").trim();
  if (!crudo) return null;
  let url: URL;
  try { url = new URL(crudo); } catch { return null; }
  const host = url.hostname.replace(/^www\./, "").toLowerCase();
  if (host === "youtu.be") {
    const id = url.pathname.split("/").filter(Boolean)[0] || "";
    if (!id) return null;
    return { tipo: "youtube", id, thumb: "https://img.youtube.com/vi/" + id + "/hqdefault.jpg", host: "YouTube" };
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
    let id = url.searchParams.get("v") || "";
    if (!id && /^\/embed\//.test(url.pathname)) id = url.pathname.split("/")[2] || "";
    if (!id && /^\/shorts\//.test(url.pathname)) id = url.pathname.split("/")[2] || "";
    if (!id) return null;
    return { tipo: "youtube", id, thumb: "https://img.youtube.com/vi/" + id + "/hqdefault.jpg", host: "YouTube" };
  }
  return { tipo: "externo", host: nombreHost(host), url: crudo };
}

function TarjetaVideo({ video }: { video: Video }) {
  const { t, idioma } = usePagina();
  const titulo = campo(video, "titulo", idioma);
  const info = parseVideoEnlace(video.url);

  let medio = (
    <a className="video-externo" href={video.url} target="_blank" rel="noopener" aria-label={titulo || t("video")}>
      <span className="play" aria-hidden="true">▶</span>
      <span className="video-host">{t("videoAbrir")}</span>
    </a>
  );

  if (video.portada) {
    const destino = info?.tipo === "youtube"
      ? "https://www.youtube.com/watch?v=" + encodeURIComponent(info.id)
      : video.url;
    medio = (
      <a className="video-tap" href={destino} target="_blank" rel="noopener" aria-label={titulo || info?.host || t("video")}>
        <img src={"/" + video.portada.replace(/^\/+/, "")} alt="" loading="lazy" decoding="async" />
        <span className="play" aria-hidden="true">▶</span>
      </a>
    );
  } else if (info?.tipo === "youtube") {
    medio = (
      <a className="video-tap" href={"https://www.youtube.com/watch?v=" + encodeURIComponent(info.id)} target="_blank" rel="noopener" aria-label={titulo || info.host}>
        <img src={info.thumb} alt="" loading="lazy" decoding="async" />
        <span className="play" aria-hidden="true">▶</span>
      </a>
    );
  } else if (info?.tipo === "externo") {
    medio = (
      <a className="video-externo" href={info.url} target="_blank" rel="noopener" aria-label={titulo || info.host}>
        <span className="play" aria-hidden="true">▶</span>
        <span className="video-host">{t("videoAbrirEn").replace("{red}", info.host)}</span>
      </a>
    );
  }

  return (
    <article className="video">
      <div className={"shot" + (video.portada || info?.tipo === "youtube" ? " has-thumb" : " is-externo")}>
        {medio}
        <div className="video-pie">{titulo}</div>
      </div>
    </article>
  );
}

export function Videos() {
  const { t, sitio } = usePagina();
  const videos = sitio?.videos || [];
  const ref = useEntrada<HTMLDivElement>();
  if (!videos.length) return null;
  return (
    <section id="videos">
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div>
            <p className="kicker">{t("reco")}</p>
            <h2 className="display">{t("enVideo")}</h2>
          </div>
        </div>
        <div className="videos">
          {videos.map((video) => <TarjetaVideo key={video.id} video={video} />)}
        </div>
      </div>
    </section>
  );
}

function TarjetaViaje({ viaje, indice }: { viaje: Viaje; indice: number }) {
  const { idioma, abrirHoja, recargarSitio } = usePagina();
  const ref = useEntrada<HTMLElement>(Math.min(indice, 5) * 70);
  const cuando = rangoViaje(diaIso(viaje.fecha), viaje.fecha_fin ? diaIso(viaje.fecha_fin) : null, idioma);
  return (
    <article className="viaje revelar" ref={ref}>
      <div className="viaje-nombre">
        {viaje.pais ? <span className="viaje-bandera" style={{ backgroundImage: "url(\"" + urlBanderaPais(viaje.pais) + "\")" }} role="img" aria-label={nombrePais(viaje.pais, idioma)} title={nombrePais(viaje.pais, idioma)} /> : null}
        <h3 className="lugar-nombre">{viaje.ciudad}</h3>
      </div>
      {cuando ? <p className="nota">{cuando}</p> : null}
      <p>{campo(viaje, "detalle", idioma)}</p>
      <Lapiz clase="lapiz-viaje" onClick={() => abrirHoja({ tipo: "viaje", id: viaje.id, ciudad: viaje.ciudad || "", pais: viaje.pais || "", fecha: diaIso(viaje.fecha), fechaFin: diaIso(viaje.fecha_fin), detalleEs: viaje.detalle_es || "", detalleEn: viaje.detalle_en || "" })} />
      <Quitar pregunta={idioma === "en" ? "Are you sure you want to delete this trip?" : "¿Seguro que quieres borrar este viaje?"} url={"/api/viajes/" + viaje.id} alBorrar={recargarSitio} />
    </article>
  );
}

export function Viajes() {
  const { t, idioma, sitio, sesion, abrirHoja, visible } = usePagina();
  const viajes = sitio?.viajes || [];
  const ref = useEntrada<HTMLDivElement>();
  if (!visible("viajes")) return null;
  if (!viajes.length && !sesion.activa) return null;
  return (
    <section id="viajes">
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div>
            <p className="kicker">{t("viajesKicker")}</p>
            <h2 className="display">{t("viajesTitulo")}</h2>
          </div>
        </div>
        <div className="viaje-lista">
          {viajes.map((viaje, indice) => <TarjetaViaje key={viaje.id} viaje={viaje} indice={indice} />)}
          <Mas clase="room-mas viaje-mas solo-sesion revelar" etiqueta={idioma === "en" ? "Add a trip" : "Agregar viaje"} onClick={() => abrirHoja({ tipo: "viaje", id: 0, ciudad: "", pais: "", fecha: "", fechaFin: "", detalleEs: "", detalleEn: "" })} />
        </div>
        <Mover clave="viajes" />
      </div>
    </section>
  );
}

function resumenHorario(dias: { dia: string; abre: string; cierra: string; cerrado: boolean }[], nombres: Record<string, string>, en: boolean) {
  const abiertos = dias.filter((dia) => !dia.cerrado);
  if (!abiertos.length) return en ? "Closed" : "Cerrado";
  const mismo = abiertos.every((dia) => dia.abre === abiertos[0].abre && dia.cierra === abiertos[0].cierra);
  const indices = abiertos.map((dia) => DIAS.indexOf(dia.dia as typeof DIAS[number]));
  const seguido = indices.every((n, i) => i === 0 || n === indices[i - 1] + 1);
  const union = en ? " to " : " a ";
  const rango = !seguido || abiertos.length === 1
    ? abiertos.map((dia) => nombres[dia.dia]).join(", ")
    : nombres[abiertos[0].dia] + union + nombres[abiertos[abiertos.length - 1].dia];
  const horas = abiertos[0].abre + union + abiertos[0].cierra;
  return mismo ? rango + " · " + horas : (en ? "Hours vary by day" : "El horario cambia según el día");
}

type DiaForma = { dia: string; abre: string; cierra: string; cerrado: boolean };

function horaCorta(valor: string) {
  const coincide = String(valor || "").match(/^(\d{2}:\d{2})/);
  return coincide ? coincide[1] : "";
}

function EditorHorario({ dias, onClose }: { dias: DiaForma[]; onClose: () => void }) {
  const { idioma, t, recargarSitio, pedirSesion } = usePagina();
  const [filas, setFilas] = useState<DiaForma[]>(() => dias.map((dia) => ({
    dia: dia.dia,
    abre: horaCorta(dia.abre) || "10:00",
    cierra: horaCorta(dia.cierra) || "19:00",
    cerrado: Boolean(dia.cerrado)
  })));
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  function cambiar(dia: string, cambio: Partial<DiaForma>) {
    setFilas((actual) => actual.map((fila) => fila.dia === dia ? { ...fila, ...cambio } : fila));
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setGuardando(true);
    const res = await enviar("/api/horario", "PUT", {
      dias: filas.map((fila) => ({
        dia: fila.dia,
        abre: fila.cerrado ? "" : fila.abre,
        cierra: fila.cerrado ? "" : fila.cierra,
        cerrado: fila.cerrado
      }))
    });
    setGuardando(false);
    if (res.status === 401) { pedirSesion(); return; }
    if (!res.ok) {
      setError(idioma === "en" ? "Check the hours." : "Revisa las horas.");
      return;
    }
    await recargarSitio();
    onClose();
  }

  return (
    <form className="editor-inline horario-editor" onSubmit={guardar}>
      {filas.map((fila) => (
        <div className="fila-horario" key={fila.dia}>
          <strong>{t(fila.dia)}</strong>
          <label>
            {idioma === "en" ? "Opens" : "Abre"}
            <input type="time" value={fila.abre} disabled={fila.cerrado} required={!fila.cerrado} onChange={(event) => cambiar(fila.dia, { abre: event.target.value })} />
          </label>
          <label>
            {idioma === "en" ? "Closes" : "Cierra"}
            <input type="time" value={fila.cierra} disabled={fila.cerrado} required={!fila.cerrado} onChange={(event) => cambiar(fila.dia, { cierra: event.target.value })} />
          </label>
          <label className="fila-cerrado">
            <input type="checkbox" checked={fila.cerrado} onChange={(event) => cambiar(fila.dia, { cerrado: event.target.checked })} />
            {t("cerrado")}
          </label>
        </div>
      ))}
      {error ? <p className="nota">{error}</p> : null}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

export function Agenda() {
  const { t, idioma, sitio, abrirHoja } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const [editando, setEditando] = useState(false);
  const dias = sitio?.horario?.length ? sitio.horario : DIAS.map((dia) => ({ dia, abre: dia === "dom" ? "" : "10:00", cierra: dia === "dom" ? "" : "19:00", cerrado: dia === "dom" }));
  const nombres = Object.fromEntries(DIAS.map((dia) => [dia, t(dia)]));
  const texto = resumenHorario(dias, nombres, idioma === "en");

  return (
    <section id="proceso">
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div><h2 className="display">{t("proceso")}</h2></div>
        </div>
        <div className="agenda">
          <div className="panel">
            <p className="kicker">{t("horario")}</p>
            {editando ? <EditorHorario dias={dias} onClose={() => setEditando(false)} /> : (
              <>
                <h3 className="horario">{texto}</h3>
                <div className="week">
                  {dias.map((dia) => (
                    <div className={"day" + (dia.cerrado ? "" : " open")} key={dia.dia}>
                      <b>{t(dia.dia)}</b>
                      <span>{dia.cerrado ? t("cerrado") : dia.abre + "–" + dia.cierra}</span>
                    </div>
                  ))}
                  <button className="btn week-cita" type="button" onClick={() => abrirHoja({ tipo: "cita" })}>{t("pedirCita")}</button>
                </div>
              </>
            )}
            {editando ? null : <Lapiz clase="lapiz-bloque" onClick={() => setEditando(true)} />}
          </div>
        </div>
        <Mover clave="agenda" />
      </div>
    </section>
  );
}

const CAMPOS_PAGO = [
  { clave: "caminos", es: "Título", en: "Title", largo: false, max: 80 },
  { clave: "pagarDeposito", es: "Botón", en: "Button", largo: false, max: 40 }
] as const;

function EditorPago({ onClose }: { onClose: () => void }) {
  const { idioma, t, leerTexto, recargarSitio, pedirSesion } = usePagina();
  const [valores, setValores] = useState(() => ({
    es: Object.fromEntries(CAMPOS_PAGO.map((campo) => [campo.clave, leerTexto("es", campo.clave)])),
    en: Object.fromEntries(CAMPOS_PAGO.map((campo) => [campo.clave, leerTexto("en", campo.clave)]))
  }));
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  function cambiar(lang: "es" | "en", clave: string, valor: string) {
    setValores({ ...valores, [lang]: { ...valores[lang], [clave]: valor } });
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setGuardando(true);
    const res = await enviar("/api/textos", "PUT", { idiomas: valores });
    setGuardando(false);
    if (res.status === 401) { pedirSesion(); return; }
    if (!res.ok) return;
    await recargarSitio();
    onClose();
  }

  return (
    <form className="editor-inline" onSubmit={guardar}>
      <PestanasIdioma lang={langUi} onChange={setLangUi} />
      {CAMPOS_PAGO.map((campo) => (
        <label key={campo.clave + langUi}>
          {langUi === "es" ? campo.es : campo.en}
          {campo.largo
            ? <textarea required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />
            : <input required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />}
        </label>
      ))}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

export function Pago() {
  const { t, visible, abrirHoja } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const [editando, setEditando] = useState(false);
  if (!visible("pago")) return null;

  return (
    <section id="pago">
      <div className="wrap">
        <div className="cta pago-cta revelar" ref={ref}>
          <div>
            <h2 className="display">{t("caminos")}</h2>
            {editando ? <EditorPago onClose={() => setEditando(false)} /> : null}
          </div>
          <button className="btn" type="button" onClick={() => abrirHoja({ tipo: "pago" })}>{t("pagarDeposito")}</button>
          {editando ? null : <Lapiz clase="lapiz-bloque" onClick={() => setEditando(true)} />}
        </div>
        <Mover clave="pago" />
      </div>
    </section>
  );
}

function Sala({ item, indice, lista, ordenable = false, onReorder }: {
  item: FotoEstudio;
  indice: number;
  lista: FotoEstudio[];
  ordenable?: boolean;
  onReorder?: (fromId: number, toId: number) => void;
}) {
  const { idioma, t, abrirHoja, recargarSitio } = usePagina();
  const ref = useEntrada<HTMLElement>(Math.min(indice, 5) * 70);
  const titulo = campo(item, "titulo", idioma);
  const arrastre = useRef(false);
  const [puedeAmpliar, setPuedeAmpliar] = useState(() => typeof window !== "undefined" && !window.matchMedia("(max-width: 980px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 980px)");
    function sync() { setPuedeAmpliar(!mq.matches); }
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function ampliar() {
    if (arrastre.current) { arrastre.current = false; return; }
    if (!item.foto || !puedeAmpliar) return;
    const fotos = lista.filter((foto) => foto.foto).map((foto) => ({
      src: foto.foto,
      alt: campo(foto, "titulo", idioma) || t("verGrande")
    }));
    const puesto = Math.max(0, fotos.findIndex((foto) => foto.src === item.foto));
    abrirHoja({ tipo: "ampliar", fotos, indice: puesto });
  }
  return (
    <article
      className={"room revelar" + (ordenable ? " is-sortable" : "")}
      ref={ref}
      draggable={ordenable}
      onDragStart={(event) => {
        if (!ordenable) return;
        arrastre.current = true;
        event.dataTransfer.setData("text/estudio-id", String(item.id));
        event.dataTransfer.effectAllowed = "move";
        event.currentTarget.classList.add("is-dragging");
      }}
      onDragEnd={(event) => {
        event.currentTarget.classList.remove("is-dragging");
        window.setTimeout(() => { arrastre.current = false; }, 0);
      }}
      onDragOver={(event) => {
        if (!ordenable || !onReorder) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        event.currentTarget.classList.add("is-drop-target");
      }}
      onDragLeave={(event) => { event.currentTarget.classList.remove("is-drop-target"); }}
      onDrop={(event) => {
        if (!ordenable || !onReorder) return;
        event.preventDefault();
        event.currentTarget.classList.remove("is-drop-target");
        const fromId = Number(event.dataTransfer.getData("text/estudio-id"));
        if (fromId && fromId !== item.id) onReorder(fromId, item.id);
      }}
    >
      <div className="shot">
        {item.foto ? (
          puedeAmpliar ? (
            <button type="button" className="shot-ver" aria-label={titulo || t("verGrande")} onClick={ampliar}>
              <img src={item.foto} alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          ) : (
            <img src={item.foto} alt="" loading="lazy" decoding="async" draggable={false} />
          )
        ) : null}
      </div>
      {titulo ? <div><h3>{titulo}</h3></div> : null}
      <Lapiz clase="lapiz-estudio" onClick={() => {
        if (arrastre.current) { arrastre.current = false; return; }
        abrirHoja({ tipo: "estudio", id: item.id, tituloEs: item.titulo_es || "", tituloEn: item.titulo_en || "", detalleEs: item.detalle_es || "", detalleEn: item.detalle_en || "" });
      }} />
      <Quitar pregunta={idioma === "en" ? "Are you sure you want to delete this photo?" : "¿Seguro que quieres borrar esta foto?"} url={"/api/estudio/" + item.id} alBorrar={recargarSitio} />
    </article>
  );
}

export function Estudio() {
  const { t, idioma, sitio, abrirHoja, sesion, recargarSitio, pedirSesion } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const roomsRef = useRef<HTMLDivElement>(null);
  const [localFotos, setLocalFotos] = useState<FotoEstudio[] | null>(null);
  const [puedeAtras, setPuedeAtras] = useState(false);
  const [puedeSigue, setPuedeSigue] = useState(false);
  const fotosSitio = sitio?.estudio || [];
  const fotos = localFotos || fotosSitio;
  const ordenable = Boolean(sesion.activa);

  useEffect(() => { setLocalFotos(null); }, [sitio?.estudio]);

  function syncFlechas() {
    const el = roomsRef.current;
    if (!el) {
      setPuedeAtras(false);
      setPuedeSigue(false);
      return;
    }
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setPuedeAtras(el.scrollLeft > 4);
    setPuedeSigue(el.scrollLeft < max - 4);
  }

  useEffect(() => {
    const el = roomsRef.current;
    if (!el) return;
    syncFlechas();
    const onScroll = () => syncFlechas();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [fotos]);

  function irEstudio(delta: 1 | -1) {
    const el = roomsRef.current;
    if (!el) return;
    el.scrollBy({ left: delta * el.clientWidth, behavior: "smooth" });
  }

  async function reordenar(fromId: number, toId: number) {
    if (!ordenable) return;
    const lista = (localFotos || fotosSitio).slice();
    const from = lista.findIndex((item) => item.id === fromId);
    const to = lista.findIndex((item) => item.id === toId);
    if (from < 0 || to < 0 || from === to) return;
    const [movido] = lista.splice(from, 1);
    lista.splice(to, 0, movido);
    setLocalFotos(lista);
    const res = await enviar("/api/estudio/orden", "PUT", { ids: lista.map((item) => item.id) });
    if (res.status === 401) { pedirSesion(); setLocalFotos(null); return; }
    if (!res.ok) { setLocalFotos(null); return; }
    await recargarSitio();
  }

  return (
    <section id="estudio">
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div>
            <p className="kicker">{t("elLugar")}</p>
            <h2 className="display">{t("estudio")}</h2>
          </div>
        </div>
        <div className="estudio-carril">
          <button type="button" className="galeria-paso galeria-atras estudio-atras" aria-label={t("anterior")} hidden={!puedeAtras} onClick={() => irEstudio(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="rooms" id="rooms" ref={roomsRef}>
            {fotos.length ? fotos.map((item, indice) => (
              <Sala key={item.id} item={item} indice={indice} lista={fotos} ordenable={ordenable} onReorder={reordenar} />
            )) : (
              <>
                <article className="room"><div className="shot" /><div><h3>{t("estaciones")}</h3></div></article>
                <article className="room"><div className="shot" /><div><h3>{t("recepcion")}</h3></div></article>
                <article className="room"><div className="shot" /><div><h3>{t("detalle")}</h3></div></article>
              </>
            )}
            <Mas clase="room-mas solo-sesion revelar" etiqueta={idioma === "en" ? "Add a photo" : "Agregar foto"} onClick={() => abrirHoja({ tipo: "estudio", id: 0, tituloEs: "", tituloEn: "", detalleEs: "", detalleEn: "" })} />
          </div>
          <button type="button" className="galeria-paso galeria-sigue estudio-sigue" aria-label={t("siguiente")} hidden={!puedeSigue} onClick={() => irEstudio(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <Mover clave="estudio" />
      </div>
    </section>
  );
}

const CAMPOS_DIRECCION = [
  { clave: "lugarDireccion", es: "Dirección", en: "Address", largo: false, max: 120 }
] as const;

function EditorDireccion({ onClose }: { onClose: () => void }) {
  const { idioma, t, leerTexto, recargarSitio, pedirSesion } = usePagina();
  const [valores, setValores] = useState(() => ({
    es: Object.fromEntries(CAMPOS_DIRECCION.map((campo) => [campo.clave, leerTexto("es", campo.clave)])),
    en: Object.fromEntries(CAMPOS_DIRECCION.map((campo) => [campo.clave, leerTexto("en", campo.clave)]))
  }));
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  function cambiar(lang: "es" | "en", clave: string, valor: string) {
    setValores({ ...valores, [lang]: { ...valores[lang], [clave]: valor } });
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setGuardando(true);
    const res = await enviar("/api/textos", "PUT", { idiomas: valores });
    setGuardando(false);
    if (res.status === 401) { pedirSesion(); return; }
    if (!res.ok) return;
    await recargarSitio();
    onClose();
  }

  return (
    <form className="editor-inline" onSubmit={guardar}>
      <PestanasIdioma lang={langUi} onChange={setLangUi} />
      {CAMPOS_DIRECCION.map((campo) => (
        <label key={campo.clave + langUi}>
          {langUi === "es" ? campo.es : campo.en}
          <input required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />
        </label>
      ))}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

export function Resenas() {
  const { t, idioma } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const [editando, setEditando] = useState(false);
  const hl = idioma === "en" ? "en" : "es";
  const embedSrc = MAPS_EMBED + "&hl=" + hl;
  return (
    <section id="resenas">
      <div className="wrap">
        <div className="resenas-google revelar" ref={ref}>
          <div className="resenas-google-marco is-chico">
            <iframe
              title={t("mapaTitulo")}
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="resenas-google-meta">
            <p className="resenas-google-nota">{t("lugarDireccion")}</p>
            <p className="resenas-google-stars" aria-label="5">
              <span aria-hidden="true">★★★★★</span>
            </p>
            <a className="resenas-google-link" href={MAPS_CORTO} target="_blank" rel="noopener">
              {t("resenasGoogleBtn")}
            </a>
            {editando ? <EditorDireccion onClose={() => setEditando(false)} /> : null}
            {editando ? null : <Lapiz clase="lapiz-bloque" onClick={() => setEditando(true)} />}
          </div>
        </div>
        <Mover clave="resenas" />
      </div>
    </section>
  );
}

const CAMPOS_CONTACTO = [
  { clave: "contactoTelefono", es: "Teléfono", en: "Phone", max: 40 },
  { clave: "contactoInstagram", es: "Usuario de Instagram", en: "Instagram username", max: 40 },
  { clave: "contactoTikTok", es: "Usuario de TikTok", en: "TikTok username", max: 40 },
  { clave: "contactoWhatsApp", es: "Número de WhatsApp", en: "WhatsApp number", max: 40 }
] as const;

function EditorContacto({ onClose }: { onClose: () => void }) {
  const { idioma, t, leerTexto, recargarSitio, pedirSesion } = usePagina();
  const [valores, setValores] = useState(() => ({
    es: Object.fromEntries(CAMPOS_CONTACTO.map((campo) => [campo.clave, leerTexto("es", campo.clave)])),
    en: Object.fromEntries(CAMPOS_CONTACTO.map((campo) => [campo.clave, leerTexto("en", campo.clave)]))
  }));
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  function cambiar(lang: "es" | "en", clave: string, valor: string) {
    setValores((actual) => ({ ...actual, [lang]: { ...actual[lang], [clave]: valor } }));
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setGuardando(true);
    try {
      const res = await enviar("/api/textos", "PUT", { idiomas: valores });
      if (res.status === 401) { pedirSesion(); return; }
      if (!res.ok) {
        setError(idioma === "en" ? "Contact details could not be saved. Please try again." : "No se pudieron guardar los datos de contacto. Inténtalo de nuevo.");
        return;
      }
      await recargarSitio();
      onClose();
    } catch {
      setError(idioma === "en" ? "Contact details could not be saved. Check your connection and try again." : "No se pudieron guardar los datos de contacto. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form className="editor-inline contacto-editor" onSubmit={guardar}>
      <PestanasIdioma lang={langUi} onChange={setLangUi} />
      {CAMPOS_CONTACTO.map((campo) => (
        <label key={campo.clave + langUi}>
          {langUi === "es" ? campo.es : campo.en}
          <input required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />
        </label>
      ))}
      {error ? <p className="nota" role="alert">{error}</p> : null}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose} disabled={guardando}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

function nombreUsuarioSocial(valor: string) {
  return String(valor || "").replace(/^@/, "").replace(/[^a-zA-Z0-9._]/g, "");
}

function soloDigitos(valor: string) {
  return String(valor || "").replace(/\D/g, "");
}

export function Contacto() {
  const { t, sesion } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const [editando, setEditando] = useState(false);
  const telefono = t("contactoTelefono");
  const tel = soloDigitos(telefono);
  const instagram = nombreUsuarioSocial(t("contactoInstagram"));
  const tiktok = nombreUsuarioSocial(t("contactoTikTok"));
  const whatsapp = soloDigitos(t("contactoWhatsApp"));
  return (
    <section id="contacto">
      <div className="wrap">
        <div className="contact revelar" ref={ref}>
          <div>
            <p className="kicker">{t("contacto")}</p>
            <a className="contacto-tel" href={tel ? `tel:${tel}` : undefined}>{telefono}</a>
            <ul className="socials">
              <li><a href={instagram ? `https://www.instagram.com/${instagram}/` : undefined} target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" /></svg></a></li>
              <li><a href={tiktok ? `https://www.tiktok.com/@${tiktok}` : undefined} target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14.2 3.2c.4 2.5 1.8 4.2 4.1 4.6v2.6c-1.4 0-2.7-.4-4-1.2v6.5a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.7a3 3 0 1 0 2.1 2.9V3.2h2.6z" /></svg></a></li>
              <li><a href={whatsapp ? `https://wa.me/${whatsapp}` : undefined} target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.2A8.7 8.7 0 0 0 4.6 16.3L3.6 20.4l4.2-1a8.7 8.7 0 1 0 4.2-16.2zm4.9 12.3c-.2.6-1.2 1.1-1.7 1.1-.4.1-.9.2-2.9-.6-2.4-.9-3.9-3.3-4-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.1 2.3 1.3.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.8c.2.1.4.2.4.4.1.1 0 .7-.2 1.3z" /></svg></a></li>
            </ul>
            {editando ? <EditorContacto onClose={() => setEditando(false)} /> : null}
          </div>
          {sesion?.activa && !editando ? <Lapiz clase="lapiz-contacto" onClick={() => setEditando(true)} /> : null}
        </div>
        <Mover clave="contacto" />
      </div>
    </section>
  );
}

const FAQ_INFO = [
  ["infoAftercareTitulo", ["infoAftercare1", "infoAftercare2", "infoAftercare3", "infoAftercare4"]],
  ["infoDepositoTitulo", ["infoDeposito1", "infoDeposito2"]],
  ["infoCancelacionTitulo", ["infoCancelacion1", "infoCancelacion2"]],
  ["infoEdadTitulo", ["infoEdad1", "infoEdad2"]]
] as const;

const CAMPOS_INFO = [
  { clave: "infoKicker", es: "Antetítulo", en: "Kicker", largo: false, max: 60 },
  { clave: "infoTitulo", es: "Título", en: "Title", largo: false, max: 80 },
  { clave: "infoIntro", es: "Introducción", en: "Introduction", largo: true, max: 280 },
  { clave: "infoAftercareTitulo", es: "Cuidados · título", en: "Aftercare · title", largo: false, max: 80 },
  { clave: "infoAftercare1", es: "Cuidados · 1", en: "Aftercare · 1", largo: true, max: 280 },
  { clave: "infoAftercare2", es: "Cuidados · 2", en: "Aftercare · 2", largo: true, max: 280 },
  { clave: "infoAftercare3", es: "Cuidados · 3", en: "Aftercare · 3", largo: true, max: 280 },
  { clave: "infoAftercare4", es: "Cuidados · 4", en: "Aftercare · 4", largo: true, max: 280 },
  { clave: "infoDepositoTitulo", es: "Depósito · título", en: "Deposit · title", largo: false, max: 80 },
  { clave: "infoDeposito1", es: "Depósito · 1", en: "Deposit · 1", largo: true, max: 320 },
  { clave: "infoDeposito2", es: "Depósito · 2", en: "Deposit · 2", largo: true, max: 280 },
  { clave: "infoCancelacionTitulo", es: "Cancelación · título", en: "Cancellation · title", largo: false, max: 80 },
  { clave: "infoCancelacion1", es: "Cancelación · 1", en: "Cancellation · 1", largo: true, max: 280 },
  { clave: "infoCancelacion2", es: "Cancelación · 2", en: "Cancellation · 2", largo: true, max: 280 },
  { clave: "infoEdadTitulo", es: "Edad · título", en: "Age · title", largo: false, max: 80 },
  { clave: "infoEdad1", es: "Edad · 1", en: "Age · 1", largo: true, max: 240 },
  { clave: "infoEdad2", es: "Edad · 2", en: "Age · 2", largo: true, max: 240 }
] as const;

function EditorInfo({ onClose }: { onClose: () => void }) {
  const { idioma, t, leerTexto, recargarSitio, pedirSesion } = usePagina();
  const [valores, setValores] = useState(() => ({
    es: Object.fromEntries(CAMPOS_INFO.map((campo) => [campo.clave, leerTexto("es", campo.clave)])),
    en: Object.fromEntries(CAMPOS_INFO.map((campo) => [campo.clave, leerTexto("en", campo.clave)]))
  }));
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  function cambiar(lang: "es" | "en", clave: string, valor: string) {
    setValores({ ...valores, [lang]: { ...valores[lang], [clave]: valor } });
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setGuardando(true);
    const res = await enviar("/api/textos", "PUT", { idiomas: valores });
    setGuardando(false);
    if (res.status === 401) { pedirSesion(); return; }
    if (!res.ok) return;
    await recargarSitio();
    onClose();
  }

  return (
    <form className="editor-inline info-editor" onSubmit={guardar}>
      <PestanasIdioma lang={langUi} onChange={setLangUi} />
      {CAMPOS_INFO.map((campo) => (
        <label key={campo.clave + langUi}>
          {langUi === "es" ? campo.es : campo.en}
          {campo.largo
            ? <textarea required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />
            : <input required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />}
        </label>
      ))}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

export function Info() {
  const { t, idioma, visible } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const [editando, setEditando] = useState(false);
  if (!visible("info")) return null;
  return (
    <section id="info">
      <div className="wrap">
        <div className="info-caja revelar" ref={ref}>
          {editando ? <EditorInfo onClose={() => setEditando(false)} /> : (
            <>
              <div className="sec-head">
                <div>
                  <p className="kicker">{t("infoKicker")}</p>
                  <h2 className="display">{t("infoTitulo")}</h2>
                  <p>{t("infoIntro")}</p>
                </div>
              </div>
              <div className="info-faq">
                {FAQ_INFO.map(([titulo, textosClave]) => (
                  <details className="info-item" key={titulo}>
                    <summary>{t(titulo)}</summary>
                    <div className="info-cuerpo">
                      {textosClave.map((clave) => <p key={clave}>{t(clave)}</p>)}
                    </div>
                  </details>
                ))}
              </div>
            </>
          )}
          {editando ? null : <Lapiz clase="lapiz-bloque" onClick={() => setEditando(true)} />}
          <OcultarBloque
            clave="info"
            pregunta={idioma === "en" ? "Hide the aftercare & policies section from the page?" : "¿Quitar de la página la sección de cuidados y políticas?"}
          />
        </div>
        <Mover clave="info" />
      </div>
    </section>
  );
}

export function ApartadoVista({ apartado }: { apartado: Apartado }) {
  const { idioma } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const titulo = campo(apartado, "titulo", idioma);
  const texto = campo(apartado, "texto", idioma);
  if (!apartado.visible) return null;
  return (
    <section id={"apartado-" + apartado.id}>
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div>
            <h2 className="display">{titulo}</h2>
            {texto ? <p>{texto}</p> : null}
          </div>
        </div>
        {apartado.fotos?.length ? (
          <div className="grid galeria-apartado">
            {apartado.fotos.map((foto) => {
              const nombre = campo(foto, "titulo", idioma);
              const detalle = campo(foto, "detalle", idioma);
              return (
                <article className="card revelar" key={foto.id}>
                  <div className="art"><img src={foto.foto} alt={nombre || titulo} loading="lazy" decoding="async" /></div>
                  {(nombre || detalle) ? <div>{nombre ? <h3 className="nombre-pieza">{nombre}</h3> : null}{detalle ? <p>{detalle}</p> : null}</div> : null}
                </article>
              );
            })}
          </div>
        ) : null}
        <Mover clave={"s-" + apartado.id} />
      </div>
    </section>
  );
}
