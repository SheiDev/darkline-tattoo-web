const fs = require("fs");
const path = require("path");
const { getPool } = require("./db");
const { root } = require("./env");
const { dirUploads, imagenesEnPostgres, leerImagen, guardarArchivoImagen } = require("./archivos");

const VERSION = 1;
const TABLAS = [
  "artistas",
  "trabajos",
  "administrador",
  "solicitudes",
  "solicitud_historial",
  "solicitud_notas",
  "horario",
  "videos",
  "viajes",
  "secciones",
  "seccion_fotos",
  "estudio_fotos",
  "ajustes",
  "pago_wompi",
  "formulario_evento"
];

function dirBackups() {
  const dir = path.join(root, "backups");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

const IDENT = /^[a-z_][a-z0-9_]*$/;
const NOMBRE_IMAGEN = /^[a-z0-9][a-z0-9._-]{0,80}\.(jpe?g|png|webp)$/i;

function tablaConocida(nombre) {
  return TABLAS.includes(nombre) && IDENT.test(nombre);
}

function nombreImagenPublica(nombre) {
  const base = path.basename(String(nombre || ""));
  if (base !== String(nombre || "") || !NOMBRE_IMAGEN.test(base) || base.includes("..")) return "";
  return base;
}

function tipoPorExtension(nombre) {
  const ext = nombre.slice(nombre.lastIndexOf(".") + 1).toLowerCase();
  if (ext === "jpg" || ext === "jpeg") return "jpeg";
  if (ext === "png") return "png";
  if (ext === "webp") return "webp";
  return "";
}

function tipoPorBytes(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 32 || buffer.length > 8 * 1024 * 1024) return "";
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpeg";
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") return "webp";
  return "";
}

function imagenCoincidente(nombre, buffer) {
  const limpio = nombreImagenPublica(nombre);
  if (!limpio) return false;
  const tipo = tipoPorExtension(limpio);
  return Boolean(tipo) && tipo === tipoPorBytes(buffer);
}

function columnasInsertables(permitidas, fila) {
  if (!fila || typeof fila !== "object" || Array.isArray(fila)) return [];
  return Object.keys(fila).filter((col) => permitidas.has(col) && IDENT.test(col));
}

async function leerArchivosReferenciados(filas) {
  const vistos = new Set();
  const archivos = {};
  const uploads = dirUploads();
  for (const tabla of Object.keys(filas)) {
    for (const row of filas[tabla] || []) {
      for (const valor of Object.values(row)) {
        const texto = String(valor || "");
        if (!texto.startsWith("uploads/")) continue;
        const nombre = nombreImagenPublica(path.basename(texto));
        if (!nombre || vistos.has(nombre)) continue;
        vistos.add(nombre);
        const ruta = path.join(uploads, nombre);
        if (!fs.existsSync(ruta)) continue;
        const crudo = fs.readFileSync(ruta);
        if (!imagenCoincidente(nombre, crudo)) continue;
        archivos["uploads/" + nombre] = crudo.toString("base64");
      }
    }
  }
  return archivos;
}

async function exportarRespaldo() {
  const db = getPool();
  const tablas = {};
  for (const nombre of TABLAS) {
    if (!tablaConocida(nombre)) continue;
    try {
      const rows = await db.query(`SELECT * FROM "${nombre}" ORDER BY 1`);
      tablas[nombre] = rows.rows;
    } catch (err) {
      if (err && err.code === "42P01") tablas[nombre] = [];
      else throw err;
    }
  }
  const cuerpo = {
    version: VERSION,
    creado: new Date().toISOString(),
    tablas,
    archivos: await leerArchivosReferenciados(tablas)
  };
  const texto = JSON.stringify(cuerpo);
  const marca = cuerpo.creado.replace(/[:.]/g, "-");
  const archivo = path.join(dirBackups(), "darkline-" + marca + ".json");
  fs.writeFileSync(archivo, texto);
  return { cuerpo, archivo, bytes: Buffer.byteLength(texto) };
}

