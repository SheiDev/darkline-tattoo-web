export function enlaceWhatsApp(numero: string, mensaje = ""): string | undefined {
  const digitos = String(numero || "").replace(/\D/g, "");
  if (!digitos) return undefined;
  return `https://wa.me/${digitos}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;
}
