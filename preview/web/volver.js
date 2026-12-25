document.querySelectorAll(".volver-cita").forEach((link) => {
    link.addEventListener("click", (event) => {
        let mismo = false;
        try {
            mismo = Boolean(document.referrer) && new URL(document.referrer).origin === location.origin;
        } catch (e) {}
        if (!mismo) return;
        event.preventDefault();
        history.back();
    });
});
