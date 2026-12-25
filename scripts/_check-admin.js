const { loadEnv } = require("../src/env");
const { Client } = require("pg");

loadEnv();

async function main() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const rows = await client.query(
    "SELECT correo, unico, (clave_hash LIKE '$2%') AS bcrypt, length(clave_hash)::int AS largo FROM administrador"
  );
  const count = await client.query("SELECT COUNT(*)::int AS n FROM administrador");
  let segunda = "insert-ok";
  try {
    await client.query(
      "INSERT INTO administrador (correo, clave_hash) VALUES ('otro@darkline.local', 'no-es-hash')"
    );
  } catch (err) {
    segunda = err.code;
  }
  const after = await client.query("SELECT COUNT(*)::int AS n FROM administrador");
  console.log(JSON.stringify({
    filas: rows.rows,
    antes: count.rows[0].n,
    segunda,
    despues: after.rows[0].n,
  }));
  await client.end();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
