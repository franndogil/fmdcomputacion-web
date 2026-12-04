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
     repuestos: true      agrega "+ repuestos" (el precio es solo mano de obra).
     porHora: true        agrega "/ hora".

   TOGGLE ESCRITORIO / NOTEBOOK
     Los grupos que tienen `equipo` se eligen con el toggle de arriba y se
     ve uno a la vez. Los que no lo tienen (Software y datos) se ven siempre.

   CADA SERVICIO
     nombre, detalle (una línea de qué incluye) y nota (aclaración chiquita,
     opcional). Tiene un precio propio, o una lista de `variantes`, cada una
     con su nombre y su precio (por ejemplo, teclado con o sin soldadura).

   PRECIOS DE REFERENCIA
     Los que terminan en `// AIFOS` son los de aifosinformatica.com.ar,
     cargados para arrancar. Cambialos por los tuyos y borrá el comentario.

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
            nombre: 'Asesoramiento',
            precio: 'Gratis',
            detalle: 'Te ayudamos a elegir qué comprar o qué mejorar según lo que realmente necesitás.'
        },
        {
            nombre: 'Diagnóstico',
            precio: 35000,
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

    /* ── Listas con precio, por tipo de equipo ── */
    var GRUPOS = [
        {
            id: 'pc',
            equipo: 'Escritorio',   /* texto del botón del toggle */
            titulo: 'PC de escritorio',
            bajada: 'Mejoras, limpieza y armado de computadoras de escritorio.',
            servicios: [
                {
                    nombre: 'Cambio de componentes',
                    detalle: 'Instalamos la pieza nueva y probamos que todo funcione.',
                    variantes: [
                        { nombre: 'Memoria RAM',               precio: 49000, repuestos: true },  // AIFOS
                        { nombre: 'Disco HDD / SSD / NVMe',    precio: 49000, repuestos: true },  // AIFOS
                        { nombre: 'Fuente',                    precio: 49000, repuestos: true },  // AIFOS
                        { nombre: 'Placa de video',            precio: 49000, repuestos: true },  // AIFOS
                        { nombre: 'Placa de red',              precio: 49000, repuestos: true },  // AIFOS
                        { nombre: 'Otras placas PCI / PCI-E',  precio: 49000, repuestos: true },  // AIFOS
                    ]
                },
                {
                    nombre: 'Combos de actualización',
                    detalle: 'Cambio de procesador y placa madre, con armado, configuración y pruebas.',
                    variantes: [
                        { nombre: 'Solo procesador',                       precio: 118000, repuestos: true },  // AIFOS
                        { nombre: 'Procesador + placa madre',              precio: 118000, repuestos: true },  // AIFOS
                        { nombre: 'Procesador + placa madre + memoria RAM', precio: 118000, repuestos: true }  // AIFOS
                    ]
                },
                {
                    nombre: 'Limpieza y mantenimiento',
                    detalle: 'Limpieza interna completa y pasta térmica nueva. Ideal si calienta, hace ruido o perdió rendimiento.',
                    variantes: [
                        { nombre: 'Limpieza + pasta térmica',                   precio: 79000 },  // AIFOS
                        { nombre: 'Limpieza + pasta térmica + placa de video',  precio: 92000 },  // AIFOS
                        { nombre: 'Solo placa de video',                        precio: 26000 }  // AIFOS
                    ]
                },
                {
                    nombre: 'Armado de PC',
                    detalle: 'Elegimos los componentes según tu uso y presupuesto, y te la entregamos armada y probada.',
                    precio: 92000, repuestos: true  // AIFOS
                }
            ]
        },
        {
            id: 'notebook',
            equipo: 'Notebook',
            titulo: 'Notebook',
            bajada: 'Reparaciones, mejoras y limpieza de notebooks.',
            servicios: [
                {
                    nombre: 'Cambio de componentes',
                    detalle: 'Instalamos la pieza nueva y probamos que todo funcione.',
                    variantes: [
                        { nombre: 'Disco HDD / SSD / NVMe', precio: 70000, repuestos: true },  // AIFOS
                        { nombre: 'Memoria RAM',            precio: 70000, repuestos: true },  // AIFOS
                        { nombre: 'Placa Wi-Fi',            precio: 70000, repuestos: true }  // AIFOS
                    ]
                },
                {
                    nombre: 'Cambio de pantalla',
                    detalle: 'Si está rota, rayada o muestra líneas, la reemplazamos por una nueva.',
                    variantes: [
                        { nombre: 'Pantalla',        precio: 102000, repuestos: true },  // AIFOS
                        { nombre: 'Pantalla + flex', precio: 145000, repuestos: true }  // AIFOS
                    ]
                },
                {
                    nombre: 'Cambio de teclado',
                    variantes: [
                        { nombre: 'Teclado sin soldadura', precio: 59000, repuestos: true },  // AIFOS
                        { nombre: 'Teclado soldado',       precio: 134000, repuestos: true }  // AIFOS
                    ]
                },
                {
                    nombre: 'Cambio de batería',
                    precio: 59000, repuestos: true  // AIFOS
                },
                {
                    nombre: 'Bisagras',
                    detalle: 'Si la tapa se afloja, se cae sola o hace ruido al abrirla.',
                    precio: 124000, repuestos: true  // AIFOS
                },
                {
                    nombre: 'Pin de carga',
                    detalle: 'Si el cargador hace falso contacto o la notebook no carga.',
                    variantes: [
                        { nombre: 'Sin soldadura', precio: 81000, repuestos: true },  // AIFOS
                        { nombre: 'Soldado',       precio: 145000, repuestos: true }  // AIFOS
                    ]
                },
                {
                    nombre: 'Limpieza y mantenimiento',
                    detalle: 'Limpieza interna, pasta térmica nueva y salidas de aire destapadas. Ideal si calienta o hace ruido.',
                    precio: 79000  // AIFOS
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
                        { nombre: 'En el disco actual, sin backup',               precio: 67000 },  // AIFOS
                        { nombre: 'En el disco actual, con backup de hasta 50 GB',  precio: 97000 },  // AIFOS
                        { nombre: 'En el disco actual, con backup de hasta 500 GB', precio: 137000 },  // AIFOS
                        { nombre: 'En un disco nuevo, sin backup',                precio: 114000, repuestos: true },  // AIFOS
                        { nombre: 'En un disco nuevo, con backup de hasta 50 GB',   precio: 144000, repuestos: true },  // AIFOS
                        { nombre: 'En un disco nuevo, con backup de hasta 500 GB',  precio: 184000, repuestos: true }  // AIFOS
                    ]
                },
                {
                    nombre: 'Instalación de macOS',
                    nota: 'No incluye licencias ni aplicaciones pagas.',
                    precio: 70000  // AIFOS
                },
                {
                    nombre: 'Inicialización de equipo nuevo',
                    detalle: 'Configuramos el sistema e instalamos lo necesario para que la uses desde el primer día.',
                    precio: 60000
                },
                {
                    nombre: 'Migración del sistema a SSD (clonado de disco)',
                    detalle: 'Clonamos tu disco al SSD nuevo sin perder archivos ni configuraciones.',
                    precio: 102000, repuestos: true  // AIFOS
                },
                {
                    nombre: 'Migración de datos',
                    detalle: 'Pasamos tus archivos de un equipo o disco a otro.',
                    nota: 'Hasta 1 TB de datos.',
                    precio: 102000  // AIFOS
                },
                {
                    nombre: 'Instalación de programas',
                    nota: 'No incluye licencias.',
                    precio: 38000  // AIFOS
                },
                {
                    nombre: 'Recuperación de datos',
                    detalle: 'Recuperamos archivos de discos dañados o sistemas que no arrancan.',
                    nota: 'Si no recuperamos nada, pagás solo el diagnóstico.',
                    precio: 59000, porHora: true  // AIFOS
                },
                {
                    nombre: 'Limpieza de virus y malware',
                    precio: 59000, porHora: true  // AIFOS
                },
                {
                    nombre: 'Optimización de Windows',
                    detalle: 'Sacamos programas que sobran y todo lo que la ralentiza. Ideal si tarda en arrancar o se cuelga.',
                    precio: 59000, porHora: true  // AIFOS
                },
                {
                    nombre: 'Problemas de Wi-Fi y red',
                    precio: 59000, porHora: true  // AIFOS
                },
                {
                    nombre: 'Impresoras',
                    detalle: 'Instalación y problemas de impresión.',
                    precio: 59000, porHora: true  // AIFOS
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
        return plata(p.precio) +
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

    /* Grupos que se eligen con el toggle (los que tienen `equipo`). */
    var EQUIPOS = GRUPOS.filter(function (g) { return g.equipo; });

    /* Qué equipo se muestra al entrar: el del link (#notebook, ?cat=notebook)
       o, si no dice nada, el primero. */
    function equipoInicial() {
        var id = location.hash.slice(1) || CAT_A_GRUPO[normCat()];
        var elegido = EQUIPOS.filter(function (g) { return g.id === id; })[0];
        return (elegido || EQUIPOS[0]).id;
    }

    function toggleHTML(inicial) {
        return '<div class="equipo-toggle-wrap">' +
                   '<p class="equipo-pregunta" id="equipo-pregunta">¿Qué equipo es?</p>' +
                   '<div class="equipo-toggle" role="group" aria-labelledby="equipo-pregunta">' +
                       EQUIPOS.map(function (g) {
                           var activo = g.id === inicial;
                           return '<button type="button" class="filtro-btn' + (activo ? ' active' : '') + '" ' +
                                      'data-equipo="' + g.id + '" aria-pressed="' + activo + '" aria-controls="' + g.id + '">' +
                                      '<span>' + esc(g.equipo) + '</span>' +
                                  '</button>';
                       }).join('') +
                   '</div>' +
               '</div>';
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

    function grupoHTML(g, inicial) {
        var oculto = g.equipo && g.id !== inicial ? ' hidden' : '';
        return '<section class="precio-grupo" id="' + g.id + '" aria-labelledby="titulo-' + g.id + '"' + oculto + '>' +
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

    function html(inicial) {
        return '<p class="precios-actualizado">Precios actualizados a ' + esc(ACTUALIZADO) + '</p>' +
               destacadosHTML() +
               toggleHTML(inicial) +
               GRUPOS.map(function (g) { return grupoHTML(g, inicial); }).join('') +
               proyectosHTML() +
               condicionesHTML();
    }

    /* ── Links viejos con ?cat= (home anterior, redes, Google) ──
       Los manda al grupo que corresponde en vez de dejarlos arriba. */
    var CAT_A_GRUPO = {
        software: 'software', recuperacion: 'software',
        hardware: 'pc', armado: 'pc', limpieza: 'pc', reparacion: 'pc',
        escritorio: 'pc', pc: 'pc', notebook: 'notebook',
        redes: 'proyectos', web: 'proyectos'
    };

    function normCat() {
        var cat = new URLSearchParams(location.search).get('cat') || '';
        return cat.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    function irAlGrupoDeCat() {
        if (location.hash) return;
        var id = CAT_A_GRUPO[normCat()];
        var destino = id && document.getElementById(id);
        if (destino) destino.scrollIntoView();
    }

    /* ── Toggle: muestra un equipo y oculta el otro ── */
    function elegirEquipo(id) {
        EQUIPOS.forEach(function (g) {
            var seccion = document.getElementById(g.id);
            if (seccion) seccion.hidden = g.id !== id;
        });
        document.querySelectorAll('.equipo-toggle [data-equipo]').forEach(function (b) {
            var activo = b.getAttribute('data-equipo') === id;
            b.classList.toggle('active', activo);
            b.setAttribute('aria-pressed', String(activo));
        });
        // Sin animación de entrada: es respuesta a un click, se ve ya.
        if (window.FMDReveal) FMDReveal.limpiar(document.getElementById(id));
        // El link queda apuntando al equipo elegido, por si lo comparten.
        if (history.replaceState) history.replaceState(null, '', '#' + id);
    }

    /* ── Inserción (igual que layout.js) ── */
    var aqui = document.currentScript;
    var bloque = '<div class="precios">' + html(equipoInicial()) + '</div>';
    if (aqui && aqui.parentNode) aqui.insertAdjacentHTML('afterend', bloque);
    else document.body.insertAdjacentHTML('beforeend', bloque);

    document.querySelectorAll('.equipo-toggle [data-equipo]').forEach(function (b) {
        b.addEventListener('click', function () { elegirEquipo(b.getAttribute('data-equipo')); });
    });

    /* Un link a #notebook o #pc desde la misma página también cambia el toggle. */
    window.addEventListener('hashchange', function () {
        var id = location.hash.slice(1);
        if (EQUIPOS.some(function (g) { return g.id === id; })) elegirEquipo(id);
    });

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', irAlGrupoDeCat);
    else irAlGrupoDeCat();

}(window, document));
