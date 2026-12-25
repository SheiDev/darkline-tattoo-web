import { useEffect, useState, type FormEvent } from "react";
import { enviar } from "../api";
import { usePagina } from "../pagina";
import { enlaceWhatsApp } from "../whatsapp";
import { Lapiz, PestanasIdioma, Rueda, type IdiomaUi } from "../ui";

type Tipo = "asesoria" | "cita";
type Campo = { clave: string; es: string; en: string; largo: boolean; max: number };

const PREGUNTAS: Campo[] = [
  { clave: "citaArtista", es: "Artista", en: "Artist", largo: false, max: 80 },
  { clave: "sinPref", es: "Sin preferencia", en: "No preference", largo: false, max: 40 },
  { clave: "citaNombre", es: "Nombre", en: "Name", largo: false, max: 80 },
  { clave: "citaTel", es: "Teléfono", en: "Phone", largo: false, max: 80 },
  { clave: "citaTinta", es: "Negro o color", en: "Black or color", largo: false, max: 120 },
  { clave: "citaNegro", es: "Negro", en: "Black", largo: false, max: 40 },
  { clave: "citaColor", es: "Color", en: "Color", largo: false, max: 40 },
  { clave: "citaTamano", es: "Tamaño", en: "Size", largo: false, max: 40 },
  { clave: "citaTamanoPh", es: "Ejemplo de tamaño", en: "Size example", largo: false, max: 80 },
  { clave: "citaZona", es: "Ubicación", en: "Placement", largo: false, max: 40 },
  { clave: "citaZonaPh", es: "Ejemplo de ubicación", en: "Placement example", largo: false, max: 80 },
  { clave: "citaIdea", es: "Descripción", en: "Description", largo: false, max: 80 },
  { clave: "citaCuando", es: "Fecha", en: "Date", largo: false, max: 120 },
  { clave: "citaHora", es: "Hora", en: "Time", largo: false, max: 80 }
];

const CAMPOS: Record<Tipo, Campo[]> = {
  asesoria: [
    { clave: "asesoriaTitulo", es: "Título", en: "Title", largo: false, max: 80 },
    { clave: "asesoriaIntro", es: "Introducción", en: "Introduction", largo: true, max: 320 },
    ...PREGUNTAS,
    { clave: "asesoriaIdeaPh", es: "Ejemplo de la descripción", en: "Description example", largo: true, max: 180 },
    { clave: "asesoriaCuandoNota", es: "Nota de la fecha", en: "Date note", largo: true, max: 240 },
    { clave: "asesoriaFalta", es: "Aviso si falta algo", en: "Missing answers", largo: false, max: 160 },
    { clave: "asesoriaEnviar", es: "Botón", en: "Button", largo: false, max: 80 },
    { clave: "asesoriaOk", es: "Título al enviar", en: "Title after sending", largo: false, max: 80 },
    { clave: "asesoriaOkTexto", es: "Texto al enviar", en: "Text after sending", largo: true, max: 280 }
  ],
  cita: [
    { clave: "citaTitulo", es: "Título", en: "Title", largo: false, max: 80 },
    { clave: "citaIntro", es: "Introducción", en: "Introduction", largo: true, max: 320 },
    ...PREGUNTAS,
    { clave: "citaIdeaPh", es: "Ejemplo de la descripción", en: "Description example", largo: true, max: 180 },
    { clave: "citaCuandoNota", es: "Nota de la fecha", en: "Date note", largo: true, max: 240 },
    { clave: "coordTitulo", es: "Título de coordinación", en: "Coordination title", largo: false, max: 80 },
    { clave: "coordTexto", es: "Coordinación", en: "Coordination", largo: true, max: 400 },
    { clave: "reservaTitulo", es: "Título del depósito", en: "Deposit title", largo: false, max: 80 },
    { clave: "reservaTexto", es: "Depósito", en: "Deposit", largo: true, max: 400 },
    { clave: "reservaNota", es: "Nota del depósito", en: "Deposit note", largo: true, max: 320 },
    { clave: "pagoMediosTitulo", es: "Título de medios de pago", en: "Payment methods title", largo: false, max: 80 },
    { clave: "pagoMediosTexto", es: "Medios de pago", en: "Payment methods", largo: true, max: 320 },
    { clave: "citaFalta", es: "Aviso si falta algo", en: "Missing answers", largo: false, max: 160 },
    { clave: "pedirCitaWa", es: "Botón", en: "Button", largo: false, max: 80 },
    { clave: "citaOk", es: "Título al enviar", en: "Title after sending", largo: false, max: 80 },
    { clave: "citaOkTexto", es: "Texto al enviar", en: "Text after sending", largo: true, max: 280 }
  ]
};

