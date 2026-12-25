const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const express = require("express");
const { loadEnv, root, FALLO_POSTGRES } = require("./env");
const { dirUploads, guardarImagen } = require("./archivos");
const {
  getPool,
  ensureSchema,
  entrarAdministrador,
  leerAdministrador,
  cambiarClaveAdministrador,
  prepararCodigoRecuperacion,
  restablecerClaveAdministrador,
  limpiarCodigoRecuperacion,
  listarArtistas,
  leerArtista,
  listarTrabajos,
  crearSolicitud,
  importarSolicitudes,
  borrarSolicitud,
  borrarNotaSolicitud,
  actualizarSolicitud,
  listarSolicitudes,
  leerSitio,
  guardarHeroFoto,
  guardarHorario,
  crearVideo,
  actualizarVideo,
  borrarVideo,
  ordenarArtistas,
  crearViaje,
  actualizarViaje,
  borrarViaje,
  crearSeccion,
  agregarFotoSeccion,
  actualizarFotoSeccion,
  borrarFotoSeccion,
  borrarSeccion,
  guardarBloques,
  guardarTextos,
  crearTrabajo,
  actualizarTrabajo,
  borrarTrabajo,
  ordenarTrabajos,
  crearArtista,
  actualizarArtista,
  borrarArtista,
  crearEstudioFoto,
  actualizarEstudioFoto,
  borrarEstudioFoto,
  ordenarEstudioFotos,
  leerIntento,
  sumarIntento,
  limpiarIntento,
  leerDepositoCentavos,
  guardarDepositoCentavos,
  crearPagoPendiente,
  guardarPagoWompi,
  listarPagos,
  registrarFormularioEvento
} = require("./db");
const { correoListo, enviarCodigo } = require("./correo");
const { crearExcel, leerExcel } = require("./excel");
const { exportarRespaldo, restaurarRespaldo, nombreImagenPublica } = require("./respaldo");
const { MAX_AGE, cabeceraCookie, crearSesion, leerSesion, borrarSesion, invalidarSesiones } = require("./sesion");
const { leerResenasGoogle } = require("./resenas-google");

loadEnv();

const app = express();
app.disable("x-powered-by");
if (String(process.env.TRUST_PROXY || "") === "1") app.set("trust proxy", 1);
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.use((req, res, next) => {
  const esExcel = req.method === "POST" && req.path === "/api/solicitudes/excel";
  const esRespaldo = req.method === "POST" && req.path === "/api/respaldo";
  const limite = esRespaldo ? "32mb" : esExcel ? "4mb" : (req.method === "POST" || req.method === "PUT") && rutaConFoto(req.path) ? "10mb" : "16kb";
  return express.json({ limit: limite })(req, res, next);
});

const FOTO_RUTAS_EXACTAS = new Set(["/api/hero", "/api/convertir-foto"]);
const FOTO_RUTAS_PREFIJO = ["/api/trabajos", "/api/artistas", "/api/estudio", "/api/secciones", "/api/videos"];

function rutaConFoto(path) {
  if (FOTO_RUTAS_EXACTAS.has(path)) return true;
  return FOTO_RUTAS_PREFIJO.some((base) => path === base || path.startsWith(base + "/"));
}

let dbReady = false;

