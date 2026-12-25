const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const { Pool } = require("pg");
const { root } = require("./env");
const { dirUploads } = require("./archivos");

let pool;

function getPool() {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 5000,
    });
    pool.on("error", (err) => {
      console.error("Postgres cerró una conexión:", err.message);
    });
  }
  return pool;
}

function mapArtista(row) {
  return {
    id: row.id,
    slug: row.slug,
    nombre: row.nombre,
    estilo_es: row.estilo_es,
    estilo_en: row.estilo_en,
    bio_es: row.bio_es,
    bio_en: row.bio_en,
    foto: row.foto,
    orden: row.orden,
  };
}

function mapTrabajo(row) {
  return {
    id: row.id,
    artista_id: row.artista_id,
    titulo_es: row.titulo_es,
    titulo_en: row.titulo_en,
    detalle_es: row.detalle_es,
    detalle_en: row.detalle_en,
    simbolo: row.simbolo,
    foto: row.foto || "",
    artista_nombre: row.artista_nombre || "",
    artista_slug: row.artista_slug || "",
    reciente: row.reciente,
    curado: row.curado,
    orden: row.orden,
  };
}

function paging(query) {
  let page = Number.parseInt(query.page, 10);
  let limit = Number.parseInt(query.limit, 10);
  if (!Number.isInteger(page) || page < 1) page = 1;
  if (!Number.isInteger(limit) || limit < 1) limit = 12;
  if (limit > 50) limit = 50;
  return { page, limit, offset: (page - 1) * limit };
}

function nombreAdministrador() {
  const nombre = String(process.env.ADMIN_NAME || "Rafael").trim();
  return nombre || "Rafael";
}

async function ensureAdministrador(db) {
  const correo = String(process.env.ADMIN_EMAIL || "").trim();
  const clave = String(process.env.ADMIN_PASSWORD || "");
  const nombre = nombreAdministrador();
  const count = await db.query("SELECT COUNT(*)::int AS n FROM administrador");
  if (count.rows[0].n === 0) {
    if (!correo || !clave) {
      throw new Error("Faltan ADMIN_EMAIL y ADMIN_PASSWORD en .env. No se creó la cuenta.");
    }
    const claveHash = await bcrypt.hash(clave, 12);
    try {
      await db.query(
        "INSERT INTO administrador (correo, clave_hash, nombre) VALUES ($1, $2, $3)",
        [correo, claveHash, nombre]
      );
    } catch (err) {
      if (err.code !== "23505") throw err;
    }
  } else {
    const found = await db.query("SELECT correo, nombre FROM administrador LIMIT 1");
    const row = found.rows[0];
    const sets = [];
    const params = [];
    if (correo && row.correo !== correo) {
      params.push(correo);
      sets.push(`correo = $${params.length}`);
    }
    if (!String(row.nombre || "").trim()) {
      params.push(nombre);
      sets.push(`nombre = $${params.length}`);
    }
    if (sets.length) {
      await db.query(`UPDATE administrador SET ${sets.join(", ")}`, params);
    }
  }
  const after = await db.query("SELECT COUNT(*)::int AS n FROM administrador");
  if (after.rows[0].n !== 1) {
    throw new Error("La tabla administrador debe tener una sola fila.");
  }
}

async function cuentaAdministrador() {
  const db = getPool();
  const found = await db.query("SELECT correo, nombre, clave_hash, recuperacion_hash, recuperacion_expira FROM administrador LIMIT 1");
  return found.rows[0] || null;
}

async function leerAdministrador() {
  const row = await cuentaAdministrador();
  if (!row) return null;
  return { correo: row.correo, nombre: row.nombre || nombreAdministrador() };
}

async function entrarAdministrador(correo, clave) {
  const row = await cuentaAdministrador();
  if (!row) return null;
  const mismoCorreo = row.correo.toLowerCase() === String(correo || "").trim().toLowerCase();
  const mismaClave = await bcrypt.compare(String(clave || ""), row.clave_hash);
  if (!mismoCorreo || !mismaClave) return null;
  return { correo: row.correo, nombre: row.nombre || nombreAdministrador() };
}

function codigoClaveNueva(limpia) {
  if (limpia.length < 8 || limpia.length > 200) return "corta";
  if (!/[A-ZÁÉÍÓÚÜÑ]/.test(limpia)) return "mayus";
  if (!/[a-záéíóúüñ]/.test(limpia)) return "minus";
  if (!/\d/.test(limpia)) return "numero";
  if (!/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/.test(limpia)) return "simbolo";
  return "";
}

function errorClave(codigo, status) {
  const error = new Error(codigo);
  error.status = status || 400;
  error.codigo = codigo;
  throw error;
}

let hashFalso = "";
let fallosCodigo = 0;

function hashDeRelleno() {
  if (!hashFalso) hashFalso = bcrypt.hashSync("codigo-falso-darkline", 10);
  return hashFalso;
}

async function limpiarCodigoRecuperacion() {
  await getPool().query("UPDATE administrador SET recuperacion_hash = NULL, recuperacion_expira = NULL");
  fallosCodigo = 0;
}

async function prepararCodigoRecuperacion(correo) {
  const row = await cuentaAdministrador();
  const pedido = String(correo || "").trim().toLowerCase();
  if (!row || row.correo.toLowerCase() !== pedido) return null;
  const codigo = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  const expira = new Date(Date.now() + 15 * 60 * 1000);
  await getPool().query(
    "UPDATE administrador SET recuperacion_hash = $1, recuperacion_expira = $2",
    [await bcrypt.hash(codigo, 10), expira]
  );
  fallosCodigo = 0;
  return { destino: row.correo, codigo };
}

async function restablecerClaveAdministrador(correo, codigo, nueva) {
  const pedido = String(correo || "").trim().toLowerCase();
  let row = await cuentaAdministrador();
  const mismo = Boolean(row) && row.correo.toLowerCase() === pedido;
  if (mismo && row.recuperacion_hash && row.recuperacion_expira && new Date(row.recuperacion_expira).getTime() <= Date.now()) {
    await limpiarCodigoRecuperacion();
    row = await cuentaAdministrador();
  }
  const vigente = Boolean(mismo && row.recuperacion_hash && row.recuperacion_expira && new Date(row.recuperacion_expira).getTime() > Date.now());
  const vale = await bcrypt.compare(String(codigo || ""), vigente ? row.recuperacion_hash : hashDeRelleno());
  if (!vigente || !vale) {
    if (mismo && row.recuperacion_hash) {
      fallosCodigo += 1;
      if (fallosCodigo >= 5) await limpiarCodigoRecuperacion();
    }
    errorClave("codigo");
  }
  const limpia = String(nueva || "");
  const problema = codigoClaveNueva(limpia);
  if (problema) errorClave(problema);
  if (await bcrypt.compare(limpia, row.clave_hash)) errorClave("igual");
  await getPool().query(
    "UPDATE administrador SET clave_hash = $1, recuperacion_hash = NULL, recuperacion_expira = NULL",
    [await bcrypt.hash(limpia, 12)]
  );
  fallosCodigo = 0;
  return { correo: row.correo, nombre: row.nombre || nombreAdministrador() };
}

async function cambiarClaveAdministrador(actual, nueva) {
  const row = await cuentaAdministrador();
  if (!row) {
    const error = new Error("Sesión no válida");
    error.status = 401;
    error.codigo = "sesion";
    throw error;
  }
  const misma = await bcrypt.compare(String(actual || ""), row.clave_hash);
  if (!misma) {
    const error = new Error("La contraseña actual no coincide");
    error.status = 401;
    error.codigo = "actual";
    throw error;
  }
  const limpia = String(nueva || "");
  const problema = codigoClaveNueva(limpia);
  if (problema) errorClave(problema);
  if (limpia === String(actual || "")) {
    const error = new Error("La contraseña nueva tiene que ser distinta");
    error.status = 400;
    error.codigo = "igual";
    throw error;
  }
  const db = getPool();
  await db.query("UPDATE administrador SET clave_hash = $1", [await bcrypt.hash(limpia, 12)]);
  return { correo: row.correo, nombre: row.nombre || nombreAdministrador() };
}

async function asegurarOrdenArtistas(db) {
  await db.query("ALTER TABLE artistas ADD COLUMN IF NOT EXISTS orden INTEGER NOT NULL DEFAULT 0");
  const sinOrden = await db.query("SELECT COUNT(*)::int AS n FROM artistas WHERE orden = 0");
  if (sinOrden.rows[0].n > 0) {
    await db.query(
      `WITH ranked AS (
         SELECT id, ROW_NUMBER() OVER (ORDER BY id ASC) AS rn
         FROM artistas
       )
       UPDATE artistas AS a
       SET orden = ranked.rn
       FROM ranked
       WHERE a.id = ranked.id AND a.orden = 0`
    );
  }
}

async function ensureSchema() {
  const db = getPool();
  const schema = fs.readFileSync(path.join(root, "sql", "001_schema.sql"), "utf8");
  const seed = fs.readFileSync(path.join(root, "sql", "002_seed.sql"), "utf8");
  await db.query(schema);
  await db.query(seed);
  await asegurarEstadoSolicitud(db);
  await asegurarOrdenArtistas(db);
  await ensureAdministrador(db);
  await asegurarContenido(db);
  const counts = await db.query(
    `SELECT
       (SELECT COUNT(*)::int FROM artistas) AS artistas,
       (SELECT COUNT(*)::int FROM trabajos) AS trabajos,
       (SELECT COUNT(*)::int FROM administrador) AS administradores`
  );
  const { artistas, trabajos, administradores } = counts.rows[0];
  console.log(`Esquema listo. Artistas: ${artistas}. Trabajos: ${trabajos}. Administradores: ${administradores}.`);
  return { artistas, trabajos, administradores };
}

