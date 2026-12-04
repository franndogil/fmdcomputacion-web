/* ─────────────────────────────────────────────
   LISTA DE PRECIOS — FMD Computación

   Todos los precios de /servicios.html viven acá y solo acá.

   CÓMO CAMBIAR UN PRECIO
     1. Buscá el servicio más abajo (Ctrl+F con el nombre).
     2. Cambiá el número de `precio`. Va sin "$" y sin puntos:
            precio: 35000      → se ve "$35.000"
     3. Actualizá ACTUALIZADO con el mes en curso.

   QUÉ PUEDE LLEVAR CADA PRECIO
     precio: 35000        número → "$35.000"
     precio: null         todavía sin precio → se ve "Consultar"
     precio: 'Gratis'     un texto también vale ('Gratis', 'Según diagnóstico'…)
     desde: true          agrega "desde" adelante. Sacalo cuando el precio sea fijo.
     repuestos: true      agrega "+ repuestos" (el precio es solo mano de obra).
     porHora: true        agrega "/ hora".

   CADA SERVICIO
     nombre, detalle (una línea de qué incluye) y nota (aclaración chiquita,
     opcional). Tiene un precio propio, o una lista de `variantes`, cada una
     con su nombre y su precio (por ejemplo, teclado con o sin soldadura).

   AGREGAR O SACAR UN SERVICIO
     Copiá o borrá un bloque { ... } entero. Ojo con las comas entre bloques.
     Si no hacés un trabajo, borralo: mejor que no aparezca a que diga "Consultar".

   Se inserta donde está el <script src="/js/precios.js"> en la página,
   igual que el nav y el footer de layout.js.
   ───────────────────────────────────────────── */