function wrap(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

function origenPublico(req) {
  const fija = String(process.env.PUBLIC_URL || "").trim().replace(/\/+$/, "");
  if (/^https?:\/\/[A-Za-z0-9.-]+(?::\d{1,5})?$/.test(fija)) return fija;
  const host = String(req.get("host") || "");
  if (!host || /[\s/\\]/.test(host)) return "";
  return req.protocol + "://" + host;
}

function pesosACentavos(valor) {
  const limpio = String(valor || "").replace(/[^\d]/g, "");
  if (!limpio) return NaN;
  return Number(limpio) * 100;
}

async function armarCheckoutWompi(req, { concepto, centavos, solicitud_id, nombre }) {
  const publicKey = String(process.env.WOMPI_PUBLIC_KEY || "").trim();
  const integrity = String(process.env.WOMPI_INTEGRITY || "").trim();
  const redirectBase = origenPublico(req);
  if (!publicKey || !integrity || !redirectBase) return { listo: false };
  const reference = "darkline-" + Date.now().toString(36) + "-" + crypto.randomBytes(3).toString("hex");
  const currency = "COP";
  await crearPagoPendiente({ referencia: reference, concepto, centavos, solicitud_id, nombre });
  const signature = crypto.createHash("sha256").update(reference + centavos + currency + integrity).digest("hex");
  const params = new URLSearchParams({
    "public-key": publicKey,
    currency,
    "amount-in-cents": String(centavos),
    reference,
    "redirect-url": redirectBase + "/"
  });
  return {
    listo: true,
    referencia: reference,
    centavos,
    concepto,
    url: "https://checkout.wompi.co/p/?" + params.toString() + "&signature:integrity=" + signature
  };
}

app.get("/health", wrap(async (req, res) => {
  res.set("Cache-Control", "no-store");
  if (!dbReady) return res.status(503).json({ estado: "no_disponible" });
  try {
    await getPool().query("SELECT 1");
    return res.json({ estado: "ok" });
  } catch {
    return res.status(503).json({ estado: "no_disponible" });
  }
}));

app.use("/api", (req, res, next) => {
  if (!dbReady) return res.status(503).json({ error: "Base de datos no disponible" });
  res.set("Cache-Control", "no-store");
  next();
});

app.get("/api/deposito", wrap(async (req, res) => {
  const centavos = await leerDepositoCentavos();
  const checkout = await armarCheckoutWompi(req, {
    concepto: "deposito",
    centavos,
    solicitud_id: req.query.solicitud_id,
    nombre: req.query.nombre
  });
  res.json(checkout.listo ? checkout : { listo: false, deposito_centavos: centavos });
}));

app.post("/api/pagos/iniciar", wrap(async (req, res) => {
  const body = req.body || {};
  const concepto = body.concepto === "flash" ? "flash" : "deposito";
  let centavos = await leerDepositoCentavos();
  if (concepto === "flash") {
    centavos = pesosACentavos(body.valor);
    if (!Number.isInteger(centavos) || centavos < 100000 || centavos > 500000000) {
      return res.status(400).json({ error: "valor" });
    }
  }
  const checkout = await armarCheckoutWompi(req, {
    concepto,
    centavos,
    solicitud_id: body.solicitud_id,
    nombre: body.nombre
  });
  if (!checkout.listo) return res.json({ listo: false });
  res.json(checkout);
}));

app.get("/api/pagos", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.json({
    deposito_centavos: await leerDepositoCentavos(),
    pagos: await listarPagos()
  });
}));

app.put("/api/pagos/config", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const pesos = Number(String((req.body || {}).deposito_pesos || "").replace(/[^\d]/g, ""));
  if (!Number.isInteger(pesos) || pesos < 1000 || pesos > 5000000) return res.status(400).json({ error: "pago" });
  const centavos = await guardarDepositoCentavos(pesos * 100);
  res.json({ deposito_centavos: centavos });
}));

function firmaWompi(evento, secreto) {
  const firma = evento && evento.signature;
  if (!firma || !Array.isArray(firma.properties) || typeof firma.checksum !== "string") return false;
  const partes = [];
  for (const ruta of firma.properties) {
    if (typeof ruta !== "string" || !ruta) return false;
    let cursor = evento.data;
    for (const paso of ruta.split(".")) {
      if (!cursor || typeof cursor !== "object" || !Object.prototype.hasOwnProperty.call(cursor, paso)) return false;
      cursor = cursor[paso];
    }
    if (cursor == null || typeof cursor === "object") return false;
    partes.push(String(cursor));
  }
  if (evento.timestamp == null || typeof evento.timestamp === "object") return false;
  const esperado = crypto.createHash("sha256").update(partes.join("") + String(evento.timestamp) + secreto).digest("hex");
  const recibido = firma.checksum.trim().toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(recibido)) return false;
  return crypto.timingSafeEqual(Buffer.from(esperado), Buffer.from(recibido));
}

