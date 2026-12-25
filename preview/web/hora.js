(function () {
    function opciones(select, valores) {
        valores.forEach(function (valor) {
            const opcion = document.createElement("option");
            opcion.value = valor;
            opcion.textContent = valor || "\u00a0";
            select.appendChild(opcion);
        });
    }

    function a24(hora12, minuto, periodo) {
        let hora = hora12;
        if (periodo === "am") {
            if (hora === 12) hora = 0;
        } else if (hora !== 12) {
            hora += 12;
        }
        return String(hora).padStart(2, "0") + ":" + String(minuto).padStart(2, "0");
    }

    function periodoActivo(caja) {
        const activo = caja.querySelector("[data-periodo][aria-pressed='true']");
        return activo ? activo.dataset.periodo : "";
    }

    function etiquetar(caja) {
        const en = document.documentElement.lang === "en";
        caja.querySelector(".hora-h").setAttribute("aria-label", en ? "Hour" : "Hora");
        caja.querySelector(".hora-m").setAttribute("aria-label", en ? "Minutes" : "Minutos");
        caja.querySelector(".hora-periodo").setAttribute("aria-label", en ? "a.m. or p.m." : "a. m. o p. m.");
        caja.querySelector("[data-periodo='am']").textContent = en ? "a.m." : "a. m.";
        caja.querySelector("[data-periodo='pm']").textContent = en ? "p.m." : "p. m.";
    }

    function escribir(caja, hora, minuto, periodo) {
        caja.querySelector(".hora-h").value = hora;
        caja.querySelector(".hora-m").value = minuto;
        caja.querySelectorAll("[data-periodo]").forEach(function (btn) {
            btn.setAttribute("aria-pressed", btn.dataset.periodo === periodo ? "true" : "false");
        });
        caja.querySelector("input[name='hora']").value = hora ? a24(Number(hora), Number(minuto), periodo) : "";
    }

    function preparar(caja) {
        const hora = caja.querySelector(".hora-h");
        const minuto = caja.querySelector(".hora-m");
        opciones(hora, [""].concat(Array.from({ length: 12 }, function (_, i) { return String(i + 1); })));
        opciones(minuto, [""].concat(Array.from({ length: 60 }, function (_, i) { return String(i).padStart(2, "0"); })));
        etiquetar(caja);
        hora.addEventListener("change", function () {
            if (!hora.value) escribir(caja, "", "", "");
            else escribir(caja, hora.value, minuto.value || "00", periodoActivo(caja) || "am");
        });
        minuto.addEventListener("change", function () {
            if (!minuto.value) escribir(caja, "", "", "");
            else escribir(caja, hora.value || "12", minuto.value, periodoActivo(caja) || "am");
        });
        caja.querySelectorAll("[data-periodo]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                escribir(caja, hora.value || "12", minuto.value || "00", btn.dataset.periodo);
            });
        });
    }

    document.querySelectorAll(".hora-tentativa").forEach(preparar);
    const observer = new MutationObserver(function () {
        document.querySelectorAll(".hora-tentativa").forEach(etiquetar);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
