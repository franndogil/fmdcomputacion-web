/* ─────────────────────────────────────────────
   FAQS — FMD Computación
   Acordeón: cada tarjeta abre y cierra su respuesta.
   ───────────────────────────────────────────── */
(function () {
    'use strict';

    document.querySelectorAll('.faq-card').forEach(function (card) {
        card.addEventListener('click', function (e) {
            // Un link dentro de la respuesta navega sin cerrar la tarjeta
            if (e.target.closest('a')) return;
            card.classList.toggle('open');
        });
    });
}());
