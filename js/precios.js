/* ─────────────────────────────────────────────
   LISTA DE PRECIOS — FMD Computación

   Todos los precios de /servicios.html viven acá y solo acá.

   CÓMO CAMBIAR UN PRECIO
     1. Buscá el servicio más abajo (Ctrl+F con el nombre).
     2. Cambiá el número de `precio`. Va sin "$" y sin puntos:
            precio: 35000      → se ve "$35.000"
     3. Actualizá ACTUALIZADO con el mes en curso.

   OTRAS OPCIONES DE CADA SERVICIO
     desde: true        muestra "desde" antes del precio. Sacalo (o poné
                        false) cuando el precio sea fijo.
     precio: 'Gratis'   un texto en vez de un número también vale
                        ('Gratis', 'Según diagnóstico', etc.).
     detalle            una línea de qué incluye. Corta: se lee de un vistazo.
     nota               aclaración chiquita debajo (qué no incluye, etc.).
                        Opcional: si no hace falta, no la pongas.

   AGREGAR UN SERVICIO
     Copiá un bloque { ... } entero del grupo que corresponda, pegalo
     donde quieras que aparezca y cambiale los datos. Ojo con las comas
     entre bloques.

   Se inserta donde está el <script src="/js/precios.js"> en la página,
   igual que el nav y el footer de layout.js.
   ───────────────────────────────────────────── */
