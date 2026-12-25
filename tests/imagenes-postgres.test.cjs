const test = require("node:test");
const assert = require("node:assert/strict");
const { Client } = require("pg");

test("El almacenamiento PostgreSQL usa el adaptador de base de datos", async () => {
  const db = require("../src/db");
  const original = db.getPool;
  const modo = process.env.IMAGE_STORAGE;
  const filas = new Map();
  db.getPool = () => ({
    async query(sql, [nombre, contenido]) {
      if (sql.startsWith("INSERT")) filas.set(nombre, contenido);
      if (sql.startsWith("DELETE")) filas.delete(nombre);
      return { rows: sql.startsWith("SELECT") && filas.has(nombre) ? [{ contenido: filas.get(nombre) }] : [] };
    }
  });
  process.env.IMAGE_STORAGE = "postgres";
  try {
    const archivos = require("../src/archivos");
    const contenido = Buffer.from("imagen de prueba");
    const ruta = await archivos.guardarImagen(contenido, "png");
    assert.deepEqual(await archivos.leerImagen(ruta), contenido);
    await archivos.borrarImagen(ruta);
    assert.equal(await archivos.leerImagen(ruta), null);
  } finally {
    db.getPool = original;
    if (modo === undefined) delete process.env.IMAGE_STORAGE;
    else process.env.IMAGE_STORAGE = modo;
  }
});

test("Las imágenes se guardan y recuperan desde PostgreSQL", {
  skip: !process.env.QA_DATABASE_URL
}, async () => {
  const url = new URL(process.env.QA_DATABASE_URL);
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname));
  const cliente = new Client({ connectionString: url.toString(), connectionTimeoutMillis: 3000 });
  await cliente.connect();
  const db = require("../src/db");
  const original = db.getPool;
  const modo = process.env.IMAGE_STORAGE;
  db.getPool = () => cliente;
  process.env.IMAGE_STORAGE = "postgres";
  try {
    await cliente.query("CREATE TEMP TABLE imagenes_subidas (nombre TEXT PRIMARY KEY, contenido BYTEA NOT NULL)");
    const archivos = require("../src/archivos");
    const contenido = Buffer.from("imagen de prueba");
    const ruta = await archivos.guardarImagen(contenido, "png");
    assert.deepEqual(await archivos.leerImagen(ruta), contenido);
    const fila = await cliente.query("SELECT contenido FROM imagenes_subidas WHERE nombre = $1", [ruta.slice(8)]);
    assert.deepEqual(fila.rows[0].contenido, contenido);
    await archivos.borrarImagen(ruta);
    assert.equal(await archivos.leerImagen(ruta), null);
  } finally {
    db.getPool = original;
    if (modo === undefined) delete process.env.IMAGE_STORAGE;
    else process.env.IMAGE_STORAGE = modo;
    await cliente.end();
  }
});
