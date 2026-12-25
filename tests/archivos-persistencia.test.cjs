const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

test("Una imagen guardada permanece disponible en otro proceso", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "darkline-imagen-qa-"));
  const env = { ...process.env, IMAGE_STORAGE: "local", UPLOADS_DIR: dir };
  const modulo = path.resolve(__dirname, "../src/archivos.js");
  const bytes = Buffer.from("imagen de prueba");
  let archivo;
  try {
    const ruta = execFileSync(process.execPath, ["-e",
      "const m=require(process.argv[1]);m.guardarImagen(Buffer.from('imagen de prueba'),'png').then(r=>process.stdout.write(r)).catch(e=>{console.error(e);process.exitCode=1})", modulo
    ], { env, encoding: "utf8" });
    assert.match(ruta, /^uploads\/[a-f0-9]{32}\.png$/);
    archivo = path.join(dir, path.basename(ruta));
    const leido = execFileSync(process.execPath, ["-e",
      "const fs=require('node:fs');const path=require('node:path');const m=require(process.argv[1]);process.stdout.write(fs.readFileSync(path.join(m.dirUploads(),process.argv[2])))",
      modulo, path.basename(ruta)
    ], { env });
    assert.deepEqual(leido, bytes);
  } finally {
    if (archivo && path.dirname(path.resolve(archivo)) === path.resolve(dir)) fs.rmSync(archivo, { force: true });
    fs.rmdirSync(dir);
  }
});