function slugArtista(nombre) {
  const base = String(nombre || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return base || "artista";
}

function parIdioma(body, base, max) {
  const claveEs = base + "_es";
  const claveEn = base + "_en";
  if (body[claveEs] != null || body[claveEn] != null) {
    return {
      es: textoLibre(body[claveEs], max),
      en: textoLibre(body[claveEn], max),
      separado: true,
    };
  }
  const idioma = body.idioma === "en" ? "en" : "es";
  const valor = textoLibre(body[base], max);
  return {
    es: idioma === "es" ? valor : "",
    en: idioma === "en" ? valor : "",
    separado: false,
    idioma,
    valor,
  };
}

function guardarPar(body, base, max, previo) {
  const par = parIdioma(body, base, max);
  if (!previo) return { es: par.es, en: par.en };
  if (par.separado) {
    return {
      es: body[base + "_es"] == null ? (previo[base + "_es"] || "") : par.es,
      en: body[base + "_en"] == null ? (previo[base + "_en"] || "") : par.en,
    };
  }
  return {
    es: par.idioma === "es" ? par.valor : (previo[base + "_es"] || ""),
    en: par.idioma === "en" ? par.valor : (previo[base + "_en"] || ""),
  };
}

async function crearArtista(body, guardarFoto) {
  const nombre = textoLibre(body.nombre, 80);
  const estilo = parIdioma(body, "estilo", 160);
  const bio = parIdioma(body, "bio", 2000);
  if (!nombre) throw fallo("falta");
  const foto = body.foto ? guardarFoto(body.foto) : "";
  const db = getPool();
  const base = slugArtista(nombre);
  let slug = base;
  for (let i = 2; i < 50; i += 1) {
    const existe = await db.query("SELECT 1 FROM artistas WHERE slug = $1", [slug]);
    if (!existe.rows[0]) break;
    slug = base + "-" + i;
  }
  try {
    const row = await db.query(
      `INSERT INTO artistas (slug, nombre, estilo_es, estilo_en, bio_es, bio_en, foto, orden)
       VALUES ($1, $2, $3, $4, $5, $6, $7, (SELECT COALESCE(MAX(orden), 0) + 1 FROM artistas))
       RETURNING id`,
      [slug, nombre, estilo.es, estilo.en, bio.es, bio.en, foto]
    );
    return { id: row.rows[0].id };
  } catch (err) {
    if (foto.startsWith("uploads/")) {
      fs.rmSync(path.join(dirUploads(), path.basename(foto)), { force: true });
    }
    if (err && err.code === "23505") throw fallo("repetido");
    throw err;
  }
}

async function actualizarArtista(id, body, guardarFoto) {
  const nombre = textoLibre(body.nombre, 80);
  if (!nombre) throw fallo("falta");
  const db = getPool();
  const actual = await db.query(
    "SELECT id, foto, estilo_es, estilo_en, bio_es, bio_en FROM artistas WHERE id = $1",
    [Number(id)]
  );
  if (!actual.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  const previo = actual.rows[0];
  let foto = previo.foto || "";
  let reemplazo = "";
  if (body.foto) {
    reemplazo = guardarFoto(body.foto);
    foto = reemplazo;
  }
  const estilo = guardarPar(body, "estilo", 160, previo);
  const bio = guardarPar(body, "bio", 2000, previo);
  await db.query(
    `UPDATE artistas
     SET nombre = $1, estilo_es = $2, estilo_en = $3, bio_es = $4, bio_en = $5, foto = $6
     WHERE id = $7`,
    [nombre, estilo.es, estilo.en, bio.es, bio.en, foto, Number(id)]
  );
  return { fotoAnterior: reemplazo ? previo.foto || "" : "" };
}

async function borrarArtista(id) {
  const db = getPool();
  const row = await db.query("DELETE FROM artistas WHERE id = $1 RETURNING foto", [Number(id)]);
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return row.rows[0].foto || "";
}

async function crearEstudioFoto(body, guardarFoto) {
  const titulo = parIdioma(body, "titulo", 80);
  const detalle = parIdioma(body, "detalle", 160);
  if ((!titulo.es && !titulo.en) || !body.foto) throw fallo("falta");
  const foto = guardarFoto(body.foto);
  const db = getPool();
  const row = await db.query(
    `INSERT INTO estudio_fotos (titulo_es, titulo_en, detalle_es, detalle_en, foto, orden)
     VALUES ($1, $2, $3, $4, $5, (SELECT COALESCE(MAX(orden), 0) + 1 FROM estudio_fotos))
     RETURNING id`,
    [titulo.es, titulo.en, detalle.es, detalle.en, foto]
  );
  return { id: row.rows[0].id };
}

async function actualizarEstudioFoto(id, body, guardarFoto) {
  const db = getPool();
  const actual = await db.query(
    "SELECT id, foto, titulo_es, titulo_en, detalle_es, detalle_en FROM estudio_fotos WHERE id = $1",
    [Number(id)]
  );
  if (!actual.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  const previo = actual.rows[0];
  const titulo = guardarPar(body, "titulo", 80, previo);
  const detalle = guardarPar(body, "detalle", 160, previo);
  if (!titulo.es && !titulo.en) throw fallo("falta");
  let foto = previo.foto || "";
  let reemplazo = "";
  if (body.foto) {
    reemplazo = guardarFoto(body.foto);
    foto = reemplazo;
  }
  await db.query(
    `UPDATE estudio_fotos
     SET titulo_es = $1, titulo_en = $2, detalle_es = $3, detalle_en = $4, foto = $5
     WHERE id = $6`,
    [titulo.es, titulo.en, detalle.es, detalle.en, foto, Number(id)]
  );
  return { fotoAnterior: reemplazo ? previo.foto || "" : "" };
}

async function borrarEstudioFoto(id) {
  const db = getPool();
  const row = await db.query("DELETE FROM estudio_fotos WHERE id = $1 RETURNING foto", [Number(id)]);
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return row.rows[0].foto || "";
}

async function listarArtistas(query) {
  const { page, limit, offset } = paging(query);
  const db = getPool();
  const count = await db.query("SELECT COUNT(*)::int AS total FROM artistas");
  const rows = await db.query(
    `SELECT id, slug, nombre, estilo_es, estilo_en, bio_es, bio_en, foto, orden
     FROM artistas
     ORDER BY orden ASC, id ASC
     LIMIT $1 OFFSET $2`,
    [limit, offset]
  );
  return {
    items: rows.rows.map(mapArtista),
    page,
    limit,
    total: count.rows[0].total,
  };
}

async function leerArtista(idOrSlug, query) {
  const db = getPool();
  const found = await db.query(
    `SELECT id, slug, nombre, estilo_es, estilo_en, bio_es, bio_en, foto, orden
     FROM artistas
     WHERE slug = $1 OR id::text = $1
     LIMIT 1`,
    [idOrSlug]
  );
  if (!found.rows[0]) return null;
  const artista = mapArtista(found.rows[0]);
  const { page, limit, offset } = paging(query);
  const count = await db.query(
    "SELECT COUNT(*)::int AS total FROM trabajos WHERE artista_id = $1",
    [artista.id]
  );
  const rows = await db.query(
    `SELECT id, artista_id, titulo_es, titulo_en, detalle_es, detalle_en, simbolo, foto, reciente, curado, orden
     FROM trabajos
     WHERE artista_id = $1
     ORDER BY orden ASC, id ASC
     LIMIT $2 OFFSET $3`,
    [artista.id, limit, offset]
  );
  return {
    ...artista,
    trabajos: {
      items: rows.rows.map(mapTrabajo),
      page,
      limit,
      total: count.rows[0].total,
    },
  };
}

const ESTADOS_SOLICITUD = ["nueva", "contactado", "coordinacion", "deposito", "confirmada", "realizada", "no_concretada"];

function estadoSolicitud(valor) {
  const texto = String(valor || "").trim();
  return ESTADOS_SOLICITUD.includes(texto) ? texto : "nueva";
}

async function asegurarEstadoSolicitud(db) {
  await db.query("ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS estado TEXT NOT NULL DEFAULT 'nueva'");
  await db.query("ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS notas TEXT NOT NULL DEFAULT ''");
  await db.query(
    `UPDATE solicitudes
     SET estado = 'nueva'
     WHERE estado IS NULL
        OR estado NOT IN ('nueva', 'contactado', 'coordinacion', 'deposito', 'confirmada', 'realizada', 'no_concretada')`
  );
  await db.query(`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'solicitudes_estado_chk') THEN
        ALTER TABLE solicitudes
          ADD CONSTRAINT solicitudes_estado_chk
          CHECK (estado IN ('nueva', 'contactado', 'coordinacion', 'deposito', 'confirmada', 'realizada', 'no_concretada'));
      END IF;
    END $$
  `);
  await db.query(`
    CREATE TABLE IF NOT EXISTS solicitud_historial (
      id SERIAL PRIMARY KEY,
      solicitud_id INTEGER NOT NULL REFERENCES solicitudes (id) ON DELETE CASCADE,
      evento TEXT NOT NULL CHECK (evento IN ('recibida', 'estado')),
      estado TEXT,
      creada TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await db.query(`
    CREATE INDEX IF NOT EXISTS solicitud_historial_solicitud_idx
      ON solicitud_historial (solicitud_id, creada ASC, id ASC)
  `);
  await db.query(
    `INSERT INTO solicitud_historial (solicitud_id, evento, estado, creada)
     SELECT s.id, 'recibida', 'nueva', s.creada
     FROM solicitudes s
     WHERE NOT EXISTS (
       SELECT 1 FROM solicitud_historial h WHERE h.solicitud_id = s.id
     )`
  );
}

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

async function crearSolicitud(body) {
  const datos = body && typeof body === "object" ? body : {};
  const tipo = datos.tipo === "cita" || datos.tipo === "asesoria" ? datos.tipo : "";
  const artista = typeof datos.artista === "string" && /^[a-z0-9-]{1,45}$/.test(datos.artista) ? datos.artista : "";
  const tinta = datos.tinta === "negro" || datos.tinta === "color" ? datos.tinta : "";
  const nombre = textoSolicitud(datos.nombre, 120);
  const telefono = textoSolicitud(datos.telefono, 40);
  const tamano = textoSolicitud(datos.tamano, 80);
  const zona = textoSolicitud(datos.zona, 80);
  const idea = textoSolicitud(datos.idea, 2000);
  const cuando = diaTentativo(datos.cuando);
  const hora = horaTentativa(datos.hora);
  if (!tipo || !artista || !tinta || !nombre || !telefono || !tamano || !zona || !idea || (tipo === "cita" && !cuando) || (hora && !cuando)) {
    const error = new Error("falta");
    error.status = 400;
    error.codigo = "falta";
    throw error;
  }
  const db = getPool();
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    if (artista !== "sin") {
      const elegido = await client.query("SELECT 1 FROM artistas WHERE slug = $1", [artista]);
      if (!elegido.rows.length) throw fallo("falta");
    }
    const row = await client.query(
      `INSERT INTO solicitudes (tipo, artista, nombre, telefono, tinta, tamano, zona, idea, cuando, hora, estado, notas)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'nueva', '')
       RETURNING id, creada`,
      [tipo, artista, nombre, telefono, tinta, tamano, zona, idea, cuando, hora]
    );
    await client.query(
      `INSERT INTO solicitud_historial (solicitud_id, evento, estado, creada)
       VALUES ($1, 'recibida', 'nueva', $2)`,
      [row.rows[0].id, row.rows[0].creada]
    );
    await client.query("COMMIT");
    return { id: row.rows[0].id };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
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

function claveSolicitud(item) {
  return [item.tipo, item.nombre, item.telefono, item.idea, item.cuando, item.hora]
    .map((valor) => String(valor || "").trim().toLocaleLowerCase())
    .join("\u0001");
}

async function importarSolicitudes(filas) {
  const lista = Array.isArray(filas) ? filas.slice(0, 5000) : [];
  const db = getPool();
  const actuales = await db.query("SELECT tipo, nombre, telefono, idea, cuando, hora FROM solicitudes");
  const vistas = new Set(actuales.rows.map(claveSolicitud));
  const client = await db.connect();
  let agregadas = 0;
  let omitidas = 0;
  try {
    await client.query("BEGIN");
    for (const fila of lista) {
      if (vistas.has(claveSolicitud(fila))) {
        omitidas += 1;
        continue;
      }
      const creada = fila.creada instanceof Date && !Number.isNaN(fila.creada.getTime()) ? fila.creada : null;
      const estado = estadoSolicitud(fila.estado);
      const row = await client.query(
        `INSERT INTO solicitudes (tipo, artista, nombre, telefono, tinta, tamano, zona, idea, cuando, hora, creada, estado, notas)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, COALESCE($11::timestamptz, NOW()), $12, '')
         RETURNING id, creada`,
        [fila.tipo, fila.artista, fila.nombre, fila.telefono, fila.tinta, fila.tamano, fila.zona, fila.idea, fila.cuando || "", fila.hora || "", creada, estado]
      );
      await client.query(
        `INSERT INTO solicitud_historial (solicitud_id, evento, estado, creada)
         VALUES ($1, 'recibida', 'nueva', $2)`,
        [row.rows[0].id, row.rows[0].creada]
      );
      if (estado !== "nueva") {
        await client.query(
          `INSERT INTO solicitud_historial (solicitud_id, evento, estado)
           VALUES ($1, 'estado', $2)`,
          [row.rows[0].id, estado]
        );
      }
      vistas.add(claveSolicitud(fila));
      agregadas += 1;
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  return { agregadas, omitidas };
}

async function borrarSolicitud(id) {
  const texto = String(id ?? "");
  const n = /^[1-9]\d{0,9}$/.test(texto) ? Number(texto) : 0;
  const db = getPool();
  const row = n >= 1 && n <= 2147483647
    ? await db.query("DELETE FROM solicitudes WHERE id = $1 RETURNING id", [n])
    : { rows: [] };
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
}

function textoNotas(valor) {
  const limpio = String(valor == null ? "" : valor).replace(/\r\n/g, "\n").trim();
  if (limpio.length > 4000) {
    const error = new Error("largo");
    error.status = 400;
    error.codigo = "largo";
    throw error;
  }
  return limpio;
}

async function actualizarSolicitud(id, body) {
  const datos = body && typeof body === "object" ? body : {};
  const tieneEstado = Object.prototype.hasOwnProperty.call(datos, "estado");
  const tieneNotas = Object.prototype.hasOwnProperty.call(datos, "notas");
  const tieneCampos = Object.prototype.hasOwnProperty.call(datos, "campos");
  let campos = null;
  if (tieneCampos) {
    const c = datos.campos || {};
    campos = {
      tipo: c.tipo === "cita" || c.tipo === "asesoria" ? c.tipo : "",
      artista: typeof c.artista === "string" && /^[a-z0-9-]{1,45}$/.test(c.artista) ? c.artista : "",
      origen: ["web", "whatsapp", "instagram", "facebook"].includes(c.origen) ? c.origen : "web",
      nombre: textoSolicitud(c.nombre, 120),
      telefono: textoSolicitud(c.telefono, 40),
      tinta: c.tinta === "negro" || c.tinta === "color" ? c.tinta : "",
      tamano: textoSolicitud(c.tamano, 80),
      zona: textoSolicitud(c.zona, 80),
      idea: textoSolicitud(c.idea, 2000),
      cuando: diaTentativo(c.cuando),
      hora: horaTentativa(c.hora),
    };
    if (!campos.tipo || !campos.artista || !campos.nombre || !campos.telefono || !campos.tinta ||
        !campos.tamano || !campos.zona || !campos.idea || (campos.tipo === "cita" && !campos.cuando) ||
        (campos.hora && !campos.cuando)) throw fallo("falta");
  }
  if (!tieneEstado && !tieneNotas && !tieneCampos) {
    const error = new Error("falta");
    error.status = 400;
    error.codigo = "falta";
    throw error;
  }
  const n = /^[1-9]\d{0,9}$/.test(String(id ?? "")) ? Number(id) : 0;
  if (n < 1 || n > 2147483647) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  const estadoNuevo = tieneEstado ? (typeof datos.estado === "string" ? datos.estado.trim() : "") : null;
  if (tieneEstado && !ESTADOS_SOLICITUD.includes(estadoNuevo)) {
    const error = new Error("estado");
    error.status = 400;
    error.codigo = "estado";
    throw error;
  }
  const notasNuevas = tieneNotas ? textoNotas(datos.notas) : null;
  const db = getPool();
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    const actual = await client.query(
      "SELECT id, estado, notas FROM solicitudes WHERE id = $1 FOR UPDATE",
      [n]
    );
    if (!actual.rows[0]) {
      const error = new Error("No encontrado");
      error.status = 404;
      error.codigo = "no";
      throw error;
    }
    if (campos) {
      await client.query(
        `UPDATE solicitudes SET tipo=$1, artista=$2, origen=$3, nombre=$4, telefono=$5,
         tinta=$6, tamano=$7, zona=$8, idea=$9, cuando=$10, hora=$11 WHERE id=$12`,
        [campos.tipo, campos.artista, campos.origen, campos.nombre, campos.telefono, campos.tinta,
         campos.tamano, campos.zona, campos.idea, campos.cuando, campos.hora, n]
      );
    }
    let estado = estadoSolicitud(actual.rows[0].estado);
    let notas = String(actual.rows[0].notas || "");
    if (tieneNotas) {
      notas = notasNuevas;
      await client.query("UPDATE solicitudes SET notas = $1 WHERE id = $2", [notas, n]);
    }
    if (tieneEstado && estadoNuevo !== estado) {
      const row = await client.query(
        "UPDATE solicitudes SET estado = $1 WHERE id = $2 RETURNING estado",
        [estadoNuevo, n]
      );
      estado = estadoSolicitud(row.rows[0].estado);
      await client.query(
        `INSERT INTO solicitud_historial (solicitud_id, evento, estado)
         VALUES ($1, 'estado', $2)`,
        [n, estado]
      );
    }
    const historial = await listarHistorialSolicitud(n, client);
    await client.query("COMMIT");
    return { id: n, estado, notas, historial };
  } catch (error) {
    try { await client.query("ROLLBACK"); } catch (_) {}
    throw error;
  } finally {
    client.release();
  }
}

async function actualizarEstadoSolicitud(id, estado) {
  return actualizarSolicitud(id, { estado });
}

async function listarHistorialSolicitud(id, dbOrClient) {
  const db = dbOrClient || getPool();
  const rows = await db.query(
    `SELECT id, evento, estado, creada
     FROM solicitud_historial
     WHERE solicitud_id = $1
     ORDER BY creada ASC, id ASC`,
    [id]
  );
  return rows.rows.map((row) => ({
    id: row.id,
    evento: row.evento === "estado" ? "estado" : "recibida",
    estado: row.estado ? estadoSolicitud(row.estado) : null,
    creada: row.creada,
  }));
}

async function listarSolicitudes(limite = 100) {
  const n = Math.min(Math.max(Number(limite) || 100, 1), 5000);
  const db = getPool();
  const rows = await db.query(
    `SELECT id, tipo, artista, origen, nombre, telefono, tinta, tamano, zona, idea, cuando, hora, estado, notas, creada
     FROM solicitudes
     ORDER BY creada DESC, id DESC
     LIMIT $1`,
    [n]
  );
  const ids = rows.rows.map((row) => row.id);
  const historialPorId = new Map(ids.map((id) => [id, []]));
  if (ids.length) {
    const hist = await db.query(
      `SELECT id, solicitud_id, evento, estado, creada
       FROM solicitud_historial
       WHERE solicitud_id = ANY($1::int[])
       ORDER BY creada ASC, id ASC`,
      [ids]
    );
    hist.rows.forEach((row) => {
      const lista = historialPorId.get(row.solicitud_id);
      if (!lista) return;
      lista.push({
        id: row.id,
        evento: row.evento === "estado" ? "estado" : "recibida",
        estado: row.estado ? estadoSolicitud(row.estado) : null,
        creada: row.creada,
      });
    });
  }
  return rows.rows.map((row) => ({
    id: row.id,
    tipo: row.tipo,
    artista: row.artista,
    origen: row.origen || "web",
    nombre: row.nombre,
    telefono: row.telefono,
    tinta: row.tinta,
    tamano: row.tamano,
    zona: row.zona,
    idea: row.idea,
    cuando: row.cuando,
    hora: row.hora || "",
    estado: estadoSolicitud(row.estado),
    notas: String(row.notas || ""),
    historial: historialPorId.get(row.id) || [],
    creada: row.creada,
  }));
}

async function listarTrabajos(query) {
  const { page, limit, offset } = paging(query);
  const artista = String(query.artista || "").trim().slice(0, 80);
  const estilo = String(query.estilo || "").trim().slice(0, 200);
  const filtro = String(query.filtro || "").trim();
  if (filtro && filtro !== "reciente" && filtro !== "curado") {
    const error = new Error("filtro debe ser reciente o curado");
    error.status = 400;
    throw error;
  }

  const params = [];
  const where = [];
  if (artista) {
    params.push(artista);
    where.push(`(a.slug = $${params.length} OR t.artista_id::text = $${params.length})`);
  }
  if (estilo) {
    params.push(estilo);
    where.push(`(a.estilo_es = $${params.length} OR a.estilo_en = $${params.length})`);
  }
  if (filtro === "reciente") where.push("t.reciente");
  if (filtro === "curado") where.push("t.curado");
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const db = getPool();
  const count = await db.query(
    `SELECT COUNT(*)::int AS total
     FROM trabajos t
     LEFT JOIN artistas a ON a.id = t.artista_id
     ${clause}`,
    params
  );
  const rows = await db.query(
    `SELECT t.id, t.artista_id, t.titulo_es, t.titulo_en, t.detalle_es, t.detalle_en,
            t.simbolo, t.foto, t.reciente, t.curado, t.orden,
            a.nombre AS artista_nombre, a.slug AS artista_slug
     FROM trabajos t
     LEFT JOIN artistas a ON a.id = t.artista_id
     ${clause}
     ORDER BY t.orden ASC, t.id ASC
     LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
    [...params, limit, offset]
  );
  return {
    items: rows.rows.map(mapTrabajo),
    page,
    limit,
    total: count.rows[0].total,
  };
}

const DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"];
const BLOQUES = ["bio", "artistas", "trabajos", "videos", "viajes", "agenda", "estudio", "resenas", "info", "contacto", "pago"];

function fallo(codigo) {
  const error = new Error(codigo);
  error.status = 400;
  error.codigo = codigo;
  return error;
}

function textoLibre(value, max) {
  const limpio = String(value || "").replace(/\s+/g, " ").trim();
  if (limpio.length > max) throw fallo("largo");
  return limpio;
}

const PLACEHOLDER_SIMBOLOS = ["snake", "dagger", "rose", "eye", "moth", "key"];

async function asegurarContenido(db) {
  const horario = await db.query("SELECT COUNT(*)::int AS n FROM horario");
  if (horario.rows[0].n === 0) {
    for (const dia of DIAS) {
      const cerrado = dia === "dom";
      await db.query(
        "INSERT INTO horario (dia, abre, cierra, cerrado) VALUES ($1, $2, $3, $4)",
        [dia, cerrado ? "" : "10:00", cerrado ? "" : "19:00", cerrado]
      );
    }
  }
  for (const bloque of BLOQUES) {
    await db.query(
      "INSERT INTO ajustes (clave, valor) VALUES ($1, '1') ON CONFLICT (clave) DO NOTHING",
      ["seccion_" + bloque]
    );
  }
  const fotos = await db.query("SELECT COUNT(*)::int AS n FROM estudio_fotos");
  if (fotos.rows[0].n === 0) {
    const iniciales = [
      ["Estaciones", "Stations", "Donde se tatúa.", "Where the tattooing happens."],
      ["Recepción", "Front desk", "Llegada y espera.", "Arrival and waiting."],
      ["Detalle", "Detail", "Luz, mesa y materiales.", "Light, table and materials."]
    ];
    for (let i = 0; i < iniciales.length; i += 1) {
      await db.query(
        `INSERT INTO estudio_fotos (titulo_es, titulo_en, detalle_es, detalle_en, orden)
         VALUES ($1, $2, $3, $4, $5)`,
        [...iniciales[i], i + 1]
      );
    }
  }
  const reales = await db.query(
    `SELECT COUNT(*)::int AS n FROM trabajos
     WHERE COALESCE(foto, '') <> '' OR artista_id IS NOT NULL`
  );
  if (reales.rows[0].n > 0) {
    await db.query(
      `DELETE FROM trabajos
       WHERE COALESCE(foto, '') = ''
         AND artista_id IS NULL
         AND simbolo = ANY($1::text[])`,
      [PLACEHOLDER_SIMBOLOS]
    );
    return;
  }
  const vacios = await db.query("SELECT COUNT(*)::int AS n FROM trabajos");
  if (vacios.rows[0].n > 0) return;
  const ejemplos = [
    [null, "Serpiente", "Snake", "Antebrazo · línea negra", "Forearm · black line", "snake", true, true, 1],
    [null, "Daga", "Dagger", "Pantorrilla · sombra", "Calf · shade", "dagger", true, false, 2],
    [null, "Rosa", "Rose", "Hombro · ornamental", "Shoulder · ornamental", "rose", true, true, 3],
    [null, "Ojo", "Eye", "Gemelo · línea", "Calf · line", "eye", true, false, 4],
    [null, "Polilla", "Moth", "Espalda · línea fina", "Back · fine line", "moth", true, true, 5],
    [null, "Llave", "Key", "Antebrazo interno", "Inner forearm", "key", true, false, 6]
  ];
  for (const fila of ejemplos) {
    await db.query(
      `INSERT INTO trabajos (artista_id, titulo_es, titulo_en, detalle_es, detalle_en, simbolo, reciente, curado, orden)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (titulo_es) WHERE artista_id IS NULL DO NOTHING`,
      fila
    );
  }
}

async function leerSitio() {
  const db = getPool();
  const horario = await db.query("SELECT dia, abre, cierra, cerrado FROM horario");
  const videos = await db.query("SELECT id, titulo_es, titulo_en, detalle_es, detalle_en, url, portada, orden FROM videos ORDER BY orden ASC, id ASC");
  const viajes = await db.query("SELECT id, ciudad, detalle_es, detalle_en, fecha, fecha_fin, pais, orden FROM viajes ORDER BY orden ASC, id ASC");
  const estudio = await db.query(
    "SELECT id, titulo_es, titulo_en, detalle_es, detalle_en, foto, orden FROM estudio_fotos ORDER BY orden ASC, id ASC"
  );
  const secciones = await db.query("SELECT id, titulo_es, titulo_en, texto_es, texto_en, visible, orden FROM secciones ORDER BY orden ASC, id ASC");
  const fotosSeccion = await db.query("SELECT id, seccion_id, foto, titulo_es, titulo_en, detalle_es, detalle_en, orden FROM seccion_fotos ORDER BY orden ASC, id ASC");
  const porSeccion = new Map();
  fotosSeccion.rows.forEach((foto) => {
    const lista = porSeccion.get(foto.seccion_id) || [];
    lista.push({
      id: foto.id,
      foto: foto.foto,
      titulo_es: foto.titulo_es || "",
      titulo_en: foto.titulo_en || "",
      detalle_es: foto.detalle_es || "",
      detalle_en: foto.detalle_en || ""
    });
    porSeccion.set(foto.seccion_id, lista);
  });
  const seccionesLista = secciones.rows.map((seccion) => Object.assign({}, seccion, {
    fotos: porSeccion.get(seccion.id) || []
  }));
  const ajustes = await db.query("SELECT clave, valor FROM ajustes");
  const bloques = {};
  for (const bloque of BLOQUES) bloques[bloque] = true;
  const mapaAjustes = new Map(ajustes.rows.map((row) => [row.clave, row.valor]));
  for (const [clave, valor] of mapaAjustes) {
    if (clave.startsWith("seccion_")) bloques[clave.slice(8)] = valor !== "0";
  }
  const base = BLOQUES.filter((bloque) => bloque !== "pago");
  const conocidas = new Set(base);
  conocidas.add("viajes");
  conocidas.add("pago");
  conocidas.add("bio");
  secciones.rows.forEach((seccion) => conocidas.add("s-" + seccion.id));
  const guardado = String(mapaAjustes.get("orden_apartados") || "").split(",").filter(Boolean);
  const orden = [];
  guardado.forEach((clave) => {
    if (conocidas.has(clave) && !orden.includes(clave)) orden.push(clave);
  });
  for (const clave of conocidas) {
    if (orden.includes(clave)) continue;
    if (clave === "bio") orden.unshift(clave);
    else orden.push(clave);
  }
  function colocar(clave, despuesDe) {
    if (guardado.includes(clave)) return;
    const actual = orden.indexOf(clave);
    if (actual >= 0) orden.splice(actual, 1);
    const indice = orden.indexOf(despuesDe);
    if (indice < 0) orden.push(clave);
    else orden.splice(indice + 1, 0, clave);
  }
  colocar("viajes", "trabajos");
  colocar("videos", "trabajos");
  colocar("pago", "agenda");
  const porDia = new Map(horario.rows.map((row) => [row.dia, row]));
  return {
    horario: DIAS.map((dia) => {
      const row = porDia.get(dia) || { dia, abre: "", cierra: "", cerrado: true };
      return { dia, abre: row.abre, cierra: row.cierra, cerrado: row.cerrado };
    }),
    videos: videos.rows,
    viajes: viajes.rows,
    estudio: estudio.rows,
    secciones: seccionesLista,
    bloques,
    orden,
    textos: leerTextos(mapaAjustes.get("textos")),
    deposito_centavos: (() => {
      const n = Number(mapaAjustes.get("deposito_centavos"));
      return Number.isInteger(n) && n >= 100000 && n <= 500000000 ? n : 10000000;
    })(),
    hero_foto: fotoAjuste(mapaAjustes.get("hero_foto")),
  };
}

function fotoAjuste(valor) {
  const texto = String(valor || "").trim();
  return texto.startsWith("uploads/") ? texto : "";
}

async function guardarHeroFoto(fotoDataUrl, guardarFoto) {
  if (!fotoDataUrl) throw fallo("falta");
  const foto = guardarFoto(fotoDataUrl);
  const db = getPool();
  const previo = await db.query("SELECT valor FROM ajustes WHERE clave = 'hero_foto'");
  await db.query(
    `INSERT INTO ajustes (clave, valor) VALUES ('hero_foto', $1)
     ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor`,
    [foto]
  );
  return { foto, fotoAnterior: (previo.rows[0] && previo.rows[0].valor) || "" };
}

function demosSolicitudes() {
  const base = new Date();
  function dia(offset) {
    const fecha = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + offset));
    return fecha.toISOString().slice(0, 10);
  }
  return [
    { tipo: "cita", artista: "rafael", nombre: "Camila Rojas", telefono: "3001112233", tinta: "negro", tamano: "15 cm", zona: "brazo", idea: "Serpiente blackwork en el antebrazo", cuando: dia(5), hora: "14:00", estado: "nueva" },
    { tipo: "cita", artista: "dariz", nombre: "Andrés Peña", telefono: "3102223344", tinta: "color", tamano: "10 cm", zona: "muñeca", idea: "Rosa con acuarela suave", cuando: dia(8), hora: "11:30", estado: "contactado" },
    { tipo: "asesoria", artista: "sin", nombre: "Valentina Cruz", telefono: "3203334455", tinta: "negro", tamano: "20 cm", zona: "espalda", idea: "Diseño de daga y rosa, quiero orientación", cuando: "", hora: "", estado: "nueva" },
    { tipo: "cita", artista: "rafael", nombre: "Julián Torres", telefono: "3014445566", tinta: "negro", tamano: "8 cm", zona: "costillas", idea: "Frase corta en lettering", cuando: dia(12), hora: "16:00", estado: "coordinacion" },
    { tipo: "cita", artista: "dariz", nombre: "Sofía Ramírez", telefono: "3155556677", tinta: "color", tamano: "12 cm", zona: "muslo", idea: "Mariposa con detalles finos", cuando: dia(3), hora: "10:00", estado: "deposito" },
    { tipo: "cita", artista: "rafael", nombre: "Mateo Gómez", telefono: "3006667788", tinta: "negro", tamano: "25 cm", zona: "pierna", idea: "Manga parcial con motivos geométricos", cuando: dia(20), hora: "13:00", estado: "confirmada" },
    { tipo: "asesoria", artista: "dariz", nombre: "Laura Méndez", telefono: "3187778899", tinta: "negro", tamano: "6 cm", zona: "dedo", idea: "Símbolo minimalista, orientación de tamaño", cuando: "", hora: "", estado: "nueva" },
    { tipo: "cita", artista: "sin", nombre: "Diego Vargas", telefono: "3128889900", tinta: "color", tamano: "18 cm", zona: "hombro", idea: "Retrato familiar en color", cuando: dia(15), hora: "15:30", estado: "nueva" }
  ];
}