app.post("/api/pagos/wompi", wrap(async (req, res) => {
  const secreto = String(process.env.WOMPI_EVENTS || "").trim();
  if (!secreto) return res.status(503).json({ error: "pago" });
  const evento = req.body && typeof req.body === "object" ? req.body : {};
  if (!firmaWompi(evento, secreto)) return res.status(401).json({ error: "firma" });
  const transaccion = evento.data && evento.data.transaction;
  if (evento.event !== "transaction.updated" || !transaccion || typeof transaccion !== "object") {
    return res.json({ ok: true });
  }
  const id = String(transaccion.id || "").trim().slice(0, 80);
  const estado = String(transaccion.status || "").trim().slice(0, 40);
  const centavos = Number(transaccion.amount_in_cents);
  if (!id || !estado || !Number.isInteger(centavos) || centavos < 0) return res.json({ ok: true });
  await guardarPagoWompi({
    transaccion: id,
    referencia: String(transaccion.reference || "").trim().slice(0, 80),
    estado,
    centavos,
    moneda: String(transaccion.currency || "").trim().slice(0, 8)
  });
  res.json({ ok: true });
}));

app.get("/api/artistas", wrap(async (req, res) => {
  res.json(await listarArtistas(req.query));
}));

function quitarFotoSubida(foto) {
  if (String(foto || "").startsWith("uploads/")) {
    fs.rmSync(path.join(dirUploads(), path.basename(foto)), { force: true });
  }
}

app.post("/api/artistas", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await crearArtista(req.body || {}, guardarFoto));
}));

app.put("/api/artistas/orden", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const ids = req.body && Array.isArray(req.body.ids) ? req.body.ids : [];
  res.json(await ordenarArtistas(ids));
}));

app.put("/api/artistas/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const resultado = await actualizarArtista(req.params.id, req.body || {}, guardarFoto);
  quitarFotoSubida(resultado.fotoAnterior);
  res.json({ ok: true });
}));

app.delete("/api/artistas/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  quitarFotoSubida(await borrarArtista(req.params.id));
  res.json({ ok: true });
}));

app.get("/api/artistas/:id", wrap(async (req, res) => {
  const artista = await leerArtista(req.params.id, req.query);
  if (!artista) return res.status(404).json({ error: "No encontrado" });
  res.json(artista);
}));

app.get("/api/trabajos", wrap(async (req, res) => {
  res.json(await listarTrabajos(req.query));
}));

function errorEspera() {
  const error = new Error("Espera");
  error.status = 429;
  error.codigo = "espera";
  return error;
}

async function limitarSolicitud(req) {
  const clave = "solicitud:" + (req.ip || "local");
  const previo = await leerIntento(clave, 60 * 60);
  if (previo && previo.n >= 8) throw errorEspera();
  await sumarIntento(clave, 60 * 60);
}

app.post("/api/solicitudes", wrap(async (req, res) => {
  const admin = await leerSesion(req);
  if (!admin) await limitarSolicitud(req);
  try {
    const creada = await crearSolicitud(req.body);
    try {
      await registrarFormularioEvento({
        tipo: "ok",
        canal: req.body && req.body.tipo === "cita" ? "cita" : "asesoria",
        codigo: "guardada",
        detalle: "id=" + creada.id,
        ip: req.ip
      });
    } catch (logErr) {
      console.error("No se pudo registrar el envío de formulario", logErr.message);
    }
    res.status(201).json(creada);
  } catch (err) {
    try {
      await registrarFormularioEvento({
        tipo: "error",
        canal: req.body && req.body.tipo === "cita" ? "cita" : "asesoria",
        codigo: err.codigo || "error",
        detalle: String(err.message || "").slice(0, 200),
        ip: req.ip
      });
    } catch (logErr) {
      console.error("No se pudo registrar el error de formulario", logErr.message);
    }
    throw err;
  }
}));

app.get("/api/respaldo", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const { cuerpo } = await exportarRespaldo();
  const nombre = "darkline-respaldo-" + new Date().toISOString().slice(0, 10) + ".json";
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Content-Disposition", "attachment; filename=\"" + nombre + "\"");
  res.send(JSON.stringify(cuerpo));
}));

app.post("/api/respaldo", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const crudo = req.body && typeof req.body.archivo === "string" ? req.body.archivo : "";
  if (!crudo) {
    const error = new Error("formato");
    error.status = 400;
    error.codigo = "formato";
    throw error;
  }
  let texto = "";
  try {
    texto = Buffer.from(crudo, "base64").toString("utf8");
  } catch (e) {
    const error = new Error("formato");
    error.status = 400;
    error.codigo = "formato";
    throw error;
  }
  const resultado = await restaurarRespaldo(texto);
  res.json(resultado);
}));