(function (window, document) {
    'use strict';

    var ACTUALIZADO = 'diciembre de 2026';

    /* ── Destacados: las tarjetas de arriba de todo ── */
    var DESTACADOS = [
        {
            nombre: 'Asesoramiento',
            precio: 'Gratis',
            detalle: 'Te ayudamos a elegir qué comprar o qué mejorar según lo que realmente necesitás.'
        },
        {
            nombre: 'Diagnóstico de PC',
            precio: 25000,
            detalle: 'Revisamos el equipo a fondo y te explicamos qué tiene y cómo se soluciona.',
            nota: 'Si hacés la reparación con nosotros, no se cobra.'
        },
        {
            nombre: 'Pago en efectivo',
            precio: '10% off',
            detalle: 'Descuento sobre cualquier trabajo realizado.',
            nota: 'No aplica a repuestos ni materiales.'
        }
    ];

    /* ── Listas con precio ── */
    var GRUPOS = [
        {
            id: 'software',
            titulo: 'Software y sistema',
            bajada: 'Para cuando la compu está lenta, se cuelga o hay que empezar de cero.',
            servicios: [
                {
                    nombre: 'Limpieza de software y optimización',
                    precio: 30000, desde: true,
                    detalle: 'Sacamos virus, programas que sobran y todo lo que la ralentiza. Ideal si tarda en arrancar o se cuelga.'
                },
                {
                    nombre: 'Inicialización de equipo nuevo',
                    precio: 60000, desde: true,
                    detalle: 'Configuramos el sistema e instalamos lo necesario para que la uses desde el primer día.'
                },
                {
                    nombre: 'Formateo + backup + instalación de sistema operativo',
                    precio: 85000, desde: true,
                    detalle: 'Guardamos tus archivos y reinstalamos el sistema desde cero.',
                    nota: 'No incluye licencias de software.'
                },
                {
                    nombre: 'Migración del sistema a SSD',
                    precio: 85000, desde: true,
                    detalle: 'Pasamos todo al disco nuevo sin perder archivos ni configuraciones.',
                    nota: 'El SSD se cobra aparte.'
                },
                {
                    nombre: 'Recuperación de datos',
                    precio: 'Según diagnóstico',
                    detalle: 'Recuperamos archivos de discos dañados o sistemas que no arrancan.',
                    nota: 'Si no recuperamos nada, pagás solo el diagnóstico.'
                }
            ]
        },
        {
            id: 'hardware',
            titulo: 'Hardware y mantenimiento',
            bajada: 'Limpieza, mejoras y armado de equipos.',
            servicios: [
                {
                    nombre: 'Limpieza de hardware + pasta térmica',
                    precio: 60000, desde: true,
                    detalle: 'Limpieza interna completa y pasta térmica nueva. Ideal si calienta, hace ruido o perdió rendimiento.',
                    nota: 'También en consolas, con cambio de thermal pads.'
                },
                {
                    nombre: 'Actualización de hardware',
                    precio: 40000, desde: true,
                    detalle: 'Instalamos o cambiamos RAM, SSD, fuente o placa de video, y probamos que todo funcione.',
                    nota: 'Los componentes se cobran aparte.'
                },
                {
                    nombre: 'Armado de computadora',
                    precio: 110000, desde: true,
                    detalle: 'Elegimos los componentes según tu uso y presupuesto, y te la entregamos lista para usar.',
                    nota: 'Los componentes se cobran aparte.'
                }
            ]
        }
    ];

    /* ── Proyectos a medida: sin precio fijo, presupuesto sin cargo ──
       `proyecto` es un trabajo real que sirve de ejemplo (opcional). */
    var PROYECTOS = {
        id: 'proyectos',
        titulo: 'Proyectos a medida',
        bajada: 'Cada lugar es distinto: vemos qué necesitás y te pasamos el presupuesto sin cargo.',
        servicios: [
            {
                nombre: 'Páginas web',
                detalle: 'Sitios modernos, rápidos y adaptados a celulares para mostrar tu negocio y recibir consultas.',
                proyecto: { label: 'Terraza de Montaña', href: '/proyectos/sitio-web-para-Terraza-de-Montania/sitio-web-para-Terraza-de-Montania.html' }
            },
            {
                nombre: 'Cámaras de seguridad',
                detalle: 'Cámaras cableadas o IP, configuradas para que veas tu casa o negocio desde el celular.',
                proyecto: { label: 'Dickinson Restobar', href: '/proyectos/camaras-de-seguridad-en-Dickinson/camaras-de-seguridad-en-Dickinson-Restobar.html' }
            },
            {
                nombre: 'Redes cableadas',
                detalle: 'Tendido prolijo, conectores RJ45 y organización para una conexión estable.',
                proyecto: { label: 'Dickinson Restobar', href: '/proyectos/red-y-sistema-de-comandas-en-Dickinson/red-y-sistema-de-comandas-en-Dickinson-Restobar.html' }
            },
            {
                nombre: 'Sistemas de comandas para gastronomía',
                detalle: 'Impresoras, tablets, red y software para tomar pedidos más rápido y ordenar el local.',
                proyecto: { label: 'Cosa di Giovanni', href: '/proyectos/ampliacion-sistema-de-comandas-en-Cosa-di-Giovanni-M55/ampliacion-sistema-de-comandas-en-Cosa-di-Giovanni-M55.html' }
            }
        ]
    };

    /* ── Condiciones (resumen de /bases-y-condiciones.html) ──
       Si cambian las bases, revisá que esto siga diciendo lo mismo. */
    var CONDICIONES = [
        'Los precios son de mano de obra. Los repuestos se cobran al costo de compra, sin recargo.',
        'Te pasamos el presupuesto antes de arrancar y no hacemos nada sin tu aprobación.',
        'Aceptamos efectivo, transferencia y Mercado Pago. En efectivo tenés 10% de descuento sobre la mano de obra (no incluye repuestos ni materiales).',
        '30 días de garantía sobre el trabajo realizado.',
        'Diagnóstico en hasta 48 h hábiles, y reparación en hasta 48 h hábiles desde que aprobás el presupuesto.',
        'La atención a domicilio tiene un costo adicional por la visita.'
    ];

    /* ───────── De acá para abajo no hace falta tocar nada ───────── */

    function esc(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    /* 25000 → "$25.000". A mano y no con toLocaleString: en español los
       números de 4 cifras no llevan punto ("$5000") y queda despareja la lista. */
    function plata(n) {
        return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function precioHTML(s) {
        if (typeof s.precio !== 'number') return '<span class="precio-texto">' + esc(s.precio) + '</span>';
        return (s.desde ? '<span class="precio-desde">desde</span> ' : '') + plata(s.precio);
    }

    /* Mensaje abierto, como el resto del sitio: la persona completa la frase. */
    function wa(nombre, cierre) {
        var texto = 'Hola Franco! Vengo por "' + nombre + '". ' + (cierre || 'Lo que necesito es');
        return (window.FMD ? FMD.wa : 'https://wa.me/5491128352176') + '?text=' + encodeURIComponent(texto);
    }

    function botonWA(nombre) {
        return '<a class="precio-wa" href="' + wa(nombre) + '" target="_blank" rel="noopener" ' +
                  'aria-label="Consultar por WhatsApp: ' + esc(nombre) + '" title="Consultar por WhatsApp">' +
                   '<img src="/assets/icons/whatsapp_white.png" alt="" width="18" height="18" loading="lazy" decoding="async">' +
               '</a>';
    }

    function notaHTML(s) {
        return s.nota ? '<p class="precio-nota">' + esc(s.nota) + '</p>' : '';
    }

    function destacadosHTML() {
        return '<div class="precios-destacados">' + DESTACADOS.map(function (s) {
            return '<div class="precio-destacado">' +
                       '<div class="precio-destacado-top">' +
                           '<h2 class="precio-nombre">' + esc(s.nombre) + '</h2>' +
                           '<div class="precio-valor">' + precioHTML(s) + '</div>' +
                       '</div>' +
                       '<p class="precio-detalle">' + esc(s.detalle) + '</p>' +
                       notaHTML(s) +
                   '</div>';
        }).join('') + '</div>';
    }

    function saltosHTML() {
        var todos = GRUPOS.concat([PROYECTOS]);
        return '<nav class="precios-saltos" aria-label="Grupos de servicios">' + todos.map(function (g) {
            return '<a class="filtro-btn" href="#' + g.id + '"><span>' + esc(g.titulo) + '</span></a>';
        }).join('') + '</nav>';
    }

    function cabeceraHTML(g, extra) {
        return '<div class="precio-grupo-head">' +
                   '<h2 class="precio-grupo-titulo" id="titulo-' + g.id + '">' + esc(g.titulo) + '</h2>' +
                   (extra || '') +
                   '<p class="precio-grupo-bajada">' + esc(g.bajada) + '</p>' +
               '</div>';
    }

    function grupoHTML(g) {
        var filas = g.servicios.map(function (s) {
            return '<li class="precio-item">' +
                       '<div class="precio-info">' +
                           '<h3 class="precio-nombre">' + esc(s.nombre) + '</h3>' +
                           '<p class="precio-detalle">' + esc(s.detalle) + '</p>' +
                           notaHTML(s) +
                       '</div>' +
                       '<div class="precio-valor">' + precioHTML(s) + '</div>' +
                       botonWA(s.nombre) +
                   '</li>';
        }).join('');

        return '<section class="precio-grupo" id="' + g.id + '" aria-labelledby="titulo-' + g.id + '">' +
                   cabeceraHTML(g) +
                   '<ul class="precio-lista">' + filas + '</ul>' +
               '</section>';
    }

    function proyectosHTML() {
        var g = PROYECTOS;
        var cards = g.servicios.map(function (s) {
            var ejemplo = s.proyecto
                ? '<a class="proyecto-ejemplo" href="' + s.proyecto.href + '">Ver proyecto: ' + esc(s.proyecto.label) + ' →</a>'
                : '';
            return '<div class="proyecto-card">' +
                       '<h3 class="precio-nombre">' + esc(s.nombre) + '</h3>' +
                       '<p class="precio-detalle">' + esc(s.detalle) + '</p>' +
                       ejemplo +
                       '<a class="btn-secondary btn-block" href="' + wa(s.nombre) + '" target="_blank" rel="noopener">' +
                           '<span>Pedir presupuesto</span>' +
                       '</a>' +
                   '</div>';
        }).join('');

        return '<section class="precio-grupo precio-grupo--proyectos" id="' + g.id + '" aria-labelledby="titulo-' + g.id + '">' +
                   cabeceraHTML(g, '<span class="precio-sin-cargo">Presupuesto sin cargo</span>') +
                   '<div class="proyectos-medida">' + cards + '</div>' +
               '</section>';
    }

    function condicionesHTML() {
        return '<section class="precios-condiciones" aria-labelledby="titulo-condiciones">' +
                   '<h2 class="precio-grupo-titulo" id="titulo-condiciones">Antes de contratar</h2>' +
                   '<ul>' + CONDICIONES.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
                   '<p class="precios-condiciones-mas">Todos los detalles en las ' +
                       '<a href="/bases-y-condiciones.html">bases y condiciones</a>.</p>' +
               '</section>';
    }

    function html() {
        return '<p class="precios-actualizado">Precios actualizados a ' + esc(ACTUALIZADO) + '</p>' +
               destacadosHTML() +
               saltosHTML() +
               GRUPOS.map(grupoHTML).join('') +
               proyectosHTML() +
               condicionesHTML();
    }

    /* ── Links viejos con ?cat= (home anterior, redes, Google) ──
       Los manda al grupo que corresponde en vez de dejarlos arriba. */
    var CAT_A_GRUPO = {
        software: 'software', recuperacion: 'software',
        hardware: 'hardware', armado: 'hardware', limpieza: 'hardware', reparacion: 'hardware',
        redes: 'proyectos', web: 'proyectos'
    };

    function irAlGrupoDeCat() {
        if (location.hash) return;
        var cat = new URLSearchParams(location.search).get('cat');
        if (!cat) return;
        var norm = cat.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
        var id = CAT_A_GRUPO[norm];
        var destino = id && document.getElementById(id);
        if (destino) destino.scrollIntoView();
    }

    /* ── Inserción (igual que layout.js) ── */
    var aqui = document.currentScript;
    var bloque = '<div class="precios">' + html() + '</div>';
    if (aqui && aqui.parentNode) aqui.insertAdjacentHTML('afterend', bloque);
    else document.body.insertAdjacentHTML('beforeend', bloque);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', irAlGrupoDeCat);
    else irAlGrupoDeCat();

}(window, document));