async function asegurarSolicitudesDemo() {
  const resultado = await importarSolicitudes(demosSolicitudes());
  if (resultado.agregadas) {
    console.log(`Solicitudes demo: +${resultado.agregadas} (omitidas ${resultado.omitidas}).`);
  }
  return resultado;
}

const CLAVES_TEXTO = {
  h1a: 40, h1b: 40, bajada: 240, verTrabajos: 80, quienes: 60, bio: 800, bioLink: 80, bioRest: 80,
  reco: 80, enVideo: 80, viajesKicker: 80, viajesTitulo: 80,
  caminos: 80, caminosP: 400, pagarDeposito: 40, depositoPendiente: 240,
  lugarDireccion: 120, resenasGoogleBtn: 80, mapaTitulo: 80,
  contactoTelefono: 40, contactoInstagram: 40, contactoTikTok: 40, contactoWhatsApp: 40,
  infoKicker: 60, infoTitulo: 80, infoIntro: 280,
  infoAftercareTitulo: 80, infoAftercare1: 280, infoAftercare2: 280, infoAftercare3: 280, infoAftercare4: 280,
  infoDepositoTitulo: 80, infoDeposito1: 320, infoDeposito2: 280,
  infoCancelacionTitulo: 80, infoCancelacion1: 280, infoCancelacion2: 280,
  infoEdadTitulo: 80, infoEdad1: 240, infoEdad2: 240,
  citaTitulo: 80, citaIntro: 320, citaArtista: 80, sinPref: 40, citaNombre: 80, citaTel: 80,
  citaTinta: 120, citaNegro: 40, citaColor: 40, citaTamano: 40, citaTamanoPh: 80, citaZona: 40, citaZonaPh: 80,
  citaIdea: 80, citaIdeaPh: 180, asesoriaIdeaPh: 180, citaCuando: 120, citaCuandoPh: 80, citaHora: 80, citaCuandoNota: 240,
  asesoriaCuandoNota: 240, citaFalta: 160, pedirCitaWa: 80,
  coordTitulo: 80, coordTexto: 400, reservaTitulo: 80, reservaTexto: 400, reservaNota: 320,
  pagoMediosTitulo: 80, pagoMediosTexto: 320, citaOk: 80, citaOkTexto: 280,
  asesoriaTitulo: 80, asesoriaIntro: 320, asesoriaFalta: 160, asesoriaEnviar: 80, asesoriaOk: 80, asesoriaOkTexto: 280
};

