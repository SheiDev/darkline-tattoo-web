const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { root } = require("./env");

function dirUploads() {
  return path.resolve(root, process.env.UPLOADS_DIR || "preview/web/uploads");
}

function imagenesEnPostgres() {
  return process.env.IMAGE_STORAGE === "postgres";
}

function nombreSubida(ruta) {
  const nombre = String(ruta || "").replace(/^uploads\//, "");
  return /^([a-z0-9][a-z0-9._-]{0,80})\.(jpg|jpeg|png|webp)$/i.test(nombre) && !nombre.includes("..") ? nombre : "";
}

function poolImagenes() {
  return require("./db").getPool();
}

async function guardarArchivoImagen(nombre, buffer, db = poolImagenes()) {
  await db.query(
    "INSERT INTO imagenes_subidas (nombre, contenido) VALUES ($1, $2) ON CONFLICT (nombre) DO UPDATE SET contenido = EXCLUDED.contenido",
    [nombre, buffer]
  );
}

async function leerImagen(ruta) {
  const nombre = nombreSubida(ruta);
  if (!nombre) return null;
  if (imagenesEnPostgres()) {
    const resultado = await poolImagenes().query("SELECT contenido FROM imagenes_subidas WHERE nombre = $1", [nombre]);
    if (resultado.rows[0]) return resultado.rows[0].contenido;
  }
  const archivo = path.join(dirUploads(), nombre);
  return fs.existsSync(archivo) ? fs.readFileSync(archivo) : null;
}

async function guardarImagen(buffer, ext) {
  const nombre = crypto.randomBytes(16).toString("hex") + "." + ext;
  if (imagenesEnPostgres()) {
    await guardarArchivoImagen(nombre, buffer);
  } else {
    const dir = dirUploads();
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, nombre), buffer);
  }
  return "uploads/" + nombre;
}

async function borrarImagen(ruta) {
  const nombre = nombreSubida(ruta);
  if (!nombre) return;
  if (imagenesEnPostgres()) {
    await poolImagenes().query("DELETE FROM imagenes_subidas WHERE nombre = $1", [nombre]);
  } else {
    fs.rmSync(path.join(dirUploads(), nombre), { force: true });
  }
}

module.exports = { dirUploads, imagenesEnPostgres, nombreSubida, guardarArchivoImagen, leerImagen, guardarImagen, borrarImagen };
