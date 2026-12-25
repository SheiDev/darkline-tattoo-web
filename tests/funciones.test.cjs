const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("../client/node_modules/typescript");
const { dirUploads } = require("../src/archivos");

function cargarTypeScript(nombre) {
  const fuente = fs.readFileSync(path.join(__dirname, "../client/src", nombre), "utf8");
  const codigo = ts.transpileModule(fuente, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const modulo = { exports: {} };
  new Function("exports", codigo)(modulo.exports);
  return modulo.exports;
}

test("WhatsApp conserva el número internacional y el mensaje", () => {
  const { enlaceWhatsApp } = cargarTypeScript("whatsapp.ts");
  assert.equal(enlaceWhatsApp(""), undefined);
  const url = new URL(enlaceWhatsApp("+57 300 123 4567", "Hola, ¿cómo estás?"));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/573001234567");
  assert.equal(url.searchParams.get("text"), "Hola, ¿cómo estás?");
});

test("Las banderas usan el código de país normalizado", () => {
  const { urlBanderaPais, nombrePais } = cargarTypeScript("paises.ts");
  assert.equal(urlBanderaPais(" kr "), "/flag-icons/flags/4x3/kr.svg");
  assert.equal(urlBanderaPais("ES"), "/flag-icons/flags/4x3/es.svg");
  assert.equal(urlBanderaPais(""), "");
  assert.ok(nombrePais("KR", "es"));
});

test("La carpeta de imágenes admite un volumen persistente", () => {
  const anterior = process.env.UPLOADS_DIR;
  try {
    process.env.UPLOADS_DIR = path.join(__dirname, "imagenes");
    assert.equal(dirUploads(), path.join(__dirname, "imagenes"));
  } finally {
    if (anterior === undefined) delete process.env.UPLOADS_DIR;
    else process.env.UPLOADS_DIR = anterior;
  }
});
