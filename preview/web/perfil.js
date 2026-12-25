(function () {
    if (document.getElementById("perfil") || !document.getElementById("top")) return;

    const textos = {
        es: {
            hola: "Hola, ",
            solicitudes: "Solicitudes",
            editarPagina: "Editar página",
            cambiarClave: "Cambiar contraseña",
            salir: "Cerrar sesión",
            sesionSalirMal: "No se pudo cerrar la sesión.",
            claveActual: "Contraseña actual",
            claveNueva: "Contraseña nueva",
            claveNueva2: "Repetir contraseña nueva",
            claveOk: "Contraseña actualizada",
            claveActualMal: "La contraseña actual no coincide.",
            claveCorta: "La contraseña nueva necesita al menos 8 caracteres.",
            claveIgual: "La contraseña nueva tiene que ser distinta.",
            claveDistinta: "Las contraseñas nuevas no coinciden.",
            claveActualVacia: "Escribe la contraseña actual.",
            reglaLarga: "Mínimo 8 caracteres",
            reglaMayus: "Una letra mayúscula",
            reglaMinus: "Una letra minúscula",
            reglaNumero: "Un número",
            reglaSimbolo: "Un símbolo",
            reglaDistinta: "Distinta de la contraseña actual",
            reglaCoincide: "Las dos contraseñas nuevas coinciden",
            claveMal: "No se pudo cambiar la contraseña.",
            verClave: "Mostrar contraseña",
            ocultarClave: "Ocultar contraseña",
            cerrar: "Cerrar"
        },
        en: {
            hola: "Hi, ",
            solicitudes: "Requests",
            editarPagina: "Edit page",
            cambiarClave: "Change password",
            salir: "Sign out",
            sesionSalirMal: "The session could not be closed.",
            claveActual: "Current password",
            claveNueva: "New password",
            claveNueva2: "Repeat the new password",
            claveOk: "Password updated",
            claveActualMal: "The current password does not match.",
            claveCorta: "The new password needs at least 8 characters.",
            claveIgual: "The new password has to be different.",
            claveDistinta: "The new passwords do not match.",
            claveActualVacia: "Enter the current password.",
            reglaLarga: "At least 8 characters",
            reglaMayus: "One uppercase letter",
            reglaMinus: "One lowercase letter",
            reglaNumero: "One number",
            reglaSimbolo: "One symbol",
            reglaDistinta: "Different from the current password",
            reglaCoincide: "The two new passwords match",
            claveMal: "The password could not be changed.",
            verClave: "Show password",
            ocultarClave: "Hide password",
            cerrar: "Close"
        }
    };

    const ojo = '<svg viewBox="0 0 32 32" aria-hidden="true"><g class="ojo-abierto"><path d="M8 13 L6 8.2 M12.2 11.2 L11.2 6.2 M16 10.4 L16 5.2 M19.8 11.2 L20.8 6.2 M24 13 L26 8.2"/><path d="M4 18c2.6-5 6.2-7.5 12-7.5S25.4 13 28 18c-2.6 5-6.2 7.5-12 7.5S6.6 23 4 18z"/><circle cx="16" cy="18" r="2.2" fill="currentColor" stroke="none"/></g><g class="ojo-cerrado"><path d="M4 15.6 Q16 20.4 28 15.6"/><path d="M8.4 17 L6.2 21.8 M12.2 17.8 L10.8 22.6 M16 18.2 L16 23.2 M19.8 17.8 L21.2 22.6 M23.6 17 L25.8 21.8"/></g></svg>';

    const wrap = document.querySelector("#top .wrap");
    const perfil = document.createElement("div");
    perfil.className = "perfil";
    perfil.id = "perfil";
    perfil.hidden = true;
    perfil.innerHTML = ''
        + '<button class="tool tool-icon perfil-btn" id="entrar" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="perfil-menu">'
        + '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle><path d="M5.5 19.5c.85-3.35 3.2-5 6.5-5s5.65 1.65 6.5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>'
        + '<span class="saludo" id="saludo"></span>'
        + '<svg class="perfil-caret" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>'
        + '</button>'
        + '<div class="perfil-menu" id="perfil-menu" role="menu" aria-hidden="true">'
        + '<a role="menuitem" id="perfil-solicitudes" href="solicitudes.html" tabindex="-1"></a>'
        + '<a role="menuitem" id="perfil-editar" href="panel.html" tabindex="-1"></a>'
        + '<button type="button" role="menuitem" id="perfil-clave" tabindex="-1"></button>'
        + '<button type="button" role="menuitem" id="perfil-salir" tabindex="-1"></button>'
        + '<p class="nota" id="perfil-error" hidden></p>'
        + '</div>';
    const tools = document.getElementById("tools");
    (tools || wrap).appendChild(perfil);

    const reglas = ["larga", "mayus", "minus", "numero", "simbolo", "distinta", "coincide"];
    const sheet = document.createElement("div");
    sheet.className = "sheet";
    sheet.id = "sesion";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-labelledby", "sesion-title");
    sheet.innerHTML = ''
        + '<article><header><h3 id="sesion-title"></h3><button class="x" type="button" data-close aria-label="Cerrar">×</button></header>'
        + '<form id="form-clave" method="post" action="#sesion" novalidate><div class="fields">'
        + campo("claveActual", "actual", "current-password")
        + campo("claveNueva", "nueva", "new-password")
        + campo("claveNueva2", "nueva2", "new-password")
        + '<ul class="clave-reglas" id="clave-reglas">'
        + reglas.map((regla) => '<li data-regla="' + regla + '"><span class="marca" aria-hidden="true">×</span><span data-regla-texto="' + regla + '"></span></li>').join("")
        + '</ul></div><p class="nota" id="clave-error" hidden></p><button class="btn sec full" type="submit" id="clave-enviar"></button></form></article>';
    const aviso = document.createElement("div");
    aviso.className = "aviso";
    aviso.id = "clave-aviso";
    aviso.setAttribute("role", "status");
    aviso.hidden = true;
    aviso.innerHTML = "<p></p>";
    document.body.append(sheet, aviso);

    function campo(clave, name, auto) {
        return '<label><span data-texto="' + clave + '"></span><span class="clave-campo"><input name="' + name + '" type="password" required maxlength="200" autocomplete="' + auto + '"><button class="ojo" type="button" aria-pressed="false">' + ojo + '</button></span></label>';
    }

    const entrarBtn = document.getElementById("entrar");
    const menu = document.getElementById("perfil-menu");
    const form = document.getElementById("form-clave");
    let sesion = { activa: false };
    let avisoTimer = 0;

    function lang() {
        try { return localStorage.getItem("darkline-lang") === "en" ? "en" : "es"; } catch (e) { return "es"; }
    }
    function t(clave) {
        return textos[lang()][clave];
    }
    function setMenuItemsTab(abierto) {
        menu.querySelectorAll("[role=menuitem]").forEach((el) => {
            el.tabIndex = abierto ? 0 : -1;
        });
    }
    function cerrarMenu() {
        menu.classList.remove("is-open");
        menu.setAttribute("aria-hidden", "true");
        entrarBtn.setAttribute("aria-expanded", "false");
        setMenuItemsTab(false);
    }
    function abrirMenu() {
        menu.classList.add("is-open");
        menu.setAttribute("aria-hidden", "false");
        entrarBtn.setAttribute("aria-expanded", "true");
        setMenuItemsTab(true);
    }
    function pintar() {
        const activa = Boolean(sesion && sesion.activa && sesion.correo);
        const nombre = activa ? String(sesion.nombre || "").trim() : "";
        perfil.hidden = !activa;
        const saludo = document.getElementById("saludo");
        const texto = nombre ? t("hola") + nombre : "";
        saludo.textContent = texto;
        entrarBtn.classList.toggle("is-in", activa);
        entrarBtn.setAttribute("aria-label", texto);
        document.getElementById("perfil-solicitudes").textContent = t("solicitudes");
        document.getElementById("perfil-editar").textContent = t("editarPagina");
        document.getElementById("perfil-clave").textContent = t("cambiarClave");
        document.getElementById("perfil-salir").textContent = t("salir");
        document.getElementById("sesion-title").textContent = t("cambiarClave");
        document.getElementById("clave-enviar").textContent = t("cambiarClave");
        sheet.querySelector("[data-close]").setAttribute("aria-label", t("cerrar"));
        form.querySelectorAll("[data-texto]").forEach((el) => { el.textContent = t(el.dataset.texto); });
        form.querySelectorAll(".ojo").forEach((boton) => {
            boton.setAttribute("aria-label", boton.getAttribute("aria-pressed") === "true" ? t("ocultarClave") : t("verClave"));
        });
        const nombres = { larga: "reglaLarga", mayus: "reglaMayus", minus: "reglaMinus", numero: "reglaNumero", simbolo: "reglaSimbolo", distinta: "reglaDistinta", coincide: "reglaCoincide" };
        form.querySelectorAll("[data-regla-texto]").forEach((el) => { el.textContent = t(nombres[el.dataset.reglaTexto]); });
        if (!activa) cerrarMenu();
    }
    function estadoClave(actual, nueva, nueva2) {
        return {
            larga: nueva.length >= 8,
            mayus: /[A-ZÁÉÍÓÚÜÑ]/.test(nueva),
            minus: /[a-záéíóúüñ]/.test(nueva),
            numero: /\d/.test(nueva),
            simbolo: /[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/.test(nueva),
            distinta: nueva.length > 0 && nueva !== actual,
            coincide: nueva.length > 0 && nueva === nueva2
        };
    }
    function pintarReglas() {
        const actual = form.elements.actual.value;
        const estado = estadoClave(actual, form.elements.nueva.value, form.elements.nueva2.value);
        let todas = true;
        form.querySelectorAll("[data-regla]").forEach((item) => {
            const ok = Boolean(estado[item.dataset.regla]);
            if (!ok) todas = false;
            item.classList.toggle("is-ok", ok);
            item.querySelector(".marca").textContent = ok ? "✓" : "×";
        });
        return todas;
    }
    function cerrarClave() {
        sheet.classList.remove("is-open");
        form.reset();
        form.querySelectorAll(".ojo").forEach((boton) => {
            boton.setAttribute("aria-pressed", "false");
            boton.classList.remove("is-on");
            boton.previousElementSibling.type = "password";
        });
        pintarReglas();
        document.getElementById("clave-error").hidden = true;
    }
    function mostrarClaveOk() {
        aviso.querySelector("p").textContent = t("claveOk");
        aviso.hidden = false;
        clearTimeout(avisoTimer);
        avisoTimer = setTimeout(() => { aviso.hidden = true; }, 5000);
    }

    entrarBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        if (!sesion || !sesion.activa) return;
        if (menu.classList.contains("is-open")) cerrarMenu();
        else abrirMenu();
    });
    document.addEventListener("click", (event) => {
        if (!perfil.contains(event.target)) cerrarMenu();
    });
    document.getElementById("perfil-clave").addEventListener("click", () => {
        cerrarMenu();
        sheet.classList.add("is-open");
        form.elements.actual.focus();
    });
    document.getElementById("perfil-salir").addEventListener("click", async () => {
        const button = document.getElementById("perfil-salir");
        const error = document.getElementById("perfil-error");
        error.hidden = true;
        button.disabled = true;
        try {
            const response = await fetch("/api/sesion/cerrar", { method: "POST", headers: { Accept: "application/json" }, credentials: "same-origin" });
            if (!response.ok) {
                error.textContent = t("sesionSalirMal");
                error.hidden = false;
                return;
            }
            location.href = "index.html";
        } catch (err) {
            error.textContent = t("sesionSalirMal");
            error.hidden = false;
        } finally {
            button.disabled = false;
        }
    });
    sheet.querySelector("[data-close]").addEventListener("click", cerrarClave);
    sheet.addEventListener("click", (event) => { if (event.target === sheet) cerrarClave(); });
    form.querySelectorAll(".ojo").forEach((boton) => {
        boton.addEventListener("click", (event) => {
            event.preventDefault();
            const input = boton.previousElementSibling;
            const visible = boton.getAttribute("aria-pressed") !== "true";
            input.type = visible ? "text" : "password";
            boton.classList.toggle("is-on", visible);
            boton.setAttribute("aria-pressed", String(visible));
            boton.setAttribute("aria-label", visible ? t("ocultarClave") : t("verClave"));
        });
    });
    form.querySelectorAll("input").forEach((input) => input.addEventListener("input", pintarReglas));
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const error = document.getElementById("clave-error");
        const button = document.getElementById("clave-enviar");
        const actual = form.elements.actual.value;
        const nueva = form.elements.nueva.value;
        const nueva2 = form.elements.nueva2.value;
        error.hidden = true;
        if (!actual) {
            error.textContent = t("claveActualVacia");
            error.hidden = false;
            return;
        }
        if (nueva !== nueva2) {
            error.textContent = t("claveDistinta");
            error.hidden = false;
            return;
        }
        if (!pintarReglas()) return;
        button.disabled = true;
        try {
            const response = await fetch("/api/sesion/clave", {
                method: "POST",
                headers: { Accept: "application/json", "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({ actual, nueva })
            });
            const body = await response.json().catch(() => ({}));
            if (!response.ok) {
                const key = body.error === "actual" ? "claveActualMal"
                    : body.error === "corta" ? "claveCorta"
                    : body.error === "mayus" ? "reglaMayus"
                    : body.error === "minus" ? "reglaMinus"
                    : body.error === "numero" ? "reglaNumero"
                    : body.error === "simbolo" ? "reglaSimbolo"
                    : body.error === "igual" ? "claveIgual"
                    : "claveMal";
                error.textContent = t(key);
                error.hidden = false;
                return;
            }
            cerrarClave();
            mostrarClaveOk();
        } catch (err) {
            error.textContent = t("claveMal");
            error.hidden = false;
        } finally {
            button.disabled = false;
        }
    });
    const idioma = document.getElementById("idioma");
    if (idioma) idioma.addEventListener("click", () => pintar());
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        cerrarMenu();
        if (sheet.classList.contains("is-open")) cerrarClave();
    });

    fetch("/api/sesion", { headers: { Accept: "application/json" }, credentials: "same-origin" })
        .then((response) => response.ok ? response.json() : { activa: false })
        .then((body) => { sesion = body || { activa: false }; pintar(); })
        .catch(() => pintar());
})();
