const DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"];
const APARTADOS = ["bio", "artistas", "trabajos", "videos", "viajes", "agenda", "pago", "estudio", "resenas", "info", "contacto"];
const BLOQUES_TOGGLE = ["bio", "artistas", "trabajos", "videos", "viajes", "agenda", "estudio", "resenas", "info", "contacto", "pago"];
const ERRORES = ["entra", "error", "videosVisibilidadError", "portadaVideoNoGuardada", "falta", "foto", "fotoMedios", "fecha", "repetido", "horario", "url", "largo"];
const i18n = {
    es: {
        volver: "Volver atrás", titulo: "Editar página",
        entra: "Entra desde el inicio para editar la página.",
        error: "No se pudo guardar.",
        videosVisibilidadError: "No se guardó la visibilidad de Videos. Actualiza el servidor y vuelve a intentarlo.",
        portadaVideoNoGuardada: "El servidor no confirmó la miniatura. Reinicia el servidor local y vuelve a guardar el video.",
        guardado: "Cambios guardados",
        sinGuardar: "Tienes cambios sin guardar",
        guardarCambios: "Guardar cambios", guardarHorario: "Guardar horario",
        pestanaPagina: "Página", pestanaTatuadores: "Artistas", pestanaHorario: "Horario", pestanaMedios: "Fotos", pestanaVideos: "Videos", pestanaViajes: "Viajes", pestanaPagos: "Pagos",
        tatuadoresNota: "Gestiona los artistas que aparecen en la página.",
        artistasTitulo: "Artistas del sitio",
        nombreTatuador: "Nombre", estiloTatuador: "Estilo", bioTatuador: "Biografía", fotoTatuador: "Foto",
        fotoPerfil: "Foto de perfil", cambiarFoto: "Cambiar foto",
        agregarTatuador: "Agregar artista", editarTatuador: "Editar artista", guardarTatuador: "Guardar artista",
        cancelarTatuador: "Cancelar", quitarTatuador: "Eliminar", editarEste: "Editar",
        confirmarTatuador: "¿Quitar a este artista de la página?",
        pagosConfigTitulo: "Configuración de pagos",
        pagosConfigSub: "Administra el botón de pago y consulta los pagos recibidos.",
        pagoBotonTitulo: "Botón de pago",
        pagoTexto: "Mostrar el botón de pago en la página",
        pagoBotonActivo: "Activo",
        pagoBotonOculto: "Oculto",
        depositoMonto: "Depósito de reserva",
        depositoMontoNota: "Este monto usa el botón Pagar de la página. Los flash se cobran con el valor acordado en el formulario.",
        pagosLista: "Pagos recibidos",
        pagoVacio: "Todavía no hay pagos registrados.",
        pagoVacioSub: "Cuando recibas un pago, aparecerá aquí.",
        pagoEstadoPendiente: "Pendiente",
        pagoEstadoAprobado: "Aprobado",
        pagoEstadoRechazado: "Rechazado",
        pagoConceptoDeposito: "Depósito",
        pagoConceptoFlash: "Flash",
        pagoRef: "Ref.",
        pagoSolicitud: "Solicitud",
        ocultarNota: "Desmarca un apartado para ocultarlo de la página.",
        ordenNota: "Sube o baja un apartado para cambiar su orden.",
        seccionesTitulo: "Secciones de tu página",
        seccionesSub: "Ordénalas, elige cuáles se muestran y edita su contenido",
        agregarApartado: "Agregar apartado", quitarApartado: "Quitar apartado",
        guardarApartado: "Guardar apartado",
        editarApartado: "Editar",
        visibleBloque: "Visible", ocultaBloque: "Oculta",
        seleccionarImagenes: "Seleccionar imágenes",
        arrastrarImagenes: "Arrastra imágenes aquí",
        tituloBloque: "Título del apartado", textoBloque: "Texto del apartado",
        imagenesApartado: "Arrastra imágenes aquí o selecciónalas.",
        bio: "Quiénes somos", artistas: "Artistas", trabajos: "Trabajos", videos: "Videos", viajes: "Viajes", agenda: "Agenda", pago: "Pago", estudio: "Estudio", resenas: "Reseñas", info: "Cuidados y políticas", contacto: "Contacto",
        horarioTitulo: "Horario de atención", horarioDia: "Día",
        abre: "Abre", cierra: "Cierra", cerrado: "Cerrado",
        lun: "Lun", mar: "Mar", mie: "Mié", jue: "Jue", vie: "Vie", sab: "Sáb", dom: "Dom",
        subirOrden: "Subir", bajarOrden: "Bajar",
        fotosSub: "Fotos", tituloPh: "Nombre de la pieza", detallePh: "Detalle",
        portafolioTitulo: "Portafolio por artista", portafolioSub: "Organiza las fotos de cada artista.",
        fotosOrdenHint: "Arrastra las fotos para cambiar el orden.",
        arrastrarFotos: "Arrastra fotos aquí o selecciona archivos",
        subirFotos: "+ Subir fotos",
        fotoPortafolio: "Portafolio", fotoOculta: "Oculta",
        tatuajeArtista: "Artista", tatuajeArtistaPh: "Elige un artista",
        estudioFotos: "Fotos del estudio", estudioFotosNota: "Muestra espacios de tu estudio: estaciones, recepción, etc.",
        estudioTitulo: "Nombre, por ejemplo Estaciones", estudioTituloLabel: "Nombre",
        agregarEstudio: "Agregar", nuevaFotoEstudio: "Nueva foto", editarFotoEstudio: "Editar foto",
        guardarEstudio: "Guardar foto",
        cambiarEstudio: "Cambiar", quitarEstudio: "Quitar", confirmarEstudio: "¿Seguro que quieres borrar esta foto?",
        formatos: "JPG, PNG, WebP o HEIC. Hasta 6 MB.",
        formatosFotos: "JPG, PNG o WebP. Hasta 6 MB.",
        recortarTitulo: "Recortar foto",
        zoomFoto: "Zoom", centrarFoto: "Centrar", usarRecorte: "Guardar",
        agregarFoto: "Agregar foto", guardarFoto: "Guardar foto", eliminarFoto: "Eliminar foto",
        editarFoto: "Editar", borrarFoto: "Quitar",
        confirmarFoto: "¿Seguro que quieres borrar esta foto?",
        videosSub: "Videos", videosTitulo: "Videos del estudio",
        videosNota: "Comparte videos de tu trabajo y del estudio.",
        portadaVideo: "Miniatura personalizada (opcional)", portadaVideoNota: "JPG, PNG o WebP. Hasta 6 MB. Al hacer clic se abrirá el video en su plataforma.", ajustarPortadaVideo: "Ajustar encuadre", quitarPortadaVideo: "Quitar miniatura",
        tituloSeccionVideos: "Título de la sección", tituloSeccionVideosNota: "Edita el rótulo y el título que aparecen encima de los videos.",
        rotuloVideos: "Texto pequeño", tituloVideos: "Título", guardarTituloVideos: "Guardar título",
        videosAgregados: "Videos agregados",
        rotuloViajesNota: "Edita el rótulo y el título que aparecen encima de los viajes.",
        videoPh: "Título",
        enlaceVideo: "Enlace del video",
        enlaceVideoNota: "Este enlace se usa en ES y EN; solo tienes que pegarlo una vez. Admite YouTube, Vimeo o Instagram.",
        videoPreviewHint: "YouTube muestra una miniatura. En Vimeo se guarda el enlace; Instagram puede mostrar una vista previa si la publicación es pública.",
        videoSinVista: "Sin vista previa",
        editarVideo: "Editar video", guardarVideo: "Guardar video",
        agregarVideo: "Agregar video", eliminarVideo: "Quitar", editarEsteVideo: "Editar",
        confirmarVideo: "¿Eliminar este video?",
        artistasOrdenHint: "Arrastra con el asa para cambiar el orden.",
        ciudadPh: "Ciudad", fechaDia: "Día", fechaDesde: "Desde", fechaInicio: "Fecha de inicio",
        paisViaje: "País", paisBusca: "Escribe el nombre para encontrarlo.",
        fechaRango: "El viaje dura más de un día", fechaHasta: "Hasta", fechaRegreso: "Fecha de regreso",
        detalleLabel: "Detalle",
        detalleViaje: "Detalle del viaje", detalleViajePh: "Notas, ubicación o detalles para quien reserva",
        viajesTitulo: "Viajes del estudio", viajesSub: "Anuncia las ciudades y fechas de tus próximas visitas.",
        viajesAgregados: "Viajes agregados", editarViaje: "Editar viaje", guardarViaje: "Guardar viaje",
        agregarViaje: "Agregar viaje", eliminarViaje: "Quitar", editarEsteViaje: "Editar",
        confirmarViaje: "¿Eliminar este viaje?",
        confirmarApartado: "¿Quitar este apartado de la página?",
        falta: "Falta un dato.", fecha: "Revisa las fechas. El último día tiene que ser el mismo o uno posterior.", foto: "La foto tiene que ser JPG, PNG, WebP o HEIC de hasta 6 MB.", fotoMedios: "La foto tiene que ser JPG, PNG o WebP de hasta 6 MB.",
        repetido: "Ya hay una pieza con ese nombre.", horario: "Revisa las horas.", url: "El enlace del video no es válido.", largo: "Uno de los textos es demasiado largo."
    },
    en: {
        volver: "Go back", titulo: "Edit page",
        entra: "Sign in from the home page to edit the page.",
        error: "It could not be saved.",
        videosVisibilidadError: "The Videos visibility setting was not saved. Update the server and try again.",
        portadaVideoNoGuardada: "The server did not confirm the thumbnail. Restart the local server and save the video again.",
        guardado: "Changes saved",
        sinGuardar: "You have unsaved changes",
        guardarCambios: "Save changes", guardarHorario: "Save hours",
        pestanaPagina: "Page", pestanaTatuadores: "Artists", pestanaHorario: "Hours", pestanaMedios: "Photos", pestanaVideos: "Videos", pestanaViajes: "Trips", pestanaPagos: "Payments",
        tatuadoresNota: "Manage the artists shown on the page.",
        artistasTitulo: "Site artists",
        nombreTatuador: "Name", estiloTatuador: "Style", bioTatuador: "Biography", fotoTatuador: "Photo",
        fotoPerfil: "Profile photo", cambiarFoto: "Change photo",
        agregarTatuador: "Add artist", editarTatuador: "Edit artist", guardarTatuador: "Save artist",
        cancelarTatuador: "Cancel", quitarTatuador: "Delete", editarEste: "Edit",
        confirmarTatuador: "Remove this artist from the page?",
        pagosConfigTitulo: "Payment settings",
        pagosConfigSub: "Manage the pay button and review received payments.",
        pagoBotonTitulo: "Pay button",
        pagoTexto: "Show the pay button on the page",
        pagoBotonActivo: "Active",
        pagoBotonOculto: "Hidden",
        depositoMonto: "Reservation deposit",
        depositoMontoNota: "This amount powers the Pay button on the site. Flash pieces use the agreed amount in the form.",
        pagosLista: "Received payments",
        pagoVacio: "No payments recorded yet.",
        pagoVacioSub: "When you receive a payment, it will show up here.",
        pagoEstadoPendiente: "Pending",
        pagoEstadoAprobado: "Approved",
        pagoEstadoRechazado: "Declined",
        pagoConceptoDeposito: "Deposit",
        pagoConceptoFlash: "Flash",
        pagoRef: "Ref.",
        pagoSolicitud: "Request",
        ocultarNota: "Uncheck a section to hide it from the page.",
        ordenNota: "Move a section up or down to change its order.",
        seccionesTitulo: "Sections on your page",
        seccionesSub: "Reorder them, choose which ones show, and edit their content",
        agregarApartado: "Add section", quitarApartado: "Remove section",
        guardarApartado: "Save section",
        editarApartado: "Edit",
        visibleBloque: "Visible", ocultaBloque: "Hidden",
        seleccionarImagenes: "Select images",
        arrastrarImagenes: "Drop images here",
        tituloBloque: "Section title", textoBloque: "Section text",
        imagenesApartado: "Drop images here or select them.",
        bio: "Who we are", artistas: "Artists", trabajos: "Work", videos: "Videos", viajes: "Trips", agenda: "Schedule", pago: "Payment", estudio: "Studio", resenas: "Reviews", info: "Aftercare & policies", contacto: "Contact",
        horarioTitulo: "Business hours", horarioDia: "Day",
        abre: "Opens", cierra: "Closes", cerrado: "Closed",
        lun: "Mon", mar: "Tue", mie: "Wed", jue: "Thu", vie: "Fri", sab: "Sat", dom: "Sun",
        subirOrden: "Up", bajarOrden: "Down",
        fotosSub: "Photos", tituloPh: "Piece name", detallePh: "Detail",
        portafolioTitulo: "Portfolio by artist", portafolioSub: "Organize each artist's photos.",
        fotosOrdenHint: "Drag photos to change their order.",
        arrastrarFotos: "Drop photos here or select files",
        subirFotos: "+ Upload photos",
        fotoPortafolio: "Portfolio", fotoOculta: "Hidden",
        tatuajeArtista: "Artist", tatuajeArtistaPh: "Choose an artist",
        estudioFotos: "Studio photos", estudioFotosNota: "Show spaces in your studio: stations, reception, and more.",
        estudioTitulo: "Name, for example Stations", estudioTituloLabel: "Name",
        agregarEstudio: "Add", nuevaFotoEstudio: "New photo", editarFotoEstudio: "Edit photo",
        guardarEstudio: "Save photo",
        cambiarEstudio: "Change", quitarEstudio: "Remove", confirmarEstudio: "Are you sure you want to delete this photo?",
        formatos: "JPG, PNG, WebP, or HEIC. Up to 6 MB.",
        formatosFotos: "JPG, PNG, or WebP. Up to 6 MB.",
        recortarTitulo: "Crop photo",
        zoomFoto: "Zoom", centrarFoto: "Center", usarRecorte: "Save",
        agregarFoto: "Add photo", guardarFoto: "Save photo", eliminarFoto: "Delete photo",
        editarFoto: "Edit", borrarFoto: "Remove",
        confirmarFoto: "Are you sure you want to delete this photo?",
        videosSub: "Videos", videosTitulo: "Studio videos",
        videosNota: "Share videos of your work and studio.",
        portadaVideo: "Custom thumbnail (optional)", portadaVideoNota: "JPG, PNG or WebP. Up to 6 MB. Clicking it will open the video on its platform.", ajustarPortadaVideo: "Adjust crop", quitarPortadaVideo: "Remove thumbnail",
        tituloSeccionVideos: "Section heading", tituloSeccionVideosNota: "Edit the small label and title shown above the videos.",
        rotuloVideos: "Eyebrow", tituloVideos: "Title", guardarTituloVideos: "Save heading",
        videosAgregados: "Added videos",
        videoPh: "Title",
        enlaceVideo: "Video link",
        enlaceVideoNota: "This link is shared by ES and EN; you only need to enter it once. YouTube, Vimeo and Instagram are supported.",
        videoPreviewHint: "YouTube shows a thumbnail. Vimeo links are saved as-is; Instagram may show a preview when the post is public.",
        videoSinVista: "No preview",
        editarVideo: "Edit video", guardarVideo: "Save video",
        agregarVideo: "Add video", eliminarVideo: "Remove", editarEsteVideo: "Edit",
        confirmarVideo: "Delete this video?",
        artistasOrdenHint: "Drag with the handle to change the order.",
        ciudadPh: "City", fechaDia: "Day", fechaDesde: "From", fechaInicio: "Start date",
        paisViaje: "Country", paisBusca: "Type the name to find a country.",
        fechaRango: "This trip lasts more than one day", fechaHasta: "Until", fechaRegreso: "Return date",
        detalleLabel: "Detail",
        detalleViaje: "Trip detail", detalleViajePh: "Notes, location, or details for guests",
        rotuloViajesNota: "Edit the label and title shown above the trips.",
        viajesTitulo: "Studio trips", viajesSub: "Announce the cities and dates of your upcoming visits.",
        viajesAgregados: "Added trips", editarViaje: "Edit trip", guardarViaje: "Save trip",
        agregarViaje: "Add trip", eliminarViaje: "Remove", editarEsteViaje: "Edit",
        confirmarViaje: "Delete this trip?",
        confirmarApartado: "Remove this section from the page?",
        falta: "Something is missing.", fecha: "Check the dates. The last day has to be the same day or a later one.", foto: "The photo must be JPG, PNG, WebP, or HEIC up to 6 MB.", fotoMedios: "The photo must be JPG, PNG, or WebP up to 6 MB.",
        repetido: "A piece with that name already exists.", horario: "Check the hours.", url: "The video link is not valid.", largo: "One of the texts is too long."
    }
};
let lang = "es";
let sitio = null;
let fotos = [];
let artistas = [];
let artistaEditando = 0;
let fotosApartado = [];
let formularioSeccionAbierto = false;
let seccionEditando = "";
let idiomaFormSeccion = "es";
let viajeEditando = 0;
let idiomaFormViaje = "es";
let idiomaFormVideo = "es";
let idiomaFormTituloVideo = "es";
let idiomaFormRotuloViajes = "es";
let videoEditando = 0;
let menuVideoAbierto = 0;
let videoPortadaData = "";
let videoPortadaActual = "";
let idiomaFormEstudio = "es";
let fotosArtistaFiltro = "";
let artistaFormularioAbierto = false;
let idiomaFormArtista = "es";
let menuArtistaAbierto = 0;
let estudioEditando = 0;
let trabajoEditando = 0;
let estudioVista = "";
let estudioFotoData = "";
let artistaVista = "";
let artistaFotoData = "";
let trabajoFotoData = "";
let borrador = null;
let sucio = false;
let mensaje = "";
const PESTANAS = new Set(["pagina", "tatuadores", "horario", "medios", "videos", "viajes", "pagos"]);
const PANEL_PESTANA_KEY = "darkline-panel-pestana";
const PANEL_SCROLL_KEY = "darkline-panel-scroll";
try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
function leerScrollMap() {
    try {
        const raw = sessionStorage.getItem(PANEL_SCROLL_KEY);
        const data = raw ? JSON.parse(raw) : {};
        return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch (e) {
        return {};
    }
}
function scrollActual() {
    return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
}
function guardarScrollPestana(clave, y) {
    const tab = PESTANAS.has(clave) ? clave : "pagina";
    const valor = Math.max(0, Math.round(Number(y) || 0));
    try {
        const map = leerScrollMap();
        map[tab] = valor;
        sessionStorage.setItem(PANEL_SCROLL_KEY, JSON.stringify(map));
        sessionStorage.setItem(PANEL_PESTANA_KEY, tab);
    } catch (e) {}
}
function persistirVistaPanel() {
    guardarScrollPestana(pestana, scrollActual());
}
function restaurarScrollPestana(clave) {
    const tab = PESTANAS.has(clave) ? clave : "pagina";
    const y = Number(leerScrollMap()[tab]);
    if (!Number.isFinite(y) || y <= 0) return;
    const aplicar = () => {
        window.scrollTo(0, y);
        const scroller = document.scrollingElement || document.documentElement;
        if (scroller) scroller.scrollTop = y;
    };
    aplicar();
    requestAnimationFrame(() => {
        aplicar();
        requestAnimationFrame(aplicar);
    });
    setTimeout(aplicar, 0);
    setTimeout(aplicar, 80);
}
function pestanaDesdeUrl() {
    const hash = (location.hash || "").replace(/^#/, "").split(/[/?&]/)[0];
    if (PESTANAS.has(hash)) return hash;
    const params = new URLSearchParams(location.search);
    const query = params.get("pestana") || params.get("tab");
    if (query && PESTANAS.has(query)) return query;
    try {
        const guardada = sessionStorage.getItem(PANEL_PESTANA_KEY);
        if (guardada && PESTANAS.has(guardada)) return guardada;
    } catch (e) {}
    return "pagina";
}
let pestana = pestanaDesdeUrl();
let scrollInicialPendiente = true;
let vistaUrl = "";
let guardandoCambios = false;
try { lang = localStorage.getItem("darkline-lang") === "en" ? "en" : "es"; } catch (e) {}
const temaBtn = document.getElementById("tema");
const idiomaBtn = document.getElementById("idioma");
const editor = document.getElementById("editor");
function t(clave) { return i18n[lang][clave] || clave; }
const ASA_ORDEN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="7" r="1.4" fill="currentColor"></circle><circle cx="15" cy="7" r="1.4" fill="currentColor"></circle><circle cx="9" cy="12" r="1.4" fill="currentColor"></circle><circle cx="15" cy="12" r="1.4" fill="currentColor"></circle><circle cx="9" cy="17" r="1.4" fill="currentColor"></circle><circle cx="15" cy="17" r="1.4" fill="currentColor"></circle></svg>';
function crearAsaFotoOrden(article) {
    article.draggable = false;
    const asa = document.createElement("button");
    asa.type = "button";
    asa.className = "foto-asa-orden";
    asa.setAttribute("aria-label", t("ordenNota"));
    asa.title = t("ordenNota");
    const activar = () => { article.draggable = true; };
    const soltar = () => { article.draggable = false; };
    asa.addEventListener("pointerdown", (event) => {
        if (event.button != null && event.button !== 0) return;
        event.stopPropagation();
        activar();
    });
    asa.addEventListener("pointerup", soltar);
    asa.addEventListener("pointercancel", soltar);
    asa.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
    });
    article.addEventListener("dragend", soltar);
    return asa;
}
function crearControlesOrden({ fila }) {
    const raiz = document.createElement("div");
    raiz.className = "orden-controles";
    const asa = document.createElement("button");
    asa.type = "button";
    asa.className = "asa-orden seccion-asa";
    asa.setAttribute("aria-label", t("ordenNota"));
    asa.innerHTML = ASA_ORDEN_SVG;
    const activarDrag = () => { fila.draggable = true; };
    const soltarDrag = () => { fila.draggable = false; };
    asa.addEventListener("pointerdown", activarDrag);
    asa.addEventListener("pointerup", soltarDrag);
    asa.addEventListener("pointercancel", soltarDrag);
    fila.addEventListener("dragend", soltarDrag);
    raiz.appendChild(asa);
    return { raiz, asa };
}
function setBotonCarga(boton, activo) {
    if (!boton) return;
    boton.classList.toggle("is-loading", Boolean(activo));
    boton.disabled = Boolean(activo);
    boton.setAttribute("aria-busy", activo ? "true" : "false");
    let rueda = boton.querySelector(".rueda");
    if (activo) {
        if (!rueda) {
            rueda = document.createElement("span");
            rueda.className = "rueda";
            rueda.setAttribute("aria-hidden", "true");
            boton.insertBefore(rueda, boton.firstChild);
        }
    } else if (rueda) {
        rueda.remove();
    }
}
function clonarSecciones(lista) {
    return (lista || []).map((seccion) => ({
        id: seccion.id,
        titulo_es: seccion.titulo_es || "",
        titulo_en: seccion.titulo_en || "",
        texto_es: seccion.texto_es || "",
        texto_en: seccion.texto_en || "",
        fotos: (seccion.fotos || []).map((foto) => ({
            id: foto.id,
            foto: foto.foto,
            titulo_es: foto.titulo_es || "",
            titulo_en: foto.titulo_en || "",
            detalle_es: foto.detalle_es || "",
            detalle_en: foto.detalle_en || "",
            nueva: false
        })),
        nueva: false
    }));
}
function tomarBorrador(data) {
    const orden = (Array.isArray(data.orden) ? data.orden : APARTADOS).slice();
    if (!orden.includes("videos")) {
        const indiceTrabajos = orden.indexOf("trabajos");
        orden.splice(indiceTrabajos >= 0 ? indiceTrabajos + 1 : orden.length, 0, "videos");
    }
    return {
        pago: data.bloques.pago !== false,
        deposito_pesos: Math.round(Number(data.deposito_centavos || 10000000) / 100),
        bloques: Object.assign({}, data.bloques),
        horario: (data.horario || []).map((dia) => Object.assign({}, dia)),
        orden,
        secciones: clonarSecciones(data.secciones)
    };
}
function estadoPagoTexto(estado) {
    const clave = String(estado || "").toUpperCase();
    if (clave === "APPROVED") return t("pagoEstadoAprobado");
    if (clave === "DECLINED" || clave === "ERROR" || clave === "VOIDED") return t("pagoEstadoRechazado");
    return t("pagoEstadoPendiente");
}
function formatoPesos(centavos) {
    const pesos = Math.round(Number(centavos || 0) / 100);
    return "$" + pesos.toLocaleString(lang === "en" ? "en-US" : "es-CO");
}
function formatoDepositoPesos(pesos) {
    const n = Math.round(Number(pesos) || 0);
    return n.toLocaleString(lang === "en" ? "en-US" : "es-CO");
}
function leerDepositoPesos(valor) {
    const pesos = Number(String(valor || "").replace(/[^\d]/g, ""));
    return Number.isInteger(pesos) ? pesos : NaN;
}
function escribirDepositoInput(pesos) {
    const input = document.getElementById("deposito-pesos");
    if (!input) return;
    input.value = formatoDepositoPesos(pesos);
}
function actualizarTextoBotonPago() {
    const input = document.getElementById("mostrar-pago");
    const txt = document.getElementById("mostrar-pago-txt");
    if (!input || !txt) return;
    txt.textContent = input.checked ? t("pagoBotonActivo") : t("pagoBotonOculto");
}
function pintarPagos(lista) {
    const caja = document.getElementById("lista-pagos");
    if (!caja) return;
    caja.replaceChildren();
    if (!lista || !lista.length) {
        const vacio = document.createElement("div");
        vacio.className = "pagos-vacio";
        vacio.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path class="destello" d="M30 8l1.2 2.4L34 12l-2.8 1.6L30 16l-1.2-2.4L26 12l2.8-1.6L30 8zM38 14l.9 1.8L41 17l-2.1 1.2L38 20l-.9-1.8L35 17l2.1-1.2L38 14z" fill="none" stroke-width="1.5" stroke-linejoin="round"></path><path d="M14 8h20a2 2 0 0 1 2 2v28l-5-2.5L26 40l-5-2.5L16 40V10a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"></path><path d="M20 18h12M20 24h12M20 30h7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path></svg>';
        const titulo = document.createElement("p");
        titulo.className = "pagos-vacio-titulo";
        titulo.textContent = t("pagoVacio");
        const sub = document.createElement("p");
        sub.className = "pagos-vacio-sub";
        sub.textContent = t("pagoVacioSub");
        vacio.append(titulo, sub);
        caja.appendChild(vacio);
        return;
    }
    lista.forEach((pago) => {
        const article = document.createElement("article");
        article.className = "fila-pago";
        const fuerte = document.createElement("strong");
        fuerte.textContent = estadoPagoTexto(pago.estado) + " · " + formatoPesos(pago.centavos);
        const meta = document.createElement("span");
        meta.className = "estilo";
        const concepto = pago.concepto === "flash" ? t("pagoConceptoFlash") : t("pagoConceptoDeposito");
        const cuando = pago.actualizado || pago.creado || "";
        const fecha = cuando ? new Date(cuando).toLocaleString(lang === "en" ? "en-US" : "es-CO") : "";
        const quien = pago.nombre || pago.solicitud_nombre || "—";
        const solicitud = pago.solicitud_id ? (t("pagoSolicitud") + " #" + pago.solicitud_id) : "";
        meta.textContent = [concepto, quien, fecha, t("pagoRef") + " " + (pago.referencia || "—"), solicitud].filter(Boolean).join(" · ");
        article.append(fuerte, meta);
        caja.appendChild(article);
    });
}
async function cargarPagos() {
    const data = await api("/api/pagos");
    if (!data) return;
    if (borrador && data.deposito_centavos != null) {
        borrador.deposito_pesos = Math.round(Number(data.deposito_centavos) / 100);
        escribirDepositoInput(borrador.deposito_pesos);
    }
    pintarPagos(data.pagos || []);
}
function tituloApartado(clave) {
    if (String(clave).startsWith("s-")) {
        const id = String(clave).slice(2);
        const seccion = ((borrador && borrador.secciones) || sitio.secciones || []).find((item) => String(item.id) === id);
        return seccion ? textoSitio(seccion, "titulo") : clave;
    }
    return t(clave);
}
function pintarAviso() {
    const aviso = document.querySelector(".aviso-cambios");
    if (!aviso) return;
    aviso.classList.remove("ok");
    aviso.replaceChildren();
    if (sucio) {
        aviso.hidden = false;
        aviso.textContent = t("sinGuardar");
        return;
    }
    if (mensaje !== "guardado") {
        aviso.hidden = true;
        return;
    }
    aviso.hidden = false;
    aviso.classList.add("ok");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M5 12.5l4.2 4.2L19 7.2");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    const texto = document.createElement("span");
    texto.textContent = t("guardado");
    aviso.append(svg, texto);
}
function sincronizarUrlPestana() {
    const url = new URL(location.href);
    url.searchParams.delete("pestana");
    url.searchParams.delete("tab");
    const destino = url.pathname + url.search + (pestana === "pagina" ? "" : "#" + pestana);
    try { sessionStorage.setItem(PANEL_PESTANA_KEY, pestana); } catch (e) {}
    if (location.pathname + location.search + location.hash === destino) return;
    history.replaceState(null, "", destino);
}
function mostrarPestana() {
    if (!PESTANAS.has(pestana)) pestana = "pagina";
    const guardar = document.getElementById("guardar-abajo");
    if (guardar) {
        guardar.dataset.i18n = pestana === "horario" ? "guardarHorario" : "guardarCambios";
        guardar.textContent = t(guardar.dataset.i18n);
    }
    document.querySelectorAll("[data-pestana]").forEach((boton) => {
        boton.setAttribute("aria-selected", String(boton.dataset.pestana === pestana));
    });
    document.querySelectorAll("[data-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.panel !== pestana;
    });
    document.body.classList.toggle("panel-horario-activo", pestana === "horario");
    document.body.classList.toggle("panel-viajes-activo", pestana === "viajes");
    document.body.classList.toggle("panel-medios-activo", pestana === "medios");
    document.body.classList.toggle("panel-videos-activo", pestana === "videos");
    document.body.classList.toggle("panel-pagos-activo", pestana === "pagos");
    document.body.classList.toggle("panel-artistas-activo", pestana === "tatuadores");
    document.body.classList.toggle("artista-editando", pestana === "tatuadores" && artistaFormularioAbierto);
    sincronizarUrlPestana();
}
function sincronizarPestanasIdioma(root, langAttr, panelAttr, lang) {
    if (!root) return;
    root.querySelectorAll("[" + langAttr + "]").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.getAttribute(langAttr) === lang ? "true" : "false");
    });
    root.querySelectorAll("[" + panelAttr + "]").forEach((panel) => {
        panel.hidden = panel.getAttribute(panelAttr) !== lang;
    });
}
function enlazarPestanasIdioma(root, langAttr, panelAttr, getLang, setLang) {
    if (!root) return;
    root.querySelectorAll("[" + langAttr + "]").forEach((btn) => {
        btn.addEventListener("click", () => {
            setLang(btn.getAttribute(langAttr) === "en" ? "en" : "es");
            sincronizarPestanasIdioma(root, langAttr, panelAttr, getLang());
        });
    });
    sincronizarPestanasIdioma(root, langAttr, panelAttr, getLang());
}
function cambiarPestana(siguiente) {
    if (!PESTANAS.has(siguiente) || siguiente === pestana) {
        if (PESTANAS.has(siguiente)) {
            pestana = siguiente;
            mostrarPestana();
        }
        return;
    }
    guardarScrollPestana(pestana, scrollActual());
    pestana = siguiente;
    mostrarPestana();
    restaurarScrollPestana(pestana);
}
function pintar() {
    document.documentElement.lang = lang;
    document.title = t("titulo") + " · Darkline Ink Gallery";
    if (window.DarklinePaises) window.DarklinePaises.fillSelect(document.querySelector("#form-viaje select[name=pais]"), lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const value = i18n[lang][el.dataset.i18n];
        if (value != null) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
        const value = i18n[lang][el.dataset.i18nPh];
        if (value != null) el.placeholder = value;
    });
    const claro = document.documentElement.classList.contains("claro");
    idiomaBtn.setAttribute("aria-label", lang === "es" ? "Cambiar a inglés" : "Switch to Spanish");
    temaBtn.setAttribute("aria-label", claro ? (lang === "es" ? "Versión oscura" : "Dark version") : (lang === "es" ? "Versión clara" : "Light version"));
    const estado = document.getElementById("estado");
    estado.hidden = !ERRORES.includes(mensaje);
    estado.textContent = ERRORES.includes(mensaje) ? t(mensaje) : "";
    if (!sitio || !borrador) {
        editor.hidden = true;
        return;
    }
    editor.hidden = false;
    document.getElementById("mostrar-pago").checked = borrador.pago !== false;
    actualizarTextoBotonPago();
    escribirDepositoInput(borrador.deposito_pesos || 100000);
    const lista = document.getElementById("lista-apartados");
    lista.replaceChildren();
    asegurarDragSecciones(lista);
    borrador.orden.forEach((clave, indice) => {
        const fila = document.createElement("div");
        fila.className = "fila-seccion";
        fila.dataset.clave = clave;
        fila.draggable = false;
        const controles = crearControlesOrden({ fila });
        const nombre = document.createElement("span");
        nombre.className = "nombre";
        nombre.textContent = tituloApartado(clave);
        const vis = document.createElement("div");
        vis.className = "seccion-vis";
        if (!String(clave).startsWith("s-")) {
            const label = document.createElement("label");
            label.className = "switch-marca";
            const input = document.createElement("input");
            input.type = "checkbox";
            input.dataset.bloque = clave;
            input.checked = borrador.bloques[clave] !== false;
            input.setAttribute("aria-label", (input.checked ? (lang === "es" ? "Ocultar " : "Hide ") : (lang === "es" ? "Mostrar " : "Show ")) + tituloApartado(clave));
            const pista = document.createElement("span");
            pista.className = "switch-pista";
            pista.setAttribute("aria-hidden", "true");
            input.addEventListener("change", () => {
                input.setAttribute("aria-label", (input.checked ? (lang === "es" ? "Ocultar " : "Hide ") : (lang === "es" ? "Mostrar " : "Show ")) + tituloApartado(clave));
            });
            label.append(input, pista);
            vis.appendChild(label);
        }
        fila.append(controles.raiz, nombre, vis);
        if (clave.startsWith("s-") || !["bio", "resenas", "info", "contacto"].includes(clave)) {
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "seccion-editar";
        editar.dataset.editar = clave;
        editar.setAttribute("aria-label", t("editarApartado"));
        editar.title = t("editarApartado");
        editar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><path d="M13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
        editar.querySelector("span").textContent = t("editarApartado");
        fila.appendChild(editar);
        }
        lista.appendChild(fila);
    });
    sincronizarFormSeccionUi();
    const form = document.getElementById("form-horario");
    form.replaceChildren();
    (borrador.horario || []).forEach((dia) => {
        const fila = document.createElement("div");
        fila.className = "fila-horario" + (dia.cerrado ? " is-cerrado" : "");
        fila.dataset.dia = dia.dia;
        const nombre = document.createElement("strong");
        nombre.className = "horario-dia";
        nombre.dataset.cerrado = t("cerrado");
        nombre.textContent = t(dia.dia);
        const abreLabel = document.createElement("label");
        abreLabel.className = "horario-hora";
        const abreTxt = document.createElement("span");
        abreTxt.textContent = t("abre");
        const abre = document.createElement("input");
        abre.type = "time";
        abre.name = "abre";
        abre.value = dia.abre || "10:00";
        abre.disabled = Boolean(dia.cerrado);
        const abreGuion = document.createElement("span");
        abreGuion.className = "horario-guion";
        abreGuion.setAttribute("aria-hidden", "true");
        abreGuion.textContent = "—";
        abreLabel.append(abreTxt, abre, abreGuion);
        const cierraLabel = document.createElement("label");
        cierraLabel.className = "horario-hora";
        const cierraTxt = document.createElement("span");
        cierraTxt.textContent = t("cierra");
        const cierra = document.createElement("input");
        cierra.type = "time";
        cierra.name = "cierra";
        cierra.value = dia.cierra || "19:00";
        cierra.disabled = Boolean(dia.cerrado);
        const cierraGuion = document.createElement("span");
        cierraGuion.className = "horario-guion";
        cierraGuion.setAttribute("aria-hidden", "true");
        cierraGuion.textContent = "—";
        cierraLabel.append(cierraTxt, cierra, cierraGuion);
        const cerradoLabel = document.createElement("label");
        cerradoLabel.className = "horario-cerrado";
        const cerradoTxt = document.createElement("span");
        cerradoTxt.textContent = t("cerrado");
        const cerrado = document.createElement("input");
        cerrado.type = "checkbox";
        cerrado.name = "cerrado";
        cerrado.checked = Boolean(dia.cerrado);
        cerrado.setAttribute("aria-label", t("cerrado"));
        const cerradoMarca = document.createElement("em");
        cerradoMarca.className = "horario-cerrado-txt";
        cerradoMarca.textContent = t("cerrado");
        cerradoLabel.append(cerradoTxt, cerrado, cerradoMarca);
        fila.append(nombre, abreLabel, cierraLabel, cerradoLabel);
        form.appendChild(fila);
    });
    pintarVideosPanel();
    pintarViajesPanel();
    pintarPortafolioFotos();
    sincronizarFormViajeUi();
    sincronizarFormVideoUi();
    sincronizarPestanasIdioma(document.getElementById("form-video"), "data-video-lang", "data-video-panel", idiomaFormVideo);
    sincronizarPestanasIdioma(document.getElementById("form-titulo-videos"), "data-titulo-video-lang", "data-titulo-video-panel", idiomaFormTituloVideo);
    sincronizarPestanasIdioma(document.getElementById("form-rotulo-viajes"), "data-rotulo-viajes-lang", "data-rotulo-viajes-panel", idiomaFormRotuloViajes);
    sincronizarPestanasIdioma(document.getElementById("form-estudio"), "data-estudio-lang", "data-estudio-panel", idiomaFormEstudio);
    pintarEstudio();
    pintarArtistasPanel();
    pintarFotosSeccion();
    mostrarPestana();
    pintarAviso();
}
function pintarChipsArtistas() {
    const caja = document.getElementById("fotos-artistas-chips");
    if (!caja) return;
    caja.replaceChildren();
    if (!fotosArtistaFiltro && artistas[0]) fotosArtistaFiltro = String(artistas[0].id);
    if (fotosArtistaFiltro && !artistas.some((item) => String(item.id) === String(fotosArtistaFiltro))) {
        fotosArtistaFiltro = artistas[0] ? String(artistas[0].id) : "";
    }
    artistas.forEach((artista) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip-artista";
        btn.setAttribute("role", "tab");
        btn.dataset.artistaId = String(artista.id);
        btn.setAttribute("aria-selected", String(fotosArtistaFiltro) === String(artista.id) ? "true" : "false");
        btn.textContent = artista.nombre || ("#" + artista.id);
        btn.addEventListener("click", () => {
            fotosArtistaFiltro = String(artista.id);
            const select = document.getElementById("foto-artista");
            if (select) select.value = fotosArtistaFiltro;
            pintarPortafolioFotos();
        });
        caja.appendChild(btn);
    });
}
function pintarPortafolioFotos() {
    const accionesFoto = document.getElementById("form-foto-acciones");
    const enviarFoto = document.getElementById("foto-enviar");
    const cancelarFoto = document.getElementById("foto-cancelar");
    if (accionesFoto) accionesFoto.hidden = !trabajoEditando;
    if (enviarFoto) enviarFoto.textContent = t("guardarFoto");
    if (cancelarFoto) cancelarFoto.textContent = t("cancelarTatuador");
    const inputFoto = document.querySelector("#form-foto input[name=foto]");
    if (inputFoto) inputFoto.required = false;
    rellenarSelectArtistas(fotosArtistaFiltro || undefined);
    if (fotosArtistaFiltro) {
        const select = document.getElementById("foto-artista");
        if (select && [...select.options].some((opt) => opt.value === String(fotosArtistaFiltro))) {
            select.value = String(fotosArtistaFiltro);
        }
    }
    pintarChipsArtistas();
    const listaFotos = document.getElementById("lista-fotos");
    if (!listaFotos) return;
    listaFotos.replaceChildren();
    asegurarAutoScrollLista(listaFotos);
    const visibles = fotos.filter((foto) => !fotosArtistaFiltro || String(foto.artista_id) === String(fotosArtistaFiltro));
    visibles.forEach((foto) => {
        const article = document.createElement("article");
        article.className = "foto-celda";
        article.dataset.id = String(foto.id);
        article.addEventListener("dragstart", (event) => {
            if (!article.draggable) {
                event.preventDefault();
                return;
            }
            event.dataTransfer.setData("text/trabajo-id", String(foto.id));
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
            const fromId = Number(event.dataTransfer.getData("text/trabajo-id"));
            const toId = foto.id;
            if (!fromId || fromId === toId) return;
            const from = fotos.findIndex((item) => item.id === fromId);
            const to = fotos.findIndex((item) => item.id === toId);
            if (from < 0 || to < 0) return;
            const [movido] = fotos.splice(from, 1);
            fotos.splice(to, 0, movido);
            pintar();
            const data = await api("/api/trabajos/orden", {
                method: "PUT",
                body: JSON.stringify({ ids: fotos.map((item) => item.id) })
            });
            if (!data) await cargar();
        });
        const artista = artistas.find((item) => String(item.id) === String(foto.artista_id));
        const nombreArtista = (artista && artista.nombre) || foto.artista_nombre || "";
        if (foto.foto) {
            const img = document.createElement("img");
            img.src = foto.foto;
            img.alt = nombreArtista;
            img.loading = "lazy";
            img.draggable = false;
            article.appendChild(img);
        } else {
            const vacio = document.createElement("span");
            vacio.className = "miniatura-vacia";
            article.appendChild(vacio);
        }
        const estado = document.createElement("p");
        estado.className = "foto-estado" + (foto.reciente === false ? " is-oculta" : "");
        estado.textContent = foto.reciente === false ? t("fotoOculta") : t("fotoPortafolio");
        article.appendChild(estado);
        const acciones = document.createElement("span");
        acciones.className = "opcion-acciones";
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "btn btn-foto-accion";
        editar.textContent = t("editarFoto");
        editar.addEventListener("click", () => empezarFoto(foto));
        const borrar = document.createElement("button");
        borrar.type = "button";
        borrar.className = "btn btn-foto-accion peligro";
        borrar.textContent = t("borrarFoto");
        borrar.addEventListener("click", () => quitar("/api/trabajos/" + foto.id, "confirmarFoto"));
        acciones.append(editar, borrar);
        article.appendChild(acciones);
        article.appendChild(crearAsaFotoOrden(article));
        listaFotos.appendChild(article);
    });
}
function textoSitio(item, base) {
    const valor = item[base + "_" + lang];
    if (valor) return String(valor);
    const otro = item[base + "_" + (lang === "en" ? "es" : "en")];
    return otro == null ? "" : String(otro);
}
function limpiarVistaEstudio() {
    if (estudioVista.startsWith("blob:")) URL.revokeObjectURL(estudioVista);
    estudioVista = "";
    const vista = document.getElementById("estudio-vista");
    const preview = document.getElementById("estudio-preview");
    const nombre = document.getElementById("estudio-archivo");
    vista.removeAttribute("src");
    preview.hidden = true;
    nombre.hidden = true;
    nombre.textContent = "";
}
function mostrarVistaEstudio(src, nombreArchivo) {
    const vista = document.getElementById("estudio-vista");
    const preview = document.getElementById("estudio-preview");
    const nombre = document.getElementById("estudio-archivo");
    vista.src = src;
    preview.hidden = false;
    if (nombreArchivo) {
        nombre.hidden = false;
        nombre.textContent = nombreArchivo;
    }
}
function reiniciarEstudio() {
    estudioEditando = 0;
    estudioFotoData = "";
    const form = document.getElementById("form-estudio");
    form.reset();
    form.foto.required = false;
    limpiarVistaEstudio();
}
function asegurarAutoScrollLista(lista) {
    if (lista.dataset.autoScroll) return;
    lista.dataset.autoScroll = "1";
    let edge = 0;
    let raf = 0;
    const scroller = () => document.scrollingElement || document.documentElement;
    const tick = () => {
        if (!edge) { raf = 0; return; }
        scroller().scrollTop += edge * 28;
        raf = requestAnimationFrame(tick);
    };
    const onDocDragOver = (event) => {
        const zona = 80;
        if (event.clientY < zona) edge = -1;
        else if (event.clientY > window.innerHeight - zona) edge = 1;
        else edge = 0;
        if (edge && !raf) raf = requestAnimationFrame(tick);
    };
    const stopAutoScroll = () => {
        edge = 0;
        if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
        }
        document.removeEventListener("dragover", onDocDragOver, true);
    };
    lista.addEventListener("dragstart", () => {
        document.addEventListener("dragover", onDocDragOver, true);
    });
    lista.addEventListener("dragend", stopAutoScroll);
    lista.addEventListener("drop", stopAutoScroll);
}
function pintarEstudio() {
    const lista = document.getElementById("lista-estudio");
    const enviar = document.getElementById("estudio-enviar");
    const cancelar = document.getElementById("estudio-cancelar");
    const tituloForm = document.getElementById("estudio-form-titulo");
    if (enviar) enviar.textContent = t("guardarEstudio");
    if (cancelar) cancelar.hidden = !estudioEditando;
    if (tituloForm) tituloForm.textContent = estudioEditando ? t("editarFotoEstudio") : t("nuevaFotoEstudio");
    const formEstudio = document.getElementById("form-estudio");
    if (formEstudio && formEstudio.foto) formEstudio.foto.required = false;
    sincronizarPestanasIdioma(formEstudio, "data-estudio-lang", "data-estudio-panel", idiomaFormEstudio);
    if (!lista) return;
    lista.replaceChildren();
    asegurarAutoScrollLista(lista);
    const fotosEstudio = (sitio && sitio.estudio) || [];
    fotosEstudio.forEach((item) => {
        const article = document.createElement("article");
        article.className = "foto-celda";
        article.dataset.id = String(item.id);
        article.addEventListener("dragstart", (event) => {
            if (!article.draggable) {
                event.preventDefault();
                return;
            }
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
            sitio.estudio = fotosEstudio;
            pintarEstudio();
            const data = await api("/api/estudio/orden", {
                method: "PUT",
                body: JSON.stringify({ ids: fotosEstudio.map((foto) => foto.id) })
            });
            if (!data) await cargar();
        });
        if (item.foto) {
            const img = document.createElement("img");
            img.src = item.foto;
            img.alt = textoSitio(item, "titulo");
            img.loading = "lazy";
            img.draggable = false;
            article.appendChild(img);
        } else {
            const vacio = document.createElement("span");
            vacio.className = "miniatura-vacia";
            article.appendChild(vacio);
        }
        const titulo = textoSitio(item, "titulo");
        if (titulo) {
            const etiqueta = document.createElement("p");
            etiqueta.className = "foto-artista";
            etiqueta.textContent = titulo;
            article.appendChild(etiqueta);
        }
        const acciones = document.createElement("span");
        acciones.className = "opcion-acciones";
        const cambiar = document.createElement("button");
        cambiar.type = "button";
        cambiar.className = "btn btn-foto-accion";
        cambiar.textContent = t("editarFoto");
        cambiar.addEventListener("click", () => empezarEstudio(item));
        const quitarBtn = document.createElement("button");
        quitarBtn.type = "button";
        quitarBtn.className = "btn btn-foto-accion peligro";
        quitarBtn.textContent = t("borrarFoto");
        quitarBtn.addEventListener("click", () => quitarEstudio(item));
        acciones.append(cambiar, quitarBtn);
        article.appendChild(acciones);
        article.appendChild(crearAsaFotoOrden(article));
        lista.appendChild(article);
    });
    const agregar = document.createElement("button");
    agregar.type = "button";
    agregar.className = "foto-celda-agregar";
    agregar.textContent = "+ " + t("agregarEstudio");
    agregar.setAttribute("aria-label", t("nuevaFotoEstudio"));
    agregar.addEventListener("click", () => {
        reiniciarEstudio();
        idiomaFormEstudio = "es";
        pintarEstudio();
        const form = document.getElementById("form-estudio");
        form.scrollIntoView({ behavior: "smooth", block: "nearest" });
        const input = form.querySelector('input[name="foto"]');
        if (input) input.click();
    });
    lista.appendChild(agregar);
}
function empezarEstudio(item) {
    estudioEditando = item.id;
    estudioFotoData = "";
    idiomaFormEstudio = "es";
    const form = document.getElementById("form-estudio");
    form.titulo_es.value = item.titulo_es || "";
    form.titulo_en.value = item.titulo_en || "";
    form.detalle_es.value = item.detalle_es || "";
    form.detalle_en.value = item.detalle_en || "";
    form.foto.value = "";
    form.foto.required = false;
    limpiarVistaEstudio();
    if (item.foto) mostrarVistaEstudio(item.foto);
    pintarEstudio();
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
    form.titulo_es.focus();
}
async function quitarEstudio(item) {
    if (!(await pedirConfirmacion(t("confirmarEstudio")))) return;
    const data = await api("/api/estudio/" + item.id, { method: "DELETE" });
    if (!data) return;
    if (estudioEditando === item.id) reiniciarEstudio();
    mensaje = "guardado";
    await cargar();
}
function textoArtista(artista, base) {
    const valor = artista[base + "_" + lang];
    if (valor) return String(valor);
    const otro = artista[base + "_" + (lang === "en" ? "es" : "en")];
    return otro == null ? "" : String(otro);
}
function inicialesArtista(nombre) {
    const partes = String(nombre || "").trim().split(/\s+/).filter(Boolean);
    if (!partes.length) return "?";
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}
function limpiarFotoArtista() {
    if (artistaVista.startsWith("blob:")) URL.revokeObjectURL(artistaVista);
    artistaVista = "";
    artistaFotoData = "";
    const vista = document.getElementById("artista-vista");
    const nombre = document.getElementById("artista-archivo");
    vista.hidden = true;
    vista.removeAttribute("src");
    nombre.hidden = true;
    nombre.textContent = "";
    const iniciales = document.getElementById("artista-iniciales");
    if (iniciales) {
        iniciales.hidden = false;
        iniciales.textContent = inicialesArtista((document.querySelector("#form-artista input[name=nombre]") || {}).value);
    }
}
function mostrarFotoArtista(src, nombreArchivo) {
    const vista = document.getElementById("artista-vista");
    const nombre = document.getElementById("artista-archivo");
    const iniciales = document.getElementById("artista-iniciales");
    if (src) {
        vista.src = src;
        vista.hidden = false;
        if (iniciales) iniciales.hidden = true;
    } else {
        vista.hidden = true;
        vista.removeAttribute("src");
        if (iniciales) {
            iniciales.hidden = false;
            iniciales.textContent = inicialesArtista((document.querySelector("#form-artista input[name=nombre]") || {}).value);
        }
    }
    nombre.hidden = !nombreArchivo;
    nombre.textContent = nombreArchivo || "";
}
function sincronizarFormArtistaUi() {
    const layout = document.getElementById("artistas-layout");
    const panel = document.getElementById("artistas-form-panel");
    const form = document.getElementById("form-artista");
    if (!layout || !panel || !form) return;
    layout.classList.toggle("is-editando", artistaFormularioAbierto);
    panel.hidden = !artistaFormularioAbierto;
    document.body.classList.toggle("artista-editando", pestana === "tatuadores" && artistaFormularioAbierto);
    form.querySelectorAll("[data-artista-lang]").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.dataset.artistaLang === idiomaFormArtista ? "true" : "false");
    });
    form.querySelectorAll("[data-artista-panel]").forEach((bloque) => {
        bloque.hidden = bloque.dataset.artistaPanel !== idiomaFormArtista;
    });
    const titulo = document.getElementById("artista-titulo");
    const enviar = document.getElementById("artista-enviar");
    const actual = artistas.find((item) => item.id === artistaEditando);
    if (titulo) {
        titulo.textContent = artistaEditando
            ? (t("editarTatuador") + (actual && actual.nombre ? " · " + actual.nombre : ""))
            : t("agregarTatuador");
    }
    if (enviar) enviar.textContent = t("guardarTatuador");
    const count = document.getElementById("artistas-count");
    if (count) count.textContent = String(artistas.length);
}
function reiniciarArtista() {
    artistaEditando = 0;
    artistaFormularioAbierto = false;
    idiomaFormArtista = "es";
    menuArtistaAbierto = 0;
    const form = document.getElementById("form-artista");
    if (form) form.reset();
    limpiarFotoArtista();
    sincronizarFormArtistaUi();
}
function abrirFormArtista(artista) {
    artistaFormularioAbierto = true;
    idiomaFormArtista = "es";
    menuArtistaAbierto = 0;
    const form = document.getElementById("form-artista");
    if (artista) {
        artistaEditando = artista.id;
        form.nombre.value = artista.nombre || "";
        form.estilo_es.value = artista.estilo_es || "";
        form.estilo_en.value = artista.estilo_en || "";
        form.bio_es.value = artista.bio_es || "";
        form.bio_en.value = artista.bio_en || "";
        form.foto.value = "";
        limpiarFotoArtista();
        if (artista.foto) mostrarFotoArtista(artista.foto, "");
        else mostrarFotoArtista("", "");
    } else {
        artistaEditando = 0;
        form.reset();
        limpiarFotoArtista();
        mostrarFotoArtista("", "");
    }
    sincronizarFormArtistaUi();
    pintarArtistasPanel();
    form.nombre.focus();
    if (window.matchMedia("(max-width: 860px)").matches) {
        document.getElementById("artistas-form-panel").scrollIntoView({ behavior: "smooth", block: "start" });
    }
}
async function persistirOrdenArtistas(ids) {
    const data = await api("/api/artistas/orden", {
        method: "PUT",
        body: JSON.stringify({ ids })
    });
    if (!data) await cargar();
    else {
        artistas = ids.map((id, i) => {
            const actual = artistas.find((item) => item.id === id);
            return actual ? Object.assign({}, actual, { orden: i + 1 }) : null;
        }).filter(Boolean).concat(artistas.filter((item) => !ids.includes(item.id)));
        pintarArtistasPanel();
        pintarChipsArtistas();
    }
}
function pintarArtistasPanel() {
    const lista = document.getElementById("lista-artistas");
    if (!lista) return;
    sincronizarFormArtistaUi();
    lista.replaceChildren();
    asegurarAutoScrollLista(lista);
    artistas.forEach((artista) => {
        const article = document.createElement("article");
        article.className = "tarjeta-artista" + (artistaFormularioAbierto && artistaEditando === artista.id ? " is-activa" : "");
        article.draggable = false;
        article.dataset.id = String(artista.id);
        article.addEventListener("dragstart", (event) => {
            if (!article.draggable) {
                event.preventDefault();
                return;
            }
            event.dataTransfer.setData("text/artista-id", String(artista.id));
            event.dataTransfer.effectAllowed = "move";
            article.classList.add("is-dragging");
        });
        article.addEventListener("dragend", () => {
            article.classList.remove("is-dragging");
            article.draggable = false;
        });
        article.addEventListener("dragover", (event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
            article.classList.add("is-drop-target");
        });
        article.addEventListener("dragleave", () => article.classList.remove("is-drop-target"));
        article.addEventListener("drop", async (event) => {
            event.preventDefault();
            article.classList.remove("is-drop-target");
            const fromId = Number(event.dataTransfer.getData("text/artista-id"));
            const toId = artista.id;
            if (!fromId || fromId === toId) return;
            const from = artistas.findIndex((item) => item.id === fromId);
            const to = artistas.findIndex((item) => item.id === toId);
            if (from < 0 || to < 0) return;
            const [movido] = artistas.splice(from, 1);
            artistas.splice(to, 0, movido);
            pintarArtistasPanel();
            await persistirOrdenArtistas(artistas.map((item) => item.id));
        });
        const controles = crearControlesOrden({ fila: article });
        const avatar = document.createElement("div");
        avatar.className = "avatar";
        if (artista.foto) {
            const img = document.createElement("img");
            img.alt = "";
            img.src = artista.foto;
            avatar.appendChild(img);
        } else {
            avatar.textContent = inicialesArtista(artista.nombre);
        }
        const texto = document.createElement("div");
        texto.className = "texto";
        const nombre = document.createElement("strong");
        nombre.textContent = artista.nombre || "";
        const estilo = document.createElement("span");
        estilo.className = "estilo";
        estilo.textContent = textoArtista(artista, "estilo");
        texto.append(nombre, estilo);
        const acciones = document.createElement("div");
        acciones.className = "acciones-artista";
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "btn sec btn-editar-artista";
        editar.setAttribute("aria-label", t("editarEste"));
        editar.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 20h4l10.5-10.5-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><path d="M13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>';
        const editarTxt = document.createElement("span");
        editarTxt.textContent = t("editarEste");
        editar.appendChild(editarTxt);
        editar.addEventListener("click", () => abrirFormArtista(artista));
        const wrap = document.createElement("div");
        wrap.className = "menu-artista-wrap";
        const menuBtn = document.createElement("button");
        menuBtn.type = "button";
        menuBtn.className = "btn-menu-artista";
        menuBtn.setAttribute("aria-label", t("quitarTatuador"));
        menuBtn.setAttribute("aria-expanded", menuArtistaAbierto === artista.id ? "true" : "false");
        menuBtn.textContent = "⋯";
        const menu = document.createElement("div");
        menu.className = "menu-artista";
        menu.hidden = menuArtistaAbierto !== artista.id;
        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.textContent = t("quitarTatuador");
        eliminar.addEventListener("click", () => {
            menuArtistaAbierto = 0;
            quitarArtista(artista);
        });
        menu.appendChild(eliminar);
        menuBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            menuArtistaAbierto = menuArtistaAbierto === artista.id ? 0 : artista.id;
            pintarArtistasPanel();
        });
        wrap.append(menuBtn, menu);
        acciones.append(editar, wrap);
        article.append(controles.raiz, avatar, texto, acciones);
        lista.appendChild(article);
    });
}
async function quitarArtista(artista) {
    const pregunta = (lang === "en" ? "Remove " : "¿Quitar a ") + artista.nombre + (lang === "en" ? " from the page?" : " de la página?");
    if (!(await pedirConfirmacion(pregunta))) return;
    const data = await api("/api/artistas/" + artista.id, { method: "DELETE" });
    if (!data) return;
    if (artistaEditando === artista.id) reiniciarArtista();
    mensaje = "guardado";
    await cargar();
}
function textoDia(iso) {
    const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!partes) return iso || "";
    return new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3])).toLocaleDateString(lang === "en" ? "en-US" : "es-CO", { day: "numeric", month: "long", year: "numeric" });
}
function textoRango(inicio, fin) {
    if (!inicio) return "";
    if (!fin || fin === inicio) return textoDia(inicio);
    const mismoAnio = inicio.slice(0, 4) === fin.slice(0, 4);
    const desde = mismoAnio
        ? new Date(Number(inicio.slice(0, 4)), Number(inicio.slice(5, 7)) - 1, Number(inicio.slice(8, 10))).toLocaleDateString(lang === "en" ? "en-US" : "es-CO", { day: "numeric", month: "long" })
        : textoDia(inicio);
    return desde + (lang === "en" ? " to " : " a ") + textoDia(fin);
}
function sincronizarBorrador() {
    if (!sitio || !borrador || editor.hidden) return;
    document.querySelectorAll("#lista-apartados input[type=checkbox]").forEach((input) => {
        borrador.bloques[input.dataset.bloque] = input.checked;
    });
    const pagoLista = document.querySelector('#lista-apartados input[data-bloque="pago"]');
    const pagoTab = document.getElementById("mostrar-pago");
    if (pagoLista) {
        borrador.pago = pagoLista.checked;
        borrador.bloques.pago = pagoLista.checked;
        if (pagoTab) pagoTab.checked = pagoLista.checked;
    } else if (pagoTab) {
        borrador.pago = pagoTab.checked;
        borrador.bloques.pago = pagoTab.checked;
    }
    const depositoInput = document.getElementById("deposito-pesos");
    if (depositoInput) {
        const pesos = leerDepositoPesos(depositoInput.value);
        if (Number.isInteger(pesos) && pesos >= 1000 && pesos <= 5000000) borrador.deposito_pesos = pesos;
    }
    borrador.orden = Array.from(document.querySelectorAll("#lista-apartados [data-clave]")).map((fila) => fila.dataset.clave);
    borrador.horario = Array.from(document.querySelectorAll("#form-horario .fila-horario")).map((fila) => {
        const abre = fila.querySelector('input[name="abre"]');
        const cierra = fila.querySelector('input[name="cierra"]');
        const cerrado = fila.querySelector('input[name="cerrado"]');
        return {
            dia: fila.dataset.dia,
            abre: (abre && abre.value) || "10:00",
            cierra: (cierra && cierra.value) || "19:00",
            cerrado: Boolean(cerrado && cerrado.checked)
        };
    });
}
function aplicarFilaCerrada(fila) {
    if (!fila) return;
    const cerrado = fila.querySelector('input[name="cerrado"]');
    const cerradoSi = Boolean(cerrado && cerrado.checked);
    fila.classList.toggle("is-cerrado", cerradoSi);
    fila.querySelectorAll("input[type=time]").forEach((input) => { input.disabled = cerradoSi; });
}
async function api(url, options) {
    const res = await fetch(url, Object.assign({ headers: { "Content-Type": "application/json" } }, options));
    if (res.status === 401) {
        sitio = null;
        borrador = null;
        mensaje = "entra";
        pintar();
        return null;
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        mensaje = data.error && i18n[lang][data.error] ? data.error : "error";
        pintar();
        return null;
    }
    return data;
}
async function cargar() {
    const sesion = await fetch("/api/sesion").then((res) => res.json()).catch(() => null);
    if (!sesion || !sesion.activa) {
        sitio = null;
        borrador = null;
        mensaje = "entra";
        pintar();
        return;
    }
    sitio = await fetch("/api/sitio").then((res) => res.json());
    const tituloVideos = document.getElementById("form-titulo-videos");
    if (tituloVideos) {
        tituloVideos.elements.namedItem("reco").value = (sitio.textos && sitio.textos.es && sitio.textos.es.reco) || "Recomendaciones";
        tituloVideos.elements.namedItem("enVideo").value = (sitio.textos && sitio.textos.es && sitio.textos.es.enVideo) || "En video";
        tituloVideos.elements.namedItem("reco_en").value = (sitio.textos && sitio.textos.en && sitio.textos.en.reco) || "Recommendations";
        tituloVideos.elements.namedItem("enVideo_en").value = (sitio.textos && sitio.textos.en && sitio.textos.en.enVideo) || "On video";
    }
    const rotuloViajes = document.getElementById("form-rotulo-viajes");
    if (rotuloViajes) {
        rotuloViajes.elements.namedItem("rotulo_es").value = (sitio.textos && sitio.textos.es && sitio.textos.es.viajesKicker) || "El estudio se mueve";
        rotuloViajes.elements.namedItem("rotulo_en").value = (sitio.textos && sitio.textos.en && sitio.textos.en.viajesKicker) || "The studio travels";
        rotuloViajes.elements.namedItem("titulo_es").value = (sitio.textos && sitio.textos.es && sitio.textos.es.viajesTitulo) || "Viajes";
        rotuloViajes.elements.namedItem("titulo_en").value = (sitio.textos && sitio.textos.en && sitio.textos.en.viajesTitulo) || "Trips";
    }
    const trabajos = await fetch("/api/trabajos?page=1&limit=200").then((res) => res.json());
    fotos = trabajos && Array.isArray(trabajos.items) ? trabajos.items : [];
    const listaArtistas = await fetch("/api/artistas?limit=50").then((res) => res.json()).catch(() => null);
    artistas = listaArtistas && Array.isArray(listaArtistas.items) ? listaArtistas.items : [];
    if (artistaEditando && !artistas.some((item) => item.id === artistaEditando)) reiniciarArtista();
    if (trabajoEditando && !fotos.some((item) => item.id === trabajoEditando)) reiniciarFoto();
    if (videoEditando && !(sitio.videos || []).some((item) => item.id === videoEditando)) reiniciarVideo();
    borrador = tomarBorrador(sitio);
    sucio = false;
    if (mensaje !== "guardado") mensaje = "";
    pintar();
    await cargarPagos();
    if (scrollInicialPendiente) {
        scrollInicialPendiente = false;
        restaurarScrollPestana(pestana);
    } else {
        persistirVistaPanel();
    }
}
function igualHorario(a, b) {
    const izq = a || [];
    const der = b || [];
    if (izq.length !== der.length) return false;
    return izq.every((dia, i) => {
        const otro = der[i] || {};
        return dia.dia === otro.dia
            && Boolean(dia.cerrado) === Boolean(otro.cerrado)
            && String(dia.abre || "") === String(otro.abre || "")
            && String(dia.cierra || "") === String(otro.cierra || "");
    });
}
function igualBloques(orden, bloques) {
    const prevOrden = (sitio && sitio.orden) || [];
    if (orden.length !== prevOrden.length || orden.some((clave, i) => clave !== prevOrden[i])) return false;
    return BLOQUES_TOGGLE.every((clave) => (bloques[clave] !== false) === ((sitio.bloques || {})[clave] !== false));
}
async function guardarSecciones() {
    const originales = new Map((sitio.secciones || []).map((seccion) => [String(seccion.id), seccion]));
    const actuales = borrador.secciones || [];
    const quedan = new Set(actuales.filter((seccion) => !seccion.nueva).map((seccion) => String(seccion.id)));
    const borrarIds = [];
    for (const [id] of originales) {
        if (quedan.has(id)) continue;
        borrarIds.push(id);
    }
    if (borrarIds.length) {
        const borrados = await Promise.all(borrarIds.map((id) => api("/api/secciones/" + id, { method: "DELETE" })));
        if (borrados.some((item) => !item)) return false;
        const quitados = new Set(borrarIds.map((id) => "s-" + id));
        borrador.orden = borrador.orden.filter((clave) => !quitados.has(clave));
    }
    for (const seccion of actuales) {
        if (seccion.nueva) {
            const data = await api("/api/secciones", {
                method: "POST",
                body: JSON.stringify({
                    titulo_es: seccion.titulo_es,
                    titulo_en: seccion.titulo_en,
                    texto_es: seccion.texto_es,
                    texto_en: seccion.texto_en,
                    fotos: seccion.fotos.map((foto) => ({
                        foto: foto.foto,
                        titulo_es: foto.titulo_es || "",
                        titulo_en: foto.titulo_en || "",
                        detalle_es: foto.detalle_es || "",
                        detalle_en: foto.detalle_en || ""
                    }))
                })
            });
            if (!data || !data.id) return false;
            const indice = borrador.orden.indexOf("s-" + seccion.id);
            const clave = "s-" + data.id;
            if (indice >= 0) borrador.orden[indice] = clave;
            else borrador.orden.push(clave);
            seccion.id = data.id;
            seccion.nueva = false;
            seccion.fotos = [];
            continue;
        }
        const original = originales.get(String(seccion.id));
        const fotosOriginales = new Set(((original && original.fotos) || []).map((foto) => String(foto.id)));
        const fotosQuedan = new Set(seccion.fotos.filter((foto) => !foto.nueva).map((foto) => String(foto.id)));
        const quitarFotos = [...fotosOriginales].filter((fotoId) => !fotosQuedan.has(fotoId));
        if (quitarFotos.length) {
            const ok = await Promise.all(quitarFotos.map((fotoId) => api("/api/secciones/" + seccion.id + "/fotos/" + fotoId, { method: "DELETE" })));
            if (ok.some((item) => !item)) return false;
        }
        const nuevas = seccion.fotos.filter((foto) => foto.nueva);
        const edits = seccion.fotos.filter((foto) => {
            if (foto.nueva) return false;
            const previa = ((original && original.fotos) || []).find((item) => String(item.id) === String(foto.id));
            if (!previa) return false;
            return !["titulo_es", "titulo_en", "detalle_es", "detalle_en"].every((clave) => (previa[clave] || "") === (foto[clave] || ""));
        });
        if (nuevas.length || edits.length) {
            const tareas = [
                ...nuevas.map((foto) => api("/api/secciones/" + seccion.id + "/fotos", {
                    method: "POST",
                    body: JSON.stringify({ foto: foto.foto, titulo_es: foto.titulo_es || "", titulo_en: foto.titulo_en || "", detalle_es: foto.detalle_es || "", detalle_en: foto.detalle_en || "" })
                }).then((data) => {
                    if (data) foto.nueva = false;
                    return data;
                })),
                ...edits.map((foto) => api("/api/secciones/" + seccion.id + "/fotos/" + foto.id, {
                    method: "PUT",
                    body: JSON.stringify({ titulo_es: foto.titulo_es || "", titulo_en: foto.titulo_en || "", detalle_es: foto.detalle_es || "", detalle_en: foto.detalle_en || "" })
                }))
            ];
            const ok = await Promise.all(tareas);
            if (ok.some((item) => !item)) return false;
        }
    }
    return true;
}
async function guardarCambios() {
    if (!sucio) return true;
    if (guardandoCambios) return false;
    guardandoCambios = true;
    const boton = document.getElementById("guardar-abajo");
    setBotonCarga(boton, true);
    try {
        sincronizarBorrador();
        const basePesos = Math.round(Number((sitio && sitio.deposito_centavos) || 0) / 100);
        const horarioDirty = !igualHorario(borrador.horario, (sitio && sitio.horario) || []);
        const cuerpoBloques = { orden: borrador.orden.slice() };
        BLOQUES_TOGGLE.forEach((clave) => { cuerpoBloques[clave] = borrador.bloques[clave] !== false; });
        cuerpoBloques.pago = borrador.bloques.pago !== false;
        const bloquesDirty = !igualBloques(cuerpoBloques.orden, cuerpoBloques);
        const depositoDirty = Number(borrador.deposito_pesos) !== basePesos;
        const secciones = await guardarSecciones();
        if (!secciones) return false;
        const tareas = [];
        if (horarioDirty) {
            tareas.push(api("/api/horario", { method: "PUT", body: JSON.stringify({ dias: borrador.horario }) }));
        }
        if (bloquesDirty) {
            tareas.push(api("/api/bloques", { method: "PUT", body: JSON.stringify(cuerpoBloques) }));
        }
        if (depositoDirty) {
            tareas.push(api("/api/pagos/config", {
                method: "PUT",
                body: JSON.stringify({ deposito_pesos: borrador.deposito_pesos })
            }));
        }
        if (tareas.length) {
            const resultados = await Promise.all(tareas);
            if (resultados.some((item) => !item)) return false;
        }
        const fresco = await fetch("/api/sitio").then((res) => res.json()).catch(() => null);
        if (!fresco) {
            mensaje = "error";
            pintar();
            return false;
        }
        sitio = fresco;
        if (cuerpoBloques.videos === false && (fresco.bloques || {}).videos !== false) {
            mensaje = "videosVisibilidadError";
            pintar();
            return false;
        }
        borrador = tomarBorrador(sitio);
        sucio = false;
        mensaje = "guardado";
        pintar();
        if (depositoDirty || pestana === "pagos") await cargarPagos();
        return true;
    } finally {
        guardandoCambios = false;
        setBotonCarga(boton, false);
    }
}
async function quitar(url, confirmar) {
    if (confirmar && !(await pedirConfirmacion(t(confirmar)))) return;
    if (sucio) {
        const guardado = await guardarCambios();
        if (!guardado) return;
    }
    const data = await api(url, { method: "DELETE" });
    if (data) {
        mensaje = "guardado";
        await cargar();
    }
}
function marcarSucio() {
    sucio = true;
    mensaje = "";
    pintarAviso();
    document.getElementById("estado").hidden = true;
}
document.getElementById("guardar-abajo").addEventListener("click", guardarCambios);
document.querySelectorAll("[data-pestana]").forEach((boton) => {
    boton.addEventListener("click", () => {
        cambiarPestana(boton.dataset.pestana);
    });
});
window.addEventListener("hashchange", () => {
    const siguiente = pestanaDesdeUrl();
    if (siguiente === pestana) return;
    cambiarPestana(siguiente);
});
let scrollPersistRaf = 0;
window.addEventListener("scroll", () => {
    if (scrollPersistRaf) return;
    scrollPersistRaf = requestAnimationFrame(() => {
        scrollPersistRaf = 0;
        persistirVistaPanel();
    });
}, { passive: true });
window.addEventListener("pagehide", persistirVistaPanel);
window.addEventListener("beforeunload", persistirVistaPanel);
const EDITAR_PESTANA = {
    artistas: "tatuadores",
    trabajos: "medios",
    estudio: "medios",
    viajes: "viajes",
    agenda: "horario",
    pago: "pagos",
    videos: "videos"
};
let dragSeccionesListo = false;
function asegurarDragSecciones(lista) {
    if (dragSeccionesListo || !lista) return;
    dragSeccionesListo = true;
    lista.addEventListener("dragstart", (event) => {
        const fila = event.target.closest(".fila-seccion");
        if (!fila || !lista.contains(fila)) return;
        event.dataTransfer.setData("text/seccion-clave", fila.dataset.clave);
        event.dataTransfer.effectAllowed = "move";
        fila.classList.add("is-dragging");
    });
    lista.addEventListener("dragend", (event) => {
        const fila = event.target.closest(".fila-seccion");
        if (fila) fila.classList.remove("is-dragging");
        lista.querySelectorAll(".is-drop-target").forEach((el) => el.classList.remove("is-drop-target"));
    });
    lista.addEventListener("dragover", (event) => {
        const fila = event.target.closest(".fila-seccion");
        if (!fila || !lista.contains(fila)) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        lista.querySelectorAll(".is-drop-target").forEach((el) => el.classList.remove("is-drop-target"));
        fila.classList.add("is-drop-target");
    });
    lista.addEventListener("dragleave", (event) => {
        const fila = event.target.closest(".fila-seccion");
        if (fila) fila.classList.remove("is-drop-target");
    });
    lista.addEventListener("drop", (event) => {
        const destinoFila = event.target.closest(".fila-seccion");
        if (!destinoFila || !lista.contains(destinoFila)) return;
        event.preventDefault();
        destinoFila.classList.remove("is-drop-target");
        const fromClave = event.dataTransfer.getData("text/seccion-clave");
        const toClave = destinoFila.dataset.clave;
        if (!fromClave || fromClave === toClave) return;
        sincronizarBorrador();
        const from = borrador.orden.indexOf(fromClave);
        const to = borrador.orden.indexOf(toClave);
        if (from < 0 || to < 0) return;
        const [item] = borrador.orden.splice(from, 1);
        borrador.orden.splice(to, 0, item);
        sucio = true;
        mensaje = "";
        pintar();
    });
}
function limpiarFotosApartado() {
    fotosApartado.forEach((item) => {
        if (item.vista && String(item.vista).startsWith("blob:")) URL.revokeObjectURL(item.vista);
    });
    fotosApartado = [];
}
function sincronizarFormSeccionUi() {
    const form = document.getElementById("form-seccion");
    if (!form) return;
    form.hidden = !formularioSeccionAbierto;
    form.querySelectorAll("[data-seccion-lang]").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.dataset.seccionLang === idiomaFormSeccion ? "true" : "false");
    });
    form.querySelectorAll("[data-seccion-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.seccionPanel !== idiomaFormSeccion;
    });
    const enviar = document.getElementById("form-seccion-enviar");
    if (enviar) enviar.textContent = t("guardarApartado");
    const quitar = document.getElementById("form-seccion-quitar");
    if (quitar) quitar.hidden = !seccionEditando;
    pintarPreviasApartado();
}
function abrirFormSeccion(id) {
    const form = document.getElementById("form-seccion");
    if (!form) return;
    limpiarFotosApartado();
    seccionEditando = id ? String(id) : "";
    idiomaFormSeccion = "es";
    formularioSeccionAbierto = true;
    form.reset();
    if (seccionEditando) {
        const seccion = (borrador.secciones || []).find((item) => String(item.id) === seccionEditando);
        if (seccion) {
            form.titulo_es.value = seccion.titulo_es || "";
            form.titulo_en.value = seccion.titulo_en || "";
            form.texto_es.value = seccion.texto_es || "";
            form.texto_en.value = seccion.texto_en || "";
            fotosApartado = (seccion.fotos || []).map((foto) => ({
                vista: foto.foto,
                data: foto.foto,
                id: foto.id,
                titulo_es: foto.titulo_es || "",
                titulo_en: foto.titulo_en || "",
                detalle_es: foto.detalle_es || "",
                detalle_en: foto.detalle_en || "",
                existente: !foto.nueva
            }));
        }
    }
    sincronizarFormSeccionUi();
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function cerrarFormSeccion() {
    const form = document.getElementById("form-seccion");
    limpiarFotosApartado();
    seccionEditando = "";
    formularioSeccionAbierto = false;
    if (form) form.reset();
    sincronizarFormSeccionUi();
}
async function agregarArchivosApartado(lista) {
    const archivos = Array.from(lista || []);
    for (const archivo of archivos) {
        if (fotosApartado.length >= 6 || !fotoValida(archivo)) {
            mensaje = "foto";
            pintar();
            return;
        }
        let dataUrl = "";
        try {
            dataUrl = await prepararFotoDataUrl(archivo);
        } catch (err) {
            mensaje = "foto";
            pintar();
            return;
        }
        fotosApartado.push({ vista: dataUrl, data: dataUrl, titulo_es: "", titulo_en: "", detalle_es: "", detalle_en: "" });
    }
    mensaje = "";
    pintarPreviasApartado();
}
document.getElementById("form-seccion-cancelar").addEventListener("click", () => {
    cerrarFormSeccion();
});
document.getElementById("form-seccion-quitar").addEventListener("click", async () => {
    if (!seccionEditando) return;
    if (!(await pedirConfirmacion(t("confirmarApartado")))) return;
    const id = seccionEditando;
    borrador.secciones = (borrador.secciones || []).filter((item) => String(item.id) !== id);
    borrador.orden = borrador.orden.filter((clave) => clave !== "s-" + id);
    cerrarFormSeccion();
    sucio = true;
    mensaje = "";
    pintar();
});
document.querySelectorAll("#form-seccion [data-seccion-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
        idiomaFormSeccion = btn.dataset.seccionLang === "en" ? "en" : "es";
        sincronizarFormSeccionUi();
    });
});
(function zonaCargaSeccion() {
    const zona = document.getElementById("zona-carga-seccion");
    if (!zona) return;
    ["dragenter", "dragover"].forEach((tipo) => {
        zona.addEventListener(tipo, (event) => {
            event.preventDefault();
            zona.classList.add("is-over");
        });
    });
    ["dragleave", "drop"].forEach((tipo) => {
        zona.addEventListener(tipo, (event) => {
            event.preventDefault();
            zona.classList.remove("is-over");
        });
    });
    zona.addEventListener("drop", (event) => {
        agregarArchivosApartado(event.dataTransfer && event.dataTransfer.files);
    });
})();
document.getElementById("lista-apartados").addEventListener("click", async (event) => {
    if (event.target.closest(".asa-orden, .seccion-asa")) return;
    const editarBtn = event.target.closest("[data-editar]");
    if (editarBtn) {
        const clave = editarBtn.dataset.editar;
        if (String(clave).startsWith("s-")) {
            abrirFormSeccion(String(clave).slice(2));
            return;
        }
        const destino = EDITAR_PESTANA[clave];
        if (destino) cambiarPestana(destino);
        return;
    }
    const mover = event.target.closest("[data-mover]");
    if (!mover) return;
    sincronizarBorrador();
    const clave = mover.closest("[data-clave]").dataset.clave;
    const indice = borrador.orden.indexOf(clave);
    const destino = indice + Number(mover.dataset.mover);
    if (indice < 0 || destino < 0 || destino >= borrador.orden.length) return;
    const [item] = borrador.orden.splice(indice, 1);
    borrador.orden.splice(destino, 0, item);
    sucio = true;
    mensaje = "";
    pintar();
});
editor.addEventListener("change", (event) => {
    const fila = event.target.closest(".fila-horario");
    if (fila && event.target.type === "checkbox") aplicarFilaCerrada(fila);
    if (event.target.closest("#form-foto, #form-video, #form-viaje, #form-seccion, #form-artista, #form-estudio")) return;
    if (event.target.id === "mostrar-pago") {
        borrador.pago = event.target.checked;
        borrador.bloques.pago = event.target.checked;
        actualizarTextoBotonPago();
        const pagoLista = document.querySelector('#lista-apartados input[data-bloque="pago"]');
        if (pagoLista) pagoLista.checked = event.target.checked;
    }
    if (event.target.dataset && event.target.dataset.bloque) {
        borrador.bloques[event.target.dataset.bloque] = event.target.checked;
        if (event.target.dataset.bloque === "pago") {
            borrador.pago = event.target.checked;
            const pagoTab = document.getElementById("mostrar-pago");
            if (pagoTab) pagoTab.checked = event.target.checked;
            actualizarTextoBotonPago();
        }
    }
    if (fila) sincronizarBorrador();
    marcarSucio();
});
editor.addEventListener("input", (event) => {
    if (event.target.id === "deposito-pesos") {
        sincronizarBorrador();
        marcarSucio();
        return;
    }
    if (!event.target.closest(".fila-horario")) return;
    sincronizarBorrador();
    marcarSucio();
});
editor.addEventListener("blur", (event) => {
    if (event.target.id !== "deposito-pesos") return;
    const pesos = leerDepositoPesos(event.target.value);
    if (Number.isInteger(pesos) && pesos >= 1000 && pesos <= 5000000) {
        borrador.deposito_pesos = pesos;
        escribirDepositoInput(pesos);
    } else {
        escribirDepositoInput(borrador.deposito_pesos || 100000);
    }
}, true);
function rellenarSelectArtistas(seleccionado) {
    const select = document.getElementById("foto-artista");
    if (!select) return;
    const valor = seleccionado != null ? String(seleccionado) : select.value;
    select.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.textContent = t("tatuajeArtistaPh");
    select.appendChild(placeholder);
    artistas.forEach((artista) => {
        const option = document.createElement("option");
        option.value = String(artista.id);
        option.textContent = artista.nombre || ("#" + artista.id);
        select.appendChild(option);
    });
    if (valor && [...select.options].some((opt) => opt.value === valor)) select.value = valor;
    else if (artistas[0]) select.value = String(artistas[0].id);
    else select.value = "";
    if (!select.value) placeholder.selected = true;
}
function limpiarVistaFoto() {
    if (vistaUrl) URL.revokeObjectURL(vistaUrl);
    vistaUrl = "";
    const vista = document.getElementById("foto-vista");
    const preview = document.getElementById("foto-preview");
    const nombre = document.getElementById("foto-nombre");
    vista.removeAttribute("src");
    preview.hidden = true;
    nombre.hidden = true;
    nombre.textContent = "";
}
function mostrarVistaFoto(src, nombreArchivo) {
    const vista = document.getElementById("foto-vista");
    const preview = document.getElementById("foto-preview");
    const nombre = document.getElementById("foto-nombre");
    vista.src = src;
    preview.hidden = false;
    if (nombreArchivo) {
        nombre.hidden = false;
        nombre.textContent = nombreArchivo;
    }
}
function reiniciarFoto() {
    trabajoEditando = 0;
    trabajoFotoData = "";
    const form = document.getElementById("form-foto");
    form.reset();
    form.foto.required = false;
    limpiarVistaFoto();
    rellenarSelectArtistas();
}
function empezarFoto(foto) {
    trabajoEditando = foto.id;
    trabajoFotoData = "";
    if (foto.artista_id) fotosArtistaFiltro = String(foto.artista_id);
    const form = document.getElementById("form-foto");
    form.foto.required = false;
    form.foto.value = "";
    limpiarVistaFoto();
    rellenarSelectArtistas(foto.artista_id);
    if (foto.foto) mostrarVistaFoto(foto.foto);
    pintar();
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
document.getElementById("foto-cancelar").addEventListener("click", () => {
    reiniciarFoto();
    pintar();
});
async function guardarTrabajoFoto() {
    const form = document.getElementById("form-foto");
    const boton = document.getElementById("foto-enviar");
    const artistaId = form.artista_id.value;
    if (!artistaId) {
        mensaje = "falta";
        pintar();
        return false;
    }
    if (!trabajoEditando && !trabajoFotoData) {
        mensaje = "foto";
        pintar();
        return false;
    }
    setBotonCarga(boton, true);
    try {
        if (sucio) {
            const guardado = await guardarCambios();
            if (!guardado) return false;
        }
        const cuerpo = { artista_id: Number(artistaId) };
        if (trabajoFotoData) cuerpo.foto = trabajoFotoData;
        const data = await api(trabajoEditando ? "/api/trabajos/" + trabajoEditando : "/api/trabajos", {
            method: trabajoEditando ? "PUT" : "POST",
            body: JSON.stringify(cuerpo)
        });
        if (!data) return false;
        reiniciarFoto();
        mensaje = "guardado";
        await cargar();
        return true;
    } finally {
        setBotonCarga(boton, false);
    }
}
async function recortarFotoTrabajo(src, nombreArchivo, autoGuardar) {
    const data = await abrirRecorte(src, { salida: 1080, calidad: 0.82, trabajo: true });
    if (!data) return;
    trabajoFotoData = data;
    mostrarVistaFoto(data, nombreArchivo || "");
    if (autoGuardar && !trabajoEditando) await guardarTrabajoFoto();
}
document.getElementById("foto-recorte").addEventListener("click", async () => {
    const vista = document.getElementById("foto-vista");
    if (!vista.src) return;
    await recortarFotoTrabajo(vista.src);
});
document.querySelector("#form-foto input[name=foto]").addEventListener("change", async (event) => {
    const input = event.target;
    const archivo = input.files && input.files[0];
    input.value = "";
    if (vistaUrl) URL.revokeObjectURL(vistaUrl);
    vistaUrl = "";
    if (!archivo) {
        if (!trabajoEditando) limpiarVistaFoto();
        return;
    }
    const permitida = fotoPermitidaMedios(archivo);
    if (!permitida) {
        mensaje = "fotoMedios";
        pintar();
        return;
    }
    let url = "";
    try {
        url = await prepararFotoParaRecorte(archivo);
    } catch (err) {
        mensaje = "fotoMedios";
        pintar();
        return;
    }
    if (url.startsWith("blob:")) vistaUrl = url;
    await recortarFotoTrabajo(url, archivo.name, true);
    if (vistaUrl && vistaUrl.startsWith("blob:")) {
        URL.revokeObjectURL(vistaUrl);
        vistaUrl = "";
    }
});
async function recortarFotoEstudio(src, nombreArchivo) {
    const data = await abrirRecorte(src, { salida: 1280, calidad: 0.82, estudio: true });
    if (!data) return;
    estudioFotoData = data;
    mostrarVistaEstudio(data, nombreArchivo || "");
}
document.getElementById("estudio-recorte").addEventListener("click", async () => {
    const vista = document.getElementById("estudio-vista");
    if (!vista.src) return;
    await recortarFotoEstudio(vista.src);
});
document.querySelector("#form-estudio input[name=foto]").addEventListener("change", async (event) => {
    const input = event.target;
    const archivo = input.files && input.files[0];
    input.value = "";
    if (estudioVista.startsWith("blob:")) URL.revokeObjectURL(estudioVista);
    estudioVista = "";
    if (!archivo) {
        if (!estudioEditando) limpiarVistaEstudio();
        return;
    }
    const permitida = fotoPermitidaMedios(archivo);
    if (!permitida) {
        mensaje = "fotoMedios";
        pintar();
        return;
    }
    let url = "";
    try {
        url = await prepararFotoParaRecorte(archivo);
    } catch (err) {
        mensaje = "fotoMedios";
        pintar();
        return;
    }
    if (url.startsWith("blob:")) estudioVista = url;
    await recortarFotoEstudio(url, archivo.name);
    if (estudioVista && estudioVista.startsWith("blob:")) {
        URL.revokeObjectURL(estudioVista);
        estudioVista = "";
    }
});
document.getElementById("estudio-cancelar").addEventListener("click", () => {
    reiniciarEstudio();
    pintarEstudio();
});
document.getElementById("form-estudio").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const boton = document.getElementById("estudio-enviar");
    if (!estudioEditando && !estudioFotoData) {
        mensaje = "foto";
        pintar();
        return;
    }
    setBotonCarga(boton, true);
    try {
        if (sucio) {
            const guardado = await guardarCambios();
            if (!guardado) return;
        }
        const cuerpo = { titulo_es: form.titulo_es.value, titulo_en: form.titulo_en.value, detalle_es: form.detalle_es.value, detalle_en: form.detalle_en.value };
        if (!cuerpo.titulo_es.trim() && !cuerpo.titulo_en.trim()) {
            mensaje = "falta";
            pintar();
            return;
        }
        if (estudioFotoData) cuerpo.foto = estudioFotoData;
        const data = await api(estudioEditando ? "/api/estudio/" + estudioEditando : "/api/estudio", {
            method: estudioEditando ? "PUT" : "POST",
            body: JSON.stringify(cuerpo)
        });
        if (!data) return;
        reiniciarEstudio();
        mensaje = "guardado";
        await cargar();
    } finally {
        setBotonCarga(boton, false);
    }
});
document.getElementById("form-foto").addEventListener("submit", async (event) => {
    event.preventDefault();
    await guardarTrabajoFoto();
});
async function crear(url, form, campos) {
    const boton = form.querySelector('button[type="submit"]');
    setBotonCarga(boton, true);
    try {
        if (sucio) {
            const guardado = await guardarCambios();
            if (!guardado) return;
        }
        const cuerpo = {};
        campos.forEach((campo) => { cuerpo[campo] = form[campo].value; });
        const data = await api(url, { method: "POST", body: JSON.stringify(cuerpo) });
        if (data) {
            form.reset();
            mensaje = "guardado";
            await cargar();
        }
    } finally {
        setBotonCarga(boton, false);
    }
}
enlazarPestanasIdioma(
    document.getElementById("form-video"),
    "data-video-lang",
    "data-video-panel",
    () => idiomaFormVideo,
    (lang) => { idiomaFormVideo = lang; }
);
enlazarPestanasIdioma(
    document.getElementById("form-titulo-videos"),
    "data-titulo-video-lang",
    "data-titulo-video-panel",
    () => idiomaFormTituloVideo,
    (lang) => { idiomaFormTituloVideo = lang; }
);
document.getElementById("form-titulo-videos").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const boton = form.querySelector('button[type="submit"]');
    setBotonCarga(boton, true);
    try {
        const data = await api("/api/textos", {
            method: "PUT",
            body: JSON.stringify({ idiomas: {
                es: { reco: form.elements.namedItem("reco").value, enVideo: form.elements.namedItem("enVideo").value },
                en: { reco: form.elements.namedItem("reco_en").value, enVideo: form.elements.namedItem("enVideo_en").value }
            } })
        });
        if (!data) return;
        mensaje = "guardado";
        await cargar();
    } finally {
        setBotonCarga(boton, false);
    }
});
enlazarPestanasIdioma(
    document.getElementById("form-rotulo-viajes"),
    "data-rotulo-viajes-lang",
    "data-rotulo-viajes-panel",
    () => idiomaFormRotuloViajes,
    (lang) => { idiomaFormRotuloViajes = lang; }
);
document.getElementById("form-rotulo-viajes").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const boton = form.querySelector('button[type="submit"]');
    setBotonCarga(boton, true);
    try {
        const data = await api("/api/textos", {
            method: "PUT",
            body: JSON.stringify({ idiomas: {
                es: { viajesKicker: form.elements.namedItem("rotulo_es").value, viajesTitulo: form.elements.namedItem("titulo_es").value },
                en: { viajesKicker: form.elements.namedItem("rotulo_en").value, viajesTitulo: form.elements.namedItem("titulo_en").value }
            } })
        });
        if (!data) return;
        mensaje = "guardado";
        await cargar();
    } finally {
        setBotonCarga(boton, false);
    }
});
enlazarPestanasIdioma(
    document.getElementById("form-estudio"),
    "data-estudio-lang",
    "data-estudio-panel",
    () => idiomaFormEstudio,
    (lang) => { idiomaFormEstudio = lang; }
);
(function zonaCargaFotos() {
    const zona = document.getElementById("zona-carga-fotos");
    const input = document.querySelector("#form-foto input[name=foto]");
    if (!zona || !input) return;
    ["dragenter", "dragover"].forEach((tipo) => {
        zona.addEventListener(tipo, (event) => {
            event.preventDefault();
            zona.classList.add("is-over");
        });
    });
    ["dragleave", "drop"].forEach((tipo) => {
        zona.addEventListener(tipo, (event) => {
            event.preventDefault();
            zona.classList.remove("is-over");
        });
    });
    zona.addEventListener("drop", (event) => {
        const archivos = event.dataTransfer && event.dataTransfer.files;
        if (!archivos || !archivos.length) return;
        const dt = new DataTransfer();
        dt.items.add(archivos[0]);
        input.files = dt.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
    });
})();
function parseVideoEnlace(valor) {
    const crudo = String(valor || "").trim();
    if (!crudo) return null;
    let url;
    try { url = new URL(crudo); } catch (err) { return null; }
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "instagram.com" || host === "instagr.am") {
        const partes = url.pathname.split("/").filter(Boolean);
        const indice = partes.findIndex((parte) => ["p", "reel", "reels", "tv"].includes(parte.toLowerCase()));
        const codigo = indice >= 0 ? partes[indice + 1] : "";
        if (!codigo) return null;
        const tipo = partes[indice].toLowerCase() === "reels" ? "reel" : partes[indice].toLowerCase();
        return { tipo: "instagram", host: "Instagram", embed: "https://www.instagram.com/" + tipo + "/" + encodeURIComponent(codigo) + "/embed/" };
    }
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
    if (host === "vimeo.com" || host === "player.vimeo.com") {
        const partes = url.pathname.split("/").filter(Boolean);
        const id = partes.find((p) => /^\d+$/.test(p)) || "";
        if (!id) return null;
        return { tipo: "vimeo", id, thumb: "", host: "Vimeo" };
    }
    return null;
}
function abrirRecortePortadaVideo(src) {
    return abrirRecorte(src, { salida: 1280, calidad: 0.82, estudio: true });
}
function actualizarVistaPreviaVideo() {
    const form = document.getElementById("form-video");
    const caja = document.getElementById("video-preview");
    const img = document.getElementById("video-preview-img");
    const host = document.getElementById("video-preview-host");
    const marco = caja && caja.querySelector(".video-preview-marco");
    let iframe = document.getElementById("video-preview-instagram");
    if (!form || !caja || !img || !host || !marco) return;
    const info = parseVideoEnlace(form.url.value);
    const portada = videoPortadaData || videoPortadaActual;
    if (!info && !portada) {
        caja.hidden = true;
        iframe?.remove();
        img.removeAttribute("src");
        host.textContent = "";
        return;
    }
    caja.hidden = false;
    if (portada) {
        iframe?.remove();
        marco.classList.remove("is-instagram");
        img.hidden = false;
        img.src = portada.startsWith("data:") ? portada : "/" + portada.replace(/^\/+/, "");
        marco.querySelector(".video-preview-play").hidden = false;
        const destino = info ? info.host : (lang === "en" ? "video link" : "el enlace del video");
        host.textContent = lang === "en" ? "Custom thumbnail · opens " + destino : "Miniatura personalizada · abrirá " + destino;
        return;
    }
    if (!info) {
        caja.hidden = true;
        iframe?.remove();
        img.removeAttribute("src");
        host.textContent = "";
        return;
    }
    marco.classList.toggle("is-instagram", info.tipo === "instagram");
    if (info.tipo === "instagram") {
        if (!iframe) {
            iframe = document.createElement("iframe");
            iframe.id = "video-preview-instagram";
            iframe.title = "Vista previa de Instagram";
            iframe.loading = "lazy";
            iframe.referrerPolicy = "strict-origin-when-cross-origin";
            iframe.allowFullscreen = true;
            marco.appendChild(iframe);
        }
        iframe.src = info.embed;
        iframe.hidden = false;
        img.hidden = true;
        img.removeAttribute("src");
        marco.querySelector(".video-preview-play").hidden = true;
        host.textContent = "Instagram · " + (lang === "en" ? "preview for public posts that allow embeds" : "vista previa de publicaciones públicas que permiten inserciones");
        return;
    }
    iframe?.remove();
    img.hidden = false;
    marco.querySelector(".video-preview-play").hidden = false;
    if (info.thumb) {
        img.hidden = false;
        img.src = info.thumb;
        host.textContent = info.host;
    } else {
        img.hidden = true;
        img.removeAttribute("src");
        host.textContent = info.host + " · " + t("videoPreviewHint");
    }
}
function sincronizarFormVideoUi() {
    const form = document.getElementById("form-video");
    const titulo = document.getElementById("video-form-titulo");
    const enviar = document.getElementById("video-enviar");
    const cancelar = document.getElementById("video-cancelar");
    const ajustarPortada = document.getElementById("video-portada-ajustar");
    const quitarPortada = document.getElementById("video-portada-quitar");
    if (titulo) titulo.textContent = videoEditando ? t("editarVideo") : t("agregarVideo");
    if (enviar) enviar.textContent = videoEditando ? t("guardarVideo") : t("agregarVideo");
    if (cancelar) cancelar.hidden = !videoEditando;
    const tienePortada = Boolean(videoPortadaData || videoPortadaActual);
    if (ajustarPortada) ajustarPortada.hidden = !tienePortada;
    if (quitarPortada) quitarPortada.hidden = !tienePortada;
    if (form) {
        form.querySelectorAll("[data-video-lang]").forEach((btn) => {
            btn.setAttribute("aria-selected", btn.dataset.videoLang === idiomaFormVideo ? "true" : "false");
        });
        form.querySelectorAll("[data-video-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.videoPanel !== idiomaFormVideo;
        });
    }
    actualizarVistaPreviaVideo();
}
function reiniciarVideo() {
    videoEditando = 0;
    menuVideoAbierto = 0;
    idiomaFormVideo = "es";
    videoPortadaData = "";
    videoPortadaActual = "";
    const form = document.getElementById("form-video");
    if (form) form.reset();
    sincronizarFormVideoUi();
}
function empezarEdicionVideo(video) {
    videoEditando = video.id;
    menuVideoAbierto = 0;
    idiomaFormVideo = "es";
    videoPortadaData = "";
    videoPortadaActual = video.portada || "";
    const form = document.getElementById("form-video");
    form.titulo_es.value = video.titulo_es || "";
    form.titulo_en.value = video.titulo_en || "";
    form.url.value = video.url || "";
    sincronizarFormVideoUi();
    pintarVideosPanel();
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
    form.titulo_es.focus();
}
function pintarVideosPanel() {
    const lista = document.getElementById("lista-videos");
    if (!lista) return;
    lista.replaceChildren();
    (sitio && sitio.videos || []).forEach((video) => {
        const article = document.createElement("article");
        article.className = "tarjeta-video" + (videoEditando === video.id ? " is-activa" : "");
        const thumb = document.createElement("div");
        thumb.className = "video-thumb";
        const infoEnlace = parseVideoEnlace(video.url);
        if (video.portada || infoEnlace && infoEnlace.thumb) {
            const img = document.createElement("img");
            img.src = video.portada ? "/" + video.portada.replace(/^\/+/, "") : infoEnlace.thumb;
            img.alt = "";
            img.loading = "lazy";
            const play = document.createElement("span");
            play.className = "video-preview-play";
            play.setAttribute("aria-hidden", "true");
            play.textContent = "▶";
            thumb.append(img, play);
        } else {
            const vacio = document.createElement("div");
            vacio.className = "video-thumb-vacio";
            vacio.textContent = (infoEnlace && infoEnlace.host) || t("videoSinVista");
            thumb.appendChild(vacio);
        }
        const info = document.createElement("div");
        info.className = "video-info";
        const titulo = document.createElement("strong");
        titulo.textContent = textoSitio(video, "titulo") || (infoEnlace && infoEnlace.host) || video.url || "";
        info.appendChild(titulo);
        const acciones = document.createElement("div");
        acciones.className = "video-acciones";
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "video-editar";
        editar.setAttribute("aria-label", t("editarEsteVideo"));
        editar.title = t("editarEsteVideo");
        editar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10.5-10.5-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><path d="M13.5 6.5l4 4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>';
        editar.addEventListener("click", () => empezarEdicionVideo(video));
        const wrap = document.createElement("div");
        wrap.className = "menu-artista-wrap";
        const menuBtn = document.createElement("button");
        menuBtn.type = "button";
        menuBtn.className = "btn-menu-artista";
        menuBtn.setAttribute("aria-label", t("eliminarVideo"));
        menuBtn.setAttribute("aria-expanded", menuVideoAbierto === video.id ? "true" : "false");
        menuBtn.textContent = "⋯";
        const menu = document.createElement("div");
        menu.className = "menu-artista";
        menu.hidden = menuVideoAbierto !== video.id;
        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.textContent = t("eliminarVideo");
        eliminar.addEventListener("click", () => {
            menuVideoAbierto = 0;
            quitar("/api/videos/" + video.id, "confirmarVideo");
        });
        menu.appendChild(eliminar);
        menuBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            menuVideoAbierto = menuVideoAbierto === video.id ? 0 : video.id;
            pintarVideosPanel();
        });
        wrap.append(menuBtn, menu);
        acciones.append(editar, wrap);
        article.append(thumb, info, acciones);
        lista.appendChild(article);
    });
    sincronizarFormVideoUi();
}
document.querySelector("#form-video input[name=url]").addEventListener("input", actualizarVistaPreviaVideo);
document.querySelector("#form-video input[name=url]").addEventListener("change", actualizarVistaPreviaVideo);
document.querySelector("#form-video input[name=portada_file]").addEventListener("change", async (event) => {
    const input = event.currentTarget;
    const archivo = input.files && input.files[0];
    input.value = "";
    if (!archivo) return;
    if (!fotoPermitidaMedios(archivo)) {
        mensaje = "fotoMedios";
        pintar();
        return;
    }
    let src = "";
    try {
        src = await prepararFotoParaRecorte(archivo);
        const portada = await abrirRecortePortadaVideo(src);
        if (!portada) return;
        videoPortadaData = portada;
        videoPortadaActual = "";
        mensaje = "";
        sincronizarFormVideoUi();
    } catch {
        mensaje = "fotoMedios";
        pintar();
    } finally {
        if (src.startsWith("blob:")) URL.revokeObjectURL(src);
    }
});
document.getElementById("video-portada-ajustar").addEventListener("click", async () => {
    const src = videoPortadaData || (videoPortadaActual ? "/" + videoPortadaActual.replace(/^\/+/, "") : "");
    if (!src) return;
    const portada = await abrirRecortePortadaVideo(src);
    if (!portada) return;
    videoPortadaData = portada;
    videoPortadaActual = "";
    sincronizarFormVideoUi();
});
document.getElementById("video-portada-quitar").addEventListener("click", () => {
    videoPortadaData = "";
    videoPortadaActual = "";
    sincronizarFormVideoUi();
});
document.getElementById("video-cancelar").addEventListener("click", () => {
    reiniciarVideo();
    pintarVideosPanel();
});
document.getElementById("form-video").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const boton = document.getElementById("video-enviar");
    if (!form.titulo_es.value.trim() && !form.titulo_en.value.trim()) {
        mensaje = "falta";
        pintar();
        return;
    }
    setBotonCarga(boton, true);
    try {
        if (sucio) {
            const guardado = await guardarCambios();
            if (!guardado) return;
        }
        const cuerpo = {
            titulo_es: form.titulo_es.value,
            titulo_en: form.titulo_en.value,
            url: form.url.value
        };
        const portadaOriginal = videoEditando && (sitio.videos || []).find((item) => item.id === videoEditando)?.portada;
        if (videoPortadaData) cuerpo.portada = videoPortadaData;
        else if (portadaOriginal && !videoPortadaActual) cuerpo.quitar_portada = true;
        const data = await api(videoEditando ? "/api/videos/" + videoEditando : "/api/videos", {
            method: videoEditando ? "PUT" : "POST",
            body: JSON.stringify(cuerpo)
        });
        if (!data) return;
        if (videoPortadaData && !data.portada) {
            mensaje = "portadaVideoNoGuardada";
            pintar();
            return;
        }
        reiniciarVideo();
        mensaje = "guardado";
        await cargar();
    } finally {
        setBotonCarga(boton, false);
    }
});
function formatFechaUi(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
    return m ? m[3] + "/" + m[2] + "/" + m[1] : "";
}
function parseFechaUi(valor) {
    const s = String(valor || "").trim();
    const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
    if (!m) return null;
    const d = Number(m[1]);
    const mo = Number(m[2]);
    const y = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}