async function restaurarRespaldo(datos) {
  const cuerpo = typeof datos === "string" ? JSON.parse(datos) : datos;
  if (!cuerpo || cuerpo.version !== VERSION || !cuerpo.tablas || typeof cuerpo.tablas !== "object") {
    const error = new Error("formato");
    error.status = 400;
    error.codigo = "formato";
    throw error;
  }
  const db = getPool();
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query("DELETE FROM solicitud_notas");
    await client.query("DELETE FROM solicitud_historial");
    await client.query("DELETE FROM solicitudes");
    await client.query("DELETE FROM seccion_fotos");
    await client.query("DELETE FROM secciones");
    await client.query("DELETE FROM estudio_fotos");
    await client.query("DELETE FROM trabajos");
    await client.query("DELETE FROM artistas");
    await client.query("DELETE FROM videos");
    await client.query("DELETE FROM viajes");
    await client.query("DELETE FROM horario");
    await client.query("DELETE FROM ajustes");
    await client.query("DELETE FROM pago_wompi");
    await client.query("DELETE FROM sesion_admin");
    try { await client.query("DELETE FROM formulario_evento"); } catch (_) {}
    await client.query("DELETE FROM administrador");

    async function insertar(nombre, filas) {
      if (!tablaConocida(nombre)) {
        const error = new Error("formato");
        error.status = 400;
        error.codigo = "formato";
        throw error;
      }
      const conocidas = await client.query(
        "SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = $1",
        [nombre]
      );
      const permitidas = new Set(conocidas.rows.map((fila) => fila.column_name).filter((col) => IDENT.test(col)));
      const lista = Array.isArray(filas) ? filas : [];
      for (const fila of lista) {
        const cols = columnasInsertables(permitidas, fila);
        if (!cols.length) continue;
        const valores = cols.map((col) => fila[col]);
        const marcas = cols.map((_, i) => "$" + (i + 1));
        const quoted = cols.map((col) => `"${col}"`).join(", ");
        await client.query(
          `INSERT INTO "${nombre}" (${quoted}) VALUES (${marcas.join(", ")})`,
          valores
        );
      }
    }

    await insertar("administrador", cuerpo.tablas.administrador);
    await insertar("artistas", cuerpo.tablas.artistas);
    await insertar("trabajos", cuerpo.tablas.trabajos);
    await insertar("solicitudes", cuerpo.tablas.solicitudes);
    await insertar("solicitud_historial", cuerpo.tablas.solicitud_historial);
    await insertar("solicitud_notas", cuerpo.tablas.solicitud_notas);
    await insertar("horario", cuerpo.tablas.horario);
    await insertar("videos", cuerpo.tablas.videos);
    await insertar("viajes", cuerpo.tablas.viajes);
    await insertar("secciones", cuerpo.tablas.secciones);
    await insertar("seccion_fotos", cuerpo.tablas.seccion_fotos);
    await insertar("estudio_fotos", cuerpo.tablas.estudio_fotos);
    await insertar("ajustes", cuerpo.tablas.ajustes);
    await insertar("pago_wompi", cuerpo.tablas.pago_wompi);
    try { await insertar("formulario_evento", cuerpo.tablas.formulario_evento); } catch (_) {}

    for (const secuencia of [
      "artistas_id_seq", "trabajos_id_seq", "solicitudes_id_seq",
      "solicitud_historial_id_seq", "solicitud_notas_id_seq",
      "videos_id_seq", "viajes_id_seq", "secciones_id_seq",
      "seccion_fotos_id_seq", "estudio_fotos_id_seq", "formulario_evento_id_seq"
    ]) {
      const tabla = secuencia.replace(/_id_seq$/, "");
      if (!tablaConocida(tabla)) continue;
      try {
        await client.query(
          `SELECT setval($1::regclass, COALESCE((SELECT MAX(id) FROM "${tabla}"), 1), true)`,
          [secuencia]
        );
      } catch (_) {}
    }

    if (imagenesEnPostgres()) {
      const archivos = cuerpo.archivos && typeof cuerpo.archivos === "object" ? cuerpo.archivos : {};
      for (const [clave, b64] of Object.entries(archivos)) {
        const nombre = nombreImagenPublica(clave.startsWith("uploads/") ? clave.slice(8) : "");
        if (!nombre) continue;
        const crudo = Buffer.from(String(b64 || ""), "base64");
        if (!imagenCoincidente(nombre, crudo)) continue;
        await guardarArchivoImagen(nombre, crudo, client);
      }
    }
    await client.query("COMMIT");
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch (_) {}
    throw error;
  } finally {
    client.release();
  }

  const uploads = dirUploads();
  fs.mkdirSync(uploads, { recursive: true });
  const archivos = cuerpo.archivos && typeof cuerpo.archivos === "object" ? cuerpo.archivos : {};
  let restaurados = 0;
  for (const [clave, b64] of Object.entries(archivos)) {
    const nombre = nombreImagenPublica(clave.startsWith("uploads/") ? clave.slice("uploads/".length) : "");
    if (!nombre) continue;
    const crudo = Buffer.from(String(b64 || ""), "base64");
    if (!imagenCoincidente(nombre, crudo)) continue;
    fs.writeFileSync(path.join(uploads, nombre), crudo);
    restaurados += 1;
  }
  return { ok: true, archivos: restaurados };
}

module.exports = {
  exportarRespaldo,
  restaurarRespaldo,
  VERSION,
  nombreImagenPublica,
  imagenCoincidente,
  columnasInsertables,
  tablaConocida
};
