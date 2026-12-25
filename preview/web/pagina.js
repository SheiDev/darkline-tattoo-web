const topbar = document.getElementById("top");
const menu = topbar.querySelector(".menu");
function cerrarPanel() {
    topbar.classList.remove("is-open", "is-tools");
    if (menu) menu.setAttribute("aria-expanded", "false");
}
if (menu) {
    menu.addEventListener("click", () => {
        const open = topbar.classList.toggle("is-open");
        menu.setAttribute("aria-expanded", String(open));
        topbar.classList.remove("is-tools");
    });
}
const logoInicio = topbar.querySelector(".wrap > a");
if (logoInicio) logoInicio.addEventListener("click", cerrarPanel);
document.getElementById("nav").addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    const id = href.startsWith("#") ? href.slice(1) : "";
    const destino = id ? document.getElementById(id) : null;
    const menuAbierto = topbar.classList.contains("is-open");
    const mobile = window.matchMedia("(max-width: 980px)").matches;
    cerrarPanel();
    topbar.classList.remove("is-away");
    if (!destino || !mobile || !menuAbierto) return;
    event.preventDefault();
    window.setTimeout(() => {
        const alto = Math.max(topbar.getBoundingClientRect().height || 0, 52);
        const y = window.scrollY + destino.getBoundingClientRect().top - alto - 8;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        try { history.replaceState(null, "", "#" + id); } catch (e) {}
    }, 320);
});
(function ocultarBarraAlScroll() {
    const barra = document.getElementById("top");
    if (!barra || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 980px)");
    let last = window.scrollY;
    let acumulado = 0;
    function abierta() {
        return barra.classList.contains("is-open") || barra.classList.contains("is-tools");
    }
    function alScroll() {
        const y = window.scrollY;
        const delta = y - last;
        last = y;
        if (!mq.matches || y <= 40 || abierta()) {
            acumulado = 0;
            barra.classList.remove("is-away");
            return;
        }
        if (!delta) return;
        if ((acumulado > 0 && delta < 0) || (acumulado < 0 && delta > 0)) acumulado = 0;
        acumulado += delta;
        if (acumulado >= 10) {
            acumulado = 0;
            barra.classList.add("is-away");
        } else if (acumulado <= -10) {
            acumulado = 0;
            barra.classList.remove("is-away");
        }
    }
    window.addEventListener("scroll", alScroll, { passive: true });
    mq.addEventListener("change", () => {
        if (!mq.matches) barra.classList.remove("is-away");
    });
    document.addEventListener("click", () => {
        if (abierta()) barra.classList.remove("is-away");
    });
})();
const PAGE_SIZE = 5;
const PAGE_SIZE_MOBILE = 4;
function pageSizeActual() {
    return window.matchMedia("(max-width: 980px)").matches ? PAGE_SIZE_MOBILE : PAGE_SIZE;
}
const SIMBOLOS = new Set(["dagger", "snake", "snake-shade", "rose", "eye", "moth", "key"]);
const gallery = document.getElementById("gallery");
const flechaAtras = document.querySelector(".galeria-atras");
const flechaSigue = document.querySelector(".galeria-sigue");
const artistsEl = document.getElementById("artists");
let page = 1;
let pageSize = pageSizeActual();
window.matchMedia("(max-width: 980px)").addEventListener("change", () => {
    const next = pageSizeActual();
    if (next === pageSize) return;
    pageSize = next;
    page = 1;
    cargarTrabajos();
});
let pieceFilter = "";
let artistFilter = "";
let artistasCache = [];
let artistaFotoNueva = "";
let viajeEditando = 0;
let estudioEditando = 0;
let estudioFotoData = "";
let tatuajeArtista = 0;
let tatuajeFiltro = "reciente";
let trabajoEditando = 0;
let tatuajeFotoData = "";
let trabajosCache = { items: [], page: 1, limit: PAGE_SIZE, total: 0 };
function campo(item, base) {
    if (!item) return "";
    const value = item[base + "_" + lang];
    return value == null ? "" : String(value);
}
async function fetchJson(url) {
    try {
        const res = await fetch(url, { headers: { Accept: "application/json" } });
        if (!res.ok) return null;
        return await res.json();
    } catch (e) {
        return null;
    }
}
function svgPieza(simbolo) {
    if (!SIMBOLOS.has(simbolo)) return null;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 200 260");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#" + simbolo);
    svg.appendChild(use);
    return svg;
}
const EQUIS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>';
const LAPIZ_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const MAS_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg>';
function botonLapiz(clase, alClick) {
    const lapiz = document.createElement("button");
    lapiz.type = "button";
    lapiz.className = "lapiz " + clase;
    lapiz.hidden = !(sesionActual && sesionActual.activa);
    lapiz.setAttribute("aria-label", lang === "en" ? "Edit" : "Editar");
    lapiz.innerHTML = LAPIZ_SVG;
    lapiz.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        alClick(lapiz);
    });
    return lapiz;
}
function botonMas(clase, etiqueta, alClick) {
    const mas = document.createElement("button");
    mas.type = "button";
    mas.className = clase;
    mas.hidden = !(sesionActual && sesionActual.activa);
    mas.setAttribute("aria-label", etiqueta);
    mas.innerHTML = MAS_SVG;
    mas.addEventListener("click", () => alClick(mas));
    return mas;
}
function cuerpoTarjeta(titulo, detalle, claseTitulo) {
    const cuerpo = document.createElement("div");
    const h3 = document.createElement("h3");
    if (claseTitulo) h3.className = claseTitulo;
    h3.textContent = titulo;
    cuerpo.appendChild(h3);
    if (detalle) {
        const p = document.createElement("p");
        p.textContent = detalle;
        cuerpo.appendChild(p);
    }
    return cuerpo;
}
function botonQuitar(pregunta, url, alBorrar) {
    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.className = "esquina-x solo-sesion";
    quitar.hidden = !(sesionActual && sesionActual.activa);
    quitar.setAttribute("aria-label", lang === "en" ? "Remove" : "Quitar");
    quitar.innerHTML = EQUIS_SVG;
    quitar.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!await pedirConfirmacion(pregunta)) return;
        const res = await fetch(url, { method: "DELETE", credentials: "same-origin" });
        if (res.status === 401) {
            openSheet("sesion", quitar);
            return;
        }
        if (!res.ok) return;
        await alBorrar();
    });
    return quitar;
}
function tarjetaTrabajo(item) {
    const article = document.createElement("article");
    article.className = "card revelar";
    const kinds = [];
    if (item.reciente) kinds.push("reciente");
    if (item.curado) kinds.push("curado");
    if (kinds.length) article.dataset.kind = kinds.join(" ");
    if (item.artista_id != null) article.dataset.artist = String(item.artista_id);
    const art = document.createElement("div");
    art.className = "art";
    const autor = String(item.artista_nombre || "").trim();
    const titulo = campo(item, "titulo");
    if (item.foto) {
        const img = document.createElement("img");
        img.src = item.foto;
        img.alt = titulo || autor || "";
        art.appendChild(img);
    } else {
        const svg = svgPieza(item.simbolo);
        if (svg) art.appendChild(svg);
    }
    article.appendChild(art);
    if (autor) {
        const cuerpo = document.createElement("div");
        const p = document.createElement("p");
        p.className = "autor";
        const prefijo = (i18n[lang] && i18n[lang].porArtista) || (lang === "en" ? "By" : "Por");
        p.textContent = prefijo + " " + autor;
        cuerpo.appendChild(p);
        article.appendChild(cuerpo);
    }
    article.append(
        botonLapiz("lapiz-trabajo", (lapiz) => abrirEditarTrabajo(item, lapiz)),
        botonQuitar(
            lang === "en" ? "Are you sure you want to delete this photo?" : "¿Seguro que quieres borrar esta foto?",
            "/api/trabajos/" + item.id,
            async () => {
                if ((trabajosCache.items || []).length <= 1 && page > 1) page -= 1;
                await Promise.all([cargarPiezasArtista(), cargarTrabajos()]);
            }
        )
    );
    return article;
}
function pintarGaleria() {
    gallery.replaceChildren();
    (trabajosCache.items || []).forEach((item) => gallery.appendChild(tarjetaTrabajo(item)));
    const total = Number(trabajosCache.total) || 0;
    const limit = Number(trabajosCache.limit) || PAGE_SIZE;
    const current = Number(trabajosCache.page) || 1;
    const pages = Math.max(1, Math.ceil(total / limit));
    if (current >= pages) {
        gallery.appendChild(botonMas("room-mas solo-sesion revelar", lang === "en" ? "Add a photo" : "Agregar foto", (mas) => abrirPortafolio(mas)));
    }
    const paginaActual = Number(trabajosCache.page) || 1;
    page = paginaActual;
    if (flechaAtras) flechaAtras.hidden = paginaActual <= 1;
    if (flechaSigue) flechaSigue.hidden = paginaActual >= pages;
    marcarEntrada();
}
function abrirEditorArtista(artist, ancla) {
    cerrarEditor();
    const en = lang === "en";
    const form = document.createElement("form");
    form.className = "editor-inline";
    [
        { name: "nombre", label: en ? "Name" : "Nombre", max: 80, value: artist.nombre || "" },
        { name: "estilo", label: en ? "Style" : "Estilo", max: 160, value: campo(artist, "estilo") },
        { name: "bio", label: en ? "Description" : "Descripción", max: 2000, value: campo(artist, "bio"), largo: true }
    ].forEach((def) => {
        const label = document.createElement("label");
        label.textContent = def.label;
        const input = document.createElement(def.largo ? "textarea" : "input");
        input.name = def.name;
        input.maxLength = def.max;
        input.value = def.value;
        if (def.name === "nombre") input.required = true;
        label.appendChild(input);
        form.appendChild(label);
    });
    const error = document.createElement("p");
    error.className = "nota";
    error.hidden = true;
    const acciones = document.createElement("div");
    acciones.className = "acciones";
    const guardar = document.createElement("button");
    guardar.className = "btn";
    guardar.type = "submit";
    guardar.textContent = en ? "Save" : "Guardar";
    const cancelar = document.createElement("button");
    cancelar.className = "btn sec";
    cancelar.type = "button";
    cancelar.textContent = en ? "Cancel" : "Cancelar";
    cancelar.addEventListener("click", cerrarEditor);
    acciones.append(guardar, cancelar);
    form.append(error, acciones);
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const nombre = form.nombre.value.trim();
        if (!nombre) {
            error.hidden = false;
            error.textContent = en ? "Enter the name." : "Escribe el nombre.";
            return;
        }
        error.hidden = true;
        guardar.disabled = true;
        try {
            const res = await fetch("/api/artistas/" + artist.id, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({
                    nombre,
                    estilo: form.estilo.value,
                    bio: form.bio.value,
                    idioma: lang
                })
            });
            if (res.status === 401) {
                openSheet("sesion", guardar);
                return;
            }
            if (!res.ok) {
                error.hidden = false;
                error.textContent = en ? "Could not save." : "No se pudo guardar.";
                return;
            }
            cerrarEditor();
            await cargarArtistas();
        } finally {
            guardar.disabled = false;
        }
    });
    ancla.appendChild(form);
    const nombreInput = form.querySelector("[name=nombre]");
    if (nombreInput) nombreInput.focus();
}
function pintarArtistas() {
    artistsEl.replaceChildren();
    artistasCache.forEach((artist) => {
        const article = document.createElement("article");
        article.className = "artist revelar";
        const img = document.createElement("img");
        img.className = artist.foto ? "retrato" : "retrato vacio";
        img.width = 168;
        img.height = 298;
        if (artist.foto) img.src = artist.foto + "?v=9";
        img.alt = artist.nombre || "";
        const ver = document.createElement("a");
        ver.className = "ver-trabajos";
        ver.href = "#trabajos";
        ver.textContent = (i18n[lang] && i18n[lang].verTodosTrabajos) || (lang === "en" ? "See all their work" : "Ver todos sus trabajos");
        ver.addEventListener("click", (event) => {
            event.preventDefault();
            artistFilter = artist.slug || "";
            page = 1;
            cargarTrabajos();
            document.getElementById("trabajos")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        const div = document.createElement("div");
        div.className = "artist-copy";
        const estilo = document.createElement("span");
        estilo.className = "idx";
        estilo.textContent = campo(artist, "estilo");
        const h3 = document.createElement("h3");
        h3.textContent = artist.nombre || "";
        div.append(estilo, h3);
        const bio = campo(artist, "bio").trim();
        if (bio) {
            const wrap = document.createElement("div");
            wrap.className = "artist-bio-wrap";
            const p = document.createElement("p");
            p.className = "artist-bio";
            p.textContent = bio;
            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "artist-bio-toggle";
            toggle.hidden = true;
            toggle.innerHTML = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>';
            function etiquetar() {
                const abierto = p.classList.contains("is-open");
                toggle.setAttribute("aria-expanded", String(abierto));
                toggle.setAttribute(
                    "aria-label",
                    abierto
                        ? ((i18n[lang] && i18n[lang].bioArtistaMenos) || (lang === "en" ? "Show less bio" : "Ver menos de la bio"))
                        : ((i18n[lang] && i18n[lang].bioArtistaMas) || (lang === "en" ? "Show more bio" : "Ver más de la bio"))
                );
                toggle.classList.toggle("is-open", abierto);
            }
            function medir() {
                if (!window.matchMedia("(max-width: 980px)").matches) {
                    p.classList.remove("is-open");
                    toggle.hidden = true;
                    etiquetar();
                    return;
                }
                const estaba = p.classList.contains("is-open");
                if (estaba) p.classList.remove("is-open");
                const truncada = p.scrollHeight > p.clientHeight + 1;
                if (estaba) p.classList.add("is-open");
                toggle.hidden = !(truncada || estaba);
                etiquetar();
            }
            toggle.addEventListener("click", () => {
                p.classList.toggle("is-open");
                medir();
            });
            wrap.append(p, toggle);
            div.appendChild(wrap);
            requestAnimationFrame(medir);
            window.addEventListener("resize", medir);
        }
        article.append(img, ver, div, botonLapiz("lapiz-bloque", () => abrirEditorArtista(artist, div)));
        artistsEl.appendChild(article);
    });
    artistsEl.appendChild(botonMas("room-mas solo-sesion revelar", lang === "en" ? "Add an artist" : "Agregar artista", (mas) => abrirArtistaNuevo(mas)));
    marcarEntrada();
}
let ampliarLista = [];
let ampliarIndice = 0;
function pintarAmpliar() {
    const img = document.getElementById("ampliar-img");
    const atras = document.getElementById("ampliar-atras");
    const sigue = document.getElementById("ampliar-sigue");
    const actual = ampliarLista[ampliarIndice] || ampliarLista[0];
    if (!actual || !img) return;
    img.src = actual.src;
    img.alt = actual.alt || "";
    const varios = ampliarLista.length > 1;
    if (atras) atras.hidden = !varios;
    if (sigue) sigue.hidden = !varios;
}
function ampliarFotos(lista, indice, opener) {
    ampliarLista = (lista || []).filter((item) => item && item.src);
    if (!ampliarLista.length) return;
    ampliarIndice = Math.max(0, Math.min(Number(indice) || 0, ampliarLista.length - 1));
    pintarAmpliar();
    openSheet("ampliar", opener);
}
function irAmpliar(delta) {
    if (ampliarLista.length < 2) return;
    ampliarIndice = (ampliarIndice + delta + ampliarLista.length) % ampliarLista.length;
    pintarAmpliar();
}
(function cablearAmpliar() {
    const capa = document.getElementById("ampliar");
    const atras = document.getElementById("ampliar-atras");
    const sigue = document.getElementById("ampliar-sigue");
    function esFondoAmpliar(target) {
        if (!(target instanceof Element)) return false;
        if (target.closest(".ampliar-marco, .ampliar-atras, .ampliar-sigue, #ampliar > .x")) return false;
        return Boolean(target.closest("#ampliar"));
    }
    if (atras) atras.addEventListener("click", () => irAmpliar(-1));
    if (sigue) sigue.addEventListener("click", () => irAmpliar(1));
    document.addEventListener("keydown", (event) => {
        if (!capa || !capa.classList.contains("is-open")) return;
        if (event.key === "ArrowLeft") irAmpliar(-1);
        if (event.key === "ArrowRight") irAmpliar(1);
    });
    if (!capa) return;
    capa.addEventListener("mousedown", (event) => {
        if (esFondoAmpliar(event.target)) closeSheets();
    });
    let inicio = null;
    capa.addEventListener("touchstart", (event) => {
        const t = event.changedTouches[0];
        if (!t) return;
        inicio = { x: t.clientX, y: t.clientY };
    }, { passive: true });
    capa.addEventListener("touchcancel", () => { inicio = null; }, { passive: true });
    capa.addEventListener("touchend", (event) => {
        const start = inicio;
        inicio = null;
        const t = event.changedTouches[0];
        if (!t || !start) return;
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.2) {
            if (ampliarLista.length >= 2) irAmpliar(dx < 0 ? 1 : -1);
            return;
        }
        const bajo = document.elementFromPoint(t.clientX, t.clientY) || event.target;
        if (esFondoAmpliar(bajo)) closeSheets();
    }, { passive: true });
})();
function abrirArtistaNuevo(opener) {
    if (!(sesionActual && sesionActual.activa)) {
        openSheet("sesion", opener);
        return;
    }
    artistaFotoNueva = "";
    const form = document.getElementById("form-artista-pagina");
    form.reset();
    const vista = document.getElementById("artista-pagina-vista");
    vista.hidden = true;
    vista.removeAttribute("src");
    document.getElementById("artista-pagina-error").hidden = true;
    openSheet("artista-pagina", opener);
}
function esHeicArchivo(archivo) {
    if (!archivo) return false;
    const tipo = String(archivo.type || "").toLowerCase();
    const nombre = String(archivo.name || "").toLowerCase();
    return tipo.includes("heic") || tipo.includes("heif") || nombre.endsWith(".heic") || nombre.endsWith(".heif");
}
function fotoPermitida(archivo) {
    if (!archivo || archivo.size > 6 * 1024 * 1024) return false;
    if (esHeicArchivo(archivo)) return false;
    const tipo = String(archivo.type || "").toLowerCase();
    const nombre = String(archivo.name || "").toLowerCase();
    if (/\.(jpe?g|png|webp)$/.test(nombre)) return true;
    return ["image/jpeg", "image/png", "image/webp"].includes(tipo);
}
function leerArchivoDataUrl(archivo) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("foto"));
        reader.readAsDataURL(archivo);
    });
}
async function prepararFotoDataUrl(archivo) {
    if (!fotoPermitida(archivo)) throw new Error("foto");
    if (!esHeicArchivo(archivo)) return leerArchivoDataUrl(archivo);
    const crudo = await leerArchivoDataUrl(archivo);
    const res = await fetch("/api/convertir-foto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ foto: crudo })
    });
    if (!res.ok) throw new Error("foto");
    const data = await res.json().catch(() => ({}));
    if (!data || typeof data.foto !== "string" || !data.foto.startsWith("data:image/jpeg")) throw new Error("foto");
    return data.foto;
}
async function prepararFotoParaRecorte(archivo) {
    if (!fotoPermitida(archivo)) throw new Error("foto");
    if (esHeicArchivo(archivo)) return prepararFotoDataUrl(archivo);
    return URL.createObjectURL(archivo);
}
const RETRATO_ANCHO = 540;
const RETRATO_ALTO = 960;
const ESTUDIO_ANCHO = 960;
const ESTUDIO_ALTO = 540;
function abrirRecorte(src, opciones) {
    const capa = document.getElementById("recorte");
    const marco = document.getElementById("recorte-marco");
    const img = document.getElementById("recorte-img");
    const zoom = document.getElementById("recorte-zoom");
    const salida = Number(opciones && opciones.salida) || 900;
    const calidad = Number(opciones && opciones.calidad) || 0.82;
    const esTrabajo = Boolean(opciones && opciones.trabajo);
    const esEstudio = Boolean(opciones && opciones.estudio);
    const marcoAncho = esEstudio ? ESTUDIO_ANCHO : RETRATO_ANCHO;
    const marcoAlto = esEstudio ? ESTUDIO_ALTO : RETRATO_ALTO;
    marco.classList.toggle("trabajo", esTrabajo);
    marco.classList.toggle("estudio", esEstudio);
    let estado = null;
    let arrastre = null;
    let pendiente = null;
    let vivo = true;
    function clamp() {
        estado.x = Math.min(0, Math.max(estado.viewW - estado.natW * estado.scale, estado.x));
        estado.y = Math.min(0, Math.max(estado.viewH - estado.natH * estado.scale, estado.y));
    }
    function centrar() {
        estado.x = (estado.viewW - estado.natW * estado.scale) / 2;
        estado.y = (estado.viewH - estado.natH * estado.scale) / 2;
        clamp();
    }
    function pintarMarco() {
        img.style.width = (estado.natW * estado.scale) + "px";
        img.style.height = (estado.natH * estado.scale) + "px";
        img.style.left = estado.x + "px";
        img.style.top = estado.y + "px";
    }
    function aplicarZoom() {
        if (!estado) return;
        const siguiente = Number(zoom.value) || 1;
        const cx = estado.viewW / 2;
        const cy = estado.viewH / 2;
        const srcX = (cx - estado.x) / estado.scale;
        const srcY = (cy - estado.y) / estado.scale;
        estado.scale = estado.base * siguiente;
        estado.x = cx - srcX * estado.scale;
        estado.y = cy - srcY * estado.scale;
        clamp();
        pintarMarco();
    }
    function exportar() {
        const outW = Math.round(salida);
        const outH = Math.round(outW * marcoAlto / marcoAncho);
        const canvas = document.createElement("canvas");
        canvas.width = outW;
        canvas.height = outH;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#101010";
        ctx.fillRect(0, 0, outW, outH);
        ctx.drawImage(img, -estado.x / estado.scale, -estado.y / estado.scale, estado.viewW / estado.scale, estado.viewH / estado.scale, 0, 0, outW, outH);
        return canvas.toDataURL("image/jpeg", calidad);
    }
    function cerrar(resultado) {
        if (!vivo) return;
        vivo = false;
        capa.hidden = true;
        marco.classList.remove("is-drag", "trabajo", "estudio");
        img.onload = null;
        img.onerror = null;
        img.removeAttribute("src");
        estado = null;
        arrastre = null;
        zoom.removeEventListener("input", aplicarZoom);
        document.removeEventListener("keydown", tecla);
        capa.removeEventListener("click", fondo);
        marco.removeEventListener("pointerdown", empezar);
        marco.removeEventListener("pointermove", mover);
        marco.removeEventListener("pointerup", soltar);
        marco.removeEventListener("pointercancel", soltar);
        document.getElementById("recorte-centrar").removeEventListener("click", alCentrar);
        document.getElementById("recorte-usar").removeEventListener("click", alUsar);
        document.getElementById("recorte-cancelar").removeEventListener("click", alCancelar);
        const done = pendiente;
        pendiente = null;
        if (done) done(resultado);
    }
    function tecla(event) {
        if (event.key === "Escape") cerrar(null);
    }
    function fondo(event) {
        if (event.target === capa) cerrar(null);
    }
    function empezar(event) {
        if (!estado || event.button !== 0) return;
        marco.setPointerCapture(event.pointerId);
        arrastre = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: estado.x, oy: estado.y };
        marco.classList.add("is-drag");
    }
    function mover(event) {
        if (!arrastre || arrastre.id !== event.pointerId) return;
        estado.x = arrastre.ox + (event.clientX - arrastre.x);
        estado.y = arrastre.oy + (event.clientY - arrastre.y);
        clamp();
        pintarMarco();
    }
    function soltar(event) {
        if (!arrastre || arrastre.id !== event.pointerId) return;
        arrastre = null;
        marco.classList.remove("is-drag");
    }
    function alCentrar() {
        if (!estado) return;
        centrar();
        pintarMarco();
    }
    function alUsar() {
        if (!estado) return;
        cerrar(exportar());
    }
    function alCancelar() {
        cerrar(null);
    }
    return new Promise((resolve) => {
        pendiente = resolve;
        zoom.value = "1";
        capa.hidden = false;
        zoom.addEventListener("input", aplicarZoom);
        document.addEventListener("keydown", tecla);
        capa.addEventListener("click", fondo);
        marco.addEventListener("pointerdown", empezar);
        marco.addEventListener("pointermove", mover);
        marco.addEventListener("pointerup", soltar);
        marco.addEventListener("pointercancel", soltar);
        document.getElementById("recorte-centrar").addEventListener("click", alCentrar);
        document.getElementById("recorte-usar").addEventListener("click", alUsar);
        document.getElementById("recorte-cancelar").addEventListener("click", alCancelar);
        img.onload = () => {
            requestAnimationFrame(() => {
                if (!vivo) return;
                const viewW = marco.clientWidth;
                const viewH = marco.clientHeight;
                if (!img.naturalWidth || !img.naturalHeight || !viewW || !viewH) {
                    cerrar(null);
                    return;
                }
                const base = Math.max(viewW / img.naturalWidth, viewH / img.naturalHeight);
                estado = { natW: img.naturalWidth, natH: img.naturalHeight, viewW, viewH, base, scale: base, x: 0, y: 0 };
                centrar();
                pintarMarco();
            });
        };
        img.onerror = () => cerrar(null);
        img.src = src;
    });
}
function abrirViaje(opener, viaje) {
    if (!(sesionActual && sesionActual.activa)) {
        openSheet("sesion", opener);
        return;
    }
    viajeEditando = viaje && viaje.id ? viaje.id : 0;
    const form = document.getElementById("form-viaje-pagina");
    form.reset();
    if (window.DarklinePaises) window.DarklinePaises.fillSelect(form.pais, lang);
    const rango = Boolean(viaje && viaje.fecha_fin);
    document.getElementById("viaje-pagina-hasta").hidden = !rango;
    form.fecha_fin.required = rango;
    if (viaje) {
        form.ciudad.value = viaje.ciudad || "";
        form.pais.value = viaje.pais || "";
        form.fecha.value = String(viaje.fecha || "").slice(0, 10);
        form.fecha_fin.value = String(viaje.fecha_fin || "").slice(0, 10);
        form.detalle.value = viaje.detalle || "";
        form.rango.checked = rango;
    }
    document.getElementById("viaje-pagina-error").hidden = true;
    document.getElementById("viaje-pagina-title").textContent = viajeEditando ? i18n[lang].editarViaje : i18n[lang].agregarViaje;
    openSheet("viaje-pagina", opener);
}
function mostrarVistaEstudioPagina(src) {
    const vista = document.getElementById("estudio-pagina-vista");
    const preview = document.getElementById("estudio-pagina-preview");
    if (!vista || !preview) return;
    if (src) {
        vista.src = src;
        preview.hidden = false;
    } else {
        vista.removeAttribute("src");
        preview.hidden = true;
    }
}
function abrirEstudio(opener, item) {
    if (!(sesionActual && sesionActual.activa)) {
        openSheet("sesion", opener);
        return;
    }
    estudioEditando = item && item.id ? item.id : 0;
    estudioFotoData = "";
    const form = document.getElementById("form-estudio-pagina");
    form.reset();
    form.foto.required = false;
    if (item) {
        form.titulo.value = campo(item, "titulo");
        form.detalle.value = campo(item, "detalle");
        mostrarVistaEstudioPagina(item.foto || "");
    } else {
        mostrarVistaEstudioPagina("");
    }
    document.getElementById("estudio-pagina-error").hidden = true;
    document.getElementById("estudio-pagina-title").textContent = estudioEditando ? i18n[lang].editarEstudio : i18n[lang].agregarEstudio;
    openSheet("estudio-pagina", opener);
}
function rellenarSelectTatuajeArtista(seleccionado) {
    const select = document.getElementById("tatuaje-artista");
    if (!select) return;
    const valor = seleccionado != null && String(seleccionado) !== "0" ? String(seleccionado) : "";
    select.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.textContent = i18n[lang].tatuajeArtistaPh || "Elige un artista";
    select.appendChild(placeholder);
    (artistasCache || []).forEach((artista) => {
        const option = document.createElement("option");
        option.value = String(artista.id);
        option.textContent = artista.nombre || ("#" + artista.id);
        select.appendChild(option);
    });
    if (valor && [...select.options].some((opt) => opt.value === valor)) select.value = valor;
    else if (artistasCache[0]) select.value = String(artistasCache[0].id);
    else {
        select.value = "";
        placeholder.selected = true;
    }
}
function mostrarVistaTatuaje(src) {
    const vista = document.getElementById("tatuaje-vista");
    const preview = document.getElementById("tatuaje-preview");
    if (!vista || !preview) return;
    vista.src = src;
    preview.hidden = false;
}
function limpiarVistaTatuaje() {
    const vista = document.getElementById("tatuaje-vista");
    const preview = document.getElementById("tatuaje-preview");
    if (vista) vista.removeAttribute("src");
    if (preview) preview.hidden = true;
}
function prepararTatuaje(opener, artistaId) {
    const form = document.getElementById("form-tatuaje");
    form.reset();
    tatuajeFotoData = "";
    form.foto.required = !trabajoEditando;
    document.getElementById("tatuaje-error").hidden = true;
    document.getElementById("tatuaje-title").textContent = trabajoEditando ? i18n[lang].editarTatuaje : i18n[lang].agregarTatuaje;
    limpiarVistaTatuaje();
    rellenarSelectTatuajeArtista(artistaId || tatuajeArtista || 0);
    openSheet("tatuaje", opener);
    return form;
}
function abrirEditarTrabajo(item, opener) {
    if (!(sesionActual && sesionActual.activa)) {
        openSheet("sesion", opener);
        return;
    }
    trabajoEditando = item.id;
    tatuajeArtista = item.artista_id || 0;
    prepararTatuaje(opener, item.artista_id);
    document.getElementById("tatuaje-de").textContent = "";
    if (item.foto) mostrarVistaTatuaje(item.foto);
}
function abrirPortafolio(opener) {
    if (!(sesionActual && sesionActual.activa)) {
        openSheet("sesion", opener);
        return;
    }
    trabajoEditando = 0;
    tatuajeArtista = 0;
    tatuajeFiltro = pieceFilter === "curado" ? "curado" : "reciente";
    prepararTatuaje(opener);
    document.getElementById("tatuaje-de").textContent = tatuajeFiltro === "curado" ? i18n[lang].curados : i18n[lang].recientes;
}
document.querySelector("#form-artista-pagina [name=foto]").addEventListener("change", async (event) => {
    const input = event.target;
    const archivo = input.files && input.files[0];
    const error = document.getElementById("artista-pagina-error");
    input.value = "";
    if (!archivo) return;
    const permitida = fotoPermitida(archivo);
    if (!permitida) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    error.hidden = true;
    let url = "";
    try {
        url = await prepararFotoParaRecorte(archivo);
    } catch (err) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    const data = await abrirRecorte(url);
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    if (!data) return;
    artistaFotoNueva = data;
    const vista = document.getElementById("artista-pagina-vista");
    vista.src = data;
    vista.hidden = false;
});
document.getElementById("form-artista-pagina").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("artista-pagina-error");
    if (!form.nombre.value.trim()) {
        error.hidden = false;
        error.textContent = i18n[lang].artistaMal;
        return;
    }
    error.hidden = true;
    const cuerpo = {
        nombre: form.nombre.value,
        estilo: form.estilo.value,
        bio: form.bio.value,
        idioma: lang
    };
    if (artistaFotoNueva) cuerpo.foto = artistaFotoNueva;
    const res = await fetch("/api/artistas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(cuerpo)
    });
    if (res.status === 401) {
        closeSheets();
        openSheet("sesion");
        return;
    }
    if (!res.ok) {
        error.hidden = false;
        const data = await res.json().catch(() => ({}));
        error.textContent = data.error === "repetido" ? i18n[lang].artistaRepetido : i18n[lang].artistaMal;
        return;
    }
    closeSheets();
    await cargarArtistas();
});
document.querySelector("#form-viaje-pagina [name=rango]").addEventListener("change", (event) => {
    const hasta = document.getElementById("viaje-pagina-hasta");
    const fin = document.querySelector("#form-viaje-pagina [name=fecha_fin]");
    hasta.hidden = !event.target.checked;
    fin.required = event.target.checked;
    if (!event.target.checked) fin.value = "";
});
document.getElementById("form-viaje-pagina").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("viaje-pagina-error");
    const rango = form.rango.checked;
    const fin = rango ? form.fecha_fin.value : "";
    if (!form.ciudad.value.trim() || !form.fecha.value || (rango && !fin)) {
        error.hidden = false;
        error.textContent = i18n[lang].viajeMal;
        return;
    }
    if (rango && fin < form.fecha.value) {
        error.hidden = false;
        error.textContent = i18n[lang].viajeFecha;
        return;
    }
    error.hidden = true;
    const res = await fetch(viajeEditando ? "/api/viajes/" + viajeEditando : "/api/viajes", {
        method: viajeEditando ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
            ciudad: form.ciudad.value,
            pais: form.pais.value,
            fecha: form.fecha.value,
            fecha_fin: fin,
            detalle: form.detalle.value
        })
    });
    if (res.status === 401) {
        closeSheets();
        openSheet("sesion");
        return;
    }
    if (!res.ok) {
        error.hidden = false;
        const cuerpo = await res.json().catch(() => ({}));
        error.textContent = cuerpo.error === "fecha" ? i18n[lang].viajeFecha : i18n[lang].viajeMal;
        return;
    }
    closeSheets();
    await cargarSitio();
});
async function recortarFotoEstudioPagina(src) {
    const data = await abrirRecorte(src, { salida: 1280, calidad: 0.82, estudio: true });
    if (!data) return;
    estudioFotoData = data;
    mostrarVistaEstudioPagina(data);
}
document.getElementById("estudio-pagina-recorte").addEventListener("click", async () => {
    const vista = document.getElementById("estudio-pagina-vista");
    if (!vista || !vista.src) return;
    await recortarFotoEstudioPagina(vista.src);
});
document.querySelector("#form-estudio-pagina [name=foto]").addEventListener("change", async (event) => {
    const input = event.target;
    const archivo = input.files && input.files[0];
    const error = document.getElementById("estudio-pagina-error");
    input.value = "";
    if (!archivo) return;
    const permitida = fotoPermitida(archivo);
    if (!permitida) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    error.hidden = true;
    let url = "";
    try {
        url = await prepararFotoParaRecorte(archivo);
    } catch (err) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    await recortarFotoEstudioPagina(url);
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
});
document.getElementById("form-estudio-pagina").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("estudio-pagina-error");
    if (!estudioEditando && !estudioFotoData) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    const cuerpo = {
        titulo: form.titulo.value,
        detalle: form.detalle.value,
        idioma: lang
    };
    if (estudioFotoData) cuerpo.foto = estudioFotoData;
    const res = await fetch(estudioEditando ? "/api/estudio/" + estudioEditando : "/api/estudio", {
        method: estudioEditando ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(cuerpo)
    });
    if (res.status === 401) {
        closeSheets();
        openSheet("sesion");
        return;
    }
    if (!res.ok) {
        error.hidden = false;
        error.textContent = i18n[lang].estudioMal;
        return;
    }
    closeSheets();
    await cargarSitio();
});
async function recortarFotoTatuaje(src) {
    const data = await abrirRecorte(src, { salida: 1080, calidad: 0.82, trabajo: true });
    if (!data) return;
    tatuajeFotoData = data;
    mostrarVistaTatuaje(data);
}
document.getElementById("tatuaje-recorte").addEventListener("click", async () => {
    const vista = document.getElementById("tatuaje-vista");
    if (!vista || !vista.src) return;
    await recortarFotoTatuaje(vista.src);
});
document.querySelector("#form-tatuaje [name=foto]").addEventListener("change", async (event) => {
    const input = event.target;
    const archivo = input.files && input.files[0];
    const error = document.getElementById("tatuaje-error");
    input.value = "";
    if (!archivo) return;
    const permitida = fotoPermitida(archivo);
    if (!permitida) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    error.hidden = true;
    let url = "";
    try {
        url = await prepararFotoParaRecorte(archivo);
    } catch (err) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    await recortarFotoTatuaje(url);
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
});
document.getElementById("form-tatuaje").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("tatuaje-error");
    const artistaId = form.artista_id.value;
    if (!artistaId) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeArtistaPh || i18n[lang].tatuajeMal;
        return;
    }
    if (!trabajoEditando && !tatuajeFotoData) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeFoto;
        return;
    }
    const cuerpo = { artista_id: Number(artistaId) };
    if (tatuajeFotoData) cuerpo.foto = tatuajeFotoData;
    if (!trabajoEditando) {
        cuerpo.reciente = tatuajeFiltro !== "curado";
        cuerpo.curado = tatuajeFiltro === "curado";
    }
    const res = await fetch(trabajoEditando ? "/api/trabajos/" + trabajoEditando : "/api/trabajos", {
        method: trabajoEditando ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(cuerpo)
    });
    if (res.status === 401) {
        closeSheets();
        openSheet("sesion");
        return;
    }
    if (!res.ok) {
        error.hidden = false;
        error.textContent = i18n[lang].tatuajeMal;
        return;
    }
    closeSheets();
    await Promise.all([cargarPiezasArtista(), cargarTrabajos()]);
});
let sitioActual = null;
const ORDEN_DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"];
function pintarSitio(sitio) {
    sitioActual = sitio || { horario: [], videos: [], viajes: [], secciones: [], bloques: {} };
    const bloques = sitioActual.bloques || {};
    document.querySelectorAll("[data-bloque]").forEach((el) => {
        const clave = el.dataset.bloque;
        if (!clave || bloques[clave] == null) return;
        el.hidden = bloques[clave] === false;
    });
    const dias = sitioActual.horario || [];
    const nombres = {};
    ORDEN_DIAS.forEach((dia) => { nombres[dia] = i18n[lang][dia]; });
    const abiertos = dias.filter((dia) => !dia.cerrado);
    const resumen = document.getElementById("horario-resumen");
    const nota = document.getElementById("horario-nota");
    const en = lang === "en";
    if (!abiertos.length) {
        resumen.textContent = en ? "Closed" : "Cerrado";
        nota.hidden = true;
    } else {
        const mismo = abiertos.every((dia) => dia.abre === abiertos[0].abre && dia.cierra === abiertos[0].cierra);
        const indices = abiertos.map((dia) => ORDEN_DIAS.indexOf(dia.dia));
        const seguido = indices.every((n, i) => i === 0 || n === indices[i - 1] + 1);
        const union = en ? " to " : " a ";
        const rango = !seguido || abiertos.length === 1
            ? abiertos.map((dia) => nombres[dia.dia]).join(", ")
            : nombres[abiertos[0].dia] + union + nombres[abiertos[abiertos.length - 1].dia];
        const horas = abiertos[0].abre + union + abiertos[0].cierra;
        resumen.textContent = mismo ? rango + " · " + horas : (en ? "Hours vary by day" : "El horario cambia según el día");
        const domingo = dias.find((dia) => dia.dia === "dom");
        nota.hidden = !(domingo && domingo.cerrado);
        nota.textContent = i18n[lang].domingoCerrado;
    }
    dias.forEach((dia) => {
        const celda = document.querySelector('[data-dia="' + dia.dia + '"]');
        if (!celda) return;
        celda.classList.toggle("open", !dia.cerrado);
        const span = celda.querySelector("span");
        if (span) span.textContent = dia.cerrado ? i18n[lang].cerrado : dia.abre + "–" + dia.cierra;
    });
    const rooms = document.getElementById("rooms");
    rooms.replaceChildren();
    const fotosEstudio = sitioActual.estudio || [];
    const ordenableEstudio = Boolean(sesionActual && sesionActual.activa);
    fotosEstudio.forEach((item) => {
        const article = document.createElement("article");
        article.className = "room revelar" + (ordenableEstudio ? " is-sortable" : "");
        if (ordenableEstudio) {
            article.draggable = true;
            article.addEventListener("dragstart", (event) => {
                event.dataTransfer.setData("text/estudio-id", String(item.id));
                event.dataTransfer.effectAllowed = "move";
                article.classList.add("is-dragging");
            });
            article.addEventListener("dragend", () => article.classList.remove("is-dragging"));
            article.addEventListener("dragover", (event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                article.classList.add("is-drop-target");
            });
            article.addEventListener("dragleave", () => article.classList.remove("is-drop-target"));
            article.addEventListener("drop", async (event) => {
                event.preventDefault();
                article.classList.remove("is-drop-target");
                const fromId = Number(event.dataTransfer.getData("text/estudio-id"));
                const toId = item.id;
                if (!fromId || fromId === toId) return;
                const from = fotosEstudio.findIndex((foto) => foto.id === fromId);
                const to = fotosEstudio.findIndex((foto) => foto.id === toId);
                if (from < 0 || to < 0) return;
                const [movido] = fotosEstudio.splice(from, 1);
                fotosEstudio.splice(to, 0, movido);
                sitioActual.estudio = fotosEstudio;
                const res = await fetch("/api/estudio/orden", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    credentials: "same-origin",
                    body: JSON.stringify({ ids: fotosEstudio.map((foto) => foto.id) })
                });
                if (res.status === 401) {
                    openSheet("sesion");
                    await cargarSitio();
                    return;
                }
                if (!res.ok) {
                    await cargarSitio();
                    return;
                }
                pintarSitio(sitioActual);
            });
        }
        const shot = document.createElement("div");
        shot.className = "shot";
        const titulo = campo(item, "titulo");
        if (item.foto) {
            const img = document.createElement("img");
            img.src = item.foto;
            img.alt = "";
            img.draggable = false;
            img.loading = "lazy";
            img.decoding = "async";
            const puedeAmpliar = !window.matchMedia("(max-width: 980px)").matches;
            if (puedeAmpliar) {
                const ver = document.createElement("button");
                ver.type = "button";
                ver.className = "shot-ver";
                ver.setAttribute("aria-label", titulo || ((i18n[lang] && i18n[lang].verGrande) || "Foto ampliada"));
                ver.appendChild(img);
                ver.addEventListener("click", () => {
                    const lista = fotosEstudio.filter((foto) => foto.foto).map((foto) => ({
                        src: foto.foto,
                        alt: campo(foto, "titulo") || ((i18n[lang] && i18n[lang].verGrande) || "Foto ampliada")
                    }));
                    const puesto = Math.max(0, lista.findIndex((foto) => foto.src === item.foto));
                    ampliarFotos(lista, puesto, ver);
                });
                shot.appendChild(ver);
            } else {
                shot.appendChild(img);
            }
        }
        article.append(shot, cuerpoTarjeta(titulo, ""));
        article.append(
            botonLapiz("lapiz-estudio", (lapiz) => abrirEstudio(lapiz, item)),
            botonQuitar(
                lang === "en" ? "Are you sure you want to delete this photo?" : "¿Seguro que quieres borrar esta foto?",
                "/api/estudio/" + item.id,
                () => cargarSitio()
            )
        );
        rooms.appendChild(article);
    });
    rooms.appendChild(botonMas("room-mas solo-sesion revelar", lang === "en" ? "Add a photo" : "Agregar foto", (mas) => abrirEstudio(mas)));
    syncFlechasEstudio();
    const videos = sitioActual.videos || [];
    const listaVideos = document.getElementById("videos-lista");
    document.getElementById("videos").hidden = videos.length === 0 || bloques.videos === false;
    listaVideos.replaceChildren();
    function nombreHostVideo(host) {
        if (host.includes("instagram")) return "Instagram";
        if (host.includes("tiktok")) return "TikTok";
        if (host.includes("vimeo")) return "Vimeo";
        if (host.includes("facebook") || host === "fb.watch") return "Facebook";
        return host || "Video";
    }
    function parseVideoPublico(valor) {
        const crudo = String(valor || "").trim();
        if (!crudo) return null;
        let url;
        try { url = new URL(crudo); } catch (err) { return null; }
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
        return { tipo: "externo", host: nombreHostVideo(host), url: crudo };
    }
    videos.forEach((video) => {
        const article = document.createElement("article");
        article.className = "video";
        const shot = document.createElement("div");
        shot.className = "shot";
        const titulo = campo(video, "titulo") || video.titulo || "";
        const info = parseVideoPublico(video.url);
        if (video.portada) {
            shot.classList.add("has-thumb");
            const tap = document.createElement("a");
            tap.className = "video-tap";
            tap.href = info && info.tipo === "youtube" ? "https://www.youtube.com/watch?v=" + encodeURIComponent(info.id) : video.url;
            tap.target = "_blank";
            tap.rel = "noopener";
            tap.setAttribute("aria-label", titulo || (info && info.host) || "Video");
            const img = document.createElement("img");
            img.src = "/" + String(video.portada).replace(/^\/+/, "");
            img.alt = "";
            img.loading = "lazy";
            img.decoding = "async";
            const play = document.createElement("span");
            play.className = "play";
            play.setAttribute("aria-hidden", "true");
            play.textContent = "▶";
            tap.append(img, play);
            shot.appendChild(tap);
        } else if (info && info.tipo === "youtube") {
            shot.classList.add("has-thumb");
            const tap = document.createElement("a");
            tap.className = "video-tap";
            tap.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(info.id);
            tap.target = "_blank";
            tap.rel = "noopener";
            tap.setAttribute("aria-label", titulo || "YouTube");
            const img = document.createElement("img");
            img.src = info.thumb;
            img.alt = "";
            img.loading = "lazy";
            img.decoding = "async";
            const play = document.createElement("span");
            play.className = "play";
            play.setAttribute("aria-hidden", "true");
            play.textContent = "▶";
            tap.append(img, play);
            shot.appendChild(tap);
        } else {
            shot.classList.add("is-externo");
            const enlace = document.createElement("a");
            enlace.className = "video-externo";
            enlace.href = video.url;
            enlace.target = "_blank";
            enlace.rel = "noopener";
            enlace.setAttribute("aria-label", titulo || ((info && info.host) || "Video"));
            const play = document.createElement("span");
            play.className = "play";
            play.setAttribute("aria-hidden", "true");
            play.textContent = "▶";
            const host = document.createElement("span");
            host.className = "video-host";
            host.textContent = info && info.host
                ? String(i18n[lang].videoAbrirEn || "Abrir en {red}").replace("{red}", info.host)
                : (i18n[lang].videoAbrir || "Abrir video");
            enlace.append(play, host);
            shot.appendChild(enlace);
        }
        const pie = document.createElement("div");
        pie.className = "video-pie";
        pie.textContent = titulo;
        shot.appendChild(pie);
        article.appendChild(shot);
        listaVideos.appendChild(article);
    });
    const viajes = sitioActual.viajes || [];
    const listaViajes = document.getElementById("viajes-lista");
    const sesionViajes = Boolean(sesionActual && sesionActual.activa);
    const viajesActivo = bloques.viajes !== false;
    document.getElementById("viajes").hidden = !viajesActivo || (viajes.length === 0 && !sesionViajes);
    listaViajes.replaceChildren();
    viajes.forEach((viaje) => {
        const article = document.createElement("article");
        article.className = "viaje revelar";
        const h3 = document.createElement("h3");
        h3.className = "lugar-nombre";
        h3.textContent = viaje.ciudad;
        if (viaje.pais && window.DarklinePaises) {
            const nombre = document.createElement("div");
            nombre.className = "viaje-nombre";
            const bandera = document.createElement("span");
            bandera.className = "viaje-bandera";
            bandera.style.backgroundImage = 'url("' + window.DarklinePaises.flagUrl(viaje.pais) + '")';
            bandera.setAttribute("role", "img");
            bandera.setAttribute("aria-label", window.DarklinePaises.displayName(viaje.pais, lang));
            bandera.title = window.DarklinePaises.displayName(viaje.pais, lang);
            nombre.append(bandera, h3);
            article.appendChild(nombre);
        } else article.appendChild(h3);
        const cuando = textoRangoViaje(viaje.fecha, viaje.fecha_fin);
        if (cuando) {
            const fecha = document.createElement("p");
            fecha.className = "nota";
            fecha.textContent = cuando;
            article.appendChild(fecha);
        }
        const p = document.createElement("p");
        p.textContent = viaje.detalle || "";
        article.appendChild(p);
        article.append(
            botonLapiz("lapiz-viaje", (lapiz) => abrirViaje(lapiz, viaje)),
            botonQuitar(
                lang === "en" ? "Are you sure you want to delete this trip?" : "¿Seguro que quieres borrar este viaje?",
                "/api/viajes/" + viaje.id,
                () => cargarSitio()
            )
        );
        listaViajes.appendChild(article);
    });
    listaViajes.appendChild(botonMas("room-mas viaje-mas solo-sesion revelar", lang === "en" ? "Add a trip" : "Agregar viaje", (mas) => abrirViaje(mas)));
    const extra = document.getElementById("bloques-extra");
    const nav = document.getElementById("nav");
    const contacto = nav.querySelector('[href="#contacto"]');
    nav.querySelectorAll("[data-apartado]").forEach((enlace) => enlace.remove());
    document.querySelectorAll("section[id^='apartado-']").forEach((el) => el.remove());
    extra.replaceChildren();
    (sitioActual.secciones || []).forEach((seccion) => {
        if (!seccion.visible) return;
        const ancla = "apartado-" + seccion.id;
        const enlace = document.createElement("a");
        enlace.href = "#" + ancla;
        enlace.dataset.apartado = String(seccion.id);
        enlace.textContent = seccion.titulo;
        nav.insertBefore(enlace, contacto);
        const bloque = document.createElement("section");
        bloque.id = ancla;
        const wrap = document.createElement("div");
        wrap.className = "wrap";
        const head = document.createElement("div");
        head.className = "sec-head revelar";
        const titulo = document.createElement("div");
        const h2 = document.createElement("h2");
        h2.className = "display";
        h2.textContent = seccion.titulo;
        titulo.appendChild(h2);
        if (seccion.texto) {
            const p = document.createElement("p");
            p.textContent = seccion.texto;
            titulo.appendChild(p);
        }
        head.appendChild(titulo);
        wrap.appendChild(head);
        if (seccion.fotos && seccion.fotos.length) {
            const grid = document.createElement("div");
            grid.className = "grid galeria-apartado";
            seccion.fotos.forEach((foto) => {
                const card = document.createElement("article");
                card.className = "card revelar";
                const art = document.createElement("div");
                art.className = "art";
                const nombre = String(foto.titulo || "").trim();
                const detalle = String(foto.detalle || "").trim();
                const img = document.createElement("img");
                img.src = foto.foto;
                img.alt = nombre || seccion.titulo;
                art.appendChild(img);
                card.appendChild(art);
                if (nombre || detalle) {
                    const cuerpo = document.createElement("div");
                    if (nombre) {
                        const h3 = document.createElement("h3");
                        h3.className = "nombre-pieza";
                        h3.textContent = nombre;
                        cuerpo.appendChild(h3);
                    }
                    if (detalle) {
                        const p = document.createElement("p");
                        p.textContent = detalle;
                        cuerpo.appendChild(p);
                    }
                    card.appendChild(cuerpo);
                }
                grid.appendChild(card);
            });
            wrap.appendChild(grid);
        }
        bloque.appendChild(wrap);
        extra.appendChild(bloque);
    });
    ordenarPagina(sitioActual.orden || []);
    aplicarFondoHero(sitioActual.hero_foto);
    marcarEntrada();
}
function aplicarFondoHero(foto) {
    const hero = document.querySelector("section.hero");
    if (!hero) return;
    const valor = String(foto || "").trim();
    if (valor.startsWith("uploads/")) hero.style.backgroundImage = 'url("' + valor + '")';
    else hero.style.removeProperty("background-image");
}
function actualizarCamposPago() {
    const select = document.getElementById("pago-concepto");
    const valorCampo = document.getElementById("pago-valor-campo");
    const valorInput = valorCampo && valorCampo.querySelector("input");
    const flash = select && select.value === "flash";
    const explicaDep = document.getElementById("pago-explica-deposito");
    const explicaNota = document.getElementById("pago-explica-nota");
    const explicaFlash = document.getElementById("pago-explica-flash");
    if (valorCampo) valorCampo.hidden = !flash;
    if (valorInput) {
        valorInput.required = Boolean(flash);
        if (!flash) valorInput.value = "";
    }
    if (explicaDep) explicaDep.hidden = Boolean(flash);
    if (explicaNota) explicaNota.hidden = Boolean(flash);
    if (explicaFlash) explicaFlash.hidden = !flash;
}
function textoRangoViaje(inicio, fin) {
    const partes = (iso) => {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
        if (!match) return null;
        return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    };
    const desde = partes(inicio);
    if (!desde) return inicio || "";
    const locale = lang === "en" ? "en-US" : "es-CO";
    const larga = { day: "numeric", month: "long", year: "numeric" };
    const hasta = partes(fin);
    if (!hasta || fin === inicio) return desde.toLocaleDateString(locale, larga);
    const mismoAnio = inicio.slice(0, 4) === fin.slice(0, 4);
    const textoDesde = desde.toLocaleDateString(locale, mismoAnio ? { day: "numeric", month: "long" } : larga);
    return textoDesde + (lang === "en" ? " to " : " a ") + hasta.toLocaleDateString(locale, larga);
}
function ordenarPagina(orden) {
    if (!orden.includes("videos")) {
        const indiceTrabajos = orden.indexOf("trabajos");
        orden = orden.slice();
        orden.splice(indiceTrabajos >= 0 ? indiceTrabajos + 1 : orden.length, 0, "videos");
        if (sitioActual) sitioActual.orden = orden;
    }
    const main = document.getElementById("inicio");
    const nav = document.getElementById("nav");
    const ids = { bio: "bio", artistas: "artistas", trabajos: "trabajos", videos: "videos", viajes: "viajes", agenda: "proceso", pago: "pago", estudio: "estudio", resenas: "resenas", info: "info", contacto: "contacto" };
    orden.forEach((clave) => {
        const id = ids[clave] || (String(clave).startsWith("s-") ? "apartado-" + String(clave).slice(2) : "");
        const el = id ? document.getElementById(id) : null;
        if (el) main.appendChild(el);
        let enlace = null;
        if (String(clave).startsWith("s-")) enlace = nav.querySelector('[data-apartado="' + String(clave).slice(2) + '"]');
        else if (clave === "agenda") enlace = nav.querySelector('[href="#proceso"]');
        else enlace = nav.querySelector('[href="#' + clave + '"]');
        if (enlace) nav.appendChild(enlace);
    });
    pintarMover();
}
function seccionDe(clave) {
    const ids = { bio: "bio", artistas: "artistas", trabajos: "trabajos", videos: "videos", viajes: "viajes", agenda: "proceso", pago: "pago", estudio: "estudio", resenas: "resenas", info: "info", contacto: "contacto" };
    const id = ids[clave] || (String(clave).startsWith("s-") ? "apartado-" + String(clave).slice(2) : "");
    return id ? document.getElementById(id) : null;
}
function seccionesVisibles() {
    return ((sitioActual && sitioActual.orden) || []).filter((clave) => {
        const el = seccionDe(clave);
        return el && !el.hidden;
    });
}
function botonMover(direccion, deshabilitado) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mover mover-" + direccion;
    button.disabled = deshabilitado;
    const subir = direccion === "subir";
    button.setAttribute("aria-label", lang === "en" ? (subir ? "Move section up" : "Move section down") : (subir ? "Subir sección" : "Bajar sección"));
    button.innerHTML = subir
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10l6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    return button;
}
function pintarMover() {
    document.querySelectorAll(".mover").forEach((boton) => boton.remove());
    if (!(sesionActual && sesionActual.activa) || !sitioActual) return;
    const visibles = seccionesVisibles();
    visibles.forEach((clave, indice) => {
        const wrap = seccionDe(clave).querySelector(":scope > .wrap");
        if (!wrap) return;
        const subir = botonMover("subir", indice === 0);
        const bajar = botonMover("bajar", indice === visibles.length - 1);
        subir.addEventListener("click", () => moverSeccion(clave, -1));
        bajar.addEventListener("click", () => moverSeccion(clave, 1));
        wrap.append(subir, bajar);
    });
}
async function moverSeccion(clave, delta) {
    const orden = (sitioActual.orden || []).slice();
    const visibles = seccionesVisibles();
    const vecino = visibles[visibles.indexOf(clave) + delta];
    const desde = orden.indexOf(clave);
    const hacia = orden.indexOf(vecino);
    if (!vecino || desde < 0 || hacia < 0) return;
    orden[desde] = vecino;
    orden[hacia] = clave;
    const cuerpo = { orden };
    ["artistas", "trabajos", "viajes", "agenda", "estudio", "resenas", "info", "contacto", "pago"].forEach((bloque) => {
        cuerpo[bloque] = sitioActual.bloques[bloque] !== false;
    });
    const res = await fetch("/api/bloques", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo)
    });
    if (!res.ok) return;
    const data = await res.json().catch(() => ({}));
    sitioActual.orden = (data && data.orden) || orden;
    if (data && data.bloques) {
        sitioActual.bloques = Object.assign({}, sitioActual.bloques || {}, data.bloques);
    }
    ordenarPagina(sitioActual.orden);
}
async function cargarSitio() {
    const data = await fetchJson("/api/sitio");
    if (data && data.horario) {
        pintarSitio(data);
        applyLang(lang);
    }
}
const MAPS_EMBED =
    "https://maps.google.com/maps?q=Cra.+21+%23169-76,+Bogot%C3%A1,+Colombia&ll=4.74966,-74.04393&z=17&output=embed&iwloc=near";

