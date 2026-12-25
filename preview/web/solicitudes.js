const i18n = {
    es: {
        volver: "Volver atrás", titulo: "Solicitudes",
        entra: "Entra desde el inicio para ver las solicitudes.",
        vacio: "Todavía no hay solicitudes.",
        sinFiltro: "Ninguna solicitud coincide con esos filtros.",
        filtros: "Filtros", filtrar: "Filtrar", aplicarFiltros: "Aplicar", limpiar: "Limpiar",
        orden: "Orden", ordenReciente: "Más recientes", ordenAz: "A → Z", ordenZa: "Z → A",
        todos: "Todos", desde: "Recibida desde", hasta: "Recibida hasta",
        exportar: "Exportar", exportarConfirmadas: "Exportar confirmadas", importar: "Importar",
        vistaLista: "Lista", vistaCalendario: "Calendario", vistaManana: "Mañana",
        mananaTitulo: "Recordatorios de mañana",
        mananaTexto: "Citas confirmadas para mañana. Abre WhatsApp para enviar el recordatorio.",
        mananaVacio: "No hay citas confirmadas para mañana.",
        mananaEnviar: "Recordar por WhatsApp",
        calLeyenda: "Por artista",
        respaldo: "Descargar respaldo", restaurar: "Restaurar respaldo",
        restaurarPregunta: "Esto reemplaza todos los datos actuales por el respaldo. ¿Continuar?",
        restaurarOk: "Respaldo restaurado.",
        restaurarMal: "No se pudo restaurar ese archivo.",
        restaurarLeyendo: "Restaurando…",
        excelLeyendo: "Importando…",
        excelNueva: "Se importó 1.",
        excelNuevas: "Se importaron {n}.",
        excelIgual: "1 ya estaba.",
        excelIguales: "{n} ya estaban.",
        excelFila: "1 fila no se pudo leer.",
        excelFilas: "{n} filas no se pudieron leer.",
        excelVacio: "El Excel no trae solicitudes.",
        excelMal: "Ese archivo no es un Excel de solicitudes.",
        error: "No se pudieron cargar las solicitudes.",
        cita: "Cita", asesoria: "Asesoría",
        rafael: "Rafael", dariz: "Dariz Ink", sin: "Sin preferencia",
        negro: "Negro", color: "Color",
        nombre: "Nombre", tel: "Teléfono", artista: "Artista", tinta: "Tinta",
        tamano: "Tamaño", zona: "Ubicación", idea: "Descripción", cuando: "Fecha tentativa",
        recibida: "Recibida", tipo: "Tipo", estado: "Estado", cliente: "Cliente",
        fechaSolicitada: "Fecha solicitada", citaSolicitada: "Cita solicitada", asesoriaSolicitada: "Asesoría solicitada",
        buscar: "Buscar", buscarPlaceholder: "Nombre, teléfono o artista",
        nueva: "Nueva", contactado: "Contactado", coordinacion: "En coordinación",
        deposito: "Pendiente de depósito", confirmada: "Confirmada", realizada: "Realizada",
        no_concretada: "No concretada",
        resumenNueva: "{n} nueva", resumenNuevas: "{n} nuevas",
        resumenContactado: "{n} contactado", resumenContactados: "{n} contactados",
        resumenCoordinacion: "{n} en coordinación",
        resumenDeposito: "{n} pendiente de depósito", resumenDepositos: "{n} pendientes de depósito",
        resumenConfirmada: "{n} confirmada", resumenConfirmadas: "{n} confirmadas",
        resumenRealizada: "{n} realizada", resumenRealizadas: "{n} realizadas",
        resumenNo: "{n} no concretada", resumenNos: "{n} no concretadas",
        tatuaje: "Tatuaje",
        grupoCita: "Cita",
        contactarWa: "Contactar por WhatsApp",
        notas: "Notas privadas",
        notaNueva: "Nueva nota",
        notaPlaceholder: "Ej.: Le escribí; espera confirmar la fecha",
        guardarNotas: "Agregar nota",
        guardandoNotas: "Guardando…",
        notasOk: "Nota guardada.",
        notasMal: "No se pudo guardar la nota.",
        notaBorrada: "Nota borrada.",
        notaBorrarMal: "No se pudo borrar la nota.",
        borrarNota: "Borrar nota",
        verNotas: "Notas privadas",
        ocultarNotas: "Ocultar notas",
        verNotasAnteriores: "Ver notas anteriores",
        ocultarNotasAnteriores: "Ocultar notas anteriores",
        historial: "Historial",
        verHistorial: "Mostrar historial",
        ocultarHistorial: "Ocultar historial",
        solicitudRecibida: "Solicitud recibida",
        estadoMal: "No se pudo guardar el estado. Inténtalo de nuevo.",
        borrar: "Borrar", eliminar: "Eliminar", cancelar: "Cancelar",
        borrando: "Borrando…",
        borrarMal: "No se pudo borrar. Inténtalo de nuevo.",
        borrarPregunta: "¿Borrar esta solicitud?",
        acciones: "Acciones",
        agregar: "Agregar",
        agregarTitulo: "Nueva solicitud",
        guardarNueva: "Guardar",
        guardandoNueva: "Guardando…",
        nuevaOk: "Solicitud agregada.",
        nuevaMal: "No se pudo guardar. Revisa los datos e inténtalo de nuevo.",
        nuevaFalta: "Completa los campos marcados.",
        hora: "Hora tentativa",
        statsTitulo: "Estadísticas",
        statsPeriodo: "Período",
        stats7: "Últimos 7 días",
        stats30: "Últimos 30 días",
        statsMes: "Este mes",
        statsTodo: "Todo",
        statsLeads: "Leads",
        statsLeadsNuevos: "Leads nuevos",
        statsConfirmadas: "Citas confirmadas",
        statsConversion: "Conversión",
        statsRealizadas: "Realizadas",
        statsCanal: "Por canal",
        statsEstado: "Por estado",
        statsVacio: "Sin leads en este período",
        origen: "Origen",
        origenWeb: "Página web",
        origenWhatsapp: "WhatsApp",
        origenInstagram: "Instagram",
        origenFacebook: "Facebook",
        waConfirmaTitulo: "Cita confirmada",
        waConfirmaTexto: "Prepara los mensajes para el cliente. Notas e historial se conservan.",
        waConfirmaEnviar: "Enviar confirmación",
        waRecordatorioEnviar: "Enviar recordatorio",
        waConfirmaCerrar: "Cerrar",
        waEditarMensaje: "Editar mensaje",
        waPestanaConfirma: "Confirmación",
        waPestanaRecordatorio: "Recordatorio",
        waMsgConfirmacion: "Hola {nombre}, te confirmamos tu cita en Darkline Ink Gallery{cuando}{artista}. Si necesitas cambiar algo, avísanos por este chat.",
        waMsgRecordatorio: "Hola {nombre}, te recordamos tu cita en Darkline Ink Gallery{cuando}{artista}. Te esperamos. Si no puedes asistir, avísanos con anticipación.",
        waCuando: " el {fecha}",
        waHora: " a las {hora}",
        waArtista: " con {artista}",
        calGoogle: "Google Calendar",
        calIcs: "Descargar .ics",
        calSinFecha: "Pon una fecha tentativa para agregar al calendario.",
        editar: "Editar",
        guardarCambios: "Guardar cambios",
        guardandoCambios: "Guardando…",
        camposOk: "Datos actualizados.",
        camposMal: "No se pudieron guardar los cambios.",
        camposFalta: "Completa los campos marcados.",
        verDetalles: "Ver detalles",
        ocultarDetalles: "Ocultar detalles"
    },
    en: {
        volver: "Go back", titulo: "Requests",
        entra: "Sign in from the home page to see the requests.",
        vacio: "There are no requests yet.",
        sinFiltro: "No requests match those filters.",
        filtros: "Filters", filtrar: "Filter", aplicarFiltros: "Apply", limpiar: "Clear",
        orden: "Sort", ordenReciente: "Newest", ordenAz: "A → Z", ordenZa: "Z → A",
        todos: "All", desde: "Received from", hasta: "Received to",
        exportar: "Export", exportarConfirmadas: "Export confirmed", importar: "Import",
        vistaLista: "List", vistaCalendario: "Calendar", vistaManana: "Tomorrow",
        mananaTitulo: "Tomorrow's reminders",
        mananaTexto: "Confirmed appointments for tomorrow. Open WhatsApp to send the reminder.",
        mananaVacio: "No confirmed appointments for tomorrow.",
        mananaEnviar: "Remind on WhatsApp",
        calLeyenda: "By artist",
        respaldo: "Download backup", restaurar: "Restore backup",
        restaurarPregunta: "This replaces all current data with the backup. Continue?",
        restaurarOk: "Backup restored.",
        restaurarMal: "That backup file could not be restored.",
        restaurarLeyendo: "Restoring…",
        excelLeyendo: "Importing…",
        excelNueva: "Imported 1.",
        excelNuevas: "Imported {n}.",
        excelIgual: "1 was already there.",
        excelIguales: "{n} were already there.",
        excelFila: "1 row could not be read.",
        excelFilas: "{n} rows could not be read.",
        excelVacio: "The Excel file has no requests.",
        excelMal: "That file is not a requests spreadsheet.",
        error: "The requests could not be loaded.",
        cita: "Appointment", asesoria: "Consult",
        rafael: "Rafael", dariz: "Dariz Ink", sin: "No preference",
        negro: "Black", color: "Color",
        nombre: "Name", tel: "Phone", artista: "Artist", tinta: "Ink",
        tamano: "Size", zona: "Placement", idea: "Description", cuando: "Tentative date",
        recibida: "Received", tipo: "Type", estado: "Status", cliente: "Client",
        fechaSolicitada: "Requested date", citaSolicitada: "Requested appointment", asesoriaSolicitada: "Requested consult",
        buscar: "Search", buscarPlaceholder: "Name, phone, or artist",
        nueva: "New", contactado: "Contacted", coordinacion: "Coordinating",
        deposito: "Deposit pending", confirmada: "Confirmed", realizada: "Done",
        no_concretada: "Did not go ahead",
        resumenNueva: "{n} new", resumenNuevas: "{n} new",
        resumenContactado: "{n} contacted", resumenContactados: "{n} contacted",
        resumenCoordinacion: "{n} coordinating",
        resumenDeposito: "{n} deposit pending", resumenDepositos: "{n} deposit pending",
        resumenConfirmada: "{n} confirmed", resumenConfirmadas: "{n} confirmed",
        resumenRealizada: "{n} done", resumenRealizadas: "{n} done",
        resumenNo: "{n} did not go ahead", resumenNos: "{n} did not go ahead",
        tatuaje: "Tattoo",
        grupoCita: "Appointment",
        contactarWa: "Contact on WhatsApp",
        notas: "Private notes",
        notaNueva: "New note",
        notaPlaceholder: "E.g. Wrote to them; waiting to confirm the date",
        guardarNotas: "Add note",
        guardandoNotas: "Saving…",
        notasOk: "Note saved.",
        notasMal: "The note could not be saved.",
        notaBorrada: "Note deleted.",
        notaBorrarMal: "The note could not be deleted.",
        borrarNota: "Delete note",
        verNotas: "Private notes",
        ocultarNotas: "Hide notes",
        verNotasAnteriores: "Show earlier notes",
        ocultarNotasAnteriores: "Hide earlier notes",
        historial: "History",
        verHistorial: "Show history",
        ocultarHistorial: "Hide history",
        solicitudRecibida: "Request received",
        estadoMal: "The status could not be saved. Try again.",
        borrar: "Delete", eliminar: "Delete", cancelar: "Cancel",
        borrando: "Deleting…",
        borrarMal: "It could not be deleted. Try again.",
        borrarPregunta: "Delete this request?",
        acciones: "Actions",
        agregar: "Add",
        agregarTitulo: "New request",
        guardarNueva: "Save",
        guardandoNueva: "Saving…",
        nuevaOk: "Request added.",
        nuevaMal: "Could not save. Check the fields and try again.",
        nuevaFalta: "Fill in the marked fields.",
        hora: "Tentative time",
        statsTitulo: "Stats",
        statsPeriodo: "Period",
        stats7: "Last 7 days",
        stats30: "Last 30 days",
        statsMes: "This month",
        statsTodo: "All time",
        statsLeads: "Leads",
        statsLeadsNuevos: "New leads",
        statsConfirmadas: "Confirmed appointments",
        statsConversion: "Conversion",
        statsRealizadas: "Done",
        statsCanal: "By channel",
        statsEstado: "By status",
        statsVacio: "No leads in this period",
        origen: "Origin",
        origenWeb: "Website",
        origenWhatsapp: "WhatsApp",
        origenInstagram: "Instagram",
        origenFacebook: "Facebook",
        waConfirmaTitulo: "Appointment confirmed",
        waConfirmaTexto: "Prepare the client messages. Notes and history are kept.",
        waConfirmaEnviar: "Send confirmation",
        waRecordatorioEnviar: "Send reminder",
        waConfirmaCerrar: "Close",
        waEditarMensaje: "Edit message",
        waPestanaConfirma: "Confirmation",
        waPestanaRecordatorio: "Reminder",
        waMsgConfirmacion: "Hi {nombre}, we confirm your appointment at Darkline Ink Gallery{cuando}{artista}. If you need to change anything, reply here.",
        waMsgRecordatorio: "Hi {nombre}, this is a reminder of your appointment at Darkline Ink Gallery{cuando}{artista}. See you there. If you can't make it, please let us know ahead of time.",
        waCuando: " on {fecha}",
        waHora: " at {hora}",
        waArtista: " with {artista}",
        calGoogle: "Google Calendar",
        calIcs: "Download .ics",
        calSinFecha: "Add a tentative date to put it on the calendar.",
        editar: "Edit",
        guardarCambios: "Save changes",
        guardandoCambios: "Saving…",
        camposOk: "Details updated.",
        camposMal: "The changes could not be saved.",
        camposFalta: "Fill in the marked fields.",
        verDetalles: "View details",
        ocultarDetalles: "Hide details"
    }
};
let lang = "es";
let items = null;
let fallo = "";
let importando = false;
let restaurando = false;
let excelAviso = null;
let respaldoAviso = "";
let filtrosAbiertos = false;
let statsAbiertas = !window.matchMedia("(max-width: 720px)").matches;
let masAbierto = false;
let nuevaAbierta = false;
let guardandoNueva = false;
let avisoNueva = "";
let estadoMenuId = null;
let estadoMenuEn = null;
let estadoFiltro = "";
let borrarId = null;
let borrando = false;
let borrarError = "";
let abortar = null;
let soltarDialogo = false;
let detalleId = null;
const historialAbierto = new Set();
const notasAbiertas = new Set();
let avisoEstado = "";
let avisoNotas = "";
let guardandoNotasId = null;
let editandoId = null;
let guardandoCamposId = null;
let avisoCampos = "";
const ESTADOS = ["nueva", "contactado", "coordinacion", "deposito", "confirmada", "realizada", "no_concretada"];
const ORIGENES = ["web", "whatsapp", "instagram", "facebook"];
let waCitaId = null;
let vistaCrm = "lista";
let calMes = null;
const RESUMEN_CLAVE = {
    nueva: ["resumenNueva", "resumenNuevas"],
    contactado: ["resumenContactado", "resumenContactados"],
    coordinacion: ["resumenCoordinacion", "resumenCoordinacion"],
    deposito: ["resumenDeposito", "resumenDepositos"],
    confirmada: ["resumenConfirmada", "resumenConfirmadas"],
    realizada: ["resumenRealizada", "resumenRealizadas"],
    no_concretada: ["resumenNo", "resumenNos"]
};
const guardandoEstado = new Set();
const colaEstado = new Map();
try { lang = localStorage.getItem("darkline-lang") === "en" ? "en" : "es"; } catch (e) {}
const temaBtn = document.getElementById("tema");
const idiomaBtn = document.getElementById("idioma");
function estadoDe(item) {
    return ESTADOS.includes(item && item.estado) ? item.estado : "nueva";
}
function normalizar(valor) {
    return String(valor || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
const MESES = {
    es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
};
function hora12(horas, minutos) {
    return new Date(2026, 0, 1, horas, minutos).toLocaleTimeString(lang === "en" ? "en-US" : "es-CO", { hour: "numeric", minute: "2-digit" });
}
function fechaCorta(dia, mes) {
    if (lang === "en") return MESES.en[mes] + " " + dia;
    return dia + " " + MESES.es[mes];
}
function anioBogotaActual() {
    return Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Bogota", year: "numeric" }).format(new Date()));
}
function fechaUnificada(partes) {
    if (!partes) return "—";
    let texto = fechaCorta(partes.dia, partes.mes);
    if (partes.anio && partes.anio !== anioBogotaActual()) texto += " " + partes.anio;
    if (partes.conHora) texto += " · " + hora12(partes.horas, partes.minutos);
    return texto;
}
function partesCuando(item) {
    const dia = String(item.cuando || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) return null;
    const [anio, mes, numero] = dia.split("-").map(Number);
    const fecha = new Date(anio, mes - 1, numero);
    if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== numero) return null;
    const partes = { dia: numero, mes: mes - 1, anio, conHora: false, horas: 0, minutos: 0 };
    if (/^\d{2}:\d{2}$/.test(String(item.hora || ""))) {
        const hora = String(item.hora).split(":");
        partes.conHora = true;
        partes.horas = Number(hora[0]);
        partes.minutos = Number(hora[1]);
    }
    return partes;
}
function partesRecibida(iso) {
    const fecha = new Date(iso);
    if (Number.isNaN(fecha.getTime())) return null;
    const partes = {};
    new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Bogota",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).formatToParts(fecha).forEach((parte) => { partes[parte.type] = parte.value; });
    return {
        dia: Number(partes.day),
        mes: Number(partes.month) - 1,
        anio: Number(partes.year),
        conHora: true,
        horas: Number(partes.hour),
        minutos: Number(partes.minute)
    };
}
function telefonoWa(telefono) {
    let digitos = String(telefono || "").replace(/\D/g, "");
    if (!digitos) return "";
    if (digitos.startsWith("00")) digitos = digitos.slice(2);
    if (digitos.length === 10 && digitos.startsWith("3")) digitos = "57" + digitos;
    if (digitos.length < 10) return "";
    return digitos;
}
function coincideBusqueda(item, q) {
    if (!q) return true;
    const textos = i18n[lang];
    const campos = [
        item.nombre,
        item.telefono,
        item.artista,
        textos[item.artista] || "",
        etiquetaOrigen(textos, origenDe(item))
    ];
    if (campos.some((campo) => normalizar(campo).includes(q))) return true;
    const digitos = q.replace(/\D/g, "");
    if (digitos.length < 2) return false;
    return String(item.telefono || "").replace(/\D/g, "").includes(digitos);
}
function llenarSelect(select, valores) {
    const actual = select.value;
    const textos = i18n[lang];
    select.replaceChildren();
    const todos = document.createElement("option");
    todos.value = "";
    todos.textContent = textos.todos;
    select.append(todos);
    valores.forEach((valor) => {
        const opcion = document.createElement("option");
        opcion.value = valor;
        opcion.textContent = textos[valor] || valor;
        select.append(opcion);
    });
    if ([...select.options].some((opcion) => opcion.value === actual)) select.value = actual;
}
function llenarSelectOrigen(select, textos) {
    if (!select) return;
    const actual = select.value;
    select.replaceChildren();
    const todos = document.createElement("option");
    todos.value = "";
    todos.textContent = textos.todos;
    select.append(todos);
    ORIGENES.forEach((clave) => {
        const opcion = document.createElement("option");
        opcion.value = clave;
        opcion.textContent = etiquetaOrigen(textos, clave);
        select.append(opcion);
    });
    if ([...select.options].some((opcion) => opcion.value === actual)) select.value = actual;
}
function visibles() {
    const orden = document.getElementById("filtro-orden").value;
    const tipo = document.getElementById("filtro-tipo").value;
    const artista = document.getElementById("filtro-artista").value;
    const desde = document.getElementById("filtro-desde").value;
    const hasta = document.getElementById("filtro-hasta").value;
    const tentativa = document.getElementById("filtro-tentativa").value;
    const q = normalizar(document.getElementById("buscar").value.trim());
    let lista = items.filter((item) => {
        if (tipo && item.tipo !== tipo) return false;
        if (artista && item.artista !== artista) return false;
        if (estadoFiltro && estadoDe(item) !== estadoFiltro) return false;
        if (!coincideBusqueda(item, q)) return false;
        const dia = diaBogota(item.creada);
        if (desde && dia < desde) return false;
        if (hasta && dia > hasta) return false;
        if (tentativa && String(item.cuando || "").slice(0, 10) !== tentativa) return false;
        return true;
    });
    const collator = new Intl.Collator(lang === "en" ? "en" : "es", { sensitivity: "base" });
    if (orden === "az") lista.sort((a, b) => collator.compare(a.nombre || "", b.nombre || ""));
    else if (orden === "za") lista.sort((a, b) => collator.compare(b.nombre || "", a.nombre || ""));
    else lista.sort((a, b) => new Date(b.creada) - new Date(a.creada));
    return lista;
}
function celda(texto, clase, etiqueta) {
    const td = document.createElement("td");
    if (clase) td.className = clase;
    if (etiqueta) td.dataset.etiqueta = etiqueta;
    td.textContent = texto || "—";
    return td;
}
function pintar() {
    document.documentElement.lang = lang;
    document.title = i18n[lang].titulo + " · Darkline Ink Gallery";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const value = i18n[lang][el.dataset.i18n];
        if (value != null) el.textContent = value;
    });
    const claro = document.documentElement.classList.contains("claro");
    idiomaBtn.setAttribute("aria-label", lang === "es" ? "Cambiar a inglés" : "Switch to Spanish");
    temaBtn.setAttribute("aria-label", claro ? (lang === "es" ? "Versión oscura" : "Dark version") : (lang === "es" ? "Versión clara" : "Light version"));
    const estado = document.getElementById("estado");
    const lista = document.getElementById("lista");
    const sesion = Array.isArray(items);
    const hay = sesion && items.length > 0;
    if (!hay) {
        filtrosAbiertos = false;
        estadoMenuId = null;
    }
    if (!sesion) {
        masAbierto = false;
        nuevaAbierta = false;
    }
    document.getElementById("buscar").placeholder = i18n[lang].buscarPlaceholder;
    document.getElementById("herramientas").hidden = !sesion;
    document.getElementById("buscar-caja").hidden = !hay;
    document.getElementById("filtro-estados").hidden = !hay;
    document.getElementById("importar-btn").disabled = importando || restaurando || guardandoNueva;
    document.getElementById("importar-btn").textContent = importando ? i18n[lang].excelLeyendo : i18n[lang].importar;
    const restaurarBtn = document.getElementById("restaurar-btn");
    restaurarBtn.disabled = importando || restaurando || guardandoNueva;
    restaurarBtn.textContent = restaurando ? i18n[lang].restaurarLeyendo : i18n[lang].restaurar;
    const respaldoBtn = document.getElementById("respaldo-btn");
    if (respaldoBtn) respaldoBtn.setAttribute("aria-disabled", String(importando || restaurando));
    const nuevaBtn = document.getElementById("nueva-btn");
    nuevaBtn.disabled = importando || guardandoNueva;
    nuevaBtn.setAttribute("aria-expanded", String(nuevaAbierta && sesion));
    document.getElementById("nueva-panel").hidden = !nuevaAbierta || !sesion;
    const formNueva = document.getElementById("form-nueva");
    Array.from(formNueva.elements).forEach((el) => { el.disabled = guardandoNueva; });
    const nuevaGuardar = document.getElementById("nueva-guardar");
    nuevaGuardar.textContent = guardandoNueva ? i18n[lang].guardandoNueva : i18n[lang].guardarNueva;
    const nuevaAviso = document.getElementById("nueva-aviso");
    const textosAviso = { falta: i18n[lang].nuevaFalta, mal: i18n[lang].nuevaMal, ok: i18n[lang].nuevaOk };
    nuevaAviso.hidden = !avisoNueva;
    nuevaAviso.textContent = textosAviso[avisoNueva] || "";
    nuevaAviso.classList.toggle("is-error", avisoNueva === "falta" || avisoNueva === "mal");
    const masBtn = document.getElementById("mas-btn");
    masBtn.disabled = importando || guardandoNueva;
    masBtn.querySelector("span").textContent = importando ? i18n[lang].excelLeyendo : i18n[lang].acciones;
    masBtn.setAttribute("aria-expanded", String(masAbierto && sesion && !importando));
    document.getElementById("mas").classList.toggle("is-open", masAbierto && sesion && !importando);
    document.getElementById("mas-menu").hidden = !masAbierto || !sesion || importando;
    const nota = document.getElementById("excel-nota");
    const textoNota = textoExcel() || (respaldoAviso ? (i18n[lang][respaldoAviso] || "") : "");
    nota.hidden = !textoNota;
    nota.textContent = textoNota;
    const aviso = document.getElementById("estado-aviso");
    const textoAviso = avisoEstado ? (i18n[lang][avisoEstado] || "") : "";
    aviso.hidden = !textoAviso;
    aviso.textContent = textoAviso;
    const herramientas = document.getElementById("herramientas");
    herramientas.classList.toggle("is-open", filtrosAbiertos && hay);
    const filtrosBtn = document.getElementById("filtros-btn");
    filtrosBtn.hidden = !hay;
    const activos = filtrosActivos();
    filtrosBtn.setAttribute("aria-expanded", String(filtrosAbiertos && hay));
    filtrosBtn.setAttribute("aria-pressed", String(activos > 0));
    document.getElementById("filtros-cuenta").textContent = activos ? " · " + activos : "";
    document.getElementById("filtros-panel").hidden = !filtrosAbiertos || !hay;
    const filtrosFondo = document.getElementById("filtros-fondo");
    if (filtrosFondo) filtrosFondo.hidden = !filtrosAbiertos || !hay || !esMobileCrm();
    document.body.classList.toggle("crm-filtros-abiertos", Boolean(filtrosAbiertos && hay && esMobileCrm()));
    if (hay) {
        pintarEstados(i18n[lang]);
        pintarResumen(i18n[lang]);
        pintarStats(i18n[lang]);
    } else {
        const resumen = document.getElementById("crm-resumen");
        if (resumen) { resumen.hidden = true; resumen.textContent = ""; }
        sincronizarStatsUi(false);
    }
    sincronizarVistas(hay);
    lista.replaceChildren();
    quitarMenuEstado();
    sincronizarDetalle();
    if (fallo) {
        estado.hidden = false;
        estado.textContent = i18n[lang][fallo];
        abrirDialogo();
        return;
    }
    if (!items) {
        estado.hidden = true;
        abrirDialogo();
        return;
    }
    if (!items.length) {
        estado.hidden = false;
        estado.textContent = i18n[lang].vacio;
        abrirDialogo();
        return;
    }
    estado.hidden = true;
    const textos = i18n[lang];
    llenarSelect(document.getElementById("filtro-tipo"), [...new Set(items.map((item) => item.tipo).filter(Boolean))]);
    llenarSelectOrigen(document.getElementById("filtro-origen"), textos);
    llenarSelect(document.getElementById("filtro-artista"), [...new Set(items.map((item) => item.artista).filter(Boolean))].sort((a, b) => String(textos[a] || a).localeCompare(String(textos[b] || b), lang === "en" ? "en" : "es")));
    if (vistaCrm === "manana") {
        document.getElementById("filtro-estados").hidden = true;
        pintarManana(textos);
        abrirDialogo();
        return;
    }
    if (vistaCrm === "calendario") {
        document.getElementById("filtro-estados").hidden = true;
        pintarCalendario(textos);
        abrirDialogo();
        return;
    }
    const filas = visibles();
    if (estadoMenuId != null && !filas.some((item) => String(item.id) === String(estadoMenuId))) estadoMenuId = null;
    if (!filas.length) {
        estadoMenuId = null;
        estadoMenuEn = null;
        estado.hidden = false;
        estado.textContent = textos.sinFiltro;
        abrirDialogo();
        return;
    }
    const columnas = 8;
    const scroll = document.createElement("div");
    scroll.className = "crm-scroll";
    const tabla = document.createElement("table");
    tabla.className = "crm-tabla";
    const cabecera = document.createElement("tr");
    [textos.cliente, textos.tipo, textos.estado, textos.origen, textos.artista, textos.fechaSolicitada, textos.recibida].forEach((titulo) => {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = titulo;
        cabecera.append(th);
    });
    const thOps = document.createElement("th");
    thOps.className = "crm-ops";
    thOps.scope = "col";
    const opsTexto = document.createElement("span");
    opsTexto.className = "crm-sr";
    opsTexto.textContent = textos.verDetalles;
    thOps.append(opsTexto);
    cabecera.append(thOps);
    const thead = document.createElement("thead");
    thead.append(cabecera);
    const tbody = document.createElement("tbody");
    const abierto = detalleActual();
    filas.forEach((item) => {
        const id = String(item.id);
        const estaAbierta = Boolean(abierto && String(abierto.id) === id);
        const fila = document.createElement("tr");
        if (estaAbierta) fila.classList.add("is-detalle");
        fila.append(
            celdaCliente(item),
            celdaTipo(item, textos),
            celdaEstado(item, textos, "fila"),
            celda(etiquetaOrigen(textos, origenDe(item)), "crm-origen", textos.origen),
            celda(textos[item.artista] || item.artista, "crm-artista is-" + artistaClave(item), textos.artista),
            celda(textoCuando(item), "crm-fecha crm-solicitada", textos.fechaSolicitada),
            celda(textoRecibida(item), "crm-fecha crm-recibida", textos.recibida),
            celdaOps(item, textos, estaAbierta)
        );
        fila.addEventListener("click", (evento) => {
            if (borrando) return;
            if (evento.target.closest && evento.target.closest(".crm-flecha, .crm-borrar, .crm-estado-btn, .crm-estado-menu, .crm-estado-celda")) return;
            estadoMenuId = null;
            alternarDetalle(id);
            pintar();
            mostrarDetalleAbierto(id);
        });
        tbody.append(fila);
        if (!estaAbierta) return;
        const extra = document.createElement("tr");
        extra.className = "crm-detalle-fila";
        const td = document.createElement("td");
        td.colSpan = columnas;
        td.append(panelDetalle(item, textos));
        extra.append(td);
        tbody.append(extra);
    });
    tabla.append(thead, tbody);
    scroll.append(tabla);
    lista.append(scroll);
    if (estadoMenuId != null) {
        const abierto = filas.find((item) => String(item.id) === String(estadoMenuId));
        montarMenuEstado(abierto || null, textos);
    } else {
        quitarMenuEstado();
    }
    abrirDialogo();
}
function conteosEstado() {
    const base = baseFiltrada();
    const conteos = Object.fromEntries(ESTADOS.map((clave) => [clave, 0]));
    base.forEach((item) => { conteos[estadoDe(item)] += 1; });
    return conteos;
}
function artistaClave(item) {
    const valor = String(item && item.artista || "").trim().toLowerCase();
    if (/^[a-z0-9-]{1,45}$/.test(valor)) return valor;
    return "sin";
}
function hoyBogota() {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date());
}
function mananaBogota() {
    const partes = hoyBogota().split("-").map(Number);
    const fecha = new Date(partes[0], partes[1] - 1, partes[2] + 1);
    return fecha.getFullYear() + "-" + String(fecha.getMonth() + 1).padStart(2, "0") + "-" + String(fecha.getDate()).padStart(2, "0");
}
function citasManana() {
    const dia = mananaBogota();
    return (Array.isArray(items) ? items : []).filter((item) => {
        if (estadoDe(item) !== "confirmada") return false;
        return String(item.cuando || "").slice(0, 10) === dia;
    }).sort((a, b) => String(a.hora || "").localeCompare(String(b.hora || "")) || String(a.nombre || "").localeCompare(String(b.nombre || "")));
}
function baseFiltrada() {
    if (!Array.isArray(items)) return [];
    const tipo = document.getElementById("filtro-tipo").value;
    const origen = document.getElementById("filtro-origen").value;
    const artista = document.getElementById("filtro-artista").value;
    const desde = document.getElementById("filtro-desde").value;
    const hasta = document.getElementById("filtro-hasta").value;
    const tentativa = document.getElementById("filtro-tentativa").value;
    const q = normalizar(document.getElementById("buscar").value.trim());
    return items.filter((item) => {
        if (tipo && item.tipo !== tipo) return false;
        if (origen && origenDe(item) !== origen) return false;
        if (artista && item.artista !== artista) return false;
        if (!coincideBusqueda(item, q)) return false;
        const dia = diaBogota(item.creada);
        if (desde && dia < desde) return false;
        if (hasta && dia > hasta) return false;
        if (tentativa && String(item.cuando || "").slice(0, 10) !== tentativa) return false;
        return true;
    });
}
function sincronizarVistas(hay) {
    const manana = document.getElementById("crm-manana");
    const cal = document.getElementById("crm-calendario");
    const listaBtn = document.getElementById("vista-lista");
    const calBtn = document.getElementById("vista-calendario");
    const manBtn = document.getElementById("vista-manana");
    if (!hay) {
        if (manana) manana.hidden = true;
        if (cal) cal.hidden = true;
        return;
    }
    if (listaBtn) listaBtn.setAttribute("aria-pressed", String(vistaCrm === "lista"));
    if (calBtn) calBtn.setAttribute("aria-pressed", String(vistaCrm === "calendario"));
    if (manBtn) manBtn.setAttribute("aria-pressed", String(vistaCrm === "manana"));
    if (manana) manana.hidden = vistaCrm !== "manana";
    if (cal) cal.hidden = vistaCrm !== "calendario";
    const listaCaja = document.getElementById("lista");
    if (listaCaja) listaCaja.hidden = vistaCrm !== "lista";
}
function pintarManana(textos) {
    const lista = document.getElementById("manana-lista");
    if (!lista) return;
    lista.replaceChildren();
    const citas = citasManana();
    if (!citas.length) {
        const vacio = document.createElement("p");
        vacio.className = "crm-manana-vacio";
        vacio.textContent = textos.mananaVacio;
        lista.append(vacio);
        return;
    }
    citas.forEach((item) => {
        const li = document.createElement("li");
        const info = document.createElement("div");
        const fuerte = document.createElement("strong");
        fuerte.textContent = item.nombre || "—";
        const meta = document.createElement("span");
        const hora = String(item.hora || "").slice(0, 5);
        meta.textContent = [hora, textos[item.artista] || item.artista, etiquetaOrigen(textos, origenDe(item))].filter(Boolean).join(" · ");
        info.append(fuerte, meta);
        const acciones = document.createElement("div");
        acciones.className = "crm-detalle-wa";
        const wa = telefonoWa(item.telefono);
        if (wa) {
            const enlace = document.createElement("a");
            enlace.className = "btn";
            enlace.target = "_blank";
            enlace.rel = "noopener";
            enlace.textContent = textos.mananaEnviar;
            enlace.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(mensajeWaPlantilla("waMsgRecordatorio", item, textos));
            acciones.append(enlace);
        }
        const google = enlaceGoogleCalendar(item, textos);
        if (google) {
            const g = document.createElement("a");
            g.className = "btn sec";
            g.href = google;
            g.target = "_blank";
            g.rel = "noopener";
            g.textContent = textos.calGoogle;
            const ics = document.createElement("button");
            ics.type = "button";
            ics.className = "btn sec";
            ics.textContent = textos.calIcs;
            ics.addEventListener("click", () => descargarIcs(item, textos));
            acciones.append(g, ics);
        }
        li.append(info);
        if (acciones.childNodes.length) li.append(acciones);
        lista.append(li);
    });
}
function mesClave(anio, mes) {
    return anio + "-" + String(mes + 1).padStart(2, "0");
}
function pintarCalendario(textos) {
    const grid = document.getElementById("cal-grid");
    const titulo = document.getElementById("cal-titulo");
    const leyenda = document.getElementById("cal-leyenda");
    if (!grid || !titulo || !leyenda) return;
    if (!calMes) {
        const hoy = hoyBogota().split("-").map(Number);
        calMes = { anio: hoy[0], mes: hoy[1] - 1 };
    }
    const locale = lang === "en" ? "en-US" : "es-CO";
    titulo.textContent = new Date(calMes.anio, calMes.mes, 1).toLocaleDateString(locale, { month: "long", year: "numeric" });
    leyenda.replaceChildren();
    [["rafael", textos.rafael || "Rafael"], ["dariz", textos.dariz || "Dariz Ink"], ["sin", textos.sin || textos.sinPref || "—"]].forEach(([clave, nombre]) => {
        const marca = document.createElement("span");
        marca.className = "is-" + clave;
        const punto = document.createElement("i");
        marca.append(punto, document.createTextNode(nombre));
        leyenda.append(marca);
    });
    grid.replaceChildren();
    const nombres = lang === "en"
        ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        : ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
    nombres.forEach((nombre) => {
        const celda = document.createElement("div");
        celda.className = "crm-cal-dia-nombre";
        celda.textContent = nombre;
        grid.append(celda);
    });
    const primero = new Date(calMes.anio, calMes.mes, 1);
    let inicio = (primero.getDay() + 6) % 7;
    const diasMes = new Date(calMes.anio, calMes.mes + 1, 0).getDate();
    const confirmadas = (Array.isArray(items) ? items : []).filter((item) => estadoDe(item) === "confirmada" && String(item.cuando || "").slice(0, 7) === mesClave(calMes.anio, calMes.mes));
    const porDia = {};
    confirmadas.forEach((item) => {
        const dia = Number(String(item.cuando || "").slice(8, 10));
        if (!porDia[dia]) porDia[dia] = [];
        porDia[dia].push(item);
    });
    const hoy = hoyBogota();
    for (let i = 0; i < inicio; i += 1) {
        const vacia = document.createElement("div");
        vacia.className = "crm-cal-celda is-fuera";
        grid.append(vacia);
    }
    for (let dia = 1; dia <= diasMes; dia += 1) {
        const celda = document.createElement("div");
        const iso = mesClave(calMes.anio, calMes.mes) + "-" + String(dia).padStart(2, "0");
        celda.className = "crm-cal-celda" + (iso === hoy ? " is-hoy" : "");
        const num = document.createElement("span");
        num.className = "crm-cal-num";
        num.textContent = String(dia);
        celda.append(num);
        (porDia[dia] || []).forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "crm-cal-cita is-" + artistaClave(item);
            btn.textContent = (item.nombre || "—") + (item.hora ? " " + String(item.hora).slice(0, 5) : "");
            btn.title = btn.textContent;
            btn.addEventListener("click", () => {
                detalleId = String(item.id);
                vistaCrm = "lista";
                pintar();
                mostrarDetalleAbierto(detalleId);
            });
            celda.append(btn);
        });
        grid.append(celda);
    }
}
function pintarResumen(textos) {
    const caja = document.getElementById("crm-resumen");
    if (!caja) return;
    const conteos = conteosEstado();
    const partes = ESTADOS.map((clave) => {
        const n = conteos[clave] || 0;
        if (!n) return "";
        const claves = RESUMEN_CLAVE[clave];
        const plantilla = textos[n === 1 ? claves[0] : claves[1]] || textos[clave];
        return String(plantilla).replace("{n}", n);
    }).filter(Boolean);
    caja.hidden = !partes.length;
    caja.textContent = partes.join(" · ");
}
function diaBogota(valor) {
    const fecha = valor instanceof Date ? valor : new Date(valor);
    if (Number.isNaN(fecha.getTime())) return "";
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Bogota",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(fecha);
}
function inicioPeriodoStats(clave) {
    const hoy = diaBogota(new Date());
    if (!hoy || clave === "todo") return "";
    const [anio, mes, dia] = hoy.split("-").map(Number);
    const base = new Date(Date.UTC(anio, mes - 1, dia));
    if (clave === "mes") return anio + "-" + String(mes).padStart(2, "0") + "-01";
    const dias = clave === "7" ? 6 : 29;
    base.setUTCDate(base.getUTCDate() - dias);
    return base.toISOString().slice(0, 10);
}
function itemsStats() {
    if (!Array.isArray(items)) return [];
    const clave = document.getElementById("stats-periodo").value || "30";
    const desde = inicioPeriodoStats(clave);
    if (!desde) return items.slice();
    return items.filter((item) => {
        const dia = diaBogota(item.creada);
        return dia && dia >= desde;
    });
}
function origenDe(item) {
    const valor = String(item && item.origen || "").trim().toLowerCase();
    return ORIGENES.includes(valor) ? valor : "web";
}
function etiquetaOrigen(textos, clave) {
    return textos["origen" + clave.charAt(0).toUpperCase() + clave.slice(1)] || textos[clave] || clave;
}
function esMobileCrm() {
    return window.matchMedia("(max-width: 720px)").matches;
}
function sincronizarStatsUi(hay) {
    const wrap = document.getElementById("crm-stats-wrap");
    const caja = document.getElementById("crm-stats");
    const btn = document.getElementById("stats-btn");
    if (!wrap || !caja || !btn) return;
    wrap.hidden = !hay;
    if (!hay) {
        statsAbiertas = false;
        wrap.classList.remove("is-open");
        caja.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        return;
    }
    wrap.classList.toggle("is-open", statsAbiertas);
    caja.hidden = !statsAbiertas;
    btn.setAttribute("aria-expanded", String(statsAbiertas));
}
function pintarStats(textos) {
    const caja = document.getElementById("crm-stats");
    if (!caja) return;
    if (!Array.isArray(items) || !items.length) {
        sincronizarStatsUi(false);
        return;
    }
    sincronizarStatsUi(true);
    const lista = itemsStats();
    const total = lista.length;
    const nuevos = lista.filter((item) => estadoDe(item) === "nueva").length;
    const confirmadas = lista.filter((item) => estadoDe(item) === "confirmada").length;
    const realizadas = lista.filter((item) => estadoDe(item) === "realizada").length;
    const conversion = total ? Math.round((confirmadas + realizadas) * 100 / total) : 0;
    const kpis = document.getElementById("stats-kpis");
    if (kpis) {
        kpis.replaceChildren();
        [
            [textos.statsLeadsNuevos, String(nuevos), "is-nuevos"],
            [textos.statsConfirmadas, String(confirmadas), "is-confirmadas"],
            [textos.statsLeads, String(total), "is-total"],
            [textos.statsConversion, conversion + "%", "is-conversion"]
        ].forEach(([etiqueta, valor, tono]) => {
            const card = document.createElement("div");
            card.className = "crm-stats-kpi " + tono;
            const fuerte = document.createElement("strong");
            fuerte.textContent = valor;
            const marca = document.createElement("span");
            marca.textContent = etiqueta;
            card.append(fuerte, marca);
            kpis.append(card);
        });
    }
    const canal = document.getElementById("stats-canal");
    if (!canal) return;
    canal.replaceChildren();
    const porOrigen = Object.fromEntries(ORIGENES.map((clave) => [clave, 0]));
    lista.forEach((item) => {
        porOrigen[origenDe(item)] += 1;
    });
    ORIGENES.forEach((clave) => {
        const n = porOrigen[clave] || 0;
        if (!n && total) return;
        const li = document.createElement("li");
        li.className = "is-" + clave;
        const em = document.createElement("em");
        em.textContent = etiquetaOrigen(textos, clave);
        li.append(em, document.createTextNode(String(n)));
        canal.append(li);
    });
    if (!canal.childNodes.length) {
        const vacio = document.createElement("li");
        vacio.textContent = textos.statsVacio;
        canal.append(vacio);
    }
    const estados = document.getElementById("stats-estado");
    if (!estados) return;
    estados.replaceChildren();
    if (!total) {
        const vacio = document.createElement("li");
        vacio.textContent = textos.statsVacio;
        estados.append(vacio);
        return;
    }
    const conteos = Object.fromEntries(ESTADOS.map((clave) => [clave, 0]));
    lista.forEach((item) => {
        const clave = estadoDe(item);
        if (conteos[clave] != null) conteos[clave] += 1;
    });
    ESTADOS.forEach((clave) => {
        const n = conteos[clave] || 0;
        if (!n) return;
        const li = document.createElement("li");
        li.className = "is-" + clave;
        const em = document.createElement("em");
        em.textContent = textos[clave] || clave;
        li.append(em, document.createTextNode(String(n)));
        estados.append(li);
    });
}
function pintarEstados(textos) {
    const caja = document.getElementById("filtro-estados");
    caja.setAttribute("aria-label", textos.estado);
    caja.replaceChildren();
    const conteos = conteosEstado();
    const total = Object.values(conteos).reduce((a, b) => a + b, 0);
    [["", textos.todos + " (" + total + ")"], ...ESTADOS.map((clave) => [clave, (textos[clave] || clave) + " (" + (conteos[clave] || 0) + ")"])].forEach(([valor, texto]) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = valor ? "chip is-" + valor : "chip";
        boton.textContent = texto;
        boton.setAttribute("aria-pressed", String(estadoFiltro === valor));
        boton.addEventListener("click", (evento) => {
            evento.stopPropagation();
            if (estadoFiltro === valor) return;
            estadoFiltro = valor;
            estadoMenuId = null;
            masAbierto = false;
            filtrosAbiertos = false;
            pintar();
        });
        caja.append(boton);
    });
}
function quitarMenuEstado() {
    document.querySelectorAll(".crm-estado-menu").forEach((el) => el.remove());
}
function colocarMenuEstado() {
    const menu = document.querySelector(".crm-estado-menu");
    const btn = document.querySelector(".crm-estado-btn.is-open");
    if (!menu || !btn) return;
    const r = btn.getBoundingClientRect();
    const margen = 8;
    const ancho = menu.offsetWidth;
    const alto = menu.offsetHeight;
    let left = Math.min(r.left, window.innerWidth - ancho - margen);
    if (left < margen) left = margen;
    let top = r.bottom + 4;
    if (top + alto > window.innerHeight - margen) top = Math.max(margen, r.top - alto - 4);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
}
function montarMenuEstado(item, textos) {
    quitarMenuEstado();
    if (!item || estadoMenuId == null) return;
    const id = String(item.id);
    if (String(estadoMenuId) !== id) return;
    document.body.append(menuEstado(item, textos, id, estadoDe(item)));
    colocarMenuEstado();
}
function celdaCliente(item) {
    const td = document.createElement("td");
    td.className = "crm-cliente";
    td.textContent = (item.nombre && String(item.nombre).trim()) || "—";
    return td;
}
function celdaTipo(item, textos) {
    const td = document.createElement("td");
    td.className = "crm-tipo-celda";
    const marca = document.createElement("span");
    marca.className = "crm-tipo";
    marca.textContent = textos[item.tipo] || item.tipo || "—";
    td.append(marca);
    return td;
}
function sincronizarDetalle() {
    if (!Array.isArray(items)) {
        detalleId = null;
        return;
    }
    if (detalleId != null && !items.some((item) => String(item.id) === String(detalleId))) detalleId = null;
}
function detalleActual() {
    if (detalleId == null || !Array.isArray(items)) return null;
    return items.find((item) => String(item.id) === String(detalleId)) || null;
}
function alternarDetalle(id) {
    const clave = String(id);
    detalleId = String(detalleId) === clave ? null : clave;
    if (String(editandoId) !== String(detalleId)) {
        editandoId = null;
        avisoCampos = "";
    }
}
function mostrarDetalleAbierto(id) {
    if (id == null || String(detalleId) !== String(id)) return;
    requestAnimationFrame(() => {
        const panel = document.getElementById("detalle-" + id);
        if (panel) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
}
function pedirBorrar(id) {
    if (borrando) return;
    borrarError = "";
    borrarId = String(id);
    estadoMenuId = null;
    masAbierto = false;
    pintar();
}
function enfocar(selector) {
    const boton = document.querySelector(selector);
    if (boton) boton.focus();
}
function svgIcono(dibujo, vista, grosor) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", vista);
    svg.setAttribute("aria-hidden", "true");
    const trazo = document.createElementNS("http://www.w3.org/2000/svg", "path");
    trazo.setAttribute("d", dibujo);
    trazo.setAttribute("fill", "none");
    trazo.setAttribute("stroke", "currentColor");
    trazo.setAttribute("stroke-width", grosor);
    trazo.setAttribute("stroke-linecap", "round");
    trazo.setAttribute("stroke-linejoin", "round");
    svg.append(trazo);
    return svg;
}
function celdaEstado(item, textos, en) {
    const origen = en === "detalle" ? "detalle" : "fila";
    const td = document.createElement("td");
    td.className = "crm-estado-celda";
    const id = String(item.id);
    const nombre = item.nombre ? String(item.nombre).trim() : "";
    const actual = estadoDe(item);
    const abierto = String(estadoMenuId) === id && estadoMenuEn === origen;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "crm-estado-btn is-" + actual + (abierto ? " is-open" : "");
    boton.dataset.id = id;
    boton.dataset.en = origen;
    boton.disabled = borrando || guardandoEstado.has(id);
    boton.setAttribute("aria-haspopup", "listbox");
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    boton.setAttribute("aria-controls", "estado-menu-" + id);
    boton.setAttribute("aria-label", textos.estado + ": " + (textos[actual] || actual) + (nombre ? " · " + nombre : ""));
    const etiqueta = document.createElement("span");
    etiqueta.textContent = textos[actual] || actual;
    boton.append(etiqueta, svgIcono("M2 4.2 6 8.2 10 4.2", "0 0 12 12", "1.6"));
    boton.addEventListener("click", (evento) => {
        evento.stopPropagation();
        if (boton.disabled) return;
        if (String(estadoMenuId) === id && estadoMenuEn === origen) {
            estadoMenuId = null;
            estadoMenuEn = null;
        } else {
            estadoMenuId = id;
            estadoMenuEn = origen;
            masAbierto = false;
            filtrosAbiertos = false;
        }
        pintar();
        if (estadoMenuId != null) {
            const seleccion = document.querySelector(".crm-estado-opcion[aria-selected='true']");
            if (seleccion) seleccion.focus();
        }
    });
    td.append(boton);
    td.addEventListener("click", (evento) => evento.stopPropagation());
    return td;
}
function menuEstado(item, textos, id, actual) {
    const menu = document.createElement("div");
    menu.className = "crm-estado-menu";
    menu.id = "estado-menu-" + id;
    menu.setAttribute("role", "listbox");
    menu.setAttribute("aria-label", textos.estado);
    menu.addEventListener("click", (evento) => evento.stopPropagation());
    ESTADOS.forEach((clave) => {
        const opcion = document.createElement("button");
        opcion.type = "button";
        opcion.className = "crm-estado-opcion is-" + clave;
        opcion.setAttribute("role", "option");
        opcion.setAttribute("aria-selected", clave === actual ? "true" : "false");
        opcion.textContent = textos[clave] || clave;
        opcion.addEventListener("click", (evento) => {
            evento.stopPropagation();
            const en = estadoMenuEn || "fila";
            estadoMenuId = null;
            estadoMenuEn = null;
            if (clave === estadoDe(item) && !colaEstado.has(id)) {
                pintar();
                enfocar('.crm-estado-btn[data-id="' + CSS.escape(id) + '"][data-en="' + en + '"]');
                return;
            }
            guardarEstado(item, clave);
        });
        menu.append(opcion);
    });
    menu.addEventListener("keydown", (evento) => {
        const opciones = [...menu.querySelectorAll(".crm-estado-opcion")];
        const indice = opciones.indexOf(document.activeElement);
        if (evento.key === "ArrowDown" || evento.key === "ArrowUp") {
            evento.preventDefault();
            evento.stopPropagation();
            const delta = evento.key === "ArrowDown" ? 1 : -1;
            const base = indice < 0 ? 0 : indice + delta;
            const siguiente = opciones[(base + opciones.length) % opciones.length];
            if (siguiente) siguiente.focus();
            return;
        }
        if (evento.key === "Escape") {
            evento.preventDefault();
            evento.stopPropagation();
            const en = estadoMenuEn || "fila";
            estadoMenuId = null;
            estadoMenuEn = null;
            pintar();
            enfocar('.crm-estado-btn[data-id="' + CSS.escape(id) + '"][data-en="' + en + '"]');
        }
    });
    return menu;
}
function guardarEstado(item, siguiente) {
    const id = String(item.id);
    if (!ESTADOS.includes(siguiente) || borrando) return;
    if (!item.estadoConfirmado) item.estadoConfirmado = estadoDe(item);
    if (siguiente === estadoDe(item) && !colaEstado.has(id)) return;
    item.estado = siguiente;
    const seq = (item.estadoSeq || 0) + 1;
    item.estadoSeq = seq;
    avisoEstado = "";
    guardandoEstado.add(id);
    pintar();
    const anterior = colaEstado.get(id) || Promise.resolve();
    const actual = anterior.catch(() => {}).then(() => enviarEstado(item, siguiente, seq));
    colaEstado.set(id, actual);
    actual.finally(() => {
        if (colaEstado.get(id) === actual) colaEstado.delete(id);
    });
}
async function enviarEstado(item, pedido, seq) {
    const id = String(item.id);
    if (item.estadoSeq !== seq) return;
    try {
        const res = await fetch("/api/solicitudes/" + encodeURIComponent(id), {
            method: "PATCH",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado: pedido }),
            signal: AbortSignal.timeout(8000)
        });
        if (item.estadoSeq !== seq) return;
        if (!Array.isArray(items) || !items.includes(item)) return;
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            borrarId = null;
            detalleId = null;
            avisoEstado = "";
            return;
        }
        if (!res.ok) throw new Error("mal");
        const data = await res.json().catch(() => ({}));
        item.estadoConfirmado = pedido;
        if (Array.isArray(data.historial)) item.historial = data.historial;
        if (Array.isArray(data.notas)) item.notas = data.notas;
        avisoEstado = "";
        if (pedido === "confirmada") waCitaId = id;
    } catch (e) {
        if (item.estadoSeq !== seq) return;
        if (!Array.isArray(items) || !items.includes(item)) return;
        item.estado = item.estadoConfirmado || "nueva";
        avisoEstado = "estadoMal";
    } finally {
        if (item.estadoSeq === seq) {
            guardandoEstado.delete(id);
            pintar();
        }
    }
}
function celdaOps(item, textos, abierta) {
    const td = document.createElement("td");
    td.className = "crm-ops";
    const caja = document.createElement("div");
    caja.className = "crm-ops-btns";
    const nombre = item.nombre ? String(item.nombre).trim() : "";
    const id = String(item.id);
    const flecha = document.createElement("button");
    flecha.type = "button";
    flecha.className = "crm-x crm-flecha" + (abierta ? " is-open" : "");
    flecha.disabled = borrando;
    flecha.dataset.id = id;
    flecha.setAttribute("aria-expanded", abierta ? "true" : "false");
    flecha.setAttribute("aria-controls", "detalle-" + id);
    flecha.setAttribute("aria-label", (abierta ? textos.ocultarDetalles : textos.verDetalles) + (nombre ? " · " + nombre : ""));
    flecha.append(svgIcono("M2 4.2 6 8.2 10 4.2", "0 0 12 12", "1.4"));
    flecha.addEventListener("click", (evento) => {
        evento.stopPropagation();
        if (borrando) return;
        estadoMenuId = null;
        alternarDetalle(id);
        pintar();
        enfocar('.crm-flecha[data-id="' + CSS.escape(id) + '"]');
        mostrarDetalleAbierto(id);
    });
    caja.append(flecha);
    td.append(caja);
    return td;
}
function textoPlano(valor) {
    const texto = valor == null ? "" : String(valor).trim();
    return texto || "—";
}
function telefonoDetalle(item) {
    const texto = textoPlano(item.telefono);
    if (texto === "—") return texto;
    const enlace = document.createElement("a");
    enlace.href = "tel:" + String(item.telefono || "").replace(/\s/g, "");
    enlace.textContent = item.telefono;
    return enlace;
}
function iconoWhatsApp() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("fill", "currentColor");
    path.setAttribute("d", "M12 3.2A8.7 8.7 0 0 0 4.6 16.3L3.6 20.4l4.2-1a8.7 8.7 0 1 0 4.2-16.2zm4.9 12.3c-.2.6-1.2 1.1-1.7 1.1-.4.1-.9.2-2.9-.6-2.4-.9-3.9-3.3-4-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 1.9 1.1.9 2 1.1 2.3 1.3.3.1.4.1.6-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.8c.2.1.4.2.4.4.1.1 0 .7-.2 1.3z");
    svg.append(path);
    return svg;
}
function botonWaCorto(wa, textos) {
    const contacto = document.createElement("a");
    contacto.className = "crm-wa-corto";
    contacto.href = "https://wa.me/" + wa;
    contacto.target = "_blank";
    contacto.rel = "noopener";
    contacto.setAttribute("aria-label", textos.contactarWa);
    contacto.title = textos.contactarWa;
    contacto.append(iconoWhatsApp());
    contacto.addEventListener("click", (evento) => evento.stopPropagation());
    return contacto;
}
function datoDetalle(etiqueta, valor, idea) {
    const bloque = document.createElement("div");
    if (idea) bloque.className = "crm-detalle-idea";
    const dt = document.createElement("dt");
    dt.textContent = etiqueta;
    const dd = document.createElement("dd");
    if (valor instanceof Node) dd.append(valor);
    else dd.textContent = textoPlano(valor);
    bloque.append(dt, dd);
    return bloque;
}
function flechaToggle() {
    const flecha = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    flecha.setAttribute("viewBox", "0 0 12 12");
    flecha.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M2 4l4 4 4-4");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.4");
    path.setAttribute("stroke-linecap", "round");
    flecha.append(path);
    return flecha;
}
function grupoDetalle(titulo, filas) {
    const caja = document.createElement("section");
    caja.className = "crm-detalle-grupo";
    const h = document.createElement("h3");
    h.textContent = titulo;
    const dl = document.createElement("dl");
    filas.forEach((fila) => {
        if (!fila) return;
        dl.append(fila);
    });
    caja.append(h, dl);
    return caja;
}
function bloqueHistorial(item, textos) {
    const caja = document.createElement("div");
    caja.className = "crm-historial";
    const id = String(item.id);
    const abierto = historialAbierto.has(id);
    const listaId = "historial-" + id;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "crm-toggle-suave";
    boton.setAttribute("aria-expanded", String(abierto));
    boton.setAttribute("aria-controls", listaId);
    const titulo = document.createElement("span");
    titulo.textContent = textos.historial;
    boton.append(titulo, flechaToggle());
    boton.addEventListener("click", (evento) => {
        evento.stopPropagation();
        if (historialAbierto.has(id)) historialAbierto.delete(id);
        else historialAbierto.add(id);
        pintar();
    });
    const lista = document.createElement("ol");
    lista.id = listaId;
    lista.hidden = !abierto;
    const entradas = Array.isArray(item.historial) && item.historial.length
        ? item.historial
        : [{ evento: "recibida", estado: "nueva", creada: item.creada }];
    entradas.forEach((entrada) => {
        const li = document.createElement("li");
        const texto = document.createElement("span");
        if (entrada.evento === "estado" && entrada.estado) texto.textContent = textos[entrada.estado] || entrada.estado;
        else texto.textContent = textos.solicitudRecibida;
        const tiempo = document.createElement("time");
        const partes = partesRecibida(entrada.creada);
        tiempo.dateTime = entrada.creada ? String(entrada.creada) : "";
        tiempo.textContent = fechaUnificada(partes);
        li.append(texto, tiempo);
        lista.append(li);
    });
    caja.append(boton, lista);
    return caja;
}
function listaNotasDe(item) {
    if (Array.isArray(item.notas)) return item.notas.filter((nota) => nota && String(nota.texto || "").trim());
    const legado = item.notas != null ? String(item.notas).trim() : "";
    return legado ? [{ id: 0, texto: legado, creada: item.creada }] : [];
}
function bloqueNotas(item, textos) {
    const caja = document.createElement("div");
    caja.className = "crm-notas";
    const id = String(item.id);
    const guardadas = listaNotasDe(item);
    const avisoActivo = avisoNotas === id || avisoNotas === "mal:" + id || avisoNotas === "borrada:" + id || avisoNotas === "malborrar:" + id;
    if (avisoActivo || guardandoNotasId === id) notasAbiertas.add(id);
    const abierto = notasAbiertas.has(id);
    const cuerpoId = "notas-cuerpo-" + id;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "crm-toggle-suave";
    boton.setAttribute("aria-expanded", String(abierto));
    boton.setAttribute("aria-controls", cuerpoId);
    const etiquetaBoton = document.createElement("span");
    const cuenta = guardadas.length ? " (" + guardadas.length + ")" : "";
    etiquetaBoton.textContent = (abierto ? textos.ocultarNotas : textos.verNotas) + cuenta;
    boton.append(etiquetaBoton, flechaToggle());
    boton.addEventListener("click", (evento) => {
        evento.stopPropagation();
        if (notasAbiertas.has(id)) notasAbiertas.delete(id);
        else notasAbiertas.add(id);
        pintar();
    });
    caja.append(boton);
    const cuerpo = document.createElement("div");
    cuerpo.className = "crm-notas-cuerpo";
    cuerpo.id = cuerpoId;
    cuerpo.hidden = !abierto;
    const etiqueta = document.createElement("label");
    const etiquetaTitulo = document.createElement("span");
    etiquetaTitulo.textContent = textos.notaNueva;
    const area = document.createElement("textarea");
    area.id = "notas-" + id;
    area.value = "";
    area.placeholder = textos.notaPlaceholder;
    area.disabled = borrando || guardandoNotasId === id;
    area.addEventListener("click", (evento) => evento.stopPropagation());
    area.addEventListener("keydown", (evento) => evento.stopPropagation());
    etiqueta.append(etiquetaTitulo, area);
    const acciones = document.createElement("div");
    acciones.className = "crm-notas-acciones";
    const guardar = document.createElement("button");
    guardar.type = "button";
    guardar.className = "btn";
    guardar.disabled = borrando || guardandoNotasId === id;
    guardar.textContent = guardandoNotasId === id ? textos.guardandoNotas : textos.guardarNotas;
    guardar.addEventListener("click", (evento) => {
        evento.stopPropagation();
        guardarNotas(item, area.value);
    });
    const aviso = document.createElement("p");
    aviso.className = "crm-notas-aviso";
    const avisosNota = {
        [id]: textos.notasOk,
        ["mal:" + id]: textos.notasMal,
        ["borrada:" + id]: textos.notaBorrada,
        ["malborrar:" + id]: textos.notaBorrarMal
    };
    aviso.hidden = !Object.prototype.hasOwnProperty.call(avisosNota, avisoNotas);
    if (!aviso.hidden) aviso.textContent = avisosNota[avisoNotas];
    acciones.append(guardar, aviso);
    cuerpo.append(etiqueta, acciones);
    if (guardadas.length) {
        const lista = document.createElement("ul");
        lista.className = "crm-notas-lista";
        guardadas.forEach((nota) => {
            const li = document.createElement("li");
            const cabeza = document.createElement("div");
            cabeza.className = "crm-nota-cabeza";
            const tiempo = document.createElement("time");
            const partes = partesRecibida(nota.creada);
            tiempo.dateTime = nota.creada ? String(nota.creada) : "";
            tiempo.textContent = fechaUnificada(partes);
            cabeza.append(tiempo);
            const notaId = Number(nota.id);
            if (Number.isInteger(notaId) && notaId > 0) {
                const quitar = document.createElement("button");
                quitar.type = "button";
                quitar.className = "crm-x";
                quitar.setAttribute("aria-label", textos.borrarNota);
                quitar.textContent = "×";
                quitar.disabled = borrando || guardandoNotasId === id;
                quitar.addEventListener("click", (evento) => {
                    evento.stopPropagation();
                    borrarNota(item, notaId);
                });
                cabeza.append(quitar);
            }
            const texto = document.createElement("p");
            texto.textContent = String(nota.texto || "");
            li.append(cabeza, texto);
            lista.append(li);
        });
        cuerpo.append(lista);
    }
    caja.append(cuerpo);
    return caja;
}
async function guardarNotas(item, valor) {
    const id = String(item.id);
    const texto = String(valor || "").trim();
    if (borrando || guardandoNotasId || !texto) return;
    guardandoNotasId = id;
    avisoNotas = "";
    pintar();
    try {
        const res = await fetch("/api/solicitudes/" + encodeURIComponent(id), {
            method: "PATCH",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nota: texto }),
            signal: AbortSignal.timeout(8000)
        });
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            borrarId = null;
            detalleId = null;
            avisoEstado = "";
            avisoNotas = "";
            return;
        }
        if (!res.ok) throw new Error("mal");
        const data = await res.json();
        if (!Array.isArray(items) || !items.includes(item)) return;
        item.notas = Array.isArray(data.notas) ? data.notas : [{ id: Date.now(), texto, creada: new Date().toISOString() }, ...listaNotasDe(item)];
        if (Array.isArray(data.historial)) item.historial = data.historial;
        avisoNotas = id;
    } catch (e) {
        avisoNotas = "mal:" + id;
    } finally {
        guardandoNotasId = null;
        pintar();
        const panel = document.getElementById("detalle-" + id);
        if (panel) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
}
async function borrarNota(item, notaId) {
    const id = String(item.id);
    if (borrando || guardandoNotasId || !notaId) return;
    guardandoNotasId = id;
    avisoNotas = "";
    pintar();
    try {
        const res = await fetch("/api/solicitudes/" + encodeURIComponent(id) + "/notas/" + encodeURIComponent(notaId), {
            method: "DELETE",
            credentials: "same-origin",
            signal: AbortSignal.timeout(8000)
        });
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            borrarId = null;
            detalleId = null;
            avisoEstado = "";
            avisoNotas = "";
            return;
        }
        if (!res.ok) throw new Error("mal");
        const data = await res.json();
        if (!Array.isArray(items) || !items.includes(item)) return;
        item.notas = Array.isArray(data.notas) ? data.notas : listaNotasDe(item).filter((nota) => Number(nota.id) !== Number(notaId));
        if (Array.isArray(data.historial)) item.historial = data.historial;
        avisoNotas = "borrada:" + id;
    } catch (e) {
        avisoNotas = "malborrar:" + id;
    } finally {
        guardandoNotasId = null;
        pintar();
        const panel = document.getElementById("detalle-" + id);
        if (panel) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
}
function campoEdicion(etiqueta, control, ancho) {
    const label = document.createElement("label");
    if (ancho) label.className = "crm-edicion-ancho";
    const marca = document.createElement("span");
    marca.textContent = etiqueta;
    label.append(marca, control);
    return label;
}
function selectEdicion(nombre, valor, opciones) {
    const select = document.createElement("select");
    select.name = nombre;
    opciones.forEach(([value, texto]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = texto;
        if (value === valor) option.selected = true;
        select.append(option);
    });
    select.addEventListener("click", (evento) => evento.stopPropagation());
    return select;
}
function inputEdicion(nombre, valor, attrs) {
    const input = document.createElement(attrs && attrs.area ? "textarea" : "input");
    input.name = nombre;
    if (attrs && attrs.area) {
        input.rows = 3;
        input.value = valor || "";
    } else {
        input.type = (attrs && attrs.type) || "text";
        input.value = valor || "";
    }
    if (attrs) {
        if (attrs.maxlength) input.maxLength = attrs.maxlength;
        if (attrs.placeholder) input.placeholder = attrs.placeholder;
        if (attrs.required) input.required = true;
        if (attrs.autocomplete) input.autocomplete = attrs.autocomplete;
    }
    input.addEventListener("click", (evento) => evento.stopPropagation());
    input.addEventListener("keydown", (evento) => evento.stopPropagation());
    return input;
}
function formEdicion(item, textos) {
    const form = document.createElement("form");
    form.className = "crm-edicion";
    form.id = "edicion-" + item.id;
    form.addEventListener("click", (evento) => evento.stopPropagation());
    form.addEventListener("submit", (evento) => {
        evento.preventDefault();
        guardarCampos(item, form);
    });
    const grid = document.createElement("div");
    grid.className = "crm-edicion-grid";
    const tipo = selectEdicion("tipo", item.tipo === "cita" ? "cita" : "asesoria", [
        ["asesoria", textos.asesoria],
        ["cita", textos.cita]
    ]);
    const clavesArtistas = [...new Set(["sin", "rafael", "dariz", ...(items || []).map(art => art.artista), artistaClave(item)])].filter(Boolean);
    const artista = selectEdicion("artista", artistaClave(item), clavesArtistas.map(clave => [clave, textos[clave] || clave]));
    const tinta = selectEdicion("tinta", item.tinta === "color" ? "color" : "negro", [
        ["negro", textos.negro],
        ["color", textos.color]
    ]);
    const origen = selectEdicion("origen", origenDe(item), ORIGENES.map((clave) => [clave, etiquetaOrigen(textos, clave)]));
    const cuando = inputEdicion("cuando", String(item.cuando || "").slice(0, 10), { type: "date" });
    tipo.addEventListener("change", () => { cuando.required = tipo.value === "cita"; });
    cuando.required = (item.tipo === "cita");
    grid.append(
        campoEdicion(textos.tipo, tipo),
        campoEdicion(textos.artista, artista),
        campoEdicion(textos.origen, origen),
        campoEdicion(textos.nombre, inputEdicion("nombre", item.nombre, { required: true, maxlength: 120, autocomplete: "name" })),
        campoEdicion(textos.tel, inputEdicion("telefono", item.telefono, { type: "tel", required: true, maxlength: 40, autocomplete: "tel" })),
        campoEdicion(textos.tinta, tinta),
        campoEdicion(textos.tamano, inputEdicion("tamano", item.tamano, { required: true, maxlength: 80 })),
        campoEdicion(textos.zona, inputEdicion("zona", item.zona, { required: true, maxlength: 80 })),
        campoEdicion(textos.cuando, cuando),
        campoEdicion(textos.hora, inputEdicion("hora", String(item.hora || "").slice(0, 5), { type: "time" })),
        campoEdicion(textos.idea, inputEdicion("idea", item.idea, { area: true, required: true, maxlength: 2000 }), true)
    );
    const recibida = document.createElement("p");
    recibida.className = "crm-detalle-aviso";
    recibida.textContent = textos.recibida + ": " + textoRecibida(item);
    form.append(grid, recibida);
    return form;
}
async function guardarCampos(item, form) {
    const id = String(item.id);
    if (borrando || guardandoCamposId) return;
    const datos = {
        tipo: form.tipo.value,
        artista: form.artista.value,
        origen: form.origen.value,
        nombre: form.nombre.value.trim(),
        telefono: form.telefono.value.trim(),
        tinta: form.tinta.value,
        tamano: form.tamano.value.trim(),
        zona: form.zona.value.trim(),
        idea: form.idea.value.trim(),
        cuando: form.cuando.value,
        hora: form.hora.value
    };
    const falta = !datos.tipo || !datos.artista || !ORIGENES.includes(datos.origen) || !datos.nombre || !datos.telefono || !datos.tinta || !datos.tamano || !datos.zona || !datos.idea || (datos.tipo === "cita" && !datos.cuando) || (datos.hora && !datos.cuando);
    if (falta) {
        avisoCampos = "falta:" + id;
        pintar();
        return;
    }
    guardandoCamposId = id;
    avisoCampos = "";
    pintar();
    try {
        const res = await fetch("/api/solicitudes/" + encodeURIComponent(id), {
            method: "PATCH",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ campos: datos }),
            signal: AbortSignal.timeout(10000)
        });
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            borrarId = null;
            detalleId = null;
            editandoId = null;
            avisoEstado = "";
            avisoNotas = "";
            avisoCampos = "";
            return;
        }
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            avisoCampos = (data.error === "falta" ? "falta:" : "mal:") + id;
            return;
        }
        const data = await res.json();
        if (!Array.isArray(items) || !items.includes(item)) return;
        Object.assign(item, {
            tipo: data.tipo || datos.tipo,
            artista: data.artista || datos.artista,
            origen: data.origen || datos.origen,
            nombre: data.nombre || datos.nombre,
            telefono: data.telefono || datos.telefono,
            tinta: data.tinta || datos.tinta,
            tamano: data.tamano || datos.tamano,
            zona: data.zona || datos.zona,
            idea: data.idea || datos.idea,
            cuando: data.cuando != null ? data.cuando : datos.cuando,
            hora: data.hora != null ? data.hora : datos.hora
        });
        if (data.estado) item.estado = data.estado;
        if (Array.isArray(data.historial)) item.historial = data.historial;
        if (Array.isArray(data.notas)) item.notas = data.notas;
        editandoId = null;
        avisoCampos = "ok:" + id;
    } catch (e) {
        avisoCampos = "mal:" + id;
    } finally {
        guardandoCamposId = null;
        pintar();
        const panel = document.getElementById("detalle-" + id);
        if (panel) panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
}
function panelDetalle(item, textos) {
    const panel = document.createElement("aside");
    panel.className = "crm-detalle";
    panel.id = "detalle-" + item.id;
    const tituloId = "detalle-titulo-" + item.id;
    panel.setAttribute("aria-labelledby", tituloId);
    const nombre = item.nombre ? String(item.nombre).trim() : "";
    const tipo = textos[item.tipo] || item.tipo || "";
    const id = String(item.id);
    const editando = String(editandoId) === id;
    const guardando = guardandoCamposId === id;

    const cabeza = document.createElement("div");
    cabeza.className = "crm-detalle-cabeza";
    const quien = document.createElement("div");
    quien.className = "crm-detalle-quien";
    const titulo = document.createElement("h2");
    titulo.id = tituloId;
    titulo.textContent = nombre || "—";
    quien.append(titulo);
    if (tipo) {
        const tipoMarca = document.createElement("span");
        tipoMarca.className = "crm-detalle-tipo";
        tipoMarca.textContent = tipo;
        quien.append(tipoMarca);
    }
    if (item.telefono && !editando) {
        const tel = document.createElement("span");
        tel.className = "crm-detalle-tel";
        tel.append(telefonoDetalle(item));
        const waCorto = telefonoWa(item.telefono);
        if (waCorto) tel.append(botonWaCorto(waCorto, textos));
        quien.append(tel);
    }
    const estadoCaja = document.createElement("div");
    estadoCaja.className = "crm-detalle-estado";
    estadoCaja.append(celdaEstado(item, textos, "detalle"));
    cabeza.append(quien, estadoCaja);
    panel.append(cabeza);

    if (!editando) {
        const acciones = document.createElement("div");
        acciones.className = "crm-detalle-wa";
        if (estadoDe(item) === "confirmada") {
            const google = enlaceGoogleCalendar(item, textos);
            if (google) {
                const g = document.createElement("a");
                g.className = "btn sec";
                g.href = google;
                g.target = "_blank";
                g.rel = "noopener";
                g.textContent = textos.calGoogle;
                g.addEventListener("click", (evento) => evento.stopPropagation());
                const ics = document.createElement("button");
                ics.type = "button";
                ics.className = "btn sec";
                ics.textContent = textos.calIcs;
                ics.addEventListener("click", (evento) => {
                    evento.stopPropagation();
                    descargarIcs(item, textos);
                });
                acciones.append(g, ics);
            } else {
                const aviso = document.createElement("p");
                aviso.className = "crm-cal-aviso";
                aviso.textContent = textos.calSinFecha;
                acciones.append(aviso);
            }
        }
        if (acciones.childNodes.length) panel.append(acciones);
        const datos = document.createElement("div");
        datos.className = "crm-detalle-datos";
        const esAsesoria = item.tipo === "asesoria";
        datos.append(
            grupoDetalle(esAsesoria ? textos.asesoria : textos.grupoCita, [
                datoDetalle(esAsesoria ? textos.asesoriaSolicitada : textos.citaSolicitada, textoCuando(item)),
                datoDetalle(textos.artista, textos[item.artista] || item.artista),
                datoDetalle(textos.origen, etiquetaOrigen(textos, origenDe(item))),
                datoDetalle(textos.recibida, textoRecibida(item))
            ]),
            grupoDetalle(textos.tatuaje, [
                datoDetalle(textos.idea, item.idea, true),
                datoDetalle(textos.tamano, item.tamano),
                datoDetalle(textos.zona, item.zona),
                datoDetalle(textos.tinta, textos[item.tinta] || item.tinta)
            ])
        );
        panel.append(datos);
    } else {
        panel.append(formEdicion(item, textos));
    }

    if (!editando) panel.append(bloqueNotas(item, textos), bloqueHistorial(item, textos));

    const pie = document.createElement("div");
    pie.className = "crm-detalle-pie";
    const aviso = document.createElement("p");
    aviso.className = "crm-detalle-aviso";
    const avisos = {
        ["ok:" + id]: textos.camposOk,
        ["mal:" + id]: textos.camposMal,
        ["falta:" + id]: textos.camposFalta
    };
    aviso.hidden = !Object.prototype.hasOwnProperty.call(avisos, avisoCampos);
    if (!aviso.hidden) {
        aviso.textContent = avisos[avisoCampos];
        aviso.classList.toggle("is-error", avisoCampos.startsWith("mal:") || avisoCampos.startsWith("falta:"));
    }
    pie.append(aviso);

    if (editando) {
        const guardar = document.createElement("button");
        guardar.type = "submit";
        guardar.setAttribute("form", "edicion-" + id);
        guardar.className = "btn crm-guardar-campos";
        guardar.disabled = borrando || guardando;
        guardar.textContent = guardando ? textos.guardandoCambios : textos.guardarCambios;
        guardar.addEventListener("click", (evento) => evento.stopPropagation());
        const cancelar = document.createElement("button");
        cancelar.type = "button";
        cancelar.className = "btn sec";
        cancelar.disabled = guardando;
        cancelar.textContent = textos.cancelar;
        cancelar.addEventListener("click", (evento) => {
            evento.stopPropagation();
            editandoId = null;
            avisoCampos = "";
            pintar();
        });
        pie.append(guardar, cancelar);
    } else {
        const editar = document.createElement("button");
        editar.type = "button";
        editar.className = "btn sec crm-editar";
        editar.disabled = borrando || guardandoCamposId != null;
        editar.textContent = textos.editar;
        editar.addEventListener("click", (evento) => {
            evento.stopPropagation();
            editandoId = id;
            avisoCampos = "";
            pintar();
            requestAnimationFrame(() => {
                const primero = document.querySelector("#edicion-" + CSS.escape(id) + " [name=nombre]");
                if (primero) primero.focus();
            });
        });
        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.className = "btn sec crm-borrar";
        eliminar.disabled = borrando;
        eliminar.dataset.id = id;
        eliminar.textContent = textos.eliminar;
        eliminar.setAttribute("aria-label", textos.eliminar + (nombre ? " · " + nombre : ""));
        eliminar.addEventListener("click", (evento) => {
            evento.stopPropagation();
            pedirBorrar(id);
        });
        pie.append(editar, eliminar);
    }
    panel.append(pie);
    return panel;
}
function cerrarBorrar() {
    const control = abortar;
    const id = borrarId;
    borrarId = null;
    borrarError = "";
    if (control) control.abort();
    pintar();
    if (id == null) return;
    enfocar('.crm-borrar[data-id="' + CSS.escape(String(id)) + '"]');
}
function cerrarWaCita() {
    const id = waCitaId;
    waCitaId = null;
    pintar();
    if (id == null) return;
    enfocar('.crm-estado-btn[data-id="' + CSS.escape(String(id)) + '"]');
}
function pad2(n) { return String(n).padStart(2, "0"); }
function eventoCalendario(item, textos) {
    const fecha = String(item.cuando || "").trim().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return null;
    const hora = String(item.hora || "").trim().slice(0, 5);
    const conHora = /^\d{2}:\d{2}$/.test(hora);
    const [anio, mes, dia] = fecha.split("-").map(Number);
    let inicioLocal = fecha.replace(/-/g, "");
    let finLocal = inicioLocal;
    let todoDia = !conHora;
    if (conHora) {
        const [hh, mm] = hora.split(":").map(Number);
        const ini = new Date(anio, mes - 1, dia, hh, mm);
        const fin = new Date(ini.getTime() + 90 * 60 * 1000);
        inicioLocal = ini.getFullYear() + pad2(ini.getMonth() + 1) + pad2(ini.getDate()) + "T" + pad2(ini.getHours()) + pad2(ini.getMinutes()) + "00";
        finLocal = fin.getFullYear() + pad2(fin.getMonth() + 1) + pad2(fin.getDate()) + "T" + pad2(fin.getHours()) + pad2(fin.getMinutes()) + "00";
    } else {
        const manana = new Date(anio, mes - 1, dia + 1);
        finLocal = manana.getFullYear() + pad2(manana.getMonth() + 1) + pad2(manana.getDate());
    }
    const artista = textos[item.artista] || item.artista || "";
    const titulo = "Darkline · " + (item.nombre || textos.cita || "Cita") + (artista && artista !== textos.sin ? " · " + artista : "");
    const detalle = [
        item.idea ? String(item.idea).trim() : "",
        item.zona ? (textos.zona + ": " + item.zona) : "",
        item.tamano ? (textos.tamano + ": " + item.tamano) : "",
        item.telefono ? (textos.tel + ": " + item.telefono) : ""
    ].filter(Boolean).join("\n");
    return { titulo, detalle, inicioLocal, finLocal, todoDia, ubicacion: "DARKLINE Tattoo Studio, Cra. 21 #169-76, Bogotá" };
}
function enlaceGoogleCalendar(item, textos) {
    const ev = eventoCalendario(item, textos);
    if (!ev) return "";
    const dates = ev.todoDia ? (ev.inicioLocal + "/" + ev.finLocal) : (ev.inicioLocal + "/" + ev.finLocal);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE"
        + "&text=" + encodeURIComponent(ev.titulo)
        + "&dates=" + encodeURIComponent(dates)
        + "&details=" + encodeURIComponent(ev.detalle)
        + "&location=" + encodeURIComponent(ev.ubicacion)
        + "&ctz=" + encodeURIComponent("America/Bogota");
}
function descargarIcs(item, textos) {
    const ev = eventoCalendario(item, textos);
    if (!ev) return;
    const uid = "darkline-" + String(item.id || Date.now()) + "@darkline";
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const esc = (valor) => String(valor || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    const start = ev.todoDia
        ? ("DTSTART;VALUE=DATE:" + ev.inicioLocal)
        : ("DTSTART;TZID=America/Bogota:" + ev.inicioLocal);
    const end = ev.todoDia
        ? ("DTEND;VALUE=DATE:" + ev.finLocal)
        : ("DTEND;TZID=America/Bogota:" + ev.finLocal);
    const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Darkline Ink Gallery//CRM//ES",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        "UID:" + uid,
        "DTSTAMP:" + stamp,
        start,
        end,
        "SUMMARY:" + esc(ev.titulo),
        "DESCRIPTION:" + esc(ev.detalle),
        "LOCATION:" + esc(ev.ubicacion),
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "darkline-" + String(item.id || "cita") + ".ics";
    document.body.append(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}
function bloqueCalendario(item, textos, compacto) {
    const caja = document.createElement("div");
    caja.className = "crm-detalle-wa" + (compacto ? " wa-cal-mini" : "");
    const google = enlaceGoogleCalendar(item, textos);
    if (!google) {
        const aviso = document.createElement("p");
        aviso.className = "crm-cal-aviso";
        aviso.textContent = textos.calSinFecha;
        caja.append(aviso);
        return caja;
    }
    const g = document.createElement("a");
    g.className = compacto ? "btn sec wa-cal-btn" : "btn";
    g.href = google;
    g.target = "_blank";
    g.rel = "noopener";
    g.textContent = textos.calGoogle;
    g.addEventListener("click", (evento) => evento.stopPropagation());
    const ics = document.createElement("button");
    ics.type = "button";
    ics.className = "btn sec" + (compacto ? " wa-cal-btn" : "");
    ics.textContent = textos.calIcs;
    ics.addEventListener("click", (evento) => {
        evento.stopPropagation();
        descargarIcs(item, textos);
    });
    caja.append(g, ics);
    return caja;
}
function mensajeWaPlantilla(clave, item, textos) {
    const nombre = String(item.nombre || "").trim() || "—";
    const fecha = String(item.cuando || "").trim();
    const artistaClave = item.artista && item.artista !== "sin" ? item.artista : "";
    const artista = artistaClave ? (textos[artistaClave] || artistaClave) : "";
    // textoCuando already includes a single 12h time when present — do not append 24h again
    const cuandoTxt = fecha ? String(textos.waCuando || "").replace("{fecha}", textoCuando(item)) : "";
    const artistaTxt = artista ? String(textos.waArtista || "").replace("{artista}", artista) : "";
    return String(textos[clave] || "")
        .replace("{nombre}", nombre)
        .replace("{cuando}", cuandoTxt)
        .replace("{hora}", "")
        .replace("{artista}", artistaTxt);
}
function enlaceWa(telefono, texto) {
    const wa = telefonoWa(telefono);
    if (!wa) return "";
    return "https://wa.me/" + wa + "?text=" + encodeURIComponent(texto || "");
}
function resumenCitaWa(item, textos) {
    const nombre = String(item.nombre || "").trim() || "—";
    const cuando = textoCuando(item);
    const artistaClave = item.artista && item.artista !== "sin" ? item.artista : "";
    const artista = artistaClave ? (textos[artistaClave] || artistaClave) : "";
    const partes = [nombre];
    if (cuando && cuando !== "—") partes.push(cuando);
    if (artista) partes.push(artista);
    return partes.join(" · ");
}
function abrirDialogoWa() {
    if (waCitaId == null) return;
    const item = Array.isArray(items) ? items.find((fila) => String(fila.id) === String(waCitaId)) : null;
    if (!item) {
        waCitaId = null;
        return;
    }
    const textos = i18n[lang];
    const capa = document.createElement("div");
    capa.className = "confirma confirma-wa";
    capa.setAttribute("role", "dialog");
    capa.setAttribute("aria-modal", "true");
    capa.setAttribute("aria-labelledby", "wa-confirma-titulo");
    const articulo = document.createElement("article");

    const cabeza = document.createElement("div");
    cabeza.className = "wa-dialogo-cabeza";
    const titulos = document.createElement("div");
    titulos.className = "wa-dialogo-titulos";
    const titulo = document.createElement("h2");
    titulo.id = "wa-confirma-titulo";
    titulo.textContent = textos.waConfirmaTitulo;
    const resumen = document.createElement("p");
    resumen.className = "wa-dialogo-resumen";
    resumen.textContent = resumenCitaWa(item, textos);
    titulos.append(titulo, resumen);
    const cerrarX = document.createElement("button");
    cerrarX.type = "button";
    cerrarX.className = "wa-dialogo-x";
    cerrarX.setAttribute("aria-label", textos.waConfirmaCerrar);
    cerrarX.textContent = "×";
    cerrarX.addEventListener("click", cerrarWaCita);
    cabeza.append(titulos, cerrarX);
    articulo.append(cabeza);

    const cuerpo = document.createElement("div");
    cuerpo.className = "wa-dialogo-cuerpo";
    const pie = document.createElement("div");
    pie.className = "wa-dialogo-pie";

    const wa = telefonoWa(item.telefono);
    if (!wa) {
        const aviso = document.createElement("p");
        aviso.className = "wa-sin-tel";
        aviso.textContent = textos.camposFalta;
        cuerpo.append(aviso);
        pie.append(bloqueCalendario(item, textos, true));
    } else {
        const msgs = {
            confirma: mensajeWaPlantilla("waMsgConfirmacion", item, textos),
            recordatorio: mensajeWaPlantilla("waMsgRecordatorio", item, textos)
        };
        let pestana = "confirma";
        let editando = false;

        const tabs = document.createElement("div");
        tabs.className = "wa-pestanas";
        tabs.setAttribute("role", "tablist");
        const tabConfirma = document.createElement("button");
        tabConfirma.type = "button";
        tabConfirma.className = "wa-pestana";
        tabConfirma.setAttribute("role", "tab");
        tabConfirma.textContent = textos.waPestanaConfirma;
        const tabRecordatorio = document.createElement("button");
        tabRecordatorio.type = "button";
        tabRecordatorio.className = "wa-pestana";
        tabRecordatorio.setAttribute("role", "tab");
        tabRecordatorio.textContent = textos.waPestanaRecordatorio;
        tabs.append(tabConfirma, tabRecordatorio);

        const panel = document.createElement("div");
        panel.className = "wa-panel";
        const vista = document.createElement("p");
        vista.className = "wa-vista";
        const editarBtn = document.createElement("button");
        editarBtn.type = "button";
        editarBtn.className = "wa-editar";
        editarBtn.textContent = textos.waEditarMensaje;
        const area = document.createElement("textarea");
        area.className = "wa-area";
        area.rows = 4;
        area.hidden = true;

        const enviar = document.createElement("a");
        enviar.className = "btn wa-enviar";
        enviar.target = "_blank";
        enviar.rel = "noopener";

        const syncHref = () => {
            const texto = editando ? area.value : msgs[pestana];
            const href = enlaceWa(item.telefono, texto);
            if (href) {
                enviar.href = href;
                enviar.removeAttribute("aria-disabled");
                enviar.classList.remove("is-disabled");
            } else {
                enviar.removeAttribute("href");
                enviar.setAttribute("aria-disabled", "true");
            }
        };
        const pintarPestana = () => {
            tabConfirma.setAttribute("aria-selected", String(pestana === "confirma"));
            tabRecordatorio.setAttribute("aria-selected", String(pestana === "recordatorio"));
            tabConfirma.classList.toggle("is-activa", pestana === "confirma");
            tabRecordatorio.classList.toggle("is-activa", pestana === "recordatorio");
            vista.textContent = msgs[pestana];
            area.value = msgs[pestana];
            editando = false;
            area.hidden = true;
            vista.hidden = false;
            editarBtn.hidden = false;
            enviar.textContent = pestana === "confirma" ? textos.waConfirmaEnviar : textos.waRecordatorioEnviar;
            syncHref();
        };
        tabConfirma.addEventListener("click", () => {
            if (editando) msgs[pestana] = area.value;
            pestana = "confirma";
            pintarPestana();
        });
        tabRecordatorio.addEventListener("click", () => {
            if (editando) msgs[pestana] = area.value;
            pestana = "recordatorio";
            pintarPestana();
        });
        editarBtn.addEventListener("click", () => {
            editando = true;
            area.value = msgs[pestana];
            area.hidden = false;
            vista.hidden = true;
            editarBtn.hidden = true;
            area.focus();
            syncHref();
        });
        area.addEventListener("input", () => {
            msgs[pestana] = area.value;
            syncHref();
        });
        enviar.addEventListener("click", (evento) => {
            if (!enviar.getAttribute("href")) evento.preventDefault();
        });

        panel.append(vista, editarBtn, area);
        cuerpo.append(tabs, panel);
        pie.append(enviar, bloqueCalendario(item, textos, true));
        pintarPestana();
    }

    articulo.append(cuerpo, pie);
    capa.append(articulo);
    function alFondo(evento) {
        if (evento.target !== capa) return;
        if (evento.type === "mousedown") soltarDialogo = true;
        cerrarWaCita();
    }
    capa.addEventListener("mousedown", alFondo);
    capa.addEventListener("click", alFondo);
    document.body.append(capa);
    cerrarX.focus();
}
function abrirDialogo() {
    const previo = document.querySelector(".confirma");
    if (previo) previo.remove();
    if (borrarId != null) {
        const textos = i18n[lang];
        const capa = document.createElement("div");
        capa.className = "confirma";
        capa.setAttribute("role", "dialog");
        capa.setAttribute("aria-modal", "true");
        capa.setAttribute("aria-labelledby", "confirma-texto");
        const articulo = document.createElement("article");
        const pregunta = document.createElement("p");
        pregunta.id = "confirma-texto";
        pregunta.textContent = textos.borrarPregunta;
        const aviso = document.createElement("p");
        aviso.className = "confirma-error";
        aviso.hidden = !borrarError;
        aviso.textContent = borrarError ? (textos[borrarError] || "") : "";
        const acciones = document.createElement("div");
        acciones.className = "acciones";
        const cancelar = document.createElement("button");
        cancelar.type = "button";
        cancelar.className = "btn sec";
        cancelar.textContent = textos.cancelar;
        cancelar.addEventListener("click", cerrarBorrar);
        const aceptar = document.createElement("button");
        aceptar.type = "button";
        aceptar.className = "btn";
        aceptar.textContent = borrando ? textos.borrando : textos.borrar;
        aceptar.disabled = borrando;
        aceptar.addEventListener("click", confirmarBorrar);
        acciones.append(cancelar, aceptar);
        articulo.append(pregunta, aviso, acciones);
        capa.append(articulo);
        function alFondo(evento) {
            if (evento.target !== capa) return;
            if (evento.type === "mousedown") soltarDialogo = true;
            cerrarBorrar();
        }
        capa.addEventListener("mousedown", alFondo);
        capa.addEventListener("click", alFondo);
        document.body.append(capa);
        cancelar.focus();
        return;
    }
    abrirDialogoWa();
}
async function confirmarBorrar() {
    if (borrando || borrarId == null) return;
    const id = String(borrarId);
    const control = new AbortController();
    abortar = control;
    borrando = true;
    borrarError = "";
    let termino = false;
    try {
        const cancelar = document.querySelector(".confirma .btn.sec");
        const aceptar = document.querySelector(".confirma .btn:not(.sec)");
        const aviso = document.querySelector(".confirma .confirma-error");
        if (cancelar) cancelar.focus();
        if (aceptar) {
            aceptar.disabled = true;
            aceptar.textContent = i18n[lang].borrando;
        }
        if (aviso) {
            aviso.hidden = true;
            aviso.textContent = "";
        }
        const señal = AbortSignal.any([control.signal, AbortSignal.timeout(8000)]);
        const res = await fetch("/api/solicitudes/" + encodeURIComponent(id), {
            method: "DELETE",
            credentials: "same-origin",
            signal: señal
        });
        if (control.signal.aborted || String(borrarId) !== id) return;
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            borrarId = null;
            detalleId = null;
        } else if (!res.ok) {
            borrarError = "borrarMal";
        } else if (Array.isArray(items)) {
            items = items.filter((item) => String(item.id) !== id);
            if (String(detalleId) === id) detalleId = null;
            borrarId = null;
        }
        termino = true;
    } catch (e) {
        if (control.signal.aborted || String(borrarId) !== id) return;
        borrarError = "borrarMal";
        termino = true;
    } finally {
        if (abortar === control) abortar = null;
        borrando = false;
    }
    if (!termino) return;
    if (!borrarError) {
        pintar();
        return;
    }
    const aceptar = document.querySelector(".confirma .btn:not(.sec)");
    const aviso = document.querySelector(".confirma .confirma-error");
    if (!aceptar || !aviso) {
        pintar();
        return;
    }
    aceptar.disabled = false;
    aceptar.textContent = i18n[lang].borrar;
    aviso.hidden = false;
    aviso.textContent = i18n[lang].borrarMal;
}
function textoCuando(item) {
    return fechaUnificada(partesCuando(item));
}
function textoRecibida(item) {
    return fechaUnificada(partesRecibida(item.creada));
}
function filtrosActivos() {
    const orden = document.getElementById("filtro-orden").value !== "reciente";
    const tipo = document.getElementById("filtro-tipo").value;
    const origen = document.getElementById("filtro-origen").value;
    const artista = document.getElementById("filtro-artista").value;
    const desde = document.getElementById("filtro-desde").value;
    const hasta = document.getElementById("filtro-hasta").value;
    const tentativa = document.getElementById("filtro-tentativa").value;
    return [orden, tipo, origen, artista, desde, hasta, tentativa].filter(Boolean).length;
}
function textoExcel() {
    if (!excelAviso) return "";
    if (excelAviso.error) return i18n[lang][excelAviso.error] || "";
    const partes = [];
    if (excelAviso.agregadas === 1) partes.push(i18n[lang].excelNueva);
    else if (excelAviso.agregadas) partes.push(i18n[lang].excelNuevas.replace("{n}", excelAviso.agregadas));
    if (excelAviso.omitidas === 1) partes.push(i18n[lang].excelIgual);
    else if (excelAviso.omitidas) partes.push(i18n[lang].excelIguales.replace("{n}", excelAviso.omitidas));
    if (excelAviso.errores === 1) partes.push(i18n[lang].excelFila);
    else if (excelAviso.errores) partes.push(i18n[lang].excelFilas.replace("{n}", excelAviso.errores));
    return partes.join(" ");
}
function aBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    let binario = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binario += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binario);
}
async function cargar() {
    const res = await fetch("/api/solicitudes");
    if (res.status === 401) {
        fallo = "entra";
        items = null;
        pintar();
        return;
    }
    if (!res.ok) {
        fallo = "error";
        items = null;
        pintar();
        return;
    }
    fallo = "";
    items = await res.json();
    if (Array.isArray(items)) {
        items.forEach((item) => {
            item.estado = estadoDe(item);
            item.estadoConfirmado = item.estado;
            if (Array.isArray(item.notas)) {
                item.notas = item.notas.filter((nota) => nota && String(nota.texto || "").trim());
            } else {
                const legado = item.notas != null ? String(item.notas).trim() : "";
                item.notas = legado ? [{ id: 0, texto: legado, creada: item.creada }] : [];
            }
            item.historial = Array.isArray(item.historial) ? item.historial : [];
        });
    }
    pintar();
}
function applyTema(claro) {
    document.documentElement.classList.toggle("claro", claro);
    try { localStorage.setItem("darkline-tema", claro ? "claro" : "oscuro"); } catch (e) {}
    temaBtn.setAttribute("aria-pressed", String(claro));
    pintar();
}
idiomaBtn.addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("darkline-lang", lang); } catch (e) {}
    pintar();
});
temaBtn.addEventListener("click", () => applyTema(!document.documentElement.classList.contains("claro")));
document.getElementById("importar-btn").addEventListener("click", () => {
    if (importando || restaurando) return;
    masAbierto = false;
    pintar();
    document.getElementById("importar").click();
});
document.getElementById("respaldo-btn").addEventListener("click", () => {
    masAbierto = false;
    pintar();
});
document.getElementById("restaurar-btn").addEventListener("click", () => {
    if (importando || restaurando) return;
    masAbierto = false;
    pintar();
    document.getElementById("restaurar").click();
});
document.getElementById("restaurar").addEventListener("change", async (evento) => {
    const archivo = evento.target.files && evento.target.files[0];
    evento.target.value = "";
    if (!archivo) return;
    if (!window.confirm(i18n[lang].restaurarPregunta)) return;
    restaurando = true;
    respaldoAviso = "";
    pintar();
    try {
        const res = await fetch("/api/respaldo", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ archivo: aBase64(await archivo.arrayBuffer()) }),
            signal: AbortSignal.timeout(120000)
        });
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            respaldoAviso = "";
        } else if (!res.ok) respaldoAviso = "restaurarMal";
        else {
            respaldoAviso = "restaurarOk";
            await cargar();
        }
    } catch (e) {
        respaldoAviso = "restaurarMal";
    }
    restaurando = false;
    pintar();
});
document.getElementById("mas-btn").addEventListener("click", (evento) => {
    evento.stopPropagation();
    if (importando || guardandoNueva) return;
    masAbierto = !masAbierto;
    if (masAbierto) estadoMenuId = null;
    pintar();
});
document.getElementById("nueva-btn").addEventListener("click", (evento) => {
    evento.stopPropagation();
    if (importando || guardandoNueva) return;
    nuevaAbierta = !nuevaAbierta;
    avisoNueva = "";
    if (nuevaAbierta) {
        masAbierto = false;
        filtrosAbiertos = false;
        estadoMenuId = null;
    }
    pintar();
    if (nuevaAbierta) {
        const nombre = document.querySelector("#form-nueva [name=nombre]");
        if (nombre) nombre.focus();
    }
});
document.getElementById("nueva-cancelar").addEventListener("click", () => {
    if (guardandoNueva) return;
    nuevaAbierta = false;
    avisoNueva = "";
    document.getElementById("form-nueva").reset();
    pintar();
    enfocar("#nueva-btn");
});
document.querySelector("#form-nueva [name=tipo]").addEventListener("change", (evento) => {
    const cuando = document.querySelector("#form-nueva [name=cuando]");
    cuando.required = evento.target.value === "cita";
});
document.getElementById("form-nueva").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (guardandoNueva || !Array.isArray(items)) return;
    const form = evento.target;
    const datos = {
        tipo: form.tipo.value,
        artista: form.artista.value,
        origen: form.origen.value,
        nombre: form.nombre.value.trim(),
        telefono: form.telefono.value.trim(),
        tinta: form.tinta.value,
        tamano: form.tamano.value.trim(),
        zona: form.zona.value.trim(),
        idea: form.idea.value.trim(),
        cuando: form.cuando.value,
        hora: form.hora.value
    };
    const falta = !datos.tipo || !datos.artista || !ORIGENES.includes(datos.origen) || !datos.nombre || !datos.telefono || !datos.tinta || !datos.tamano || !datos.zona || !datos.idea || (datos.tipo === "cita" && !datos.cuando) || (datos.hora && !datos.cuando);
    if (falta) {
        avisoNueva = "falta";
        pintar();
        return;
    }
    guardandoNueva = true;
    avisoNueva = "";
    pintar();
    try {
        const res = await fetch("/api/solicitudes", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datos),
            signal: AbortSignal.timeout(10000)
        });
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
            nuevaAbierta = false;
            return;
        }
        if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            avisoNueva = data && (data.error === "falta" || data.codigo === "falta") ? "falta" : "mal";
            return;
        }
        const creada = await res.json();
        form.reset();
        nuevaAbierta = false;
        avisoNueva = "";
        await cargar();
        if (creada && creada.id != null) {
            detalleId = String(creada.id);
            pintar();
            mostrarDetalleAbierto(detalleId);
        }
    } catch (e) {
        avisoNueva = "mal";
    } finally {
        guardandoNueva = false;
        pintar();
    }
});
document.getElementById("buscar").addEventListener("input", () => {
    if (!Array.isArray(items)) return;
    estadoMenuId = null;
    pintar();
});
document.getElementById("importar").addEventListener("change", async (evento) => {
    const archivo = evento.target.files && evento.target.files[0];
    evento.target.value = "";
    if (!archivo) return;
    importando = true;
    excelAviso = null;
    pintar();
    try {
        const res = await fetch("/api/solicitudes/excel", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ archivo: aBase64(await archivo.arrayBuffer()) })
        });
        if (res.status === 401) {
            fallo = "entra";
            items = null;
            excelAviso = null;
        } else if (!res.ok) excelAviso = { error: "excelMal" };
        else {
            const data = await res.json();
            excelAviso = data.agregadas || data.omitidas || data.errores ? data : { error: "excelVacio" };
        }
    } catch (e) {
        excelAviso = { error: "excelMal" };
    }
    importando = false;
    if (fallo === "entra") pintar();
    else await cargar();
});
["filtro-orden", "filtro-tipo", "filtro-origen", "filtro-artista", "filtro-desde", "filtro-hasta", "filtro-tentativa"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
        if (!Array.isArray(items)) return;
        estadoMenuId = null;
        pintar();
    });
});
document.getElementById("stats-periodo").addEventListener("change", () => {
    if (!Array.isArray(items)) return;
    pintarStats(i18n[lang]);
});
document.getElementById("filtros-btn").addEventListener("click", (evento) => {
    evento.stopPropagation();
    filtrosAbiertos = !filtrosAbiertos;
    if (filtrosAbiertos) {
        masAbierto = false;
        estadoMenuId = null;
    }
    pintar();
});
document.getElementById("filtros-aplicar").addEventListener("click", (evento) => {
    evento.stopPropagation();
    filtrosAbiertos = false;
    if (Array.isArray(items)) pintar();
});
document.getElementById("filtros-fondo").addEventListener("click", () => {
    if (!filtrosAbiertos) return;
    filtrosAbiertos = false;
    pintar();
});
document.getElementById("stats-btn").addEventListener("click", (evento) => {
    evento.stopPropagation();
    if (!Array.isArray(items) || !items.length) return;
    statsAbiertas = !statsAbiertas;
    sincronizarStatsUi(true);
});
document.getElementById("filtros-limpiar").addEventListener("click", () => {
    document.getElementById("filtro-orden").value = "reciente";
    document.getElementById("filtro-tipo").value = "";
    document.getElementById("filtro-origen").value = "";
    document.getElementById("filtro-artista").value = "";
    document.getElementById("filtro-desde").value = "";
    document.getElementById("filtro-hasta").value = "";
    document.getElementById("filtro-tentativa").value = "";
    if (Array.isArray(items)) pintar();
});
function cambiarVista(siguiente) {
    if (vistaCrm === siguiente) return;
    vistaCrm = siguiente;
    estadoMenuId = null;
    masAbierto = false;
    filtrosAbiertos = false;
    pintar();
}
document.getElementById("vista-lista").addEventListener("click", () => cambiarVista("lista"));
document.getElementById("vista-calendario").addEventListener("click", () => cambiarVista("calendario"));
document.getElementById("vista-manana").addEventListener("click", () => cambiarVista("manana"));
function animaMes(dir) {
    const cal = document.getElementById("crm-calendario");
    if (!cal || !esMobileCrm()) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cal.classList.remove("is-mes-prev", "is-mes-next");
    void cal.offsetWidth;
    cal.classList.add(dir === "next" ? "is-mes-next" : "is-mes-prev");
}
function cambiarMes(delta) {
    if (!calMes) {
        const hoy = hoyBogota().split("-").map(Number);
        calMes = { anio: hoy[0], mes: hoy[1] - 1 };
    }
    calMes.mes += delta;
    if (calMes.mes < 0) { calMes.mes = 11; calMes.anio -= 1; }
    if (calMes.mes > 11) { calMes.mes = 0; calMes.anio += 1; }
    animaMes(delta > 0 ? "next" : "prev");
    pintar();
}
document.getElementById("cal-prev").addEventListener("click", () => cambiarMes(-1));
document.getElementById("cal-next").addEventListener("click", () => cambiarMes(1));
(function cablearSwipeCalendario() {
    const zona = document.getElementById("crm-calendario");
    if (!zona) return;
    let origenX = 0;
    let origenY = 0;
    let activo = false;
    zona.addEventListener("touchstart", (evento) => {
        if (!esMobileCrm() || vistaCrm !== "calendario") return;
        if (!evento.changedTouches || !evento.changedTouches[0]) return;
        activo = true;
        origenX = evento.changedTouches[0].clientX;
        origenY = evento.changedTouches[0].clientY;
    }, { passive: true });
    zona.addEventListener("touchend", (evento) => {
        if (!activo) return;
        activo = false;
        if (!esMobileCrm() || vistaCrm !== "calendario") return;
        const toque = evento.changedTouches && evento.changedTouches[0];
        if (!toque) return;
        const dx = toque.clientX - origenX;
        const dy = toque.clientY - origenY;
        if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
        cambiarMes(dx < 0 ? 1 : -1);
    }, { passive: true });
})();
document.addEventListener("click", (evento) => {
    if (soltarDialogo) { soltarDialogo = false; return; }
    if (evento.target.closest && evento.target.closest(".confirma")) return;
    let cambio = false;
    const dentroEstado = evento.target.closest && evento.target.closest(".crm-estado-celda, .crm-estado-menu");
    if (estadoMenuId != null && !dentroEstado) {
        estadoMenuId = null;
        cambio = true;
    }
    const dentroMas = evento.target.closest && evento.target.closest(".crm-mas");
    if (masAbierto && !dentroMas) {
        masAbierto = false;
        cambio = true;
    }
    const dentroFiltros = evento.target.closest && evento.target.closest("#filtros-btn, #filtros-panel");
    if (filtrosAbiertos && !dentroFiltros) {
        filtrosAbiertos = false;
        cambio = true;
    }
    if (cambio) pintar();
});
document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    if (borrarId != null) {
        evento.preventDefault();
        cerrarBorrar();
        return;
    }
    if (waCitaId != null) {
        evento.preventDefault();
        cerrarWaCita();
        return;
    }
    if (estadoMenuId != null) {
        evento.preventDefault();
        const id = String(estadoMenuId);
        estadoMenuId = null;
        pintar();
        enfocar('.crm-estado-btn[data-id="' + CSS.escape(id) + '"]');
        return;
    }
    if (masAbierto) {
        evento.preventDefault();
        masAbierto = false;
        pintar();
        enfocar("#mas-btn");
        return;
    }
    if (nuevaAbierta) {
        evento.preventDefault();
        if (guardandoNueva) return;
        nuevaAbierta = false;
        avisoNueva = "";
        pintar();
        enfocar("#nueva-btn");
        return;
    }
    if (editandoId != null) {
        evento.preventDefault();
        if (guardandoCamposId) return;
        const id = String(editandoId);
        editandoId = null;
        avisoCampos = "";
        pintar();
        enfocar("#detalle-" + CSS.escape(id) + " .crm-editar");
        return;
    }
    if (!filtrosAbiertos) return;
    evento.preventDefault();
    filtrosAbiertos = false;
    pintar();
    enfocar("#mas-btn");
});
window.addEventListener("resize", () => { if (estadoMenuId != null) colocarMenuEstado(); });
window.addEventListener("scroll", () => { if (estadoMenuId != null) colocarMenuEstado(); }, true);
applyTema(document.documentElement.classList.contains("claro"));
cargar();