function leerTextos(valor) {
  const vacio = { es: {}, en: {} };
  if (!valor) return vacio;
  try {
    const datos = JSON.parse(valor);
    for (const idioma of ["es", "en"]) {
      const origen = datos && datos[idioma];
      if (!origen || typeof origen !== "object") continue;
      for (const clave of Object.keys(CLAVES_TEXTO)) {
        if (typeof origen[clave] === "string" && origen[clave]) vacio[idioma][clave] = origen[clave];
      }
    }
  } catch (err) {}
  return vacio;
}

function aplicarTextos(textos, idioma, campos) {
  if (idioma !== "es" && idioma !== "en") throw fallo("texto");
  if (!campos || typeof campos !== "object") throw fallo("texto");
  const cambios = {};
  for (const [clave, valor] of Object.entries(campos)) {
    if (!CLAVES_TEXTO[clave]) throw fallo("texto");
    const limpio = textoLibre(valor, CLAVES_TEXTO[clave]);
    if (!limpio) throw fallo("falta");
    cambios[clave] = limpio;
  }
  if (!Object.keys(cambios).length) throw fallo("falta");
  Object.assign(textos[idioma], cambios);
}

async function guardarTextos(body) {
  const db = getPool();
  const actual = await db.query("SELECT valor FROM ajustes WHERE clave = 'textos'");
  const textos = leerTextos(actual.rows[0] && actual.rows[0].valor);
  if (body.idiomas && typeof body.idiomas === "object") {
    aplicarTextos(textos, "es", body.idiomas.es);
    aplicarTextos(textos, "en", body.idiomas.en);
  } else {
    aplicarTextos(textos, body.idioma, body.campos);
  }
  await db.query(
    `INSERT INTO ajustes (clave, valor) VALUES ('textos', $1)
     ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor`,
    [JSON.stringify(textos)]
  );
  return textos;
}

