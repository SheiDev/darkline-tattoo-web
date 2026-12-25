import { useEffect, useRef, useState, type TouchEvent } from "react";
import { campo, enviar, leerJson } from "../api";
import { usePagina } from "../pagina";
import { Lapiz, Mas, Mover, PestanasIdioma, Pieza, Quitar, simboloValido, useEntrada, type IdiomaUi } from "../ui";
import { PAGE_SIZE, type Artista, type ListaTrabajos, type Trabajo } from "../tipos";

function aplicarArtista(slug: string, setArtista: (artista: string) => void, setFiltro: (filtro: "todos") => void) {
  setArtista(slug);
  setFiltro("todos");
}

function verDeArtista(slug: string, setArtista: (artista: string) => void, setFiltro: (filtro: "todos") => void) {
  aplicarArtista(slug, setArtista, setFiltro);
  document.getElementById("trabajos")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function FiltroArtistas() {
  const { t, artista, artistas, setArtista, setFiltro } = usePagina();
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const elegido = artistas.find((item) => item.slug === artista);

  useEffect(() => {
    if (!abierto) return;
    function fuera(event: MouseEvent) {
      if (!caja.current?.contains(event.target as Node)) setAbierto(false);
    }
    function tecla(event: KeyboardEvent) {
      if (event.key === "Escape") setAbierto(false);
    }
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  return (
    <div className={"filtro-desplegable" + (abierto ? " is-open" : "")} ref={caja}>
      <button className="chip" type="button" aria-expanded={abierto} aria-pressed={Boolean(artista)} onClick={() => setAbierto((valor) => !valor)}>
        <span>{elegido ? elegido.nombre : t("artistas")}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </button>
      {abierto ? (
        <div className="filtro-lista" role="listbox" aria-label={t("artistas")}>
          <button type="button" role="option" aria-selected={!artista} onClick={() => { setAbierto(false); aplicarArtista("", setArtista, setFiltro); }}>{t("todosArtistas")}</button>
          {artistas.map((item) => (
            <button key={item.id} type="button" role="option" aria-selected={artista === item.slug} onClick={() => { setAbierto(false); aplicarArtista(item.slug, setArtista, setFiltro); }}>{item.nombre}</button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function TarjetaTrabajo({ item, indice, quieto = false, ordenable = false, listaAmpliar, onReorder }: {
  item: Trabajo;
  indice: number;
  quieto?: boolean;
  ordenable?: boolean;
  listaAmpliar: Trabajo[];
  onReorder?: (fromId: number, toId: number) => void;
}) {
  const { idioma, t, abrirHoja, recargarTrabajos, recargarArtistas, setArtista, setFiltro } = usePagina();
  const ref = useEntrada<HTMLElement>(Math.min(indice, 5) * 70);
  const titulo = campo(item, "titulo", idioma);
  const autor = (item.artista_nombre || "").trim();
  const arrastre = useRef(false);
  function ampliar() {
    if (arrastre.current) { arrastre.current = false; return; }
    if (!item.foto) return;
    const conFoto = listaAmpliar.filter((pieza) => pieza.foto);
    const fotos = conFoto.map((pieza) => ({
      src: pieza.foto,
      alt: campo(pieza, "titulo", idioma) || t("verGrande")
    }));
    const puesto = Math.max(0, conFoto.findIndex((pieza) => pieza.id === item.id));
    abrirHoja({ tipo: "ampliar", fotos, indice: puesto });
  }
  return (
    <article
      className={"card revelar" + (quieto ? " entro" : "") + (ordenable ? " is-sortable" : "")}
      ref={ref}
      draggable={ordenable}
      onDragStart={(event) => {
        if (!ordenable) return;
        arrastre.current = true;
        event.dataTransfer.setData("text/trabajo-id", String(item.id));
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
        const fromId = Number(event.dataTransfer.getData("text/trabajo-id"));
        if (fromId && fromId !== item.id) onReorder(fromId, item.id);
      }}
    >
      <div className="art">
        {item.foto
          ? <button type="button" className="art-ver" aria-label={titulo || autor || t("verGrande")} onClick={ampliar}><img src={item.foto} alt="" loading="lazy" decoding="async" draggable={false} /></button>
          : simboloValido(item.simbolo) ? <Pieza id={item.simbolo} /> : null}
      </div>
      {autor ? (
        <div>
          <p className="autor">
            {item.artista_slug
              ? <button type="button" onClick={() => verDeArtista(item.artista_slug || "", setArtista, setFiltro)}>{t("porArtista")} {autor}</button>
              : <span>{t("porArtista")} {autor}</span>}
          </p>
        </div>
      ) : null}
      <Lapiz clase="lapiz-trabajo" onClick={() => abrirHoja({ tipo: "tatuaje", trabajoId: item.id, artistaId: item.artista_id ?? null, filtro: "reciente", de: "", tituloEs: item.titulo_es || "", tituloEn: item.titulo_en || "", detalleEs: item.detalle_es || "", detalleEn: item.detalle_en || "" })} />
      <Quitar pregunta={idioma === "en" ? "Are you sure you want to delete this photo?" : "¿Seguro que quieres borrar esta foto?"} url={"/api/trabajos/" + item.id} alBorrar={() => { recargarTrabajos(); recargarArtistas(); }} />
    </article>
  );
}

export function Trabajos() {
  const { t, idioma, trabajos, filtro, artista, artistas, setPaginaTrabajos, abrirHoja, sesion, recargarTrabajos, pedirSesion } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  const total = trabajos.total || 0;
  const limit = trabajos.limit || PAGE_SIZE;
  const current = trabajos.page || 1;
  const pages = Math.max(1, Math.ceil(total / limit));
  const alFinal = current >= pages;
  const elegido = artistas.find((item) => item.slug === artista);
  const [reel, setReel] = useState<{ dir: 1 | -1; salida: Trabajo[]; pagina: number } | null>(null);
  const [moviendo, setMoviendo] = useState(false);
  const [quieto, setQuieto] = useState(false);
  const [localItems, setLocalItems] = useState<Trabajo[] | null>(null);
  const [listaAmpliar, setListaAmpliar] = useState<Trabajo[]>([]);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const rodando = Boolean(reel && trabajos.page === reel.pagina);
  const items = localItems || trabajos.items;
  const ordenable = Boolean(sesion.activa);

  useEffect(() => { setLocalItems(null); }, [trabajos.page, trabajos.items, filtro, artista]);

  useEffect(() => {
    let cancelado = false;
    async function cargarAmpliar() {
      const marca = filtro === "todos" ? "" : filtro;
      const url = "/api/trabajos?page=1&limit=1000&artista=" + encodeURIComponent(artista) + "&estilo=&filtro=" + encodeURIComponent(marca) + "&lang=" + idioma;
      const data = await leerJson<ListaTrabajos>(url);
      if (!cancelado) setListaAmpliar(data?.items || []);
    }
    void cargarAmpliar();
    return () => { cancelado = true; };
  }, [filtro, artista, idioma, trabajos.total, trabajos.items]);

  async function reordenar(fromId: number, toId: number) {
    if (!ordenable) return;
    const lista = (localItems || trabajos.items).slice();
    const from = lista.findIndex((item) => item.id === fromId);
    const to = lista.findIndex((item) => item.id === toId);
    if (from < 0 || to < 0 || from === to) return;
    const [movido] = lista.splice(from, 1);
    lista.splice(to, 0, movido);
    setLocalItems(lista);
    const res = await enviar("/api/trabajos/orden", "PUT", { ids: lista.map((item) => item.id) });
    if (res.status === 401) { pedirSesion(); setLocalItems(null); return; }
    if (!res.ok) { setLocalItems(null); return; }
    await recargarTrabajos();
  }

  useEffect(() => {
    if (!reel || trabajos.page !== reel.pagina) return;
    let cancelado = false;
    const marco = requestAnimationFrame(() => {
      requestAnimationFrame(() => { if (!cancelado) setMoviendo(true); });
    });
    const fin = window.setTimeout(() => {
      if (cancelado) return;
      setQuieto(true);
      setReel(null);
      setMoviendo(false);
    }, 580);
    return () => {
      cancelado = true;
      cancelAnimationFrame(marco);
      window.clearTimeout(fin);
    };
  }, [reel, trabajos.page]);

  function ir(delta: 1 | -1) {
    if (reel) return;
    const destino = current + delta;
    if (destino < 1 || destino > pages) return;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducido) setReel({ dir: delta, salida: trabajos.items.slice(), pagina: destino });
    else setQuieto(true);
    setPaginaTrabajos(destino);
  }

  function alTocarInicio(event: TouchEvent<HTMLDivElement>) {
    if (ordenable || reel) return;
    const t = event.changedTouches[0];
    if (!t) return;
    toque.current = { x: t.clientX, y: t.clientY };
  }

  function alTocarFin(event: TouchEvent<HTMLDivElement>) {
    const inicio = toque.current;
    toque.current = null;
    if (!inicio || ordenable || reel) return;
    const t = event.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - inicio.x;
    const dy = t.clientY - inicio.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    ir(dx < 0 ? 1 : -1);
  }

  function fila(lista: Trabajo[], conMas: boolean, fijo: boolean) {
    return (
      <div className="grid">
        {lista.length === 0 && artista ? <p className="nota vacio-trabajos">{t("sinPiezasArtista")}</p> : null}
        {lista.map((item, indice) => (
          <TarjetaTrabajo
            key={item.id}
            item={item}
            indice={indice}
            quieto={fijo}
            ordenable={ordenable && !rodando}
            listaAmpliar={listaAmpliar}
            onReorder={reordenar}
          />
        ))}
        {conMas ? <Mas clase="room-mas solo-sesion revelar" etiqueta={idioma === "en" ? "Add a photo" : "Agregar foto"} onClick={() => abrirHoja({ tipo: "tatuaje", trabajoId: 0, artistaId: elegido ? elegido.id : null, filtro: filtro === "curado" ? "curado" : "reciente", de: elegido ? t("tatuajeDe") + " " + elegido.nombre : (filtro === "curado" ? t("curados") : t("recientes")), tituloEs: "", tituloEn: "", detalleEs: "", detalleEn: "" })} /> : null}
      </div>
    );
  }

  const desplazamiento = !rodando ? undefined : reel && reel.dir > 0
    ? (moviendo ? "translateX(-100%)" : "translateX(0)")
    : (moviendo ? "translateX(0)" : "translateX(-100%)");

  return (
    <section id="trabajos">
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div>
            <p className="kicker">{t("portafolio")}</p>
            <h2 className="display">{t("trabajos")}</h2>
          </div>
          <div className="filters" role="group" aria-label={t("filtrarTrabajos")}>
            <FiltroArtistas />
          </div>
        </div>
        <div className="galeria-carril">
          <button type="button" className="galeria-paso galeria-atras" aria-label={t("anterior")} hidden={current <= 1} onClick={() => ir(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div
            className="galeria-ventana"
            id="gallery"
            onTouchStart={alTocarInicio}
            onTouchEnd={alTocarFin}
            onTouchCancel={() => { toque.current = null; }}
          >
            {rodando && reel ? (
              <div className={"galeria-pista" + (moviendo ? " va" : "")} style={{ transform: desplazamiento }}>
                {reel.dir > 0 ? fila(reel.salida, false, true) : fila(items, alFinal, true)}
                {reel.dir > 0 ? fila(items, alFinal, true) : fila(reel.salida, false, true)}
              </div>
            ) : fila(items, alFinal, quieto)}
          </div>
          <button type="button" className="galeria-paso galeria-sigue" aria-label={t("siguiente")} hidden={current >= pages} onClick={() => ir(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <Mover clave="trabajos" />
      </div>
    </section>
  );
}

function ArtistaCard({ artist }: { artist: Artista }) {
  const { idioma, t, recargarArtistas, recargarTrabajos, setArtista, setFiltro, artista } = usePagina();
  const ref = useEntrada<HTMLElement>();
  const bioRef = useRef<HTMLParagraphElement>(null);
  const [editando, setEditando] = useState(false);
  const [bioAbierta, setBioAbierta] = useState(false);
  const [bioLarga, setBioLarga] = useState(false);
  const estilo = campo(artist, "estilo", idioma);
  const bio = campo(artist, "bio", idioma).trim();
  const [nombre, setNombre] = useState(artist.nombre || "");
  const [estiloEs, setEstiloEs] = useState(artist.estilo_es || "");
  const [estiloEn, setEstiloEn] = useState(artist.estilo_en || "");
  const [bioEs, setBioEs] = useState(artist.bio_es || "");
  const [bioEn, setBioEn] = useState(artist.bio_en || "");
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  useEffect(() => {
    setNombre(artist.nombre || "");
    setEstiloEs(artist.estilo_es || "");
    setEstiloEn(artist.estilo_en || "");
    setBioEs(artist.bio_es || "");
    setBioEn(artist.bio_en || "");
    setBioAbierta(false);
  }, [artist.id, artist.nombre, artist.estilo_es, artist.estilo_en, artist.bio_es, artist.bio_en, idioma]);

  useEffect(() => {
    function medir() {
      const el = bioRef.current;
      if (!el || !bio) {
        setBioLarga(false);
        return;
      }
      if (window.matchMedia("(max-width: 980px)").matches) {
        if (bioAbierta) {
          el.classList.remove("is-open");
          const truncada = el.scrollHeight > el.clientHeight + 1;
          el.classList.add("is-open");
          setBioLarga(truncada);
          return;
        }
        setBioLarga(el.scrollHeight > el.clientHeight + 1);
        return;
      }
      setBioLarga(false);
      setBioAbierta(false);
    }
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [bio, bioAbierta]);

  async function guardar(event: React.FormEvent) {
    event.preventDefault();
    const res = await enviar("/api/artistas/" + artist.id, "PUT", { nombre, estilo_es: estiloEs, estilo_en: estiloEn, bio_es: bioEs, bio_en: bioEn });
    if (!res.ok) return;
    setEditando(false);
    await recargarArtistas();
  }

  return (
    <article className="artist revelar" ref={ref}>
      <img className={artist.foto ? "retrato" : "retrato vacio"} width={168} height={298} src={artist.foto ? artist.foto + (artist.slug === "rafael" ? "?v=9" : artist.slug === "dariz" ? "?v=9" : "") : undefined} alt={artist.nombre || ""} loading="lazy" decoding="async" />
      <a className="ver-trabajos" href="#trabajos" onClick={(event) => { event.preventDefault(); verDeArtista(artist.slug, setArtista, setFiltro); }}>{t("verTodosTrabajos")}</a>
      <div className="artist-copy">
        <span className="idx">{estilo}</span>
        <h3>{artist.nombre}</h3>
        {bio ? (
          <div className="artist-bio-wrap">
            <p ref={bioRef} className={"artist-bio" + (bioAbierta ? " is-open" : "")}>{bio}</p>
            <button
              type="button"
              className={"artist-bio-toggle" + (bioAbierta ? " is-open" : "")}
              aria-expanded={bioAbierta}
              aria-label={bioAbierta ? t("bioArtistaMenos") : t("bioArtistaMas")}
              hidden={!bioLarga && !bioAbierta}
              onClick={() => setBioAbierta((v) => !v)}
            >
              <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </div>
        ) : null}
        {editando ? (
          <form className="editor-inline" onSubmit={guardar}>
            <label>{idioma === "en" ? "Name" : "Nombre"}<input required maxLength={80} value={nombre} onChange={(event) => setNombre(event.target.value)} /></label>
            <PestanasIdioma lang={langUi} onChange={setLangUi} />
            {langUi === "es" ? (
              <>
                <label>Estilo<input maxLength={160} value={estiloEs} onChange={(event) => setEstiloEs(event.target.value)} /></label>
                <label>Descripción<textarea maxLength={2000} value={bioEs} onChange={(event) => setBioEs(event.target.value)} /></label>
              </>
            ) : (
              <>
                <label>Style<input maxLength={160} value={estiloEn} onChange={(event) => setEstiloEn(event.target.value)} /></label>
                <label>Description<textarea maxLength={2000} value={bioEn} onChange={(event) => setBioEn(event.target.value)} /></label>
              </>
            )}
            <div className="acciones">
              <button className="btn" type="submit">{idioma === "en" ? "Save" : "Guardar"}</button>
              <button className="btn sec" type="button" onClick={() => setEditando(false)}>{t("cancelar")}</button>
            </div>
          </form>
        ) : null}
      </div>
      <Lapiz clase="lapiz-bloque" onClick={() => setEditando(true)} />
      <Quitar
        pregunta={idioma === "en" ? "Are you sure you want to delete this artist?" : "¿Seguro que quieres borrar a este artista?"}
        url={"/api/artistas/" + artist.id}
        alBorrar={() => {
          if (artista === artist.slug) {
            setArtista("");
            setFiltro("todos");
          }
          recargarArtistas();
          recargarTrabajos();
        }}
      />
    </article>
  );
}

export function Artistas() {
  const { t, idioma, artistas, abrirHoja } = usePagina();
  const ref = useEntrada<HTMLDivElement>();
  return (
    <section id="artistas">
      <div className="wrap">
        <div className="sec-head revelar" ref={ref}>
          <div>
            <p className="kicker">{t("por")}</p>
            <h2 className="display">{t("artistas")}</h2>
          </div>
        </div>
        <div className="artists" id="artists">
          {artistas.map((artist) => <ArtistaCard key={artist.id} artist={artist} />)}
          <Mas clase="room-mas solo-sesion revelar" etiqueta={idioma === "en" ? "Add an artist" : "Agregar artista"} onClick={() => abrirHoja({ tipo: "artista" })} />
        </div>
        <Mover clave="artistas" />
      </div>
    </section>
  );
}
