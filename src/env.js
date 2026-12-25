const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function loadEnv() {
  const file = path.join(root, ".env");
  const example = path.join(root, ".env.example");
  if (!fs.existsSync(file) && fs.existsSync(example)) {
    fs.copyFileSync(example, file);
    console.log("Se creó .env desde .env.example. Las claves son solo de desarrollo.");
  }
  if (!fs.existsSync(file)) return;
  const text = fs.readFileSync(file, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] == null || process.env[key] === "") process.env[key] = value;
  }
}

function parseDatabaseUrl(url) {
  const match = String(url || "").match(
    /^postgres(?:ql)?:\/\/([^:]+):([^@]+)@([^:/]+):(\d+)\/([^?]+)/
  );
  if (!match) return null;
  return {
    user: decodeURIComponent(match[1]),
    password: decodeURIComponent(match[2]),
    host: match[3],
    port: Number(match[4]),
    database: decodeURIComponent(match[5]),
  };
}

const FALLO_POSTGRES = [
  "No se pudo usar Postgres.",
  "Docker no está instalado o no respondió, así que docker compose no levantó la base.",
  "El esquema quedó en sql/001_schema.sql y los datos en sql/002_seed.sql.",
  "No se cambió a SQLite.",
  "Revisa DATABASE_URL en .env (hay un ejemplo en .env.example) y vuelve a ejecutar pnpm start.",
].join("\n");

module.exports = { loadEnv, root, parseDatabaseUrl, FALLO_POSTGRES };