app.get("/api/solicitudes", wrap(async (req, res) => {
  if (!await leerSesion(req)) return res.status(401).json({ error: "sesion" });
  res.json(await listarSolicitudes(1000));
}));

async function exigeAdmin(req, res) {
  if (!await leerSesion(req)) {
    res.status(401).json({ error: "sesion" });
    return false;
  }
  return true;
}

app.get("/api/solicitudes/excel", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  let items = await listarSolicitudes(5000);
  const estado = String(req.query.estado || "").trim().toLowerCase();
  const origen = String(req.query.origen || "").trim().toLowerCase();
  if (estado) items = items.filter((item) => String(item.estado || "").toLowerCase() === estado);
  if (origen) items = items.filter((item) => String(item.origen || "").toLowerCase() === origen);
  const archivo = crearExcel(items);
  const nombre = estado === "confirmada" ? "citas-confirmadas.xlsx" : "solicitudes.xlsx";
  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", "attachment; filename=\"" + nombre + "\"");
  res.send(archivo);
}));

app.post("/api/solicitudes/excel", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const crudo = req.body && typeof req.body.archivo === "string" ? req.body.archivo : "";
  const buffer = Buffer.from(crudo, "base64");
  if (!buffer.length) throw falloSolicitud("formato");
  const leido = leerExcel(buffer);
  const guardado = await importarSolicitudes(leido.filas);
  res.json({ agregadas: guardado.agregadas, omitidas: guardado.omitidas, errores: leido.errores });
}));

app.patch("/api/solicitudes/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.json(await actualizarSolicitud(req.params.id, req.body));
}));

app.delete("/api/solicitudes/:id/notas/:notaId", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.json(await borrarNotaSolicitud(req.params.id, req.params.notaId));
}));

app.delete("/api/solicitudes/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  await borrarSolicitud(req.params.id);
  res.json({ ok: true });
}));

function falloSolicitud(codigo) {
  const error = new Error(codigo);
  error.status = 400;
  error.codigo = codigo;
  return error;
}

app.get("/api/sitio", wrap(async (req, res) => {
  res.json(await leerSitio());
}));

app.get("/api/resenas-google", wrap(async (req, res) => {
  res.set("Cache-Control", "public, max-age=300");
  const lang = String(req.query.lang || req.query.idioma || "es").toLowerCase() === "en" ? "en" : "es";
  const query = String(req.query.q || process.env.GOOGLE_MAPS_QUERY || "Darkline Ink Gallery Bogotá");
  res.json(await leerResenasGoogle({ lang, query }));
}));

app.put("/api/horario", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  await guardarHorario(req.body && req.body.dias);
  res.json({ ok: true });
}));

app.post("/api/videos", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await crearVideo(req.body || {}, guardarFoto));
}));

app.put("/api/videos/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const resultado = await actualizarVideo(req.params.id, req.body || {}, guardarFoto);
  quitarFotoSubida(resultado.fotoAnterior);
  res.json({ ok: true, portada: resultado.portada });
}));

app.delete("/api/videos/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  quitarFotoSubida(await borrarVideo(req.params.id));
  res.json({ ok: true });
}));

app.post("/api/viajes", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await crearViaje(req.body || {}));
}));

app.put("/api/viajes/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.json(await actualizarViaje(req.params.id, req.body || {}));
}));

app.delete("/api/viajes/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  await borrarViaje(req.params.id);
  res.json({ ok: true });
}));

app.post("/api/secciones", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await crearSeccion(req.body || {}, guardarFoto));
}));

app.post("/api/secciones/:id/fotos", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await agregarFotoSeccion(req.params.id, req.body || {}, guardarFoto));
}));

app.put("/api/secciones/:id/fotos/:fotoId", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.json(await actualizarFotoSeccion(req.params.id, req.params.fotoId, req.body || {}));
}));

app.delete("/api/secciones/:id/fotos/:fotoId", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  quitarFotoSubida(await borrarFotoSeccion(req.params.id, req.params.fotoId));
  res.json({ ok: true });
}));

app.delete("/api/secciones/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  (await borrarSeccion(req.params.id)).forEach(quitarFotoSubida);
  res.json({ ok: true });
}));