function sincronizarFormViajeUi() {
    const form = document.getElementById("form-viaje");
    if (!form) return;
    const rango = document.getElementById("viaje-rango");
    const hasta = document.getElementById("viaje-hasta");
    const inputFin = hasta.querySelector("input");
    hasta.hidden = !rango.checked;
    inputFin.required = rango.checked;
    form.querySelectorAll("[data-viaje-lang]").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.dataset.viajeLang === idiomaFormViaje ? "true" : "false");
    });
    form.querySelectorAll("[data-viaje-panel]").forEach((panel) => {
        panel.hidden = panel.dataset.viajePanel !== idiomaFormViaje;
    });
    const titulo = document.getElementById("viaje-form-titulo");
    const enviar = document.getElementById("viaje-enviar");
    const cancelar = document.getElementById("viaje-cancelar");
    if (titulo) titulo.textContent = viajeEditando ? t("editarViaje") : t("agregarViaje");
    if (enviar) enviar.textContent = viajeEditando ? t("guardarViaje") : t("agregarViaje");
    if (cancelar) cancelar.hidden = !viajeEditando;
}
function reiniciarViaje() {
    viajeEditando = 0;
    idiomaFormViaje = "es";
    const form = document.getElementById("form-viaje");
    if (form) form.reset();
    document.getElementById("viaje-rango").checked = false;
    sincronizarFormViajeUi();
}
function empezarEdicionViaje(viaje) {
    viajeEditando = viaje.id;
    idiomaFormViaje = "es";
    const form = document.getElementById("form-viaje");
    form.ciudad.value = viaje.ciudad || "";
    form.pais.value = viaje.pais || "";
    form.fecha.value = formatFechaUi(viaje.fecha);
    const tieneFin = Boolean(viaje.fecha_fin && viaje.fecha_fin !== viaje.fecha);
    document.getElementById("viaje-rango").checked = tieneFin;
    form.fecha_fin.value = tieneFin ? formatFechaUi(viaje.fecha_fin) : "";
    form.detalle_es.value = viaje.detalle_es || "";
    form.detalle_en.value = viaje.detalle_en || "";
    sincronizarFormViajeUi();
    form.ciudad.focus();
    form.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function pintarViajesPanel() {
    const lista = document.getElementById("lista-viajes");
    if (!lista) return;
    lista.replaceChildren();
    (sitio.viajes || []).forEach((viaje) => {
        const article = document.createElement("article");
        article.className = "tarjeta-viaje" + (viajeEditando === viaje.id ? " is-activa" : "");
        const info = document.createElement("div");
        info.className = "viaje-info";
        const ciudad = document.createElement("strong");
        ciudad.className = "viaje-ciudad";
        ciudad.textContent = viaje.ciudad || "";
        if (viaje.pais && window.DarklinePaises) {
            const nombre = document.createElement("span");
            nombre.className = "viaje-nombre";
            const bandera = document.createElement("span");
            bandera.className = "viaje-bandera";
            bandera.style.backgroundImage = 'url("' + window.DarklinePaises.flagUrl(viaje.pais) + '")';
            bandera.setAttribute("role", "img");
            bandera.setAttribute("aria-label", window.DarklinePaises.displayName(viaje.pais, lang));
            bandera.title = window.DarklinePaises.displayName(viaje.pais, lang);
            nombre.append(bandera, ciudad);
            info.appendChild(nombre);
        } else info.appendChild(ciudad);
        const fechas = document.createElement("span");
        fechas.className = "viaje-fechas";
        fechas.textContent = textoRango(viaje.fecha, viaje.fecha_fin);
        info.appendChild(fechas);
        const detalleTxt = textoSitio(viaje, "detalle");
        if (detalleTxt) {
            const detalle = document.createElement("p");
            detalle.className = "viaje-detalle-txt";
            detalle.textContent = detalleTxt;
            info.appendChild(detalle);
        }
        const acciones = document.createElement("div");
        acciones.className = "viaje-acciones";
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "btn sec";
        editar.textContent = t("editarEsteViaje");
        editar.addEventListener("click", () => empezarEdicionViaje(viaje));
        const quitarBtn = document.createElement("button");
        quitarBtn.type = "button";
        quitarBtn.className = "btn sec peligro";
        quitarBtn.textContent = t("eliminarViaje");
        quitarBtn.addEventListener("click", () => quitar("/api/viajes/" + viaje.id, "confirmarViaje"));
        acciones.append(editar, quitarBtn);
        article.append(info, acciones);
        lista.appendChild(article);
    });
    sincronizarFormViajeUi();
}
function enmascararFechaInput(input) {
    input.addEventListener("input", () => {
        let digitos = String(input.value || "").replace(/\D/g, "").slice(0, 8);
        let out = digitos;
        if (digitos.length > 4) out = digitos.slice(0, 2) + "/" + digitos.slice(2, 4) + "/" + digitos.slice(4);
        else if (digitos.length > 2) out = digitos.slice(0, 2) + "/" + digitos.slice(2);
        input.value = out;
    });
}
enmascararFechaInput(document.querySelector("#form-viaje input[name=fecha]"));
enmascararFechaInput(document.querySelector("#form-viaje input[name=fecha_fin]"));
document.getElementById("viaje-rango").addEventListener("change", () => {
    sincronizarFormViajeUi();
    if (!document.getElementById("viaje-rango").checked) {
        document.querySelector("#form-viaje input[name=fecha_fin]").value = "";
    }
});
document.querySelectorAll("#form-viaje [data-viaje-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
        idiomaFormViaje = btn.dataset.viajeLang === "en" ? "en" : "es";
        sincronizarFormViajeUi();
    });
});
document.getElementById("viaje-cancelar").addEventListener("click", () => {
    reiniciarViaje();
    pintarViajesPanel();
});
document.getElementById("form-viaje").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const rango = document.getElementById("viaje-rango").checked;
    const fechaIso = parseFechaUi(form.fecha.value);
    const fechaFinIso = rango ? parseFechaUi(form.fecha_fin.value) : "";
    if (!form.ciudad.value.trim() || !fechaIso || (rango && !fechaFinIso)) {
        mensaje = "falta";
        pintar();
        return;
    }
    if (rango && fechaFinIso < fechaIso) {
        mensaje = "fecha";
        pintar();
        return;
    }
    const boton = document.getElementById("viaje-enviar");
    setBotonCarga(boton, true);
    try {
        if (sucio) {
            const guardado = await guardarCambios();
            if (!guardado) return;
        }
        const cuerpo = {
            ciudad: form.ciudad.value.trim(),
            pais: form.pais.value,
            fecha: fechaIso,
            fecha_fin: rango ? fechaFinIso : "",
            detalle_es: form.detalle_es.value,
            detalle_en: form.detalle_en.value
        };
        const url = viajeEditando ? "/api/viajes/" + viajeEditando : "/api/viajes";
        const data = await api(url, { method: viajeEditando ? "PUT" : "POST", body: JSON.stringify(cuerpo) });
        if (data) {
            reiniciarViaje();
            mensaje = "guardado";
            await cargar();
        }
    } finally {
        setBotonCarga(boton, false);
    }
});
function esHeicArchivo(archivo) {
    if (!archivo) return false;
    const tipo = String(archivo.type || "").toLowerCase();
    const nombre = String(archivo.name || "").toLowerCase();
    return tipo.includes("heic") || tipo.includes("heif") || nombre.endsWith(".heic") || nombre.endsWith(".heif");
}
function fotoPermitida(archivo) {
    if (!archivo || archivo.size > 6 * 1024 * 1024) return false;
    if (esHeicArchivo(archivo)) return true;
    const tipo = String(archivo.type || "").toLowerCase();
    const nombre = String(archivo.name || "").toLowerCase();
    if (/\.(jpe?g|png|webp)$/.test(nombre)) return true;
    return ["image/jpeg", "image/png", "image/webp"].includes(tipo);
}
function fotoPermitidaMedios(archivo) {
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
function fotoValida(archivo) {
    return fotoPermitida(archivo);
}
function tarjetaRelleno(src, item, alQuitar) {
    const article = document.createElement("article");
    article.className = "tarjeta-relleno";
    if (!item._langUi) item._langUi = "es";
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    function campoTexto(clave, max, placeholder) {
        const input = document.createElement("input");
        input.maxLength = max;
        input.placeholder = placeholder;
        input.value = item[clave] || "";
        input.addEventListener("input", () => {
            item[clave] = input.value;
            sucio = true;
            mensaje = "";
            pintarAviso();
        });
        return input;
    }
    const tabs = document.createElement("div");
    tabs.className = "relleno-idioma-tabs form-seccion-tabs";
    tabs.setAttribute("role", "tablist");
    const btnEs = document.createElement("button");
    btnEs.type = "button";
    btnEs.textContent = "ES";
    btnEs.setAttribute("aria-selected", item._langUi === "es" ? "true" : "false");
    const btnEn = document.createElement("button");
    btnEn.type = "button";
    btnEn.textContent = "EN";
    btnEn.setAttribute("aria-selected", item._langUi === "en" ? "true" : "false");
    const panelEs = document.createElement("div");
    panelEs.className = "idioma-panel";
    panelEs.hidden = item._langUi !== "es";
    panelEs.append(campoTexto("titulo_es", 80, "Título"), campoTexto("detalle_es", 160, "Detalle"));
    const panelEn = document.createElement("div");
    panelEn.className = "idioma-panel";
    panelEn.hidden = item._langUi !== "en";
    panelEn.append(campoTexto("titulo_en", 80, "Title"), campoTexto("detalle_en", 160, "Detail"));
    function mostrarLang(lang) {
        item._langUi = lang;
        btnEs.setAttribute("aria-selected", lang === "es" ? "true" : "false");
        btnEn.setAttribute("aria-selected", lang === "en" ? "true" : "false");
        panelEs.hidden = lang !== "es";
        panelEn.hidden = lang !== "en";
    }
    btnEs.addEventListener("click", () => mostrarLang("es"));
    btnEn.addEventListener("click", () => mostrarLang("en"));
    tabs.append(btnEs, btnEn);
    const quitarBtn = document.createElement("button");
    quitarBtn.type = "button";
    quitarBtn.className = "btn sec mini";
    quitarBtn.textContent = t("eliminarFoto");
    quitarBtn.addEventListener("click", alQuitar);
    article.append(img, tabs, panelEs, panelEn, quitarBtn);
    return article;
}
function pintarPreviasApartado() {
    const lista = document.getElementById("seccion-previas");
    lista.replaceChildren();
    fotosApartado.forEach((item, indice) => {
        lista.appendChild(tarjetaRelleno(item.vista, item, () => {
            URL.revokeObjectURL(item.vista);
            fotosApartado.splice(indice, 1);
            pintarPreviasApartado();
        }));
    });
}
function pintarFotosSeccion() {
    const lista = document.getElementById("lista-fotos-seccion");
    lista.replaceChildren();
    (borrador.secciones || []).forEach((seccion) => {
        const article = document.createElement("article");
        article.className = "fotos-seccion";
        const nombre = document.createElement("strong");
        nombre.textContent = textoSitio(seccion, "titulo");
        const thumbs = document.createElement("div");
        thumbs.className = "relleno";
        (seccion.fotos || []).forEach((foto) => {
            thumbs.appendChild(tarjetaRelleno(foto.foto, foto, () => quitarFotoApartado(seccion, foto)));
        });
        const label = document.createElement("label");
        label.className = "btn sec mini";
        label.textContent = t("agregarFoto");
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif";
        input.addEventListener("change", () => agregarFotoASeccion(seccion.id, input));
        label.appendChild(input);
        article.append(nombre, thumbs, label);
        lista.appendChild(article);
    });
}
async function quitarFotoApartado(seccion, foto) {
    if (!(await pedirConfirmacion(t("confirmarFoto")))) return;
    seccion.fotos = seccion.fotos.filter((item) => item !== foto);
    sucio = true;
    mensaje = "";
    pintar();
}
async function agregarFotoASeccion(id, input) {
    const archivo = input.files && input.files[0];
    input.value = "";
    if (!archivo) return;
    const seccion = (borrador.secciones || []).find((item) => String(item.id) === String(id));
    if (!seccion) return;
    if (!fotoValida(archivo) || seccion.fotos.length >= 6) {
        mensaje = "foto";
        pintar();
        return;
    }
    let dataUrl = "";
    try {
        dataUrl = await prepararFotoDataUrl(archivo);
    } catch (err) {
        mensaje = "foto";
        pintar();
        return;
    }
    seccion.fotos.push({ id: "nueva-" + Date.now(), foto: dataUrl, titulo_es: "", titulo_en: "", detalle_es: "", detalle_en: "", nueva: true });
    sucio = true;
    mensaje = "";
    pintar();
}
document.querySelector("#form-seccion input[name=foto]").addEventListener("change", async (event) => {
    const archivos = event.target.files;
    event.target.value = "";
    if (!archivos || !archivos.length) return;
    await agregarArchivosApartado(archivos);
});
document.getElementById("form-seccion").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.titulo_es.value.trim() && !form.titulo_en.value.trim()) {
        mensaje = "falta";
        pintar();
        return;
    }
    const fotosPayload = fotosApartado.map((item) => ({
        id: item.id || ("nueva-" + Math.random()),
        foto: item.data,
        titulo_es: item.titulo_es || "",
        titulo_en: item.titulo_en || "",
        detalle_es: item.detalle_es || "",
        detalle_en: item.detalle_en || "",
        nueva: !item.existente
    }));
    if (seccionEditando) {
        const seccion = (borrador.secciones || []).find((item) => String(item.id) === seccionEditando);
        if (!seccion) return;
        seccion.titulo_es = form.titulo_es.value.trim();
        seccion.titulo_en = form.titulo_en.value.trim();
        seccion.texto_es = form.texto_es.value;
        seccion.texto_en = form.texto_en.value;
        seccion.fotos = fotosPayload;
    } else {
        const id = "nuevo-" + Date.now();
        borrador.secciones.push({
            id,
            titulo_es: form.titulo_es.value.trim(),
            titulo_en: form.titulo_en.value.trim(),
            texto_es: form.texto_es.value,
            texto_en: form.texto_en.value,
            fotos: fotosPayload,
            nueva: true
        });
        borrador.orden.push("s-" + id);
    }
    cerrarFormSeccion();
    sucio = true;
    mensaje = "";
    pintar();
});
const RETRATO_ANCHO = 540;
const RETRATO_ALTO = 960;
const ESTUDIO_ANCHO = 960;
const ESTUDIO_ALTO = 540;
function abrirRecorte(src, opciones) {
    const capa = document.getElementById("recorte");
    const marco = document.getElementById("recorte-marco");
    const img = document.getElementById("recorte-img");
    const zoom = document.getElementById("recorte-zoom");
    const salida = Number(opciones && opciones.salida) || 1240;
    const calidad = Number(opciones && opciones.calidad) || 0.9;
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
        const ancho = estado.natW * estado.scale;
        const alto = estado.natH * estado.scale;
        estado.x = Math.min(0, Math.max(estado.viewW - ancho, estado.x));
        estado.y = Math.min(0, Math.max(estado.viewH - alto, estado.y));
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
        ctx.drawImage(
            img,
            -estado.x / estado.scale,
            -estado.y / estado.scale,
            estado.viewW / estado.scale,
            estado.viewH / estado.scale,
            0,
            0,
            outW,
            outH
        );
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
                document.getElementById("recorte-usar").focus();
            });
        };
        img.onerror = () => cerrar(null);
        img.src = src;
    });
}
document.querySelector("#form-artista input[name=foto]").addEventListener("change", async (event) => {
    const input = event.target;
    const archivo = input.files && input.files[0];
    input.value = "";
    if (!archivo) return;
    const permitida = fotoPermitida(archivo);
    if (!permitida) {
        mensaje = "foto";
        pintar();
        return;
    }
    let url = "";
    try {
        url = await prepararFotoParaRecorte(archivo);
    } catch (err) {
        mensaje = "foto";
        pintar();
        return;
    }
    const data = await abrirRecorte(url);
    if (url.startsWith("blob:")) URL.revokeObjectURL(url);
    if (!data) return;
    const coma = data.indexOf(",");
    const bytes = Math.floor(data.slice(coma + 1).replace(/\s/g, "").length * 3 / 4);
    if (bytes > 6 * 1024 * 1024) {
        mensaje = "foto";
        pintar();
        return;
    }
    if (artistaVista.startsWith("blob:")) URL.revokeObjectURL(artistaVista);
    artistaVista = "";
    artistaFotoData = data;
    mostrarFotoArtista(data, archivo.name);
});
document.getElementById("btn-agregar-artista").addEventListener("click", () => {
    abrirFormArtista(null);
});
document.getElementById("artista-volver").addEventListener("click", () => {
    reiniciarArtista();
    pintarArtistasPanel();
});
document.getElementById("artista-cancelar").addEventListener("click", () => {
    reiniciarArtista();
    pintarArtistasPanel();
});
document.querySelectorAll("#form-artista [data-artista-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
        idiomaFormArtista = btn.dataset.artistaLang === "en" ? "en" : "es";
        sincronizarFormArtistaUi();
    });
});
document.querySelector("#form-artista input[name=nombre]").addEventListener("input", () => {
    const vista = document.getElementById("artista-vista");
    if (vista && !vista.hidden) return;
    const iniciales = document.getElementById("artista-iniciales");
    if (iniciales) {
        iniciales.hidden = false;
        iniciales.textContent = inicialesArtista(document.querySelector("#form-artista input[name=nombre]").value);
    }
});
document.addEventListener("click", (event) => {
    if (!menuArtistaAbierto) return;
    if (event.target.closest(".menu-artista-wrap")) return;
    menuArtistaAbierto = 0;
    pintarArtistasPanel();
});
document.getElementById("form-artista").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const boton = document.getElementById("artista-enviar");
    setBotonCarga(boton, true);
    try {
        const cuerpo = { nombre: form.nombre.value, estilo_es: form.estilo_es.value, estilo_en: form.estilo_en.value, bio_es: form.bio_es.value, bio_en: form.bio_en.value };
        if (artistaFotoData) cuerpo.foto = artistaFotoData;
        const url = artistaEditando ? "/api/artistas/" + artistaEditando : "/api/artistas";
        const data = await api(url, { method: artistaEditando ? "PUT" : "POST", body: JSON.stringify(cuerpo) });
        if (data) {
            reiniciarArtista();
            mensaje = "guardado";
            await cargar();
        }
    } finally {
        setBotonCarga(boton, false);
    }
});
function applyTema(claro) {
    sincronizarBorrador();
    document.documentElement.classList.toggle("claro", claro);
    try { localStorage.setItem("darkline-tema", claro ? "claro" : "oscuro"); } catch (e) {}
    temaBtn.setAttribute("aria-pressed", String(claro));
    pintar();
}
idiomaBtn.addEventListener("click", () => {
    sincronizarBorrador();
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("darkline-lang", lang); } catch (e) {}
    pintar();
});
temaBtn.addEventListener("click", () => applyTema(!document.documentElement.classList.contains("claro")));
applyTema(document.documentElement.classList.contains("claro"));
cargar();
