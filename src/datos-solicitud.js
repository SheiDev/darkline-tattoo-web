function textoSolicitud(value, max) {
  const limpio = String(value || "").replace(/\s+/g, " ").trim();
  if (limpio.length > max) {
    const error = new Error("largo");
    error.status = 400;
    error.codigo = "largo";
    throw error;
  }
  return limpio;
}

function diaTentativo(valor) {
  const texto = String(valor || "").trim();
  if (!texto) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    const error = new Error("fecha");
    error.status = 400;
    error.codigo = "fecha";
    throw error;
  }
  const [anio, mes, dia] = texto.split("-").map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  if (fecha.getUTCFullYear() !== anio || fecha.getUTCMonth() !== mes - 1 || fecha.getUTCDate() !== dia) {
    const error = new Error("fecha");
    error.status = 400;
    error.codigo = "fecha";
    throw error;
  }
  return texto;
}

function horaTentativa(valor) {
  const texto = String(valor || "").trim();
  if (!texto) return "";
  const partes = /^(\d{2}):(\d{2})(?::\d{2})?$/.exec(texto);
  const hora = partes ? Number(partes[1]) : 99;
  const minuto = partes ? Number(partes[2]) : 99;
  if (!partes || hora > 23 || minuto > 59) {
    const error = new Error("fecha");
    error.status = 400;
    error.codigo = "fecha";
    throw error;
  }
  return partes[1] + ":" + partes[2];
}

module.exports = { textoSolicitud, diaTentativo, horaTentativa };
