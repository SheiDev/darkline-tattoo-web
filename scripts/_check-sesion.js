const fs = require("fs");
const { loadEnv } = require("../src/env");

loadEnv();

function cookiePair(setCookie) {
  const first = Array.isArray(setCookie) ? setCookie[0] : setCookie;
  if (!first) return "";
  return first.split(";")[0];
}

function flags(setCookie) {
  const first = Array.isArray(setCookie) ? setCookie[0] : setCookie;
  if (!first) return "";
  return first
    .split(";")
    .slice(1)
    .map((part) => part.trim())
    .join("; ");
}

async function main() {
  const base = "http://127.0.0.1:3000";
  const correo = process.env.ADMIN_EMAIL;
  const clave = process.env.ADMIN_PASSWORD;
  const otro = await fetch(base + "/api/sesion", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ correo: "nadie@darkline.local", clave }),
  });
  const bad = await fetch(base + "/api/sesion", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ correo, clave: "no-es-la-clave" }),
  });
  const otroBody = await otro.text();
  const badBody = await bad.text();
  const good = await fetch(base + "/api/sesion", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ correo, clave }),
  });
  const setCookie = typeof good.headers.getSetCookie === "function"
    ? good.headers.getSetCookie()
    : [good.headers.get("set-cookie") || ""];
  const goodBody = await good.text();
  const pair = cookiePair(setCookie);
  const me = await fetch(base + "/api/sesion", { headers: { cookie: pair } });
  const meBody = await me.text();
  const anon = await fetch(base + "/api/sesion");
  const anonBody = await anon.text();
  const registro = await fetch(base + "/api/registro", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  const cuentas = await fetch(base + "/api/cuentas", { method: "POST" });
  const cerrar = await fetch(base + "/api/sesion/cerrar", {
    method: "POST",
    headers: { cookie: pair },
  });
  const cerrarCookie = typeof cerrar.headers.getSetCookie === "function"
    ? cerrar.headers.getSetCookie()
    : [cerrar.headers.get("set-cookie") || ""];
  const despues = await fetch(base + "/api/sesion", { headers: { cookie: pair } });
  const despuesBody = await despues.text();
  const page = await fetch(base + "/");
  const html = await page.text();
  const joined = otroBody + badBody + goodBody + meBody + anonBody + despuesBody + setCookie.join("");
  console.log(JSON.stringify({
    otroCorreo: otro.status,
    mala: bad.status,
    malaBody: badBody,
    buena: good.status,
    buenaBody: goodBody,
    cookieFlags: flags(setCookie),
    cookieTieneClave: setCookie.join("").includes(clave),
    cookieHttpOnly: /HttpOnly/i.test(setCookie.join("")),
    cookieSameSiteLax: /SameSite=Lax/i.test(setCookie.join("")),
    getConCookie: me.status,
    getBody: meBody,
    getSinCookie: anon.status,
    anonBody,
    registro: registro.status,
    cuentas: cuentas.status,
    cerrar: cerrar.status,
    cerrarFlags: flags(cerrarCookie),
    getTrasCerrar: despues.status,
    trasCerrar: despuesBody,
    respuestasIncluyenClave: joined.includes(clave),
    respuestasIncluyenHash: /\$2[aby]\$/.test(joined),
    paginaTieneDialogo: html.includes('id="form-sesion"') && html.includes('data-open="sesion"'),
    paginaTieneFetch: html.includes('fetch("/api/sesion"'),
    paginaNoTieneClave: !html.includes(clave),
    correoEsperado: goodBody.includes(correo),
  }, null, 2));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