async function guardarHorario(dias) {
  if (!Array.isArray(dias)) throw fallo("horario");
  const db = getPool();
  const filas = [];
  for (const item of dias) {
    if (!DIAS.includes(item.dia)) throw fallo("horario");
    const cerrado = Boolean(item.cerrado);
    const abre = cerrado ? "" : textoLibre(item.abre, 5);
    const cierra = cerrado ? "" : textoLibre(item.cierra, 5);
    if (!cerrado && (!/^\d{2}:\d{2}$/.test(abre) || !/^\d{2}:\d{2}$/.test(cierra))) throw fallo("horario");
    filas.push([item.dia, abre, cierra, cerrado]);
  }
  await Promise.all(filas.map((valores) => db.query(
    `INSERT INTO horario (dia, abre, cierra, cerrado) VALUES ($1, $2, $3, $4)
     ON CONFLICT (dia) DO UPDATE SET abre = EXCLUDED.abre, cierra = EXCLUDED.cierra, cerrado = EXCLUDED.cerrado`,
    valores
  )));
}

function urlPublica(value) {
  const url = textoLibre(value, 500);
  let parsed;
  try { parsed = new URL(url); } catch (err) { throw fallo("url"); }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw fallo("url");
  return url;
}

async function crearVideo(body, guardarFoto) {
  const titulo = parIdioma(body, "titulo", 120);
  const detalle = parIdioma(body, "detalle", 200);
  const url = urlPublica(body.url);
  if (!titulo.es && !titulo.en) throw fallo("falta");
  const db = getPool();
  const portada = body.portada && guardarFoto ? guardarFoto(body.portada) : "";
  try {
    const row = await db.query(
      `INSERT INTO videos (titulo, detalle, titulo_es, titulo_en, detalle_es, detalle_en, url, portada, orden)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, (SELECT COALESCE(MAX(orden), 0) + 1 FROM videos)) RETURNING id`,
      [titulo.es || titulo.en, detalle.es || detalle.en, titulo.es, titulo.en, detalle.es, detalle.en, url, portada]
    );
    return { id: row.rows[0].id, portada };
  } catch (error) {
    if (portada.startsWith("uploads/")) fs.rmSync(path.join(dirUploads(), path.basename(portada)), { force: true });
    throw error;
  }
}