(function (window, document) {
    'use strict';

    var ACTUALIZADO = 'diciembre de 2026';

    /* ── Destacados: las tarjetas de arriba de todo ── */
    var DESTACADOS = [
        {
            nombre: 'Diagnóstico',
            precio: 25000,
            detalle: 'Revisamos el equipo a fondo y te explicamos qué tiene y cómo se soluciona.',
            nota: 'Si hacés la reparación con nosotros, no se cobra.'
        },
        {
            nombre: 'Asesoramiento',
            precio: 'Gratis',
            detalle: 'Te ayudamos a elegir qué comprar o qué mejorar según lo que realmente necesitás.'
        },
        {
            nombre: 'Pago en efectivo',
            precio: '10% off',
            detalle: 'Descuento sobre cualquier trabajo realizado.',
            nota: 'No aplica a repuestos ni materiales.'
        }
    ];

    /* ── Listas con precio, por tipo de equipo ── */
    var GRUPOS = [
        {
            id: 'pc',
            titulo: 'PC de escritorio',
            bajada: 'Mejoras, limpieza y armado de computadoras de escritorio.',
            servicios: [
                {
                    nombre: 'Cambio de componentes',
                    detalle: 'Instalamos la pieza nueva y probamos que todo funcione.',
                    variantes: [
                        { nombre: 'Memoria RAM',               precio: 40000, desde: true, repuestos: true },
                        { nombre: 'Disco HDD / SSD / NVMe',    precio: 40000, desde: true, repuestos: true },
                        { nombre: 'Fuente',                    precio: 40000, desde: true, repuestos: true },
                        { nombre: 'Placa de video',            precio: 40000, desde: true, repuestos: true },
                        { nombre: 'Placa de red',              precio: 40000, desde: true, repuestos: true },
                        { nombre: 'Otras placas PCI / PCI-E',  precio: 40000, desde: true, repuestos: true }
                    ]
                },
                {
                    nombre: 'Combos de actualización',
                    detalle: 'Cambio de procesador y placa madre, con armado, configuración y pruebas.',
                    variantes: [
                        { nombre: 'Solo procesador',                       precio: null, repuestos: true },
                        { nombre: 'Procesador + placa madre',              precio: null, repuestos: true },
                        { nombre: 'Procesador + placa madre + memoria RAM', precio: null, repuestos: true }
                    ]
                },
                {
                    nombre: 'Limpieza y mantenimiento',
                    detalle: 'Limpieza interna completa y pasta térmica nueva. Ideal si calienta, hace ruido o perdió rendimiento.',
                    variantes: [
                        { nombre: 'Limpieza + pasta térmica',                   precio: 60000, desde: true },
                        { nombre: 'Limpieza + pasta térmica + placa de video',  precio: null },
                        { nombre: 'Solo placa de video',                        precio: null }
                    ]
                },
                {
                    nombre: 'Armado de PC',
                    detalle: 'Elegimos los componentes según tu uso y presupuesto, y te la entregamos armada y probada.',
                    precio: 110000, desde: true, repuestos: true
                }
            ]
        },
        {
            id: 'notebook',
            titulo: 'Notebook',
            bajada: 'Reparaciones, mejoras y limpieza de notebooks.',
            servicios: [
                {
                    nombre: 'Cambio de componentes',
                    detalle: 'Instalamos la pieza nueva y probamos que todo funcione.',
                    variantes: [
                        { nombre: 'Disco HDD / SSD / NVMe', precio: null, repuestos: true },
                        { nombre: 'Memoria RAM',            precio: null, repuestos: true },
                        { nombre: 'Placa Wi-Fi',            precio: null, repuestos: true }
                    ]
                },
                {
                    nombre: 'Cambio de pantalla',
                    detalle: 'Si está rota, rayada o muestra líneas, la reemplazamos por una nueva.',
                    variantes: [
                        { nombre: 'Pantalla',        precio: null, repuestos: true },
                        { nombre: 'Pantalla + flex', precio: null, repuestos: true }
                    ]
                },
                {
                    nombre: 'Cambio de teclado',
                    variantes: [
                        { nombre: 'Teclado sin soldadura', precio: null, repuestos: true },
                        { nombre: 'Teclado soldado',       precio: null, repuestos: true }
                    ]
                },
                {
                    nombre: 'Cambio de batería',
                    precio: null, repuestos: true
                },
                {
                    nombre: 'Bisagras',
                    detalle: 'Si la tapa se afloja, se cae sola o hace ruido al abrirla.',
                    precio: null, repuestos: true
                },
                {
                    nombre: 'Pin de carga',
                    detalle: 'Si el cargador hace falso contacto o la notebook no carga.',
                    variantes: [
                        { nombre: 'Sin soldadura', precio: null, repuestos: true },
                        { nombre: 'Soldado',       precio: null, repuestos: true }
                    ]
                },
                {
                    nombre: 'Limpieza y mantenimiento',
                    detalle: 'Limpieza interna, pasta térmica nueva y salidas de aire destapadas. Ideal si calienta o hace ruido.',
                    precio: 60000, desde: true
                }
            ]
        },
        {
            id: 'software',
            titulo: 'Software y datos',
            bajada: 'Para cuando la compu está lenta, tiene virus o hay que empezar de cero.',
            servicios: [
                {
                    nombre: 'Formateo e instalación de Windows',
                    detalle: 'Sistema limpio, con drivers instalados y cada componente probado.',
                    nota: 'No incluye licencias.',
                    variantes: [
                        { nombre: 'En el disco actual, sin backup',      precio: null },
                        { nombre: 'En el disco actual, con backup',      precio: 85000, desde: true },
                        { nombre: 'En un disco nuevo, sin backup',       precio: null, repuestos: true },
                        { nombre: 'En un disco nuevo, con backup',       precio: null, repuestos: true }
                    ]
                },
                {
                    nombre: 'Inicialización de equipo nuevo',
                    detalle: 'Configuramos el sistema e instalamos lo necesario para que la uses desde el primer día.',
                    precio: 60000, desde: true
                },
                {
                    nombre: 'Migración del sistema a SSD',
                    detalle: 'Clonamos tu disco al SSD nuevo sin perder archivos ni configuraciones.',
                    precio: 85000, desde: true, repuestos: true
                },
                {
                    nombre: 'Migración de datos',
                    detalle: 'Pasamos tus archivos de un equipo o disco a otro.',
                    precio: null
                },
                {
                    nombre: 'Instalación de programas',
                    nota: 'No incluye licencias.',
                    precio: null
                },
                {
                    nombre: 'Limpieza de virus y optimización',
                    detalle: 'Sacamos virus, programas que sobran y todo lo que la ralentiza. Ideal si tarda en arrancar o se cuelga.',
                    precio: 30000, desde: true
                },
                {
                    nombre: 'Recuperación de datos',
                    detalle: 'Recuperamos archivos de discos dañados o sistemas que no arrancan.',
                    nota: 'Si no recuperamos nada, pagás solo el diagnóstico.',
                    precio: 'Según diagnóstico'
                },
                {
                    nombre: 'Problemas de Wi-Fi y red',
                    precio: null
                },
                {
                    nombre: 'Impresoras',
                    detalle: 'Instalación y problemas de impresión.',
                    precio: null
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
        'Te pasamos el presupuesto antes de arrancar y no hacemos nada sin tu aprobación.',
        'Aceptamos efectivo, transferencia y Mercado Pago. En efectivo tenés 10% de descuento sobre la mano de obra (no incluye repuestos ni materiales).',
        '30 días de garantía sobre el trabajo realizado.',
        'Diagnóstico en hasta 48 h hábiles, y reparación en hasta 48 h hábiles desde que aprobás el presupuesto.',
        'Hacé una copia de tus datos antes de dejarnos el equipo, o pedinos el backup como servicio adicional.',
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

    function precioHTML(p) {
        if (p.precio === null || p.precio === undefined)
            return '<span class="precio-consultar">Consultar</span>';
        if (typeof p.precio !== 'number')
            return '<span class="precio-texto">' + esc(p.precio) + '</span>';
        return (p.desde ? '<span class="precio-desde">desde</span> ' : '') +
               plata(p.precio) +
               (p.porHora ? '<span class="precio-extra"> / hora</span>' : '') +
               (p.repuestos ? '<span class="precio-extra"> + repuestos</span>' : '');
    }

    /* Mensaje abierto, como el resto del sitio: la persona completa la frase. */
    function wa(nombre, grupo) {
        var texto = 'Hola Franco! Vengo por "' + nombre + '"' + (grupo ? ' (' + grupo + ')' : '') + '. Lo que necesito es';
        return (window.FMD ? FMD.wa : 'https://wa.me/5491128352176') + '?text=' + encodeURIComponent(texto);
    }

    function botonWA(nombre, grupo) {
        return '<a class="precio-wa" href="' + wa(nombre, grupo) + '" target="_blank" rel="noopener" ' +
                  'aria-label="Consultar por WhatsApp: ' + esc(nombre) + '" title="Consultar por WhatsApp">' +
                   '<img src="/assets/icons/whatsapp_white.png" alt="" width="18" height="18" loading="lazy" decoding="async">' +
               '</a>';
    }

    function textosHTML(s, etiqueta) {
        return '<' + etiqueta + ' class="precio-nombre">' + esc(s.nombre) + '</' + etiqueta + '>' +
               (s.detalle ? '<p class="precio-detalle">' + esc(s.detalle) + '</p>' : '') +
               (s.nota ? '<p class="precio-nota">' + esc(s.nota) + '</p>' : '');
    }

    function destacadosHTML() {
        return '<div class="precios-destacados">' + DESTACADOS.map(function (s) {
            return '<div class="precio-destacado">' +
                       '<div class="precio-destacado-top">' +
                           '<h2 class="precio-nombre">' + esc(s.nombre) + '</h2>' +
                           '<div class="precio-valor">' + precioHTML(s) + '</div>' +
                       '</div>' +
                       (s.detalle ? '<p class="precio-detalle">' + esc(s.detalle) + '</p>' : '') +
                       (s.nota ? '<p class="precio-nota">' + esc(s.nota) + '</p>' : '') +
                   '</div>';
        }).join('') + '</div>';
    }

    function saltosHTML() {
        var todos = GRUPOS.concat([PROYECTOS]);
        return '<div class="precios-saltos-wrap">' +
                   '<p class="precios-saltos-pregunta">¿Qué equipo es?</p>' +
                   '<nav class="precios-saltos" aria-label="Grupos de servicios">' + todos.map(function (g) {
                       return '<a class="filtro-btn" href="#' + g.id + '"><span>' + esc(g.titulo) + '</span></a>';
                   }).join('') + '</nav>' +
               '</div>';
    }

    function leyendaHTML() {
        return '<p class="precios-leyenda">' +
                   '<strong>+ repuestos:</strong> el precio es de mano de obra; los repuestos se cobran al costo de compra, sin recargo. ' +
                   '<strong>Consultar:</strong> escribinos y te pasamos el precio para tu equipo.' +
               '</p>';
    }

    function cabeceraHTML(g, extra) {
        return '<div class="precio-grupo-head">' +
                   '<h2 class="precio-grupo-titulo" id="titulo-' + g.id + '">' + esc(g.titulo) + '</h2>' +
                   (extra || '') +
                   '<p class="precio-grupo-bajada">' + esc(g.bajada) + '</p>' +
               '</div>';
    }

    function servicioHTML(s, g) {
        if (!s.variantes) {
            return '<li class="precio-item">' +
                       '<div class="precio-info">' + textosHTML(s, 'h3') + '</div>' +
                       '<div class="precio-valor">' + precioHTML(s) + '</div>' +
                       botonWA(s.nombre, g.titulo) +
                   '</li>';
        }
        var variantes = s.variantes.map(function (v) {
            return '<li class="precio-variante">' +
                       '<span class="precio-variante-nombre">' + esc(v.nombre) + '</span>' +
                       '<span class="precio-valor">' + precioHTML(v) + '</span>' +
                   '</li>';
        }).join('');
        return '<li class="precio-item precio-item--variantes">' +
                   '<div class="precio-info">' + textosHTML(s, 'h3') + '</div>' +
                   botonWA(s.nombre, g.titulo) +
                   '<ul class="precio-variantes">' + variantes + '</ul>' +
               '</li>';
    }

    function grupoHTML(g) {
        return '<section class="precio-grupo" id="' + g.id + '" aria-labelledby="titulo-' + g.id + '">' +
                   cabeceraHTML(g) +
                   '<ul class="precio-lista">' +
                       g.servicios.map(function (s) { return servicioHTML(s, g); }).join('') +
                   '</ul>' +
               '</section>';
    }

    function proyectosHTML() {
        var g = PROYECTOS;
        var cards = g.servicios.map(function (s) {
            var ejemplo = s.proyecto
                ? '<a class="proyecto-ejemplo" href="' + s.proyecto.href + '">Ver proyecto: ' + esc(s.proyecto.label) + ' →</a>'
                : '';
            return '<div class="proyecto-card">' +
                       textosHTML(s, 'h3') +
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
               leyendaHTML() +
               GRUPOS.map(grupoHTML).join('') +
               proyectosHTML() +
               condicionesHTML();
    }

    /* ── Links viejos con ?cat= (home anterior, redes, Google) ──
       Los manda al grupo que corresponde en vez de dejarlos arriba. */
    var CAT_A_GRUPO = {
        software: 'software', recuperacion: 'software',
        hardware: 'pc', armado: 'pc', limpieza: 'pc', reparacion: 'pc',
        notebook: 'notebook',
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