app.put("/api/bloques", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const cuerpo = req.body || {};
  await guardarBloques(cuerpo);
  const bloques = {};
  for (const clave of ["bio", "artistas", "trabajos", "videos", "viajes", "agenda", "estudio", "resenas", "info", "contacto", "pago"]) {
    if (cuerpo[clave] != null) bloques[clave] = cuerpo[clave] !== false;
  }
  res.json({
    ok: true,
    orden: Array.isArray(cuerpo.orden) ? cuerpo.orden : undefined,
    bloques: Object.keys(bloques).length ? bloques : undefined
  });
}));

app.put("/api/textos", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const textos = await guardarTextos(req.body || {});
  res.json({ ok: true, textos });
}));

app.put("/api/hero", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const resultado = await guardarHeroFoto(req.body && req.body.foto, guardarFoto);
  quitarFotoSubida(resultado.fotoAnterior);
  res.json({ ok: true, hero_foto: resultado.foto });
}));

const FOTO_MAX_LADO = 2400;

function fotoInvalida() {
  const error = new Error("foto");
  error.status = 400;
  error.codigo = "foto";
  return error;
}

function recortarPng(buffer) {
  const firma = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (buffer.length < 8 || !buffer.subarray(0, 8).equals(firma)) return null;
  let offset = 8;
  let ancho = 0;
  let alto = 0;
  let vioIhdr = false;
  while (offset + 12 <= buffer.length) {
    const largo = buffer.readUInt32BE(offset);
    const tipo = buffer.toString("ascii", offset + 4, offset + 8);
    if (largo > buffer.length - offset - 12) return null;
    const fin = offset + 12 + largo;
    if (!vioIhdr) {
      if (tipo !== "IHDR" || largo !== 13) return null;
      ancho = buffer.readUInt32BE(offset + 8);
      alto = buffer.readUInt32BE(offset + 12);
      vioIhdr = true;
    }
    if (tipo === "IEND") return { buffer: buffer.subarray(0, fin), ancho, alto };
    offset = fin;
  }
  return null;
}

function recortarJpeg(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let i = 2;
  let ancho = 0;
  let alto = 0;
  while (i + 1 < buffer.length) {
    if (buffer[i] !== 0xff) return null;
    let marker = buffer[i + 1];
    i += 2;
    while (marker === 0xff && i < buffer.length) {
      marker = buffer[i];
      i += 1;
    }
    if (marker === 0xd9) return ancho && alto ? { buffer: buffer.subarray(0, i), ancho, alto } : null;
    if (marker === 0xda) {
      if (i + 2 > buffer.length) return null;
      const encabezado = buffer.readUInt16BE(i);
      if (encabezado < 2 || i + encabezado > buffer.length) return null;
      i += encabezado;
      while (i + 1 < buffer.length) {
        if (buffer[i] === 0xff && buffer[i + 1] === 0xd9) {
          return ancho && alto ? { buffer: buffer.subarray(0, i + 2), ancho, alto } : null;
        }
        i += buffer[i] === 0xff && buffer[i + 1] === 0x00 ? 2 : 1;
      }
      return null;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
    if (i + 2 > buffer.length) return null;
    const largo = buffer.readUInt16BE(i);
    if (largo < 2 || i + largo > buffer.length) return null;
    if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf)) {
      alto = buffer.readUInt16BE(i + 3);
      ancho = buffer.readUInt16BE(i + 5);
    }
    i += largo;
  }
  return null;
}

function recortarWebp(buffer) {
  if (buffer.length < 30 || buffer.toString("ascii", 0, 4) !== "RIFF" || buffer.toString("ascii", 8, 12) !== "WEBP") return null;
  const total = buffer.readUInt32LE(4) + 8;
  if (total > buffer.length || total < 30) return null;
  const tipo = buffer.toString("ascii", 12, 16);
  let ancho = 0;
  let alto = 0;
  if (tipo === "VP8X") {
    ancho = 1 + buffer.readUIntLE(24, 3);
    alto = 1 + buffer.readUIntLE(27, 3);
  } else if (tipo === "VP8 ") {
    if (buffer[23] !== 0x9d || buffer[24] !== 0x01 || buffer[25] !== 0x2a) return null;
    ancho = buffer.readUInt16LE(26) & 0x3fff;
    alto = buffer.readUInt16LE(28) & 0x3fff;
  } else if (tipo === "VP8L") {
    if (buffer[20] !== 0x2f) return null;
    const bits = buffer.readUInt32LE(21);
    ancho = (bits & 0x3fff) + 1;
    alto = ((bits >>> 14) & 0x3fff) + 1;
  } else {
    return null;
  }
  return { buffer: buffer.subarray(0, total), ancho, alto };
}

