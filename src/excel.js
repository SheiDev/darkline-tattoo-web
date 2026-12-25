const zlib = require("zlib");

const COLUMNAS = ["Tipo", "Recibida", "Nombre", "Teléfono", "Artista", "Tinta", "Tamaño", "Ubicación", "Fecha tentativa", "Hora tentativa", "Descripción", "Estado"];

const CAMPOS = {
  tipo: "tipo",
  type: "tipo",
  recibida: "recibida",
  fecha: "recibida",
  received: "recibida",
  creada: "recibida",
  nombre: "nombre",
  name: "nombre",
  telefono: "telefono",
  phone: "telefono",
  tel: "telefono",
  artista: "artista",
  artist: "artista",
  tinta: "tinta",
  ink: "tinta",
  tamano: "tamano",
  size: "tamano",
  ubicacion: "zona",
  zona: "zona",
  placement: "zona",
  "fecha en mente": "cuando",
  "date in mind": "cuando",
  "fecha tentativa": "cuando",
  "tentative date": "cuando",
  cuando: "cuando",
  "hora tentativa": "hora",
  "tentative time": "hora",
  hora: "hora",
  descripcion: "idea",
  description: "idea",
  idea: "idea",
  estado: "estado",
  status: "estado",
  state: "estado"
};

const ESTADO_EXCEL = {
  nueva: "Nueva",
  contactado: "Contactado",
  coordinacion: "En coordinación",
  deposito: "Pendiente de depósito",
  confirmada: "Confirmada",
  realizada: "Realizada",
  no_concretada: "No concretada"
};

const ESTADOS_EXCEL = {
  nueva: "nueva",
  new: "nueva",
  contactado: "contactado",
  contacted: "contactado",
  coordinacion: "coordinacion",
  "en coordinacion": "coordinacion",
  coordinating: "coordinacion",
  deposito: "deposito",
  "pendiente de deposito": "deposito",
  "deposit pending": "deposito",
  confirmada: "confirmada",
  confirmed: "confirmada",
  realizada: "realizada",
  done: "realizada",
  "no concretada": "no_concretada",
  no_concretada: "no_concretada",
  "did not go ahead": "no_concretada"
};

