function pedirConfirmacion(pregunta) {
    const en = document.documentElement.lang === "en";
    return new Promise((resolve) => {
        const previo = document.querySelector(".confirma");
        if (previo) previo.remove();
        const capa = document.createElement("div");
        capa.className = "confirma";
        capa.setAttribute("role", "dialog");
        capa.setAttribute("aria-modal", "true");
        capa.setAttribute("aria-labelledby", "confirma-texto");
        const articulo = document.createElement("article");
        const texto = document.createElement("p");
        texto.id = "confirma-texto";
        texto.textContent = pregunta;
        const acciones = document.createElement("div");
        acciones.className = "acciones";
        const cancelar = document.createElement("button");
        cancelar.type = "button";
        cancelar.className = "btn sec";
        cancelar.textContent = en ? "Cancel" : "Cancelar";
        const aceptar = document.createElement("button");
        aceptar.type = "button";
        aceptar.className = "btn";
        aceptar.textContent = en ? "Delete" : "Borrar";
        let cerrado = false;
        function cerrar(valor) {
            if (cerrado) return;
            cerrado = true;
            document.removeEventListener("keydown", tecla);
            capa.remove();
            resolve(valor);
        }
        function tecla(evento) {
            if (evento.key === "Escape") cerrar(false);
        }
        cancelar.addEventListener("click", () => cerrar(false));
        aceptar.addEventListener("click", () => cerrar(true));
        capa.addEventListener("mousedown", (evento) => {
            if (evento.target === capa) cerrar(false);
        });
        acciones.append(cancelar, aceptar);
        articulo.append(texto, acciones);
        capa.append(articulo);
        document.body.append(capa);
        document.addEventListener("keydown", tecla);
        cancelar.focus();
    });
}