async function heicAJpeg(buffer) {
  const convert = require("heic-convert");
  const out = await convert({ buffer, format: "JPEG", quality: 0.9 });
  return Buffer.from(out);
}

function esBufferHeic(buffer) {
  if (!buffer || buffer.length < 12) return false;
  if (buffer.toString("ascii", 4, 8) !== "ftyp") return false;
  const marca = buffer.toString("ascii", 8, Math.min(buffer.length, 24)).toLowerCase();
  return /heic|heif|mif1|msf1|hevx|hevc/.test(marca);
}

async function convertirFotoDataUrl(dataUrl) {
  const match = String(dataUrl || "").match(/^data:([^;,]+)?(;base64)?,([A-Za-z0-9+/=\s]+)$/);
  if (!match) throw fotoInvalida();
  const mime = String(match[1] || "").toLowerCase();
  const crudo = Buffer.from(match[3].replace(/\s/g, ""), "base64");
  if (crudo.length < 32 || crudo.length > 6 * 1024 * 1024) throw fotoInvalida();
  const heic = mime.includes("heic") || mime.includes("heif") || esBufferHeic(crudo);
  if (!heic) throw fotoInvalida();
  let jpeg;
  try {
    jpeg = await heicAJpeg(crudo);
  } catch (err) {
    throw fotoInvalida();
  }
  if (!jpeg || jpeg.length < 32 || jpeg.length > 6 * 1024 * 1024) throw fotoInvalida();
  const dims = recortarJpeg(jpeg);
  if (!dims || dims.ancho < 1 || dims.alto < 1 || dims.ancho > FOTO_MAX_LADO || dims.alto > FOTO_MAX_LADO) throw fotoInvalida();
  return "data:image/jpeg;base64," + jpeg.toString("base64");
}

app.post("/api/convertir-foto", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const foto = req.body && req.body.foto;
  const jpeg = await convertirFotoDataUrl(foto);
  res.json({ foto: jpeg });
}));

function guardarFoto(dataUrl) {
  const match = String(dataUrl || "").match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=\s]+)$/);
  if (!match) throw fotoInvalida();
  const crudo = Buffer.from(match[2].replace(/\s/g, ""), "base64");
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const recorte = ext === "jpg" ? recortarJpeg(crudo) : ext === "png" ? recortarPng(crudo) : recortarWebp(crudo);
  if (!recorte || recorte.buffer.length < 32 || recorte.buffer.length > 6 * 1024 * 1024) throw fotoInvalida();
  if (recorte.ancho < 1 || recorte.alto < 1 || recorte.ancho > FOTO_MAX_LADO || recorte.alto > FOTO_MAX_LADO) throw fotoInvalida();
  return guardarImagen(recorte.buffer, ext);
}

app.post("/api/estudio", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await crearEstudioFoto(req.body || {}, guardarFoto));
}));

app.put("/api/estudio/orden", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const ids = req.body && Array.isArray(req.body.ids) ? req.body.ids : [];
  res.json(await ordenarEstudioFotos(ids));
}));

app.put("/api/estudio/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const resultado = await actualizarEstudioFoto(req.params.id, req.body || {}, guardarFoto);
  quitarFotoSubida(resultado.fotoAnterior);
  res.json({ ok: true });
}));

app.delete("/api/estudio/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  quitarFotoSubida(await borrarEstudioFoto(req.params.id));
  res.json({ ok: true });
}));

app.post("/api/trabajos", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  res.status(201).json(await crearTrabajo(req.body || {}, guardarFoto));
}));

app.put("/api/trabajos/orden", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const ids = req.body && Array.isArray(req.body.ids) ? req.body.ids : [];
  res.json(await ordenarTrabajos(ids));
}));

app.put("/api/trabajos/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const resultado = await actualizarTrabajo(req.params.id, req.body || {}, guardarFoto);
  quitarFotoSubida(resultado.fotoAnterior);
  res.json({ ok: true });
}));

app.delete("/api/trabajos/:id", wrap(async (req, res) => {
  if (!await exigeAdmin(req, res)) return;
  const foto = await borrarTrabajo(req.params.id);
  if (foto.startsWith("uploads/")) {
    fs.rmSync(path.join(dirUploads(), path.basename(foto)), { force: true });
  }
  res.json({ ok: true });
}));

