/* Configuración de Reveal.js + índice de contenidos (tecla T). */
(function () {
  'use strict';

  Reveal.initialize({
    // Lienzo 16:9
    width: 1600,
    height: 900,
    margin: 0.05,
    minScale: 0.2,
    maxScale: 2.0,

    // Navegación
    hash: true,
    controls: true,
    controlsTutorial: false,
    progress: true,
    slideNumber: false, // se dibuja dentro de cada diapositiva (ver más abajo)
    keyboard: {
      84: function () { toggleToc(); }, // T → índice
      27: function () {                  // Esc → cierra el índice o abre la vista general
        if (tocIsOpen()) { toggleToc(false); } else { Reveal.toggleOverview(); }
      }
    },
    overview: true,
    center: false,
    navigationMode: 'linear',

    // Transiciones sobrias
    transition: 'fade',
    transitionSpeed: 'default',
    backgroundTransition: 'fade',

    // Código
    highlight: { highlightOnLoad: true },

    // Notas del presentador: tecla S
    showNotes: false,

    plugins: [RevealMarkdown, RevealHighlight, RevealNotes]
  });

  Reveal.registerKeyboardShortcut('T', 'Índice de contenidos');

  // ------------------------------------------------------------------
  // Etiqueta de bloque: el primer slide de cada bloque declara
  // data-block="…"; se propaga como data-kicker a los siguientes.
  // ------------------------------------------------------------------
  var blocks = [];

  Reveal.on('ready', function () {
    var slides = Reveal.getHorizontalSlides();
    var current = null;

    slides.forEach(function (slide, i) {
      // Logo de CNCF Medellín en todas las diapositivas
      var logo = document.createElement('img');
      logo.className = 'brand-logo';
      logo.src = 'assets/images/cncf.png';
      logo.alt = 'Medellín Cloud Native Community Group';
      slide.appendChild(logo);

      // Número de diapositiva dentro del lienzo, para que nunca choque con el logo
      var num = document.createElement('span');
      num.className = 'slide-num';
      num.textContent = (i + 1) + ' / ' + slides.length;
      slide.appendChild(num);

      var b = slide.getAttribute('data-block');
      if (b) {
        current = { label: b, title: slide.getAttribute('data-block-title') || b, start: i, end: i };
        blocks.push(current);
      }
      if (current) {
        current.end = i;
        if (!slide.classList.contains('no-kicker')) {
          slide.setAttribute('data-kicker', current.label);
        }
      }
    });

    buildToc();
  });

  // ------------------------------------------------------------------
  // Índice de contenidos (overlay)
  // ------------------------------------------------------------------
  var overlay;

  function buildToc() {
    overlay = document.createElement('div');
    overlay.id = 'toc-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Índice de contenidos');

    var html = '<div class="toc-panel"><h2>Índice de contenidos</h2><ol>';
    blocks.forEach(function (b, idx) {
      html += '<li><a href="#" data-index="' + b.start + '">' +
        '<span class="n">' + toRoman(idx + 1) + '</span>' +
        '<span>' + escapeHtml(b.title) + '</span>' +
        '<span class="r">' + (b.start + 1) + '–' + (b.end + 1) + '</span></a></li>';
    });
    html += '</ol><p class="hint">T o Esc para cerrar · S notas del presentador · O vista general · F pantalla completa</p></div>';
    overlay.innerHTML = html;

    overlay.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-index]');
      if (a) {
        e.preventDefault();
        Reveal.slide(parseInt(a.getAttribute('data-index'), 10));
      }
      toggleToc(false);
    });

    document.body.appendChild(overlay);
  }

  function tocIsOpen() { return overlay && overlay.classList.contains('open'); }

  function toggleToc(force) {
    if (!overlay) return;
    var open = typeof force === 'boolean' ? force : !tocIsOpen();
    if (open) {
      var h = Reveal.getIndices().h;
      overlay.querySelectorAll('a[data-index]').forEach(function (a, i) {
        a.classList.toggle('current', h >= blocks[i].start && h <= blocks[i].end);
      });
    }
    overlay.classList.toggle('open', open);
  }

  function toRoman(n) {
    return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n - 1] || String(n);
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
})();
