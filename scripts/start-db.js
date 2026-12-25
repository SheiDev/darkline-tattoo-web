const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");
const { loadEnv, root, parseDatabaseUrl, FALLO_POSTGRES } = require("../src/env");

loadEnv();

const db = parseDatabaseUrl(process.env.DATABASE_URL);
const clusterDir = path.join(root, ".local-postgres-data");

function fail(extra) {
  console.error(FALLO_POSTGRES);
  if (extra) console.error(extra);
  process.exit(1);
}

if (!db) {
  fail("DATABASE_URL no tiene la forma postgres://usuario:clave@host:puerto/base");
}

function run(bin, args, extraEnv, options = {}) {
  return spawnSync(bin, args, {
    encoding: options.stdio === "inherit" ? undefined : "utf8",
    cwd: root,
    env: { ...process.env, ...extraEnv },
    stdio: options.stdio,
    timeout: options.timeout,
  });
}

function commandMissing(result) {
  return result.error && (result.error.code === "ENOENT" || result.error.code === "EINVAL");
}

function psql(database, sql) {
  const bin = findBin("psql.exe") || findBin("psql");
  if (!bin) return { status: 1, stdout: "", stderr: "" };
  return run(
    bin,
    ["-h", db.host, "-p", String(db.port), "-U", db.user, "-d", database, "-v", "ON_ERROR_STOP=1", "-c", sql],
    { PGPASSWORD: db.password, PGCONNECT_TIMEOUT: "5" }
  );
}

function canQuery() {
  return psql(db.database, "SELECT 1").status === 0;
}

function serverAccepts() {
  const ready = findBin("pg_isready.exe") || findBin("pg_isready");
  if (!ready) return psql("postgres", "SELECT 1").status === 0;
  const result = run(ready, ["-h", db.host, "-p", String(db.port), "-U", db.user, "-d", "postgres", "-t", "3"]);
  return result.status === 0;
}

function ensureDatabase() {
  if (canQuery()) return true;
  if (!serverAccepts()) return false;
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(db.database)) return false;
  if (db.database !== "postgres") psql("postgres", `CREATE DATABASE ${db.database}`);
  return canQuery();
}

function findBin(name) {
  const versions = ["17", "16", "15"];
  for (const version of versions) {
    const candidate = path.join("C:\\Program Files\\PostgreSQL", version, "bin", name);
    if (fs.existsSync(candidate)) return candidate;
  }
  const probe = run(process.platform === "win32" ? "where.exe" : "which", [name.replace(/\.exe$/, "")]);
  if (probe.status === 0) {
    const line = probe.stdout.split(/\r?\n/).map((item) => item.trim()).find(Boolean);
    if (line) return line;
  }
  return null;
}

function localHost() {
  return db.host === "127.0.0.1" || db.host === "localhost";
}

function limpiarPidObsoleto(pgCtl) {
  const pidFile = path.join(clusterDir, "postmaster.pid");
  if (!fs.existsSync(pidFile)) return true;

  const status = run(pgCtl, ["status", "-D", clusterDir], {}, { timeout: 5000 });
  if (status.status === 0) return true;
  if (status.status !== 3 || !/no server running/i.test(`${status.stdout || ""} ${status.stderr || ""}`)) return false;

  const pid = Number(fs.readFileSync(pidFile, "utf8").split(/\r?\n/)[0]);
  if (!Number.isSafeInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return false;
  } catch (error) {
    // EPERM in Windows can mean the process exists but is not inspectable here.
    if (error.code !== "ESRCH") return false;
  }

  fs.unlinkSync(pidFile);
  console.log("Se limpió el archivo PID obsoleto del Postgres local.");
  return true;
}

function dockerUp() {
  const check = run("docker", ["--version"], {}, { timeout: 8000 });
  if (commandMissing(check) || check.status !== 0) return false;
  if (!db.user || !db.password || !db.database) return false;
  console.log("Docker respondió. Levantando Postgres con docker compose...");
  const up = run("docker", ["compose", "-f", path.join(root, "docker-compose.yml"), "up", "-d"], {
    POSTGRES_USER: db.user,
    POSTGRES_PASSWORD: db.password,
    POSTGRES_DB: db.database,
  }, { timeout: 120000 });
  if (up.stdout) process.stdout.write(up.stdout);
  if (up.stderr) process.stderr.write(up.stderr);
  return up.status === 0;
}

function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    if (serverAccepts()) return true;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250);
  }
  return false;
}

function startLocalCluster() {
  const pgCtl = findBin("pg_ctl.exe") || findBin("pg_ctl");
  const initdb = findBin("initdb.exe") || findBin("initdb");
  if (!pgCtl || !initdb) return false;
  if (!localHost()) {
    console.error(`DATABASE_URL apunta a ${db.host}, no a esta máquina. No se creó un clúster local.`);
    return false;
  }

  const versionFile = path.join(clusterDir, "PG_VERSION");
  if (!fs.existsSync(versionFile)) {
    const pwFile = path.join(os.tmpdir(), `darkline-pw-${process.pid}`);
    fs.writeFileSync(pwFile, db.password, "utf8");
    console.log("Creando el Postgres de desarrollo de este proyecto...");
    const attempts = [
      ["-D", clusterDir, "-U", db.user, "--pwfile", pwFile, "--auth=scram-sha-256", "--encoding=UTF8", "--locale=C"],
      ["-D", clusterDir, "-U", db.user, "--pwfile", pwFile, "--auth=scram-sha-256", "--encoding=UTF8"],
    ];
    let ready = false;
    try {
      for (const args of attempts) {
        if (fs.existsSync(clusterDir)) fs.rmSync(clusterDir, { recursive: true, force: true });
        const init = run(initdb, args);
        if (init.stdout) process.stdout.write(init.stdout);
        if (init.stderr) process.stderr.write(init.stderr);
        if (init.status === 0 && fs.existsSync(versionFile)) {
          ready = true;
          break;
        }
      }
    } finally {
      fs.rmSync(pwFile, { force: true });
    }
    if (!ready) return false;
  }

  if (serverAccepts()) return true;
  if (!limpiarPidObsoleto(pgCtl)) return false;
  console.log(`Arrancando Postgres de desarrollo en 127.0.0.1:${db.port}...`);
  run(pgCtl, [
    "-D", clusterDir,
    "-l", path.join(clusterDir, "server.log"),
    "start",
    "-w",
    "-t", "60",
    "-o", `-h 127.0.0.1 -p ${db.port}`,
  ], {}, { stdio: "inherit", timeout: 65000 });
  return serverAccepts();
}

if (!ensureDatabase()) {
  if (!serverAccepts()) {
    const dockerOk = dockerUp() && waitForServer();
    if (!dockerOk) startLocalCluster();
    waitForServer();
  }
}

if (!ensureDatabase()) {
  fail(`No hubo respuesta de ${db.user}@${db.host}:${db.port}/${db.database}.`);
}

console.log(`Postgres de desarrollo listo en ${db.host}:${db.port}, base ${db.database}.`);