const TIPOS = { cita: "cita", appointment: "cita", asesoria: "asesoria", consult: "asesoria" };
const ARTISTAS = {
  rafael: "rafael",
  dariz: "dariz",
  "dariz ink": "dariz",
  sin: "sin",
  "sin preferencia": "sin",
  "no preference": "sin"
};
const TINTAS = { negro: "negro", black: "negro", color: "color" };

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function fallo(codigo) {
  const error = new Error(codigo);
  error.status = 400;
  error.codigo = codigo;
  return error;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function zipStore(archivos) {
  const ahora = new Date();
  const hora = ((ahora.getHours() << 11) | (ahora.getMinutes() << 5) | (ahora.getSeconds() >> 1)) & 0xffff;
  const dia = (((ahora.getFullYear() - 1980) << 9) | ((ahora.getMonth() + 1) << 5) | ahora.getDate()) & 0xffff;
  const locales = [];
  const centrales = [];
  let offset = 0;
  archivos.forEach(([nombre, datos]) => {
    const name = Buffer.from(nombre);
    const crc = crc32(datos);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(hora, 10);
    local.writeUInt16LE(dia, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(datos.length, 18);
    local.writeUInt32LE(datos.length, 22);
    local.writeUInt16LE(name.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(hora, 12);
    central.writeUInt16LE(dia, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(datos.length, 20);
    central.writeUInt32LE(datos.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    locales.push(local, name, datos);
    centrales.push(central, name);
    offset += 30 + name.length + datos.length;
  });
  const central = Buffer.concat(centrales);
  const fin = Buffer.alloc(22);
  fin.writeUInt32LE(0x06054b50, 0);
  fin.writeUInt16LE(archivos.length, 8);
  fin.writeUInt16LE(archivos.length, 10);
  fin.writeUInt32LE(central.length, 12);
  fin.writeUInt32LE(offset, 16);
  return Buffer.concat([...locales, central, fin]);
}

function xml(valor) {
  return String(valor ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function xmlTexto(valor) {
  return String(valor || "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function clave(valor) {
  return String(valor || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function campo(valor, max) {
  const limpio = String(valor || "").replace(/\s+/g, " ").trim();
  if (!limpio || limpio.length > max) return "";
  return limpio;
}

function fechaBogota(iso) {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return "";
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(fecha);
  const dato = {};
  partes.forEach((parte) => {
    if (parte.type !== "literal") dato[parte.type] = parte.value;
  });
  return `${dato.year}-${dato.month}-${dato.day} ${dato.hour}:${dato.minute}`;
}

function fechaExcel(valor) {
  const texto = String(valor || "").trim();
  if (!texto) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(texto);
  if (iso) return new Date(`${iso[1]}-${iso[2]}-${iso[3]}T${iso[4] || "12"}:${iso[5] || "00"}:00-05:00`);
  const latina = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\D+(\d{1,2}):(\d{2}))?/.exec(texto);
  if (latina) {
    let horaNum = Number(latina[4] || 12);
    if (/p\.\s*m\.|pm/i.test(texto) && horaNum < 12) horaNum += 12;
    if (/a\.\s*m\.|am/i.test(texto) && horaNum === 12) horaNum = 0;
    const hora = String(horaNum).padStart(2, "0");
    const minuto = latina[5] || "00";
    return new Date(`${latina[3]}-${latina[2].padStart(2, "0")}-${latina[1].padStart(2, "0")}T${hora}:${minuto}:00-05:00`);
  }
  if (/^\d+(\.\d+)?$/.test(texto)) {
    const serial = Number(texto);
    if (serial > 20000 && serial < 80000) {
      const marca = new Date(Date.UTC(1899, 11, 30) + Math.round(serial * 86400000));
      const mes = String(marca.getUTCMonth() + 1).padStart(2, "0");
      const dia = String(marca.getUTCDate()).padStart(2, "0");
      const hora = String(marca.getUTCHours()).padStart(2, "0");
      const minuto = String(marca.getUTCMinutes()).padStart(2, "0");
      return new Date(`${marca.getUTCFullYear()}-${mes}-${dia}T${hora}:${minuto}:00-05:00`);
    }
  }
  return null;
}

function columna(indice) {
  let n = indice + 1;
  let letras = "";
  while (n > 0) {
    const resto = (n - 1) % 26;
    letras = String.fromCharCode(65 + resto) + letras;
    n = Math.floor((n - 1) / 26);
  }
  return letras;
}

function indiceColumna(letras) {
  let n = 0;
  for (const ch of letras) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

function hoja(items) {
  const filas = [COLUMNAS, ...items.map((item) => [
    item.tipo === "asesoria" ? "Asesoría" : "Cita",
    fechaBogota(item.creada),
    item.nombre,
    item.telefono,
    { rafael: "Rafael", dariz: "Dariz Ink", sin: "Sin preferencia" }[item.artista] || item.artista,
    { negro: "Negro", color: "Color" }[item.tinta] || item.tinta,
    item.tamano,
    item.zona,
    item.cuando,
    item.hora || "",
    item.idea,
    ESTADO_EXCEL[item.estado] || "Nueva"
  ])];
  const rows = filas.map((fila, y) => {
    const celdas = fila.map((valor, x) => `<c r="${columna(x)}${y + 1}" t="inlineStr"><is><t>${xml(valor)}</t></is></c>`).join("");
    return `<row r="${y + 1}">${celdas}</row>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${rows}</sheetData></worksheet>`;
}

function crearExcel(items) {
  const archivos = [
    ["[Content_Types].xml", Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`)],
    ["_rels/.rels", Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`)],
    ["xl/workbook.xml", Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="Solicitudes" sheetId="1" r:id="rId1"/></sheets></workbook>`)],
    ["xl/_rels/workbook.xml.rels", Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>`)],
    ["xl/worksheets/sheet1.xml", Buffer.from(hoja(items))]
  ];
  return zipStore(archivos);
}

function unzip(buffer) {
  const firma = buffer.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (firma < 0) throw fallo("formato");
  const cantidad = buffer.readUInt16LE(firma + 10);
  let pos = buffer.readUInt32LE(firma + 16);
  const archivos = {};
  for (let n = 0; n < cantidad; n += 1) {
    if (pos + 46 > buffer.length || buffer.readUInt32LE(pos) !== 0x02014b50) break;
    const metodo = buffer.readUInt16LE(pos + 10);
    const tamano = buffer.readUInt32LE(pos + 20);
    const nombreLen = buffer.readUInt16LE(pos + 28);
    const extraLen = buffer.readUInt16LE(pos + 30);
    const comentarioLen = buffer.readUInt16LE(pos + 32);
    const local = buffer.readUInt32LE(pos + 42);
    const nombre = buffer.slice(pos + 46, pos + 46 + nombreLen).toString("utf8").replace(/\\/g, "/");
    const extraLocal = buffer.readUInt16LE(local + 28);
    const nombreLocal = buffer.readUInt16LE(local + 26);
    const inicio = local + 30 + nombreLocal + extraLocal;
    const comprimido = buffer.slice(inicio, inicio + tamano);
    if (metodo === 8) archivos[nombre] = zlib.inflateRawSync(comprimido);
    else if (metodo === 0) archivos[nombre] = comprimido;
    else throw fallo("formato");
    pos += 46 + nombreLen + extraLen + comentarioLen;
  }
  return archivos;
}

function leerZip(nombre, archivos) {
  const claveNombre = Object.keys(archivos).find((item) => item.toLowerCase() === nombre.toLowerCase());
  return claveNombre ? archivos[claveNombre].toString("utf8") : "";
}

function textosCompartidos(xmlHoja) {
  if (!xmlHoja) return [];
  return xmlHoja.split(/<si\b[^>]*>/).slice(1).map((bloque) => {
    const trozo = bloque.split("</si>")[0];
    return [...trozo.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((item) => xmlTexto(item[1])).join("");
  });
}

function filasXlsx(xmlHoja, compartidos) {
  return xmlHoja.split(/<row\b[^>]*>/).slice(1).map((bloque) => {
    const fila = [];
    const trozo = bloque.split("</row>")[0];
    for (const celda of trozo.matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = celda[1] || "";
      const ref = /r="([A-Z]+)/.exec(attrs);
      if (!ref) continue;
      const tipo = /t="([^"]+)"/.exec(attrs);
      const interior = celda[2] || "";
      let valor = "";
      if (tipo && tipo[1] === "inlineStr") {
        valor = [...interior.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((item) => xmlTexto(item[1])).join("");
      } else if (tipo && tipo[1] === "s") {
        const indice = /<v>([\s\S]*?)<\/v>/.exec(interior);
        valor = compartidos[Number(indice && indice[1])] || "";
      } else {
        const dato = /<v>([\s\S]*?)<\/v>/.exec(interior);
        valor = dato ? xmlTexto(dato[1]) : "";
      }
      fila[indiceColumna(ref[1])] = valor;
    }
    return fila;
  });
}

function filasXml(xmlHoja) {
  return xmlHoja.split(/<Row\b[^>]*>/i).slice(1).map((bloque) => {
    const fila = [];
    let col = 0;
    const trozo = bloque.split(/<\/Row>/i)[0];
    for (const celda of trozo.matchAll(/<Cell\b([^>]*)(?:\/>|>([\s\S]*?)<\/Cell>)/gi)) {
      const indice = /ss:Index="(\d+)"/i.exec(celda[1] || "");
      if (indice) col = Number(indice[1]) - 1;
      const dato = /<Data\b[^>]*>([\s\S]*?)<\/Data>/i.exec(celda[2] || "");
      fila[col] = dato ? xmlTexto(dato[1]) : "";
      col += 1;
    }
    return fila;
  });
}

function parseCsv(texto) {
  const limpio = texto.replace(/^\uFEFF/, "");
  const primera = limpio.split(/\r?\n/, 1)[0] || "";
  const sep = primera.includes(";") ? ";" : ",";
  const filas = [];
  let fila = [];
  let celda = "";
  let comillas = false;
  for (let i = 0; i < limpio.length; i += 1) {
    const ch = limpio[i];
    if (comillas) {
      if (ch === "\"" && limpio[i + 1] === "\"") {
        celda += "\"";
        i += 1;
      } else if (ch === "\"") comillas = false;
      else celda += ch;
    } else if (ch === "\"") comillas = true;
    else if (ch === sep) {
      fila.push(celda);
      celda = "";
    } else if (ch === "\n") {
      fila.push(celda);
      filas.push(fila);
      fila = [];
      celda = "";
    } else if (ch !== "\r") celda += ch;
  }
  if (celda || fila.length) {
    fila.push(celda);
    filas.push(fila);
  }
  return filas;
}

function diaTentativoExcel(valor) {
  const texto = String(valor || "").trim();
  if (!texto || !/^[\d/.\- T:apm.]+$/i.test(texto)) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) return texto;
  const fecha = fechaExcel(texto);
  if (!fecha || Number.isNaN(fecha.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit" }).format(fecha);
}

function estadoExcel(valor) {
  const texto = clave(valor);
  if (!texto) return "nueva";
  return ESTADOS_EXCEL[texto] || "nueva";
}

function horaTentativaExcel(valor) {
  const partes = /^(\d{1,2}):(\d{2})/.exec(String(valor || "").trim());
  if (!partes) return "";
  const hora = Number(partes[1]);
  const minuto = Number(partes[2]);
  if (hora > 23 || minuto > 59) return "";
  return String(hora).padStart(2, "0") + ":" + partes[2];
}

function objetos(filas) {
  const encabezado = (filas[0] || []).map((item) => CAMPOS[clave(item)] || "");
  if (!encabezado.includes("nombre") || !encabezado.includes("telefono")) throw fallo("formato");
  const salida = { filas: [], errores: 0 };
  filas.slice(1, 5001).forEach((fila) => {
    if (!fila.some((item) => String(item || "").trim())) return;
    const cruda = {};
    encabezado.forEach((campoNombre, indice) => {
      if (campoNombre) cruda[campoNombre] = fila[indice] || "";
    });
    const tipo = TIPOS[clave(cruda.tipo)] || "";
    const artistaCrudo = String(cruda.artista || "").trim().toLowerCase();
    const artista = ARTISTAS[clave(cruda.artista)] || (/^[a-z0-9-]{1,45}$/.test(artistaCrudo) ? artistaCrudo : "");
    const tinta = TINTAS[clave(cruda.tinta)] || "";
    const nombre = campo(cruda.nombre, 120);
    const telefono = campo(cruda.telefono, 40);
    const tamano = campo(cruda.tamano, 80);
    const zona = campo(cruda.zona, 80);
    const idea = campo(cruda.idea, 2000);
    const dia = diaTentativoExcel(cruda.cuando);
    const cuando = dia || String(cruda.cuando || "").replace(/\s+/g, " ").trim().slice(0, 120);
    const hora = horaTentativaExcel(cruda.hora);
    const estado = estadoExcel(cruda.estado);
    const recibida = fechaExcel(cruda.recibida);
    if (!tipo || !artista || !tinta || !nombre || !telefono || !tamano || !zona || !idea || (tipo === "cita" && !cuando) || (hora && !cuando) || (cruda.cuando && String(cruda.cuando).trim().length > 120)) {
      salida.errores += 1;
      return;
    }
    salida.filas.push({ tipo, artista, nombre, telefono, tinta, tamano, zona, idea, cuando, hora, estado, creada: recibida });
  });
  return salida;
}

function aTexto(buffer) {
  if (buffer.length >= 2 && buffer[0] === 0xff && buffer[1] === 0xfe) return buffer.toString("utf16le");
  return buffer.toString("utf8");
}

function leerExcel(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) throw fallo("formato");
  if (buffer[0] === 0x50 && buffer[1] === 0x4b) {
    const archivos = unzip(buffer);
    const hojaXml = Object.keys(archivos)
      .filter((nombre) => /^xl\/worksheets\/sheet/i.test(nombre))
      .sort()
      .map((nombre) => archivos[nombre].toString("utf8"))[0];
    if (!hojaXml) throw fallo("formato");
    const compartidos = textosCompartidos(leerZip("xl/sharedStrings.xml", archivos));
    return objetos(filasXlsx(hojaXml, compartidos));
  }
  const texto = aTexto(buffer);
  if (/<Workbook\b/i.test(texto) || /schemas-microsoft-com:office:spreadsheet/i.test(texto)) return objetos(filasXml(texto));
  return objetos(parseCsv(texto));
}

module.exports = { crearExcel, leerExcel };
