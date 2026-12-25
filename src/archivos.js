const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const { root } = require("./env");

function dirUploads() {
  return path.resolve(root, process.env.UPLOADS_DIR || "preview/web/uploads");
}

function guardarImagen(buffer, ext) {
  const nombre = crypto.randomBytes(16).toString("hex") + "." + ext;
  const dir = dirUploads();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, nombre), buffer);
  return "uploads/" + nombre;
}

module.exports = { dirUploads, guardarImagen };
