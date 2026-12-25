import { useState } from "react";
import { enviar } from "../api";
import { usePagina } from "../pagina";
import { enlaceWhatsApp } from "../whatsapp";
import { Lapiz, Mover, PestanasIdioma, Pieza, Rueda, useEntrada, type IdiomaUi } from "../ui";

const CAMPOS = {
  hero: [
    { clave: "h1a", es: "Línea 1", en: "Line 1", largo: false, max: 40 },
    { clave: "h1b", es: "Línea 2", en: "Line 2", largo: false, max: 40 }
  ],
  bajada: [{ clave: "bajada", es: "Texto", en: "Text", largo: true, max: 240 }],
  verTrabajos: [{ clave: "verTrabajos", es: "Texto", en: "Text", largo: false, max: 80 }],
  bio: [
    { clave: "quienes", es: "Título", en: "Title", largo: false, max: 60 },
    { clave: "bio", es: "Texto", en: "Text", largo: true, max: 800 },
    { clave: "bioLink", es: "Enlace", en: "Link", largo: false, max: 80 },
    { clave: "bioRest", es: "Texto que sigue al enlace", en: "Text after the link", largo: false, max: 80 }
  ]
} as const;

function Editor({ grupo, onClose }: { grupo: keyof typeof CAMPOS; onClose: () => void }) {
  const { idioma, t, leerTexto, recargarSitio, pedirSesion } = usePagina();
  const campos = CAMPOS[grupo];
  const [valores, setValores] = useState(() => ({
    es: Object.fromEntries(campos.map((campo) => [campo.clave, leerTexto("es", campo.clave)])),
    en: Object.fromEntries(campos.map((campo) => [campo.clave, leerTexto("en", campo.clave)]))
  }));
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  function cambiar(lang: "es" | "en", clave: string, valor: string) {
    setValores({ ...valores, [lang]: { ...valores[lang], [clave]: valor } });
  }

  async function guardar(event: React.FormEvent) {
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
      {campos.map((campo) => (
        <label key={campo.clave + langUi}>
          {langUi === "es" ? campo.es : campo.en}
          {campo.largo
            ? <textarea required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />
            : <input required maxLength={campo.max} value={valores[langUi][campo.clave]} onChange={(event) => cambiar(langUi, campo.clave, event.target.value)} />}
        </label>
      ))}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose} disabled={guardando}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

function estiloFondoHero(foto?: string) {
  return foto ? { backgroundImage: `url("${foto}")` } : undefined;
}

export function Hero() {
  const { t, abrirHoja, sitio } = usePagina();
  const whatsapp = enlaceWhatsApp(t("contactoWhatsApp"), t("waMensaje"));
  const [editor, setEditor] = useState<null | "hero" | "bajada" | "verTrabajos">(null);
  return (
    <section className="hero" style={estiloFondoHero(sitio?.hero_foto)}>
      <Lapiz clase="lapiz-bloque lapiz-hero" onClick={() => abrirHoja({ tipo: "hero" })} />
      <div className="wrap hero-grid">
        <div>
          <h1 className="display hero-titulo">
            <span>{t("h1a")}</span>
            <span className="h1-b">{t("h1b")}</span>
            <Lapiz onClick={() => setEditor("hero")} />
          </h1>
          {editor === "hero" ? <Editor grupo="hero" onClose={() => setEditor(null)} /> : null}
          <p className="bajada">
            <span>{t("bajada")}</span>
            <Lapiz onClick={() => setEditor("bajada")} />
          </p>
          {editor === "bajada" ? <Editor grupo="bajada" onClose={() => setEditor(null)} /> : null}
          <div className="acciones">
            <button className="btn" type="button" onClick={() => abrirHoja({ tipo: "asesoria" })}>{t("quiero")}</button>
            <p className="acciones-sec">
              <a href="#bio">{t("quienes")}</a>
              {whatsapp && <a href={whatsapp} target="_blank" rel="noopener">WhatsApp</a>}
            </p>
          </div>
        </div>
        <div className="stage-box">
          <a className="stage" href="#trabajos">
            <div className="frame"><Pieza id="snake" /></div>
            <p className="stage-invite"><span>{t("verTrabajos")}</span></p>
          </a>
          <Lapiz clase="lapiz-stage" onClick={() => setEditor("verTrabajos")} />
          {editor === "verTrabajos" ? <Editor grupo="verTrabajos" onClose={() => setEditor(null)} /> : null}
        </div>
      </div>
    </section>
  );
}

export function Bio() {
  const { t } = usePagina();
  const ref = useEntrada<HTMLElement>();
  const [editor, setEditor] = useState(false);
  return (
    <section id="bio">
      <div className="wrap">
        <article className="bio revelar" ref={ref}>
          <span>{t("quienes")}</span>
          <div>
            <p>{t("bio")}</p>
            <p><a href="#artistas">{t("bioLink")}</a> <span>{t("bioRest")}</span></p>
          </div>
          <Lapiz clase="lapiz-bloque" onClick={() => setEditor(true)} />
          {editor ? <Editor grupo="bio" onClose={() => setEditor(false)} /> : null}
        </article>
        <Mover clave="bio" />
      </div>
    </section>
  );
}
