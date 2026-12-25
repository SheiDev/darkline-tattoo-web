const fs = require("fs");
const path = require("path");
const { root } = require("./env");

const CACHE_MS = 24 * 60 * 60 * 1000;
const CACHE_DIR = path.join(root, ".cache");
const CACHE_FILE = path.join(CACHE_DIR, "resenas-google.json");

/** @type {Map<string, { expira: number, payload: object }>} */
const memoria = new Map();

const MAPS_CORTO = "https://maps.app.goo.gl/rhFuYfwMpdTk4qgo8";

function mapsBusquedaUrl(query) {
  const q = String(query || "").trim();
  if (!q || /darkline/i.test(q)) return MAPS_CORTO;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}

function urlEscribirResena(placeId, mapsUrl) {
  const id = String(placeId || "").trim();
  if (id) return "https://search.google.com/local/writereview?placeid=" + encodeURIComponent(id);
  return mapsUrl || MAPS_CORTO;
}

function configListo() {
  const key = String(process.env.GOOGLE_PLACES_API_KEY || "").trim();
  const placeId = String(process.env.GOOGLE_PLACE_ID || "").trim();
  return { key, placeId, listo: Boolean(key && placeId) };
}

function leerArchivoCache() {
  try {
    if (!fs.existsSync(CACHE_FILE)) return null;
    return JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));
  } catch {
    return null;
  }
}

function escribirArchivoCache(todo) {
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(todo), "utf8");
  } catch {
    /* cache en disco es opcional */
  }
}

function cacheGet(lang) {
  const ahora = Date.now();
  const enMemoria = memoria.get(lang);
  if (enMemoria && enMemoria.expira > ahora) return enMemoria.payload;

  const archivo = leerArchivoCache();
  if (archivo && archivo[lang] && archivo[lang].expira > ahora) {
    memoria.set(lang, archivo[lang]);
    return archivo[lang].payload;
  }
  return null;
}

function cacheSet(lang, payload) {
  const entrada = { expira: Date.now() + CACHE_MS, payload };
  memoria.set(lang, entrada);
  const archivo = leerArchivoCache() || {};
  archivo[lang] = entrada;
  escribirArchivoCache(archivo);
}

function estrellasTexto(n) {
  const v = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
  return "★★★★★".slice(0, v) + "☆☆☆☆☆".slice(0, 5 - v);
}

function normalizarResena(item) {
  if (!item || typeof item !== "object") return null;
  const autorAttr = item.authorAttribution || {};
  const autor = String(autorAttr.displayName || "").trim();
  const texto = String(
    (item.text && item.text.text) ||
      (item.originalText && item.originalText.text) ||
      ""
  ).trim();
  if (!autor && !texto) return null;
  const rating = Number(item.rating) || 0;
  return {
    autor: autor || "Google",
    foto: String(autorAttr.photoUri || "").trim(),
    inicial: (autor || "G").charAt(0).toUpperCase(),
    estrellas: rating,
    estrellasTexto: estrellasTexto(rating),
    texto,
    cuando: String(item.relativePublishTimeDescription || "").trim(),
    url: String(autorAttr.uri || item.googleMapsUri || "").trim(),
  };
}

async function pedirPlaces(placeId, key, lang) {
  const languageCode = lang === "en" ? "en" : "es";
  const url = "https://places.googleapis.com/v1/places/" + encodeURIComponent(placeId) +
    "?languageCode=" + encodeURIComponent(languageCode);
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
      Accept: "application/json",
    },
  });
  const cuerpo = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = (cuerpo && cuerpo.error && cuerpo.error.message) || ("HTTP " + res.status);
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return cuerpo;
}

function payloadDesdePlaces(data, mapsUrlFallback, placeId) {
  const nombre =
    (data.displayName && data.displayName.text) ||
    "DARKLINE Tattoo Studio";
  const mapsUrl = String(data.googleMapsUri || "").trim() || mapsUrlFallback;
  const resenas = Array.isArray(data.reviews)
    ? data.reviews.map(normalizarResena).filter(Boolean)
    : [];
  return {
    listo: true,
    nombre,
    rating: Number(data.rating) || null,
    total: Number(data.userRatingCount) || resenas.length,
    mapsUrl,
    escribirUrl: urlEscribirResena(placeId, mapsUrl),
    resenas,
    atribucion: "Google",
  };
}

async function leerResenasGoogle(opts) {
  const lang = opts && opts.lang === "en" ? "en" : "es";
  const query = (opts && opts.query) || "Darkline Ink Gallery Bogotá";
  const mapsUrl = mapsBusquedaUrl(query);
  const { key, placeId, listo } = configListo();

  if (!listo) {
    return {
      listo: false,
      razon: "sin_config",
      nombre: "DARKLINE Tattoo Studio",
      mapsUrl,
      escribirUrl: urlEscribirResena("", mapsUrl),
      resenas: [],
      atribucion: "Google",
    };
  }

  const cached = cacheGet(lang);
  if (cached) return cached;

  try {
    const data = await pedirPlaces(placeId, key, lang);
    const payload = payloadDesdePlaces(data, mapsUrl, placeId);
    cacheSet(lang, payload);
    return payload;
  } catch (err) {
    return {
      listo: false,
      razon: "error_api",
      nombre: "DARKLINE Tattoo Studio",
      mapsUrl,
      escribirUrl: urlEscribirResena(placeId, mapsUrl),
      resenas: [],
      atribucion: "Google",
      detalle: String(err && err.message ? err.message : err),
    };
  }
}

module.exports = {
  leerResenasGoogle,
  mapsBusquedaUrl,
  configListo,
  CACHE_MS,
};
