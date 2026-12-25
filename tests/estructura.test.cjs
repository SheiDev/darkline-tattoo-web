const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { diaTentativo, horaTentativa } = require("../src/datos-solicitud");

test("Los textos se cargan antes de cada página", () => {
  for (const [pagina, script] of [["index", "pagina"], ["panel", "panel"], ["solicitudes", "solicitudes"]]) {
    const carpeta = path.join(__dirname, "../preview/web");
    const html = fs.readFileSync(path.join(carpeta, pagina + ".html"), "utf8");
    const textos = html.indexOf('src="textos-' + script + '.js');
    const principal = html.indexOf('src="' + script + '.js');
    assert.ok(textos >= 0 && principal > textos);
    const contexto = vm.createContext({});
    vm.runInContext(fs.readFileSync(path.join(carpeta, "textos-" + script + ".js"), "utf8"), contexto);
    assert.equal(vm.runInContext("Boolean(i18n.es && i18n.en)", contexto), true);
  }
});

test("Las fechas de solicitudes conservan su formato", () => {
  assert.equal(diaTentativo("2030-05-15"), "2030-05-15");
  assert.equal(horaTentativa("10:30"), "10:30");
  assert.throws(() => diaTentativo("2030-02-30"));
  assert.throws(() => horaTentativa("25:00"));
});