function EditorTextos({ tipo, onClose }: { tipo: Tipo; onClose: () => void }) {
  const { idioma, t, leerTexto, recargarSitio, pedirSesion } = usePagina();
  const campos = CAMPOS[tipo];
  const [valores, setValores] = useState(() => ({
    es: Object.fromEntries(campos.map((campo) => [campo.clave, leerTexto("es", campo.clave)])),
    en: Object.fromEntries(campos.map((campo) => [campo.clave, leerTexto("en", campo.clave)]))
  }));
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [langUi, setLangUi] = useState<IdiomaUi>("es");

  function cambiar(lang: "es" | "en", clave: string, valor: string) {
    setValores({ ...valores, [lang]: { ...valores[lang], [clave]: valor } });
  }

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setError("");
    setGuardando(true);
    const res = await enviar("/api/textos", "PUT", { idiomas: valores });
    setGuardando(false);
    if (res.status === 401) { pedirSesion(); return; }
    if (!res.ok) {
      setError(idioma === "en" ? "Check the texts." : "Revisa los textos.");
      return;
    }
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
      {error ? <p className="nota">{error}</p> : null}
      <div className="acciones">
        <button className={"btn" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{idioma === "en" ? "Save" : "Guardar"}</button>
        <button className="btn sec" type="button" onClick={onClose} disabled={guardando}>{t("cancelar")}</button>
      </div>
    </form>
  );
}

function fraseFecha(idioma: string, cuando: string, hora: string) {
  if (!cuando) return "";
  const partes = cuando.split("-").map(Number);
  const dia = new Date(partes[0], partes[1] - 1, partes[2]).toLocaleDateString(idioma === "en" ? "en-US" : "es-CO", { day: "numeric", month: "long", year: "numeric" });
  const clock = hora ? new Date(2026, 0, 1, Number(hora.slice(0, 2)), Number(hora.slice(3, 5))).toLocaleTimeString(idioma === "en" ? "en-US" : "es-CO", { hour: "numeric", minute: "2-digit" }) : "";
  if (idioma === "en") return clock ? " The tentative date is " + dia + " at " + clock + "." : " The tentative date is " + dia + ".";
  return clock ? " La fecha tentativa es " + dia + " a las " + clock + "." : " La fecha tentativa es " + dia + ".";
}

function mensaje(tipo: Tipo, idioma: string, datos: { nombre: string; artista: string; idea: string; tinta: string; tamano: string; zona: string; cuando: string; hora: string; telefono: string }) {
  const quien = datos.artista === "sin" ? "" : datos.artista;
  const negro = datos.tinta !== "color";
  const zona = /^(el|la|los|las)\s/i.test(datos.zona) ? datos.zona : "el " + datos.zona;
  const fecha = fraseFecha(idioma, datos.cuando, datos.hora);
  if (idioma === "en") {
    const pedido = tipo === "asesoria" ? "request a consult" : "book an appointment";
    return "Hi, I'm " + datos.nombre + ". I'm writing from the Darkline Ink Gallery page to " + pedido + " " + (quien ? "with " + quien : "with no artist preference") + ". I want this tattoo: " + datos.idea + ". I'd like it " + (negro ? "in black" : "in color") + ", " + datos.tamano + ", on the " + datos.zona + "." + fecha + " My number is " + datos.telefono + ".";
  }
  const pedido = tipo === "asesoria" ? "pedir una asesoría" : "pedir una cita";
  return "Hola, soy " + datos.nombre + ". Escribo desde la página de Darkline Ink Gallery para " + pedido + " " + (quien ? "con " + quien : "sin preferencia de artista") + ". Quiero este tatuaje: " + datos.idea + ". Lo quiero " + (negro ? "en negro" : "a color") + ", de " + datos.tamano + ", en " + zona + "." + fecha + " Mi número es " + datos.telefono + ".";
}

type Periodo = "" | "am" | "pm";

function a24(hora12: number, minuto: number, periodo: "am" | "pm") {
  let hora = hora12;
  if (periodo === "am") {
    if (hora === 12) hora = 0;
  } else if (hora !== 12) {
    hora += 12;
  }
  return String(hora).padStart(2, "0") + ":" + String(minuto).padStart(2, "0");
}

function partesHora(valor: string): { hora: string; minuto: string; periodo: Periodo } {
  const match = /^(\d{2}):(\d{2})$/.exec(valor);
  if (!match) return { hora: "", minuto: "", periodo: "" };
  const h24 = Number(match[1]);
  const minuto = Number(match[2]);
  if (h24 > 23 || minuto > 59) return { hora: "", minuto: "", periodo: "" };
  return { hora: String(h24 % 12 || 12), minuto: match[2], periodo: h24 >= 12 ? "pm" : "am" };
}