function claveSesion(ip, correo) {
  return {
    ip: "sesion-ip:" + String(ip || "local"),
    correo: "sesion-correo:" + String(correo || "").trim().toLowerCase().slice(0, 120)
  };
}

async function limitarSesion(ip, correo) {
  const claves = claveSesion(ip, correo);
  const porIp = await leerIntento(claves.ip, 15 * 60);
  const porCorreo = claves.correo.length > "sesion-correo:".length ? await leerIntento(claves.correo, 15 * 60) : null;
  if ((porIp && porIp.n >= 20) || (porCorreo && porCorreo.n >= 8)) throw errorEspera();
}

app.post("/api/sesion", wrap(async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const correo = typeof body.correo === "string" ? body.correo : "";
  const clave = typeof body.clave === "string" ? body.clave : "";
  const ip = req.ip || "local";
  await limitarSesion(ip, correo);
  const cuenta = await entrarAdministrador(correo, clave);
  if (!cuenta) {
    const claves = claveSesion(ip, correo);
    await sumarIntento(claves.ip, 15 * 60);
    if (claves.correo.length > "sesion-correo:".length) await sumarIntento(claves.correo, 15 * 60);
    return res.status(401).json({ error: "Correo o contraseña incorrectos" });
  }
  const claves = claveSesion(ip, cuenta.correo);
  await limpiarIntento(claves.ip);
  await limpiarIntento(claves.correo);
  res.setHeader("Set-Cookie", cabeceraCookie(await crearSesion(cuenta.correo), MAX_AGE, req));
  res.json({ activa: true, correo: cuenta.correo, nombre: cuenta.nombre });
}));

app.post("/api/sesion/cerrar", wrap(async (req, res) => {
  await borrarSesion(req);
  res.setHeader("Set-Cookie", cabeceraCookie("", 0, req));
  res.json({ activa: false });
}));

async function limitarOlvido(req) {
  const clave = "olvido:" + (req.ip || "local");
  const previo = await leerIntento(clave, 60 * 60);
  if (previo && (previo.n >= 5 || Date.now() - new Date(previo.ultimo).getTime() < 60 * 1000)) throw errorEspera();
  await sumarIntento(clave, 60 * 60);
}

app.post("/api/sesion/olvido", wrap(async (req, res) => {
  if (!correoListo()) {
    return res.status(503).json({ error: "correo" });
  }
  await limitarOlvido(req);
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const correo = typeof body.correo === "string" ? body.correo : "";
  const preparado = await prepararCodigoRecuperacion(correo);
  if (preparado) {
    try {
      await enviarCodigo(preparado.destino, preparado.codigo);
    } catch (err) {
      await limpiarCodigoRecuperacion();
      if (err.status && err.status < 500) {
        return res.status(err.status).json({ error: err.codigo || "correo" });
      }
      console.error(err);
      return res.status(503).json({ error: "correo" });
    }
  }
  res.json({ ok: true });
}));

app.post("/api/sesion/restablecer", wrap(async (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const correo = typeof body.correo === "string" ? body.correo : "";
  const codigo = typeof body.codigo === "string" ? body.codigo : "";
  const nueva = typeof body.nueva === "string" ? body.nueva : "";
  try {
    await restablecerClaveAdministrador(correo, codigo, nueva);
    await invalidarSesiones(correo);
  } catch (err) {
    const status = err.status || 500;
    if (status >= 500) throw err;
    return res.status(status).json({ error: err.codigo || "clave" });
  }
  res.json({ ok: true });
}));

app.post("/api/sesion/clave", wrap(async (req, res) => {
  const sesion = await leerSesion(req);
  if (!sesion) return res.status(401).json({ error: "sesion" });
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const actual = typeof body.actual === "string" ? body.actual : "";
  const nueva = typeof body.nueva === "string" ? body.nueva : "";
  try {
    await cambiarClaveAdministrador(actual, nueva);
    await invalidarSesiones(sesion.correo);
  } catch (err) {
    const status = err.status || 500;
    if (status >= 500) throw err;
    return res.status(status).json({ error: err.codigo || "clave" });
  }
  res.setHeader("Set-Cookie", cabeceraCookie("", 0, req));
  res.json({ ok: true });
}));