async function actualizarVideo(id, body, guardarFoto) {
  const db = getPool();
  const actual = await db.query(
    "SELECT id, titulo_es, titulo_en, detalle_es, detalle_en, url, portada FROM videos WHERE id = $1",
    [Number(id)]
  );
  if (!actual.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  const previo = actual.rows[0];
  const titulo = guardarPar(body, "titulo", 120, previo);
  const detalle = guardarPar(body, "detalle", 200, previo);
  const url = body.url != null ? urlPublica(body.url) : previo.url;
  if (!titulo.es && !titulo.en) throw fallo("falta");
  let portada = previo.portada || "";
  let reemplazo = "";
  if (body.portada && guardarFoto) {
    reemplazo = guardarFoto(body.portada);
    portada = reemplazo;
  } else if (body.quitar_portada === true) {
    portada = "";
  }
  try {
    await db.query(
      `UPDATE videos
       SET titulo = $1, detalle = $2, titulo_es = $3, titulo_en = $4, detalle_es = $5, detalle_en = $6, url = $7, portada = $8
       WHERE id = $9`,
      [titulo.es || titulo.en, detalle.es || detalle.en, titulo.es, titulo.en, detalle.es, detalle.en, url, portada, Number(id)]
    );
  } catch (error) {
    if (reemplazo.startsWith("uploads/")) fs.rmSync(path.join(dirUploads(), path.basename(reemplazo)), { force: true });
    throw error;
  }
  const fotoAnterior = reemplazo
    ? previo.portada || ""
    : body.quitar_portada === true ? previo.portada || "" : "";
  return { ok: true, portada, fotoAnterior };
}

async function borrarVideo(id) {
  const db = getPool();
  const row = await db.query("DELETE FROM videos WHERE id = $1 RETURNING id, portada", [Number(id)]);
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return row.rows[0].portada || "";
}

async function ordenarArtistas(ids) {
  if (!Array.isArray(ids) || !ids.length) throw fallo("falta");
  const wanted = [];
  const vistos = new Set();
  for (const raw of ids) {
    const id = Number(raw);
    if (!Number.isInteger(id) || id < 1 || vistos.has(id)) continue;
    vistos.add(id);
    wanted.push(id);
  }
  if (!wanted.length) throw fallo("falta");
  const db = getPool();
  const all = await db.query("SELECT id FROM artistas ORDER BY orden ASC, id ASC");
  const allIds = all.rows.map((row) => row.id);
  for (const id of wanted) {
    if (!allIds.includes(id)) throw fallo("falta");
  }
  const positions = wanted.map((id) => allIds.indexOf(id)).sort((a, b) => a - b);
  const rest = allIds.filter((id) => !vistos.has(id));
  const next = rest.slice();
  next.splice(positions[0], 0, ...wanted);
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    for (let i = 0; i < next.length; i += 1) {
      await client.query("UPDATE artistas SET orden = $1 WHERE id = $2", [i + 1, next[i]]);
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
  return { ok: true, total: next.length };
}

function diaIso(value) {
  const texto = textoLibre(value, 10);
  if (!texto) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) throw fallo("fecha");
  const [anio, mes, dia] = texto.split("-").map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  if (fecha.getUTCFullYear() !== anio || fecha.getUTCMonth() !== mes - 1 || fecha.getUTCDate() !== dia) throw fallo("fecha");
  return texto;
}

async function crearViaje(body) {
  const ciudad = textoLibre(body.ciudad, 80);
  const pais = String(body.pais || "").trim().toUpperCase();
  const detalle = parIdioma(body, "detalle", 240);
  const fecha = diaIso(body.fecha);
  const fechaFin = diaIso(body.fecha_fin);
  if (!ciudad || !fecha) throw fallo("falta");
  if (pais && !/^[A-Z]{2}$/.test(pais)) throw fallo("pais");
  if (fechaFin && fechaFin < fecha) throw fallo("fecha");
  const db = getPool();
  const row = await db.query(
    `INSERT INTO viajes (ciudad, detalle, detalle_es, detalle_en, fecha, fecha_fin, pais, orden)
     VALUES ($1, $2, $3, $4, $5, $6, $7, (SELECT COALESCE(MAX(orden), 0) + 1 FROM viajes)) RETURNING id`,
    [ciudad, detalle.es || detalle.en, detalle.es, detalle.en, fecha, fechaFin, pais]
  );
  return { id: row.rows[0].id };
}

async function actualizarViaje(id, body) {
  const ciudad = textoLibre(body.ciudad, 80);
  const pais = body.pais == null ? null : String(body.pais || "").trim().toUpperCase();
  const detalle = parIdioma(body, "detalle", 240);
  const fecha = diaIso(body.fecha);
  const fechaFin = diaIso(body.fecha_fin);
  if (!ciudad || !fecha) throw fallo("falta");
  if (pais && !/^[A-Z]{2}$/.test(pais)) throw fallo("pais");
  if (fechaFin && fechaFin < fecha) throw fallo("fecha");
  const db = getPool();
  const row = await db.query(
    "UPDATE viajes SET ciudad = $1, detalle = $2, detalle_es = $3, detalle_en = $4, fecha = $5, fecha_fin = $6, pais = COALESCE($7, pais) WHERE id = $8 RETURNING id",
    [ciudad, detalle.es || detalle.en, detalle.es, detalle.en, fecha, fechaFin, pais, Number(id)]
  );
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return { id: row.rows[0].id };
}

async function borrarViaje(id) {
  const db = getPool();
  const row = await db.query("DELETE FROM viajes WHERE id = $1 RETURNING id", [Number(id)]);
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
}

function quitarArchivoSubido(foto) {
  if (String(foto || "").startsWith("uploads/")) {
    fs.rmSync(path.join(dirUploads(), path.basename(foto)), { force: true });
  }
}

async function crearSeccion(body, guardarFoto) {
  const titulo = parIdioma(body, "titulo", 80);
  const texto = parIdioma(body, "texto", 2000);
  const fotos = (Array.isArray(body.fotos) ? body.fotos : [])
    .map((item) => (typeof item === "string" ? { foto: item, titulo: "", detalle: "" } : item))
    .filter((item) => item && item.foto)
    .slice(0, 6);
  if (!titulo.es && !titulo.en) throw fallo("falta");
  const db = getPool();
  const row = await db.query(
    `INSERT INTO secciones (titulo, texto, titulo_es, titulo_en, texto_es, texto_en, orden)
     VALUES ($1, $2, $3, $4, $5, $6, (SELECT COALESCE(MAX(orden), 0) + 1 FROM secciones)) RETURNING id`,
    [titulo.es || titulo.en, texto.es || texto.en, titulo.es, titulo.en, texto.es, texto.en]
  );
  const id = row.rows[0].id;
  const guardadas = [];
  try {
    for (let i = 0; i < fotos.length; i += 1) {
      const ruta = guardarFoto(fotos[i].foto);
      guardadas.push(ruta);
      const tituloFoto = parIdioma(fotos[i], "titulo", 80);
      const detalleFoto = parIdioma(fotos[i], "detalle", 160);
      await db.query(
        `INSERT INTO seccion_fotos (seccion_id, foto, titulo, detalle, titulo_es, titulo_en, detalle_es, detalle_en, orden)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [id, ruta, tituloFoto.es || tituloFoto.en, detalleFoto.es || detalleFoto.en, tituloFoto.es, tituloFoto.en, detalleFoto.es, detalleFoto.en, i + 1]
      );
    }
  } catch (error) {
    await db.query("DELETE FROM secciones WHERE id = $1", [id]);
    guardadas.forEach(quitarArchivoSubido);
    throw error;
  }
  return { id };
}

async function agregarFotoSeccion(id, body, guardarFoto) {
  if (!body.foto) throw fallo("falta");
  const db = getPool();
  const seccion = await db.query("SELECT id FROM secciones WHERE id = $1", [Number(id)]);
  if (!seccion.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  const cuenta = await db.query("SELECT COUNT(*)::int AS n FROM seccion_fotos WHERE seccion_id = $1", [Number(id)]);
  if (cuenta.rows[0].n >= 6) throw fallo("foto");
  const ruta = guardarFoto(body.foto);
  const titulo = parIdioma(body, "titulo", 80);
  const detalle = parIdioma(body, "detalle", 160);
  await db.query(
    `INSERT INTO seccion_fotos (seccion_id, foto, titulo, detalle, titulo_es, titulo_en, detalle_es, detalle_en, orden)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, (SELECT COALESCE(MAX(orden), 0) + 1 FROM seccion_fotos WHERE seccion_id = $1))`,
    [Number(id), ruta, titulo.es || titulo.en, detalle.es || detalle.en, titulo.es, titulo.en, detalle.es, detalle.en]
  );
  return { id: Number(id) };
}

async function actualizarFotoSeccion(seccionId, fotoId, body) {
  const db = getPool();
  const titulo = parIdioma(body, "titulo", 80);
  const detalle = parIdioma(body, "detalle", 160);
  const row = await db.query(
    `UPDATE seccion_fotos
     SET titulo = $1, detalle = $2, titulo_es = $3, titulo_en = $4, detalle_es = $5, detalle_en = $6
     WHERE id = $7 AND seccion_id = $8 RETURNING id`,
    [titulo.es || titulo.en, detalle.es || detalle.en, titulo.es, titulo.en, detalle.es, detalle.en, Number(fotoId), Number(seccionId)]
  );
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return { ok: true };
}

async function borrarFotoSeccion(seccionId, fotoId) {
  const db = getPool();
  const row = await db.query(
    "DELETE FROM seccion_fotos WHERE id = $1 AND seccion_id = $2 RETURNING foto",
    [Number(fotoId), Number(seccionId)]
  );
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return row.rows[0].foto || "";
}

async function borrarSeccion(id) {
  const db = getPool();
  const fotos = await db.query("SELECT foto FROM seccion_fotos WHERE seccion_id = $1", [Number(id)]);
  const row = await db.query("DELETE FROM secciones WHERE id = $1 RETURNING id", [Number(id)]);
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return fotos.rows.map((item) => item.foto);
}

async function guardarBloques(bloques) {
  if (!bloques || typeof bloques !== "object") throw fallo("seccion");
  const db = getPool();
  const tareas = [];
  for (const bloque of BLOQUES) {
    if (bloques[bloque] == null) continue;
    tareas.push(db.query(
      `INSERT INTO ajustes (clave, valor) VALUES ($1, $2)
       ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor`,
      ["seccion_" + bloque, bloques[bloque] ? "1" : "0"]
    ));
  }
  if (Array.isArray(bloques.orden)) {
    const permitidas = new Set(["bio", ...BLOQUES]);
    const orden = [];
    for (const item of bloques.orden) {
      const clave = String(item || "");
      if ((permitidas.has(clave) || /^s-\d+$/.test(clave)) && !orden.includes(clave)) orden.push(clave);
    }
    tareas.push(db.query(
      `INSERT INTO ajustes (clave, valor) VALUES ('orden_apartados', $1)
       ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor`,
      [orden.join(",")]
    ));
  }
  if (tareas.length) await Promise.all(tareas);
}

async function crearTrabajo(body, guardarFoto) {
  const titulo = parIdioma(body, "titulo", 80);
  const detalle = parIdioma(body, "detalle", 160);
  if (!body.foto) throw fallo("falta");
  const foto = guardarFoto(body.foto);
  const db = getPool();
  let artistaId = null;
  if (body.artista_id != null && String(body.artista_id).trim() !== "") {
    const id = Number(body.artista_id);
    if (!Number.isInteger(id)) throw fallo("falta");
    const existe = await db.query("SELECT 1 FROM artistas WHERE id = $1", [id]);
    if (!existe.rows[0]) throw fallo("falta");
    artistaId = id;
  }
  if (artistaId == null) throw fallo("falta");
  try {
    const row = await db.query(
      `INSERT INTO trabajos (artista_id, titulo_es, titulo_en, detalle_es, detalle_en, simbolo, foto, reciente, curado, orden)
       VALUES ($1, $2, $3, $4, $5, 'custom', $6, $7, $8, (SELECT COALESCE(MAX(orden), 0) + 1 FROM trabajos))
       RETURNING id`,
      [artistaId, titulo.es || "", titulo.en || "", detalle.es || "", detalle.en || "", foto, body.reciente !== false, body.curado === true]
    );
    return { id: row.rows[0].id, foto };
  } catch (err) {
    if (foto.startsWith("uploads/")) {
      fs.rmSync(path.join(dirUploads(), path.basename(foto)), { force: true });
    }
    if (err && err.code === "23505") throw fallo("repetido");
    throw err;
  }
}

async function actualizarTrabajo(id, body, guardarFoto) {
  const db = getPool();
  const actual = await db.query(
    "SELECT id, foto, artista_id, titulo_es, titulo_en, detalle_es, detalle_en FROM trabajos WHERE id = $1",
    [Number(id)]
  );
  if (!actual.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  const previo = actual.rows[0];
  const titulo = body.titulo_es != null || body.titulo_en != null || body.titulo != null
    ? guardarPar(body, "titulo", 80, previo)
    : { es: previo.titulo_es || "", en: previo.titulo_en || "" };
  const detalle = body.detalle_es != null || body.detalle_en != null || body.detalle != null
    ? guardarPar(body, "detalle", 160, previo)
    : { es: previo.detalle_es || "", en: previo.detalle_en || "" };
  let artistaId = previo.artista_id;
  if (body.artista_id != null && String(body.artista_id).trim() !== "") {
    const nextId = Number(body.artista_id);
    if (!Number.isInteger(nextId)) throw fallo("falta");
    const existe = await db.query("SELECT 1 FROM artistas WHERE id = $1", [nextId]);
    if (!existe.rows[0]) throw fallo("falta");
    artistaId = nextId;
  }
  let foto = previo.foto || "";
  let reemplazo = "";
  if (body.foto) {
    reemplazo = guardarFoto(body.foto);
    foto = reemplazo;
  }
  try {
    await db.query(
      `UPDATE trabajos
       SET artista_id = $1, titulo_es = $2, titulo_en = $3, detalle_es = $4, detalle_en = $5, foto = $6
       WHERE id = $7`,
      [artistaId, titulo.es || "", titulo.en || "", detalle.es || "", detalle.en || "", foto, Number(id)]
    );
  } catch (err) {
    if (reemplazo.startsWith("uploads/")) {
      fs.rmSync(path.join(dirUploads(), path.basename(reemplazo)), { force: true });
    }
    if (err && err.code === "23505") throw fallo("repetido");
    throw err;
  }
  return { fotoAnterior: reemplazo ? previo.foto || "" : "" };
}

async function borrarTrabajo(id) {
  const db = getPool();
  const row = await db.query("DELETE FROM trabajos WHERE id = $1 RETURNING foto", [Number(id)]);
  if (!row.rows[0]) {
    const error = new Error("No encontrado");
    error.status = 404;
    error.codigo = "no";
    throw error;
  }
  return row.rows[0].foto || "";
}

async function ordenarTrabajos(ids) {
  if (!Array.isArray(ids) || !ids.length) throw fallo("falta");
  const wanted = [];
  const vistos = new Set();
  for (const raw of ids) {
    const id = Number(raw);
    if (!Number.isInteger(id) || id < 1 || vistos.has(id)) continue;
    vistos.add(id);
    wanted.push(id);
  }
  if (!wanted.length) throw fallo("falta");
  const db = getPool();
  const all = await db.query("SELECT id FROM trabajos ORDER BY orden ASC, id ASC");
  const allIds = all.rows.map((row) => row.id);
  for (const id of wanted) {
    if (!allIds.includes(id)) throw fallo("falta");
  }
  const positions = wanted.map((id) => allIds.indexOf(id)).sort((a, b) => a - b);
  const rest = allIds.filter((id) => !vistos.has(id));
  const next = rest.slice();
  next.splice(positions[0], 0, ...wanted);
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    for (let i = 0; i < next.length; i += 1) {
      await client.query("UPDATE trabajos SET orden = $1 WHERE id = $2", [i + 1, next[i]]);
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
  return { ok: true, total: next.length };
}

async function ordenarEstudioFotos(ids) {
  if (!Array.isArray(ids) || !ids.length) throw fallo("falta");
  const wanted = [];
  const vistos = new Set();
  for (const raw of ids) {
    const id = Number(raw);
    if (!Number.isInteger(id) || id < 1 || vistos.has(id)) continue;
    vistos.add(id);
    wanted.push(id);
  }
  if (!wanted.length) throw fallo("falta");
  const db = getPool();
  const all = await db.query("SELECT id FROM estudio_fotos ORDER BY orden ASC, id ASC");
  const allIds = all.rows.map((row) => row.id);
  for (const id of wanted) {
    if (!allIds.includes(id)) throw fallo("falta");
  }
  const positions = wanted.map((id) => allIds.indexOf(id)).sort((a, b) => a - b);
  const rest = allIds.filter((id) => !vistos.has(id));
  const next = rest.slice();
  next.splice(positions[0], 0, ...wanted);
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    for (let i = 0; i < next.length; i += 1) {
      await client.query("UPDATE estudio_fotos SET orden = $1 WHERE id = $2", [i + 1, next[i]]);
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
  return { ok: true, total: next.length };
}

async function guardarSesion(tokenHash, correo, expira) {
  await getPool().query(
    `INSERT INTO sesion_admin (token_hash, correo, expira) VALUES ($1, $2, $3)`,
    [tokenHash, correo, expira]
  );
}

async function leerSesionGuardada(tokenHash) {
  const db = getPool();
  await db.query("DELETE FROM sesion_admin WHERE expira <= NOW()");
  const row = await db.query(
    "SELECT correo FROM sesion_admin WHERE token_hash = $1 AND expira > NOW()",
    [tokenHash]
  );
  return row.rows[0] || null;
}

async function borrarSesionGuardada(tokenHash) {
  await getPool().query("DELETE FROM sesion_admin WHERE token_hash = $1", [tokenHash]);
}

async function borrarSesionesCorreo(correo) {
  await getPool().query("DELETE FROM sesion_admin WHERE lower(correo) = lower($1)", [correo]);
}

async function leerIntento(clave, segundos) {
  const row = await getPool().query(
    `SELECT n, ultimo FROM limite_intento
     WHERE clave = $1 AND desde > NOW() - make_interval(secs => $2::int)`,
    [String(clave).slice(0, 160), segundos]
  );
  return row.rows[0] || null;
}

async function sumarIntento(clave, segundos) {
  await getPool().query(
    `INSERT INTO limite_intento (clave, n, desde, ultimo)
     VALUES ($1, 1, NOW(), NOW())
     ON CONFLICT (clave) DO UPDATE SET
       n = CASE WHEN limite_intento.desde <= NOW() - make_interval(secs => $2::int) THEN 1 ELSE limite_intento.n + 1 END,
       desde = CASE WHEN limite_intento.desde <= NOW() - make_interval(secs => $2::int) THEN NOW() ELSE limite_intento.desde END,
       ultimo = NOW()`,
    [String(clave).slice(0, 160), segundos]
  );
}

async function limpiarIntento(clave) {
  await getPool().query("DELETE FROM limite_intento WHERE clave = $1", [String(clave).slice(0, 160)]);
}

async function leerDepositoCentavos() {
  const row = await getPool().query("SELECT valor FROM ajustes WHERE clave = 'deposito_centavos'");
  const n = Number(row.rows[0] && row.rows[0].valor);
  if (Number.isInteger(n) && n >= 100000 && n <= 500000000) return n;
  return 10000000;
}

async function guardarDepositoCentavos(centavos) {
  const n = Number(centavos);
  if (!Number.isInteger(n) || n < 100000 || n > 500000000) throw fallo("pago");
  await getPool().query(
    `INSERT INTO ajustes (clave, valor) VALUES ('deposito_centavos', $1)
     ON CONFLICT (clave) DO UPDATE SET valor = EXCLUDED.valor`,
    [String(n)]
  );
  return n;
}

async function crearPagoPendiente(pago) {
  const referencia = String(pago.referencia || "").trim().slice(0, 80);
  const concepto = pago.concepto === "flash" ? "flash" : "deposito";
  const centavos = Number(pago.centavos);
  const nombre = textoLibre(pago.nombre || "", 80);
  let solicitudId = null;
  if (pago.solicitud_id != null && String(pago.solicitud_id).trim() !== "") {
    const id = Number(pago.solicitud_id);
    if (!Number.isInteger(id) || id < 1) throw fallo("pago");
    const existe = await getPool().query("SELECT id FROM solicitudes WHERE id = $1", [id]);
    if (!existe.rows[0]) throw fallo("pago");
    solicitudId = id;
  }
  if (!referencia || !Number.isInteger(centavos) || centavos < 100000) throw fallo("pago");
  const transaccion = "pending-" + referencia;
  await getPool().query(
    `INSERT INTO pago_wompi (transaccion, referencia, estado, centavos, moneda, concepto, solicitud_id, nombre, creado, actualizado)
     VALUES ($1, $2, 'PENDING', $3, 'COP', $4, $5, $6, NOW(), NOW())
     ON CONFLICT (transaccion) DO UPDATE SET
       estado = 'PENDING',
       centavos = EXCLUDED.centavos,
       concepto = EXCLUDED.concepto,
       solicitud_id = EXCLUDED.solicitud_id,
       nombre = EXCLUDED.nombre,
       actualizado = NOW()`,
    [transaccion, referencia, centavos, concepto, solicitudId, nombre]
  );
  return { referencia, centavos, concepto, solicitud_id: solicitudId, nombre };
}

async function guardarPagoWompi(pago) {
  const db = getPool();
  const referencia = String(pago.referencia || "").trim().slice(0, 80);
  const previo = referencia
    ? await db.query(
      `SELECT concepto, solicitud_id, nombre FROM pago_wompi
       WHERE referencia = $1
       ORDER BY CASE WHEN transaccion LIKE 'pending-%' THEN 0 ELSE 1 END, actualizado DESC
       LIMIT 1`,
      [referencia]
    )
    : { rows: [] };
  const meta = previo.rows[0] || {};
  const concepto = pago.concepto || meta.concepto || "deposito";
  const solicitudId = pago.solicitud_id != null ? pago.solicitud_id : (meta.solicitud_id || null);
  const nombre = pago.nombre != null ? pago.nombre : (meta.nombre || "");
  await db.query(
    `INSERT INTO pago_wompi (transaccion, referencia, estado, centavos, moneda, concepto, solicitud_id, nombre, actualizado)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
     ON CONFLICT (transaccion) DO UPDATE SET
       referencia = EXCLUDED.referencia,
       estado = EXCLUDED.estado,
       centavos = EXCLUDED.centavos,
       moneda = EXCLUDED.moneda,
       concepto = EXCLUDED.concepto,
       solicitud_id = COALESCE(EXCLUDED.solicitud_id, pago_wompi.solicitud_id),
       nombre = CASE WHEN EXCLUDED.nombre <> '' THEN EXCLUDED.nombre ELSE pago_wompi.nombre END,
       actualizado = NOW()`,
    [pago.transaccion, referencia, pago.estado, pago.centavos, pago.moneda, concepto, solicitudId, nombre]
  );
  if (referencia) {
    await db.query(
      `DELETE FROM pago_wompi WHERE referencia = $1 AND transaccion LIKE 'pending-%' AND transaccion <> $2`,
      [referencia, pago.transaccion]
    );
  }
  if (solicitudId && String(pago.estado || "").toUpperCase() === "APPROVED") {
    await db.query(
      `UPDATE solicitudes SET estado = CASE
         WHEN estado IN ('confirmada', 'realizada', 'no_concretada') THEN estado
         ELSE 'deposito'
       END WHERE id = $1`,
      [solicitudId]
    );
  }
}

async function listarPagos() {
  const rows = await getPool().query(
    `SELECT p.transaccion, p.referencia, p.estado, p.centavos, p.moneda, p.concepto,
            p.solicitud_id, p.nombre, p.creado, p.actualizado,
            s.nombre AS solicitud_nombre, s.telefono AS solicitud_telefono, s.estado AS solicitud_estado
     FROM pago_wompi p
     LEFT JOIN solicitudes s ON s.id = p.solicitud_id
     ORDER BY COALESCE(p.actualizado, p.creado) DESC
     LIMIT 200`
  );
  return rows.rows;
}

module.exports = {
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
  actualizarEstadoSolicitud,
  actualizarSolicitud,
  listarSolicitudes,
  leerSitio,
  guardarHeroFoto,
  asegurarSolicitudesDemo,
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
  guardarSesion,
  leerSesionGuardada,
  borrarSesionGuardada,
  borrarSesionesCorreo,
  leerIntento,
  sumarIntento,
  limpiarIntento,
  leerDepositoCentavos,
  guardarDepositoCentavos,
  crearPagoPendiente,
  guardarPagoWompi,
  listarPagos,
};