function HoraTentativa({ valor, idioma, onChange }: { valor: string; idioma: string; onChange: (hora: string) => void }) {
  const partes = partesHora(valor);
  const en = idioma === "en";
  const horas = Array.from({ length: 12 }, (_, i) => String(i + 1));
  const minutos = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

  function aplicar(hora: string, minuto: string, periodo: Periodo) {
    if (!hora && !minuto && !periodo) {
      onChange("");
      return;
    }
    onChange(a24(Number(hora || 12), Number(minuto || 0), periodo || "am"));
  }

  return (
    <span className="hora-tentativa">
      <select className="hora-h" aria-label={en ? "Hour" : "Hora"} value={partes.hora} onChange={(event) => {
        const hora = event.target.value;
        if (!hora) aplicar("", "", "");
        else aplicar(hora, partes.minuto, partes.periodo);
      }}>
        <option value="">{"\u00a0"}</option>
        {horas.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <span className="hora-sep" aria-hidden="true">:</span>
      <select className="hora-m" aria-label={en ? "Minutes" : "Minutos"} value={partes.minuto} onChange={(event) => {
        const minuto = event.target.value;
        if (!minuto) aplicar("", "", "");
        else aplicar(partes.hora, minuto, partes.periodo);
      }}>
        <option value="">{"\u00a0"}</option>
        {minutos.map((item) => <option key={item} value={item}>{item}</option>)}
      </select>
      <span className="hora-periodo" role="group" aria-label={en ? "a.m. or p.m." : "a. m. o p. m."}>
        <button type="button" aria-pressed={partes.periodo === "am"} onClick={() => aplicar(partes.hora, partes.minuto, "am")}>{en ? "a.m." : "a. m."}</button>
        <button type="button" aria-pressed={partes.periodo === "pm"} onClick={() => aplicar(partes.hora, partes.minuto, "pm")}>{en ? "p.m." : "p. m."}</button>
      </span>
    </span>
  );
}

export function FormularioSolicitud({ tipo }: { tipo: Tipo }) {
  const { t, idioma, artistas, cerrarHoja, recargarArtistas } = usePagina();
  const [editando, setEditando] = useState(false);
  const [enviada, setEnviada] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState(false);
  const [enlaceListo, setEnlaceListo] = useState("");
  const [falta, setFalta] = useState(false);
  const [artista, setArtista] = useState("");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tinta, setTinta] = useState("");
  const [tamano, setTamano] = useState("");
  const [zona, setZona] = useState("");
  const [idea, setIdea] = useState("");
  const [cuando, setCuando] = useState("");
  const [hora, setHora] = useState("");
  const cita = tipo === "cita";
  const opciones = artistas.map((item) => ({ valor: item.slug, nombre: item.nombre }))
    .concat([{ valor: "sin", nombre: t("sinPref") }]);

  useEffect(() => { recargarArtistas(); }, [recargarArtistas]);

  useEffect(() => {
    if (artista && artista !== "sin" && artistas.length && !artistas.some((item) => item.slug === artista)) setArtista("");
  }, [artista, artistas]);

  useEffect(() => {
    function tecla(event: KeyboardEvent) {
      if (event.key === "Escape") cerrarHoja();
    }
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [cerrarHoja]);

  async function enviarSolicitud(event: FormEvent) {
    event.preventDefault();
    if (guardando) return;
    const incompleto = !artista || !tinta || !nombre.trim() || !telefono.trim() || !tamano.trim() || !zona.trim() || !idea.trim() || (cita && !cuando) || (hora && !cuando);
    if (incompleto) {
      setFalta(true);
      return;
    }
    setFalta(false);
    const elegido = opciones.find((item) => item.valor === artista);
    const cuerpo = {
      nombre: nombre.trim(),
      artista: elegido && artista !== "sin" ? elegido.nombre : "sin",
      idea: idea.trim(),
      tinta,
      tamano: tamano.trim(),
      zona: zona.trim(),
      cuando,
      hora,
      telefono: telefono.trim()
    };
    const enlace = enlaceWhatsApp(t("contactoWhatsApp"), mensaje(tipo, idioma, cuerpo));
    if (!enlace) { setErrorEnvio(true); return; }
    // Abrir durante el clic evita que el navegador bloquee la pestaña tras la espera.
    const ventana = window.open("", "_blank");
    if (ventana) ventana.opener = null;
    setGuardando(true);
    setErrorEnvio(false);
    try {
      const respuesta = await fetch("/api/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo,
          artista,
          nombre: cuerpo.nombre,
          telefono: cuerpo.telefono,
          tinta,
          tamano: cuerpo.tamano,
          zona: cuerpo.zona,
          idea: cuerpo.idea,
          cuando: cuerpo.cuando,
          hora: cuerpo.hora
        })
      });
      if (!respuesta.ok) throw new Error("solicitud");
      setEnlaceListo(enlace);
      setEnviada(true);
      if (ventana && !ventana.closed) ventana.location.replace(enlace);
    } catch {
      if (ventana && !ventana.closed) ventana.close();
      setErrorEnvio(true);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="sheet is-open hoja-ficha" role="dialog" aria-modal="true" onMouseDown={(event) => { if (event.target === event.currentTarget) cerrarHoja(); }}>
      <article className={"ficha-cita" + (enviada ? " cita-lista" : "")}>
        <button className="x" type="button" aria-label={t("cerrar")} onClick={cerrarHoja}>×</button>
        {editando ? <EditorTextos tipo={tipo} onClose={() => setEditando(false)} /> : enviada ? (
          <>
            <h1>{t(cita ? "citaOk" : "asesoriaOk")}</h1>
            <p className="nota">{t(cita ? "citaOkTexto" : "asesoriaOkTexto")}</p>
            {enlaceListo && <a className="btn" href={enlaceListo} target="_blank" rel="noopener">{t("continuarWa")}</a>}
          </>
        ) : (
          <>
            <h1>{t(cita ? "citaTitulo" : "asesoriaTitulo")}</h1>
            <p className="nota">{t(cita ? "citaIntro" : "asesoriaIntro")}</p>
            <form onSubmit={enviarSolicitud} noValidate>
              <div className="fields">
                <fieldset>
                  <legend>{t("citaArtista")}</legend>
                  <div className="opciones">
                    {opciones.map((item) => (
                      <label key={item.valor}>
                        <input type="radio" name="artista" value={item.valor} checked={artista === item.valor} onChange={() => setArtista(item.valor)} />
                        <span>{item.nombre}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label><span>{t("citaNombre")}</span><input value={nombre} autoComplete="name" onChange={(event) => setNombre(event.target.value)} /></label>
                <label><span>{t("citaTel")}</span><input type="tel" inputMode="tel" autoComplete="tel" placeholder="300 000 0000" value={telefono} onChange={(event) => setTelefono(event.target.value)} /></label>
                <fieldset>
                  <legend>{t("citaTinta")}</legend>
                  <div className="opciones opciones-si">
                    <label><input type="radio" name="tinta" value="negro" checked={tinta === "negro"} onChange={() => setTinta("negro")} /><span>{t("citaNegro")}</span></label>
                    <label><input type="radio" name="tinta" value="color" checked={tinta === "color"} onChange={() => setTinta("color")} /><span>{t("citaColor")}</span></label>
                  </div>
                </fieldset>
                <div className="cita-par">
                  <label><span>{t("citaTamano")}</span><input placeholder={t("citaTamanoPh")} value={tamano} onChange={(event) => setTamano(event.target.value)} /></label>
                  <label><span>{t("citaZona")}</span><input placeholder={t("citaZonaPh")} value={zona} onChange={(event) => setZona(event.target.value)} /></label>
                </div>
                <label><span>{t("citaIdea")}</span><textarea placeholder={t(cita ? "citaIdeaPh" : "asesoriaIdeaPh")} value={idea} onChange={(event) => setIdea(event.target.value)} /></label>
                <div className="cita-par">
                  <label>
                    <span>{t("citaCuando")}</span>
                    <input type="date" value={cuando} onChange={(event) => setCuando(event.target.value)} />
                  </label>
                  <label>
                    <span>{t("citaHora")}</span>
                    <HoraTentativa valor={hora} idioma={idioma} onChange={setHora} />
                  </label>
                </div>
                <span className="ayuda">{t(cita ? "citaCuandoNota" : "asesoriaCuandoNota")}</span>
                {cita ? (
                  <div className="cita-condiciones">
                    <h2>{t("coordTitulo")}</h2>
                    <p>{t("coordTexto")}</p>
                    <h2>{t("reservaTitulo")}</h2>
                    <p>{t("reservaTexto")}</p>
                    <p>{t("reservaNota")}</p>
                    <h2>{t("pagoMediosTitulo")}</h2>
                    <p>{t("pagoMediosTexto")}</p>
                  </div>
                ) : null}
              </div>
              <p className="nota" hidden={!falta}>{t(cita ? "citaFalta" : "asesoriaFalta")}</p>
              {errorEnvio && <p className="nota" role="alert">{t("solicitudMal")}</p>}
              <button className={"btn sec full" + (guardando ? " is-loading" : "")} type="submit" disabled={guardando} aria-busy={guardando}>{guardando ? <Rueda /> : null}{t(cita ? "pedirCitaWa" : "asesoriaEnviar")}</button>
            </form>
            <Lapiz clase="lapiz-bloque" onClick={() => setEditando(true)} />
          </>
        )}
      </article>
    </div>
  );
}
