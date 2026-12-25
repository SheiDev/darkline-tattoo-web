// Ejecutar únicamente contra una base temporal vacía creada para esta prueba.
const assert = require("node:assert/strict");
const url = new URL(process.env.QA_DATABASE_URL || "about:blank");
if (!["localhost", "127.0.0.1"].includes(url.hostname) || !/^\/darkline_qa_[a-z0-9]+$/.test(url.pathname)) {
  throw new Error("Se requiere una base local temporal darkline_qa_*.");
}
process.env.DATABASE_URL = url.toString();
process.env.ADMIN_EMAIL = "qa@example.invalid";
process.env.ADMIN_PASSWORD = "temporary-qa-fixture";
const db = require("../src/db");

async function main() {
  const pool = db.getPool();
  try {
    const existing = await pool.query("SELECT to_regclass('public.solicitudes') AS tabla");
    assert.equal(existing.rows[0].tabla, null, "La base de pruebas debe estar vacía");
    await db.ensureSchema();
    const artistas = await pool.query("SELECT slug FROM artistas ORDER BY id LIMIT 1");
    assert.ok(artistas.rows[0], "El esquema debe incluir artistas");
    const datos = { tipo: "cita", artista: artistas.rows[0].slug, nombre: "Prueba QA",
      telefono: "3000000000", tinta: "negro", tamano: "10 cm", zona: "brazo",
      idea: "Cita de prueba", cuando: "2030-05-15", hora: "10:00" };
    const { id } = await db.crearSolicitud(datos);
    let lista = await db.listarSolicitudes();
    assert.ok(lista.some(s => s.id === id && s.nombre === datos.nombre));
    await db.actualizarSolicitud(id, { campos: { ...datos, nombre: "Prueba editada", origen: "web" } });
    lista = await db.listarSolicitudes();
    assert.ok(lista.some(s => s.id === id && s.nombre === "Prueba editada"));
    await db.ensureSchema();
    lista = await db.listarSolicitudes();
    assert.ok(lista.some(s => s.id === id && s.nombre === "Prueba editada"));
    console.log("OK: esquema inicial, creación, lectura, edición y persistencia tras reinicializar.");
  } finally {
    await pool.end();
  }
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