app.get("/api/sesion", wrap(async (req, res) => {
  const sesion = await leerSesion(req);
  if (!sesion) return res.json({ activa: false });
  const cuenta = await leerAdministrador();
  if (!cuenta || cuenta.correo.toLowerCase() !== sesion.correo.toLowerCase()) {
    await borrarSesion(req);
    res.setHeader("Set-Cookie", cabeceraCookie("", 0, req));
    return res.json({ activa: false });
  }
  res.json({ activa: true, correo: cuenta.correo, nombre: cuenta.nombre });
}));

app.use("/api", (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
    return res.status(status).json({ error: "Error del servidor" });
  }
  res.status(status).json({ error: err.codigo || err.message });
});

app.use("/api", (req, res) => {
  res.status(404).json({ error: "No encontrado" });
});

app.get("/favicon.ico", (req, res) => {
  res.status(204).end();
});

app.get("/logo.png", (req, res) => {
  res.sendFile(path.join(root, "preview", "logo.png"));
});

app.use("/flag-icons", express.static(path.join(root, "client", "node_modules", "flag-icons"), {
  etag: true,
  maxAge: "1d",
  setHeaders(res) {
    res.setHeader("X-Content-Type-Options", "nosniff");
  }
}));

const cliente = path.join(root, "client", "dist");
if (fs.existsSync(path.join(cliente, "index.html"))) {
  app.use(express.static(cliente, {
    index: false,
    etag: false,
    lastModified: false,
    setHeaders(res) {
      res.setHeader("Cache-Control", "no-store");
    }
  }));
  app.get("/", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.sendFile(path.join(cliente, "index.html"));
  });
}

app.use("/uploads", (req, res, next) => {
  const partes = String(req.path || "").split("/").filter(Boolean);
  if (req.path.includes("..") || partes.length !== 1 || !nombreImagenPublica(partes[0])) {
    return res.status(404).end();
  }
  next();
}, express.static(dirUploads(), {
  etag: true,
  lastModified: true,
  maxAge: "7d",
  setHeaders(res) {
    res.setHeader("Cache-Control", "public, max-age=604800, immutable");
    res.setHeader("Content-Security-Policy", "default-src 'none'");
    res.setHeader("X-Content-Type-Options", "nosniff");
  }
}));

app.use(express.static(path.join(root, "preview", "web"), {
  index: "index.html",
  etag: false,
  lastModified: false,
  setHeaders(res, filePath) {
    if (String(filePath).includes(`${path.sep}uploads${path.sep}`)) {
      res.setHeader("Cache-Control", "public, max-age=604800, immutable");
      res.setHeader("Content-Security-Policy", "default-src 'none'");
      res.setHeader("X-Content-Type-Options", "nosniff");
      return;
    }
    res.setHeader("Cache-Control", "no-store");
  }
}));

function prepararBase() {
  let host = "";
  try {
    host = new URL(String(process.env.DATABASE_URL || "")).hostname.toLowerCase();
  } catch (_) {}
  if (host && !["localhost", "127.0.0.1", "::1"].includes(host)) {
    console.log("Postgres remoto detectado; se omite el intento de iniciar una base local.");
    return null;
  }
  const started = spawnSync(process.execPath, [path.join(root, "scripts", "start-db.js")], {
    stdio: "inherit",
    cwd: root,
  });
  return started.status === 0;
}

async function main() {
  const dbUp = prepararBase();
  try {
    await ensureSchema();
    dbReady = true;
  } catch (err) {
    if (dbUp === false) console.error(FALLO_POSTGRES);
    console.error(err.message);
  }

  const port = Number(process.env.PORT) || 3000;
  const host = "0.0.0.0";
  const server = app.listen(port, host, () => {
    console.log(`Darkline Ink Gallery en http://127.0.0.1:${port}`);
    const lan = Object.values(os.networkInterfaces())
      .flat()
      .filter((n) => n && n.family === "IPv4" && !n.internal)
      .map((n) => n.address);
    for (const ip of lan) console.log(`En la red local: http://${ip}:${port}`);
  });
  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(`El puerto ${port} está ocupado. No se cerró ningún servidor ajeno. Cambia PORT en .env y vuelve a ejecutar pnpm start.`);
    } else {
      console.error(err.message);
    }
    process.exit(1);
  });
}

if (require.main === module) main();