function pintarResenasGoogle() {
    const mapa = document.querySelector("#resenas [data-resenas-mapa]");
    if (!mapa) return;
    const textos = sitioActual && sitioActual.textos && sitioActual.textos[lang];
    const titulo = (textos && textos.mapaTitulo) || i18n[lang].mapaTitulo || "Mapa del estudio";
    const hl = lang === "en" ? "en" : "es";
    const src = MAPS_EMBED + "&hl=" + hl;
    if (mapa.getAttribute("src") !== src) mapa.setAttribute("src", src);
    mapa.setAttribute("title", titulo);
}
function pintarDinamico() {
    pintarArtistas();
    pintarGaleria();
    if (sitioActual) pintarSitio(sitioActual);
}
async function cargarTrabajos() {
    pageSize = pageSizeActual();
    const data = await fetchJson("/api/trabajos?page=" + page + "&limit=" + pageSize + "&artista=" + encodeURIComponent(artistFilter) + "&estilo=&filtro=" + encodeURIComponent(pieceFilter) + "&lang=" + encodeURIComponent(lang));
    trabajosCache = data && Array.isArray(data.items) ? data : { items: [], page: 1, limit: pageSize, total: 0 };
    pintarGaleria();
}
function cargarPiezasArtista() {
    pintarArtistas();
}
async function cargarArtistas() {
    const data = await fetchJson("/api/artistas?lang=" + encodeURIComponent(lang));
    const items = data && Array.isArray(data.items) ? data.items.slice() : [];
    items.sort((a, b) => {
        const ao = Number(a && a.orden);
        const bo = Number(b && b.orden);
        const aOk = Number.isFinite(ao) ? ao : Number.MAX_SAFE_INTEGER;
        const bOk = Number.isFinite(bo) ? bo : Number.MAX_SAFE_INTEGER;
        if (aOk !== bOk) return aOk - bOk;
        return Number(a && a.id) - Number(b && b.id);
    });
    artistasCache = items;
    pintarArtistas();
}
document.querySelector(".filters")?.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    document.querySelectorAll(".filters .chip").forEach((item) => item.setAttribute("aria-pressed", String(item === chip)));
    pieceFilter = chip.dataset.filter;
    page = 1;
    cargarTrabajos();
});
document.querySelector(".galeria-carril")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (!button || button.hidden) return;
    const total = Number(trabajosCache.total) || 0;
    const limit = Number(trabajosCache.limit) || pageSize;
    const pages = Math.max(1, Math.ceil(total / limit));
    page = Math.min(pages, Math.max(1, page + Number(button.dataset.page)));
    cargarTrabajos();
});
(function swipeGaleria() {
    if (!gallery) return;
    let inicio = null;
    gallery.addEventListener("touchstart", (event) => {
        const t = event.changedTouches[0];
        if (!t) return;
        inicio = { x: t.clientX, y: t.clientY };
    }, { passive: true });
    gallery.addEventListener("touchcancel", () => { inicio = null; }, { passive: true });
    gallery.addEventListener("touchend", (event) => {
        if (!inicio) return;
        const t = event.changedTouches[0];
        const start = inicio;
        inicio = null;
        if (!t) return;
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        const total = Number(trabajosCache.total) || 0;
        const limit = Number(trabajosCache.limit) || pageSize;
        const pages = Math.max(1, Math.ceil(total / limit));
        const delta = dx < 0 ? 1 : -1;
        const destino = page + delta;
        if (destino < 1 || destino > pages) return;
        page = destino;
        cargarTrabajos();
    }, { passive: true });
})();
function syncFlechasEstudio() {
    const rooms = document.getElementById("rooms");
    const atras = document.querySelector(".estudio-atras");
    const sigue = document.querySelector(".estudio-sigue");
    if (!rooms || !atras || !sigue) return;
    const max = Math.max(0, rooms.scrollWidth - rooms.clientWidth);
    atras.hidden = rooms.scrollLeft <= 4;
    sigue.hidden = rooms.scrollLeft >= max - 4;
}
(function carrilEstudio() {
    const rooms = document.getElementById("rooms");
    const carril = document.querySelector(".estudio-carril");
    if (!rooms || !carril) return;
    rooms.addEventListener("scroll", syncFlechasEstudio, { passive: true });
    window.addEventListener("resize", syncFlechasEstudio);
    carril.addEventListener("click", (event) => {
        const button = event.target.closest("[data-estudio]");
        if (!button || button.hidden) return;
        const delta = Number(button.dataset.estudio);
        if (!delta) return;
        rooms.scrollBy({ left: delta * rooms.clientWidth, behavior: "smooth" });
    });
    syncFlechasEstudio();
})();
const before = document.getElementById("before");
const handle = document.getElementById("handle");
const ba = document.getElementById("ba");
if (ba && before && handle) {
    let split = 54;
    function paintSplit(next) {
        split = Math.min(92, Math.max(8, next));
        before.style.clipPath = "inset(0 " + (100 - split) + "% 0 0)";
        handle.style.left = split + "%";
        handle.setAttribute("aria-valuenow", String(Math.round(split)));
    }
    ba.addEventListener("pointerdown", (event) => {
        ba.setPointerCapture(event.pointerId);
        const rect = ba.getBoundingClientRect();
        paintSplit(((event.clientX - rect.left) / rect.width) * 100);
    });
    ba.addEventListener("pointermove", (event) => {
        if (!ba.hasPointerCapture(event.pointerId)) return;
        const rect = ba.getBoundingClientRect();
        paintSplit(((event.clientX - rect.left) / rect.width) * 100);
    });
    handle.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") paintSplit(split - 4);
        if (event.key === "ArrowRight") paintSplit(split + 4);
    });
    paintSplit(split);
}
let dialogOpener = null;
function focusable(root) {
    return [...root.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")].filter((el) => !el.closest("[hidden]") && el.getClientRects().length > 0);
}
function closeSheets() {
    const opener = dialogOpener;
    const wasOpen = document.querySelector(".sheet.is-open");
    document.querySelectorAll(".sheet.is-open").forEach((sheet) => sheet.classList.remove("is-open"));
    document.body.style.overflow = "";
    dialogOpener = null;
    if (wasOpen && opener && typeof opener.focus === "function") opener.focus();
}
function openSheet(id, opener) {
    const sheet = document.getElementById(id);
    if (!sheet) return;
    document.querySelectorAll(".sheet.is-open").forEach((item) => item.classList.remove("is-open"));
    dialogOpener = opener || document.activeElement;
    sheet.classList.add("is-open");
    if (id === "sesion") document.getElementById("sesion-error").hidden = true;
    document.body.style.overflow = "hidden";
    const first = focusable(sheet)[0];
    if (first) first.focus();
}
document.body.addEventListener("click", (event) => {
    if (event.target.closest("a[href*='wa.me']")) return;
    const open = event.target.closest("[data-open]");
    const ampliar = document.getElementById("ampliar");
    const ampliarAbierta = ampliar && ampliar.classList.contains("is-open");
    const fondoAmpliar = ampliarAbierta
        && event.target instanceof Element
        && event.target.closest("#ampliar")
        && !event.target.closest(".ampliar-marco, .ampliar-atras, .ampliar-sigue, #ampliar > .x");
    const closing = event.target.matches(".sheet") || event.target.closest("[data-close]") || fondoAmpliar;
    if (open && open.dataset.open !== "whatsapp" && !closing) openSheet(open.dataset.open, open);
    if (closing) closeSheets();
});
document.addEventListener("keydown", (event) => {
    const sheet = document.querySelector(".sheet.is-open");
    if (event.key === "Escape") {
        if (sheet) closeSheets();
        cerrarMenu();
        cerrarPanel();
        return;
    }
    if (event.key !== "Tab" || !sheet) return;
    const items = focusable(sheet);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    } else if (!sheet.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
    }
});
let lang = "es";
try { lang = localStorage.getItem("darkline-lang") === "en" ? "en" : "es"; } catch (e) {}
let sesionActual = { activa: false };
if (/[?&](actual|nueva|nueva2|clave)=/.test(location.search)) {
    history.replaceState(null, "", location.pathname + location.hash);
}
let avisoTimer = 0;
function mostrarClaveOk() {
    const aviso = document.getElementById("clave-aviso");
    aviso.querySelector("p").textContent = i18n[lang].claveOk;
    aviso.hidden = false;
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => {
        aviso.hidden = true;
        aviso.querySelector("p").textContent = "";
    }, 5000);
}
function estadoClave(actual, nueva, nueva2) {
    return {
        larga: nueva.length >= 8,
        mayus: /[A-ZÁÉÍÓÚÜÑ]/.test(nueva),
        minus: /[a-záéíóúüñ]/.test(nueva),
        numero: /\d/.test(nueva),
        simbolo: /[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/.test(nueva),
        distinta: nueva.length > 0 && nueva !== actual,
        coincide: nueva.length > 0 && nueva === nueva2
    };
}
function pintarReglas(form) {
    const objetivo = form && form.elements ? form : document.getElementById("form-clave");
    const actual = objetivo.elements.actual ? objetivo.elements.actual.value : "";
    const estado = estadoClave(actual, objetivo.elements.nueva.value, objetivo.elements.nueva2.value);
    let todas = true;
    objetivo.querySelectorAll("[data-regla]").forEach((item) => {
        const ok = Boolean(estado[item.dataset.regla]);
        if (!ok) todas = false;
        item.classList.toggle("is-ok", ok);
        item.querySelector(".marca").textContent = ok ? "✓" : "×";
    });
    return todas;
}
document.querySelectorAll("#form-clave input, #form-restablecer input").forEach((input) => {
    input.addEventListener("input", () => pintarReglas(input.form));
});
function pintarOjo(button, visible) {
    const input = button.parentElement.querySelector("input");
    if (!input) return;
    input.type = visible ? "text" : "password";
    button.classList.toggle("is-on", visible);
    button.setAttribute("aria-pressed", String(visible));
    button.setAttribute("aria-label", i18n[lang][visible ? "ocultarClave" : "verClave"]);
}
function cerrarOjos(form) {
    form.querySelectorAll(".ojo").forEach((button) => pintarOjo(button, false));
}
document.querySelectorAll(".ojo").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        pintarOjo(button, button.getAttribute("aria-pressed") !== "true");
    });
});
const entrarBtn = document.getElementById("entrar");
const perfilMenu = document.getElementById("perfil-menu");
const perfilCaret = entrarBtn.querySelector(".perfil-caret");
function cerrarMenu() {
    perfilMenu.hidden = true;
    perfilMenu.classList.remove("is-open");
    entrarBtn.setAttribute("aria-expanded", "false");
    document.getElementById("top")?.classList.remove("is-perfil");
}
function pintarSesion() {
    const activa = Boolean(sesionActual && sesionActual.activa && sesionActual.correo);
    const nombre = activa ? String(sesionActual.nombre || "").trim() : "";
    const saludo = document.getElementById("saludo");
    const texto = nombre ? (lang === "en" ? "Hi, " : "Hola, ") + nombre : "";
    saludo.hidden = !nombre;
    saludo.textContent = texto;
    perfilCaret.hidden = !activa;
    entrarBtn.dataset.i18n = activa ? "sesionAbierta" : "entrar";
    entrarBtn.setAttribute("aria-label", texto || i18n[lang].entrar);
    entrarBtn.classList.toggle("is-in", activa);
    entrarBtn.setAttribute("aria-pressed", String(activa));
    document.getElementById("perfil-solicitudes").hidden = !activa;
    document.getElementById("perfil-editar").hidden = !activa;
    const viajesSec = document.getElementById("viajes");
    if (sitioActual && viajesSec) {
        const viajesActivo = !sitioActual.bloques || sitioActual.bloques.viajes !== false;
        viajesSec.hidden = !viajesActivo || ((sitioActual.viajes || []).length === 0 && !activa);
    }
    document.querySelectorAll(".lapiz, .solo-sesion").forEach((boton) => {
        boton.hidden = !activa;
        if (boton.classList.contains("lapiz")) boton.setAttribute("aria-label", lang === "en" ? "Edit" : "Editar");
    });
    pintarMover();
    if (!activa) cerrarEditor();
    if (!activa) {
        cerrarMenu();
        mostrarSesionEntrar();
        document.getElementById("sesion-title").dataset.i18n = "sesionTitle";
        document.getElementById("sesion-title").textContent = i18n[lang].sesionTitle;
        document.getElementById("form-clave").reset();
        cerrarOjos(document.getElementById("form-clave"));
        pintarReglas();
        document.getElementById("clave-error").hidden = true;
        document.getElementById("perfil-error").hidden = true;
    }
}
let olvidoCorreo = "";
function tituloSesion(clave) {
    const title = document.getElementById("sesion-title");
    title.dataset.i18n = clave;
    title.textContent = i18n[lang][clave];
}
function mostrarSesionEntrar() {
    document.getElementById("sesion-entrar").hidden = false;
    document.getElementById("sesion-olvido").hidden = true;
    document.getElementById("sesion-activa").hidden = true;
    document.getElementById("olvido-nota").hidden = false;
    document.getElementById("form-olvido").hidden = false;
    document.getElementById("form-restablecer").hidden = true;
    document.getElementById("olvido-error").hidden = true;
    document.getElementById("restablecer-error").hidden = true;
    tituloSesion("sesionTitle");
}
function mostrarOlvido() {
    document.getElementById("sesion-entrar").hidden = true;
    document.getElementById("sesion-activa").hidden = true;
    document.getElementById("sesion-olvido").hidden = false;
    document.getElementById("olvido-nota").hidden = false;
    document.getElementById("form-olvido").hidden = false;
    document.getElementById("form-restablecer").hidden = true;
    document.getElementById("olvido-error").hidden = true;
    document.getElementById("restablecer-error").hidden = true;
    tituloSesion("olvidoTitle");
    openSheet("sesion", entrarBtn);
}
function abrirClave() {
    cerrarMenu();
    document.getElementById("sesion-entrar").hidden = true;
    document.getElementById("sesion-olvido").hidden = true;
    document.getElementById("sesion-activa").hidden = false;
    document.getElementById("sesion-title").dataset.i18n = "cambiarClave";
    document.getElementById("sesion-title").textContent = i18n[lang].cambiarClave;
    openSheet("sesion", entrarBtn);
}
async function cerrarSesion() {
    const button = document.getElementById("perfil-salir");
    const error = document.getElementById("perfil-error");
    error.hidden = true;
    button.disabled = true;
    try {
        const response = await fetch("/api/sesion/cerrar", {
            method: "POST",
            headers: { "Accept": "application/json" },
            credentials: "same-origin"
        });
        if (!response.ok) {
            error.textContent = i18n[lang].sesionSalirMal;
            error.hidden = false;
            return;
        }
        sesionActual = { activa: false };
        pintarSesion();
        closeSheets();
    } catch (err) {
        error.textContent = i18n[lang].sesionSalirMal;
        error.hidden = false;
    } finally {
        button.disabled = false;
    }
}
async function leerSesion() {
    try {
        const response = await fetch("/api/sesion", {
            headers: { "Accept": "application/json" },
            credentials: "same-origin"
        });
        sesionActual = response.ok ? await response.json() : { activa: false };
    } catch (err) {
        sesionActual = { activa: false };
    }
    pintarSesion();
}
document.getElementById("form-sesion").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("sesion-error");
    const button = form.querySelector("[type=submit]");
    const data = new FormData(form);
    error.hidden = true;
    button.disabled = true;
    try {
        const response = await fetch("/api/sesion", {
            method: "POST",
            headers: { "Accept": "application/json", "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({
                correo: String(data.get("correo") || ""),
                clave: String(data.get("clave") || "")
            })
        });
        if (!response.ok) {
            error.textContent = i18n[lang].sesionMal;
            error.hidden = false;
            return;
        }
        const body = await response.json();
        form.reset();
        cerrarOjos(form);
        sesionActual = { activa: true, correo: body.correo || "", nombre: body.nombre || "" };
        pintarSesion();
        closeSheets();
    } catch (err) {
        error.textContent = i18n[lang].sesionMal;
        error.hidden = false;
    } finally {
        button.disabled = false;
    }
});
document.getElementById("form-clave").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("clave-error");
    const button = form.querySelector("[type=submit]");
    const data = new FormData(form);
    const actual = String(data.get("actual") || "");
    const nueva = String(data.get("nueva") || "");
    const nueva2 = String(data.get("nueva2") || "");
    error.hidden = true;
    const reglasOk = pintarReglas();
    if (!actual) {
        error.textContent = i18n[lang].claveActualVacia;
        error.hidden = false;
        return;
    }
    if (!reglasOk) return;
    button.disabled = true;
    try {
        const response = await fetch("/api/sesion/clave", {
            method: "POST",
            headers: { "Accept": "application/json", "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ actual, nueva })
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) {
            if (body.error === "sesion") {
                sesionActual = { activa: false };
                pintarSesion();
                return;
            }
            const key = body.error === "actual" ? "claveActualMal"
                : body.error === "corta" ? "claveCorta"
                : body.error === "mayus" ? "reglaMayus"
                : body.error === "minus" ? "reglaMinus"
                : body.error === "numero" ? "reglaNumero"
                : body.error === "simbolo" ? "reglaSimbolo"
                : body.error === "igual" ? "claveIgual"
                : "claveMal";
            error.textContent = i18n[lang][key];
            error.hidden = false;
            return;
        }
        form.reset();
        cerrarOjos(form);
        pintarReglas();
        closeSheets();
        mostrarClaveOk();
    } catch (err) {
        error.textContent = i18n[lang].claveMal;
        error.hidden = false;
    } finally {
        button.disabled = false;
    }
});
entrarBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    if (sesionActual && sesionActual.activa) {
        const abrir = !perfilMenu.classList.contains("is-open");
        perfilMenu.hidden = !abrir;
        perfilMenu.classList.toggle("is-open", abrir);
        entrarBtn.setAttribute("aria-expanded", String(abrir));
        const topbar = document.getElementById("top");
        if (topbar) {
            topbar.classList.toggle("is-perfil", abrir);
            if (abrir) topbar.classList.add("is-open");
        }
        return;
    }
    cerrarMenu();
    mostrarSesionEntrar();
    openSheet("sesion", entrarBtn);
});
document.getElementById("olvido-abrir").addEventListener("click", () => mostrarOlvido());
document.getElementById("olvido-volver").addEventListener("click", () => mostrarSesionEntrar());
document.getElementById("form-olvido").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("olvido-error");
    const button = form.querySelector("[type=submit]");
    const correo = String(new FormData(form).get("correo") || "").trim();
    error.hidden = true;
    if (!correo) {
        error.textContent = i18n[lang].olvidoVacio;
        error.hidden = false;
        return;
    }
    button.disabled = true;
    try {
        const response = await fetch("/api/sesion/olvido", {
            method: "POST",
            headers: { "Accept": "application/json", "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ correo })
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) {
            error.textContent = i18n[lang][body.error === "espera" ? "olvidoEspera" : "olvidoCorreoMal"];
            error.hidden = false;
            return;
        }
        olvidoCorreo = correo;
        form.hidden = true;
        document.getElementById("olvido-nota").hidden = false;
        document.getElementById("form-restablecer").hidden = false;
        pintarReglas(document.getElementById("form-restablecer"));
    } catch (err) {
        error.textContent = i18n[lang].olvidoCorreoMal;
        error.hidden = false;
    } finally {
        button.disabled = false;
    }
});
document.getElementById("form-restablecer").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById("restablecer-error");
    const button = form.querySelector("[type=submit]");
    const data = new FormData(form);
    const codigo = String(data.get("codigo") || "").trim();
    const nueva = String(data.get("nueva") || "");
    const nueva2 = String(data.get("nueva2") || "");
    error.hidden = true;
    if (!pintarReglas(form)) return;
    if (!/^\d{6}$/.test(codigo)) {
        error.textContent = i18n[lang].olvidoCodigoMal;
        error.hidden = false;
        return;
    }
    button.disabled = true;
    try {
        const response = await fetch("/api/sesion/restablecer", {
            method: "POST",
            headers: { "Accept": "application/json", "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ correo: olvidoCorreo, codigo, nueva, nueva2 })
        });
        const body = await response.json().catch(() => ({}));
        if (!response.ok) {
            const key = body.error === "corta" ? "claveCorta"
                : body.error === "mayus" ? "reglaMayus"
                : body.error === "minus" ? "reglaMinus"
                : body.error === "numero" ? "reglaNumero"
                : body.error === "simbolo" ? "reglaSimbolo"
                : body.error === "igual" ? "claveIgual"
                : body.error === "codigo" ? "olvidoCodigoMal"
                : "claveMal";
            error.textContent = i18n[lang][key];
            error.hidden = false;
            return;
        }
        form.reset();
        cerrarOjos(form);
        pintarReglas(form);
        document.getElementById("form-olvido").reset();
        mostrarSesionEntrar();
        closeSheets();
        mostrarClaveOk();
    } catch (err) {
        error.textContent = i18n[lang].claveMal;
        error.hidden = false;
    } finally {
        button.disabled = false;
    }
});
document.getElementById("perfil-clave").addEventListener("click", () => abrirClave());
document.getElementById("perfil-salir").addEventListener("click", () => cerrarSesion());
document.addEventListener("click", (event) => {
    if (!document.getElementById("perfil").contains(event.target)) cerrarMenu();
});
const temaBtn = document.getElementById("tema");
const idiomaBtn = document.getElementById("idioma");
const CAMPOS_TEXTO = {
    hero: [
        { clave: "h1a", es: "Línea 1", en: "Line 1", max: 40 },
        { clave: "h1b", es: "Línea 2", en: "Line 2", max: 40 }
    ],
    bajada: [{ clave: "bajada", es: "Texto", en: "Text", largo: true, max: 240 }],
    verTrabajos: [{ clave: "verTrabajos", es: "Texto", en: "Text", max: 80 }],
    bio: [
        { clave: "quienes", es: "Título", en: "Title", max: 60 },
        { clave: "bio", es: "Texto", en: "Text", largo: true, max: 800 },
        { clave: "bioLink", es: "Enlace", en: "Link", max: 80 },
        { clave: "bioRest", es: "Texto que sigue al enlace", en: "Text after the link", max: 80 }
    ],
    pago: [
        { clave: "caminos", es: "Título", en: "Title", max: 80 },
        { clave: "pagarDeposito", es: "Botón", en: "Button", max: 40 }
    ],
    direccion: [
        { clave: "lugarDireccion", es: "Dirección", en: "Address", max: 120 }
    ],
    info: [
        { clave: "infoKicker", es: "Antetítulo", en: "Kicker", max: 60 },
        { clave: "infoTitulo", es: "Título", en: "Title", max: 80 },
        { clave: "infoIntro", es: "Introducción", en: "Introduction", largo: true, max: 280 },
        { clave: "infoAftercareTitulo", es: "Cuidados · título", en: "Aftercare · title", max: 80 },
        { clave: "infoAftercare1", es: "Cuidados · 1", en: "Aftercare · 1", largo: true, max: 280 },
        { clave: "infoAftercare2", es: "Cuidados · 2", en: "Aftercare · 2", largo: true, max: 280 },
        { clave: "infoAftercare3", es: "Cuidados · 3", en: "Aftercare · 3", largo: true, max: 280 },
        { clave: "infoAftercare4", es: "Cuidados · 4", en: "Aftercare · 4", largo: true, max: 280 },
        { clave: "infoDepositoTitulo", es: "Depósito · título", en: "Deposit · title", max: 80 },
        { clave: "infoDeposito1", es: "Depósito · 1", en: "Deposit · 1", largo: true, max: 320 },
        { clave: "infoDeposito2", es: "Depósito · 2", en: "Deposit · 2", largo: true, max: 280 },
        { clave: "infoCancelacionTitulo", es: "Cancelación · título", en: "Cancellation · title", max: 80 },
        { clave: "infoCancelacion1", es: "Cancelación · 1", en: "Cancellation · 1", largo: true, max: 280 },
        { clave: "infoCancelacion2", es: "Cancelación · 2", en: "Cancellation · 2", largo: true, max: 280 },
        { clave: "infoEdadTitulo", es: "Edad · título", en: "Age · title", max: 80 },
        { clave: "infoEdad1", es: "Edad · 1", en: "Age · 1", largo: true, max: 240 },
        { clave: "infoEdad2", es: "Edad · 2", en: "Age · 2", largo: true, max: 240 }
    ]
};
function cerrarEditor() {
    document.querySelectorAll(".editor-inline").forEach((form) => form.remove());
}
function textoActual(clave) {
    const propio = sitioActual && sitioActual.textos && sitioActual.textos[lang] && sitioActual.textos[lang][clave];
    return propio || (i18n[lang][clave] || "");
}
function abrirEditor(grupo, ancla) {
    cerrarEditor();
    const form = document.createElement("form");
    form.className = "editor-inline";
    CAMPOS_TEXTO[grupo].forEach((campo) => {
        const label = document.createElement("label");
        label.textContent = lang === "en" ? campo.en : campo.es;
        const input = document.createElement(campo.largo ? "textarea" : "input");
        input.name = campo.clave;
        input.maxLength = campo.max;
        input.value = textoActual(campo.clave);
        label.appendChild(input);
        form.appendChild(label);
    });
    const acciones = document.createElement("div");
    acciones.className = "acciones";
    const guardar = document.createElement("button");
    guardar.className = "btn";
    guardar.type = "submit";
    guardar.textContent = lang === "en" ? "Save" : "Guardar";
    const cancelar = document.createElement("button");
    cancelar.className = "btn sec";
    cancelar.type = "button";
    cancelar.textContent = lang === "en" ? "Cancel" : "Cancelar";
    cancelar.addEventListener("click", cerrarEditor);
    acciones.append(guardar, cancelar);
    form.appendChild(acciones);
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const campos = {};
        CAMPOS_TEXTO[grupo].forEach((campo) => { campos[campo.clave] = form[campo.clave].value; });
        guardar.disabled = true;
        guardar.classList.add("is-loading");
        guardar.setAttribute("aria-busy", "true");
        let rueda = guardar.querySelector(".rueda");
        if (!rueda) {
            rueda = document.createElement("span");
            rueda.className = "rueda";
            rueda.setAttribute("aria-hidden", "true");
            guardar.insertBefore(rueda, guardar.firstChild);
        }
        try {
            const res = await fetch("/api/textos", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ idioma: lang, campos })
            });
            if (res.status === 401) return;
            if (!res.ok) return;
            const data = await res.json().catch(() => ({}));
            if (sitioActual && data.textos) sitioActual.textos = data.textos;
            else if (sitioActual) {
                sitioActual.textos = sitioActual.textos || { es: {}, en: {} };
                sitioActual.textos[lang] = Object.assign({}, sitioActual.textos[lang] || {}, campos);
            }
            cerrarEditor();
            applyLang(lang);
        } finally {
            guardar.disabled = false;
            guardar.classList.remove("is-loading");
            guardar.setAttribute("aria-busy", "false");
            const spinner = guardar.querySelector(".rueda");
            if (spinner) spinner.remove();
        }
    });
    ancla.appendChild(form);
}
document.querySelectorAll(".lapiz").forEach((boton) => {
    boton.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (boton.classList.contains("lapiz-hero")) return;
        const ancla = boton.closest(".hero-titulo, .bajada, .stage-box, .bio, .pago-cta, #bloque-pago, .resenas-google-meta, .info-caja");
        if (ancla) abrirEditor(boton.dataset.editar, ancla);
    });
});
(function cablearHeroFoto() {
    const lapiz = document.getElementById("hero-foto-lapiz");
    if (!lapiz) return;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
    input.hidden = true;
    document.body.appendChild(input);
    lapiz.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!(sesionActual && sesionActual.activa)) return;
        input.value = "";
        input.click();
    });
    input.addEventListener("change", async () => {
        const archivo = input.files && input.files[0];
        input.value = "";
        if (!archivo) return;
        if (!fotoPermitida(archivo)) return;
        let src = "";
        try {
            src = await prepararFotoParaRecorte(archivo);
        } catch (err) {
            return;
        }
        const data = await abrirRecorte(src, { salida: 1280, calidad: 0.82, estudio: true });
        if (src.startsWith("blob:")) URL.revokeObjectURL(src);
        if (!data) return;
        const res = await fetch("/api/hero", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ foto: data })
        });
        if (res.status === 401) {
            openSheet("sesion");
            return;
        }
        if (!res.ok) return;
        await cargarSitio();
    });
})();
function applyLang(next) {
    cerrarEditor();
    lang = next;
    try { localStorage.setItem("darkline-lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
    const textos = sitioActual && sitioActual.textos && sitioActual.textos[lang];
    if (window.DarklinePaises) window.DarklinePaises.fillSelect(document.querySelector("#form-viaje-pagina select[name=pais]"), lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const propio = textos && textos[el.dataset.i18n];
        const value = propio || i18n[lang][el.dataset.i18n];
        if (value == null) return;
        if (el.classList.contains("tool-icon")) {
            el.setAttribute("aria-label", value);
            return;
        }
        el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
        const value = i18n[lang][el.dataset.i18nPh];
        if (value != null) el.placeholder = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const value = i18n[lang][el.dataset.i18nAria];
        if (value != null) el.setAttribute("aria-label", value);
    });
    pintarResenasGoogle();
    const claro = document.documentElement.classList.contains("claro");
    idiomaBtn.setAttribute("aria-label", lang === "es" ? "Cambiar a inglés" : "Switch to Spanish");
    temaBtn.setAttribute("aria-label", claro
        ? (lang === "es" ? "Versión oscura" : "Dark version")
        : (lang === "es" ? "Versión clara" : "Light version"));
    pintarDinamico();
    pintarSesion();
    document.querySelectorAll(".ojo").forEach((button) => {
        const visible = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-label", i18n[lang][visible ? "ocultarClave" : "verClave"]);
    });
}
function enPantalla(el) {
    const caja = el.getBoundingClientRect();
    const alto = window.innerHeight || document.documentElement.clientHeight;
    const ancho = window.innerWidth || document.documentElement.clientWidth;
    return caja.bottom > 0 && caja.right > 0 && caja.top < alto && caja.left < ancho;
}
const vistos = new Set();
const entrada = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("entro");
        vistos.delete(entry.target);
        entrada.unobserve(entry.target);
    });
}, { threshold: 0, rootMargin: "0px 0px -8px 0px" });
function marcarEntrada() {
    if (!document.documentElement.classList.contains("anima")) return;
    document.querySelectorAll(".revelar:not(.entro)").forEach((el) => {
        const idx = [...el.parentElement.children].filter((nodo) => nodo.classList.contains("revelar")).indexOf(el);
        if (idx > 0 && !el.style.transitionDelay) el.style.transitionDelay = Math.min(idx, 5) * 70 + "ms";
        if (enPantalla(el)) {
            el.classList.add("entro");
            vistos.delete(el);
            entrada.unobserve(el);
            return;
        }
        if (vistos.has(el)) return;
        vistos.add(el);
        entrada.observe(el);
    });
}
window.addEventListener("scroll", marcarEntrada, { passive: true });
window.addEventListener("resize", marcarEntrada);
setInterval(marcarEntrada, 600);
function applyTema(claro) {
    document.documentElement.classList.toggle("claro", claro);
    try { localStorage.setItem("darkline-tema", claro ? "claro" : "oscuro"); } catch (e) {}
    temaBtn.setAttribute("aria-pressed", String(claro));
    applyLang(lang);
}
document.getElementById("pagar-deposito").addEventListener("click", () => {
    actualizarCamposPago();
    openSheet("pago-form", document.getElementById("pagar-deposito"));
});
const pagoConcepto = document.getElementById("pago-concepto");
if (pagoConcepto) pagoConcepto.addEventListener("change", actualizarCamposPago);
actualizarCamposPago();
document.getElementById("form-pago").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.target;
    const error = document.getElementById("pago-form-error");
    const pendiente = document.getElementById("deposito-pendiente");
    const sent = document.getElementById("pago-sent");
    if (error) { error.hidden = true; error.textContent = ""; }
    const datos = new FormData(form);
    const concepto = String(datos.get("concepto") || "") === "flash" ? "flash" : "deposito";
    const cuerpo = {
        concepto,
        nombre: String(datos.get("nombre") || "").trim()
    };
    const solicitud = String(datos.get("solicitud_id") || "").replace(/[^\d]/g, "");
    if (solicitud) cuerpo.solicitud_id = solicitud;
    if (concepto === "flash") cuerpo.valor = String(datos.get("valor") || "").trim();
    const boton = form.querySelector('button[type="submit"]');
    if (boton) boton.disabled = true;
    try {
        const res = await fetch("/api/pagos/iniciar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cuerpo)
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data && data.listo && typeof data.url === "string" && data.url.startsWith("https://checkout.wompi.co/")) {
            window.location.assign(data.url);
            return;
        }
        if (res.ok && data && data.listo === false) {
            if (pendiente) pendiente.hidden = false;
            if (error) {
                error.hidden = false;
                error.textContent = i18n[lang].depositoPendiente || "";
            }
            return;
        }
        if (error) {
            error.hidden = false;
            error.textContent = i18n[lang].pagoMal || "";
        }
        if (sent) sent.classList.remove("is-on");
    } catch (e) {
        if (error) {
            error.hidden = false;
            error.textContent = i18n[lang].pagoMal || "";
        }
    } finally {
        if (boton) boton.disabled = false;
    }
});
idiomaBtn.addEventListener("click", () => applyLang(lang === "es" ? "en" : "es"));
temaBtn.addEventListener("click", () => applyTema(!document.documentElement.classList.contains("claro")));
applyTema(document.documentElement.classList.contains("claro"));
leerSesion();
Promise.all([cargarArtistas(), cargarTrabajos(), cargarSitio(), pintarResenasGoogle()]);
