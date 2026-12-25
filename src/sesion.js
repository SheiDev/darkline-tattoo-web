const crypto = require("crypto");
const {
  guardarSesion,
  leerSesionGuardada,
  borrarSesionGuardada,
  borrarSesionesCorreo,
} = require("./db");

const NOMBRE = "darkline_sesion";
const MAX_AGE = 60 * 60 * 12;

function leerCookie(req, nombre) {
  const header = req.headers.cookie;
  if (!header) return "";
  for (const parte of header.split(";")) {
    const idx = parte.indexOf("=");
    if (idx < 0) continue;
    if (parte.slice(0, idx).trim() !== nombre) continue;
    try {
      return decodeURIComponent(parte.slice(idx + 1).trim());
    } catch (err) {
      return "";
    }
  }
  return "";
}

function cookieSegura(req) {
  if (!req) return false;
  if (req.secure) return true;
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  return proto === "https";
}

function cabeceraCookie(token, maxAge, req) {
  const partes = [
    `${NOMBRE}=${encodeURIComponent(token)}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${maxAge}`,
  ];
  if (cookieSegura(req)) partes.push("Secure");
  return partes.join("; ");
}

function hashToken(token) {
  return crypto.createHash("sha256").update(String(token)).digest("hex");
}

async function crearSesion(correo) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expira = new Date(Date.now() + MAX_AGE * 1000);
  await guardarSesion(hashToken(token), correo, expira);
  return token;
}

async function leerSesion(req) {
  const token = leerCookie(req, NOMBRE);
  if (!token) return null;
  const sesion = await leerSesionGuardada(hashToken(token));
  if (!sesion) return null;
  return { correo: sesion.correo };
}

async function borrarSesion(req) {
  const token = leerCookie(req, NOMBRE);
  if (token) await borrarSesionGuardada(hashToken(token));
}

async function invalidarSesiones(correo) {
  await borrarSesionesCorreo(correo);
}

module.exports = { NOMBRE, MAX_AGE, cabeceraCookie, crearSesion, leerSesion, borrarSesion, invalidarSesiones };
