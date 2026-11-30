(function () {
  var d = document, r = d.documentElement;
  r.classList.add('js');

  /* Aparición al hacer scroll + barras animadas */
  function show(n) {
    n.classList.add('on');
    n.querySelectorAll('[data-v]').forEach(function (m) {
      m.style.width = m.dataset.v + '%';
    });
  }

  var els = d.querySelectorAll('.rv');

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) {
      e.forEach(function (x) {
        if (x.isIntersecting) {
          show(x.target);
          io.unobserve(x.target);
        }
      });
    }, { threshold: .12 });

    els.forEach(function (n) { io.observe(n); });
  } else {
    els.forEach(show);
  }

  /* Brillo que sigue al cursor en las tarjetas */
  d.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.card,.tile,.step,.stat');
    if (!c) return;

    var b = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - b.left) + 'px');
    c.style.setProperty('--my', (e.clientY - b.top) + 'px');
  });

  /* Formulario → WhatsApp */
  var f = d.getElementById('form');

  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();

      var v = f.elements;
      var txt = 'Hola, soy ' + v.n.value + '. Me interesa: ' + v.s.value + '.' + (v.m.value ? ' ' + v.m.value : '');

      window.open(
        'https://wa.me/50241436645?text=' + encodeURIComponent(txt),
        '_blank',
        'noopener'
      );
    });
  }
})();