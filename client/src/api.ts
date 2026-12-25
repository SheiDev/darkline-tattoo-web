import type { Idioma } from "./tipos";

const TIPOS_FOTO = ["image/jpeg", "image/png", "image/webp"];
export const ACCEPT_FOTO = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";

export function campo(item: object | null | undefined, base: string, idioma: Idioma) {
  if (!item) return "";
  const fila = item as Record<string, unknown>;
  const propio = fila[base + "_" + idioma];
  if (propio != null && String(propio).trim()) return String(propio);
  const otro = fila[base + "_" + (idioma === "en" ? "es" : "en")];
  return otro == null ? "" : String(otro);
}

export async function leerJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" }, credentials: "same-origin" });
    if (!res.ok) return null;
    return await res.json() as T;
  } catch {
    return null;
  }
}

export function enviar(url: string, method: string, cuerpo: unknown) {
  return fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify(cuerpo)
  });
}

function esHeic(archivo: File | undefined) {
  if (!archivo) return false;
  const tipo = String(archivo.type || "").toLowerCase();
  const nombre = String(archivo.name || "").toLowerCase();
  return tipo.includes("heic") || tipo.includes("heif") || nombre.endsWith(".heic") || nombre.endsWith(".heif");
}

export function archivoValido(archivo: File | undefined) {
  if (!archivo || archivo.size > 6 * 1024 * 1024) return false;
  if (esHeic(archivo)) return false;
  const tipo = String(archivo.type || "").toLowerCase();
  const nombre = String(archivo.name || "").toLowerCase();
  if (/\.(jpe?g|png|webp)$/.test(nombre)) return true;
  return TIPOS_FOTO.includes(tipo);
}

export async function prepararFotoParaRecorte(archivo: File): Promise<string> {
  if (!archivoValido(archivo)) throw new Error("foto");
  return URL.createObjectURL(archivo);
}

export function diaIso(valor: string | null | undefined) {
  return String(valor || "").slice(0, 10);
}

export function reglasClave(actual: string, nueva: string, nueva2: string) {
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

export function rangoViaje(inicio: string, fin: string | null, idioma: Idioma) {
  const partes = (iso: string) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  };
  const desde = partes(inicio);
  if (!desde) return "";
  const locale = idioma === "en" ? "en-US" : "es-CO";
  const larga: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" };
  const hasta = fin ? partes(fin) : null;
  if (!hasta || fin === inicio) return desde.toLocaleDateString(locale, larga);
  const mismoAnio = inicio.slice(0, 4) === String(fin).slice(0, 4);
  const textoDesde = desde.toLocaleDateString(locale, mismoAnio ? { day: "numeric", month: "long" } : larga);
  return textoDesde + (idioma === "en" ? " to " : " a ") + hasta.toLocaleDateString(locale, larga);
}
