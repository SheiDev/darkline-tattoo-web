(function () {
    const caja = document.querySelector('input[name="artista"]');
    if (!caja) return;
    const opciones = caja.closest(".opciones");
    if (!opciones) return;
    fetch("/api/artistas?limit=50", { headers: { Accept: "application/json" } })
        .then((res) => res.ok ? res.json() : null)
        .then((data) => {
            const items = data && Array.isArray(data.items) ? data.items : [];
            if (!items.length) return;
            const sin = opciones.querySelector('input[value="sin"]');
            const sinLabel = sin ? sin.closest("label") : null;
            opciones.replaceChildren();
            items.forEach((artista, indice) => {
                const label = document.createElement("label");
                const input = document.createElement("input");
                input.type = "radio";
                input.name = "artista";
                input.value = String(artista.slug || artista.id || "");
                if (indice === 0) input.required = true;
                const span = document.createElement("span");
                span.textContent = artista.nombre || input.value;
                label.append(input, span);
                opciones.appendChild(label);
            });
            if (sinLabel) opciones.appendChild(sinLabel);
        })
        .catch(() => {});
})();
