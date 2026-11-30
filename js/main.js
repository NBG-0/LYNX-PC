if (cot) {
  var opts = cot.querySelectorAll('.opt'), sum = d.getElementById('sum'), tot = d.getElementById('tot');

  function sel() {
    return [].filter.call(opts, function (o) {
      return o.getAttribute('aria-pressed') === 'true';
    });
  }

  function upd() {
    var s = sel(), t = 0;
    sum.innerHTML = '';

    if (!s.length) {
      var e = d.createElement('li');
      e.className = 'empty';
      e.textContent = 'Aún no has elegido nada';
      sum.appendChild(e);
    }

    s.forEach(function (o) {
      t += +o.dataset.p;
      var li = d.createElement('li'),
          a = d.createElement('span'),
          b = d.createElement('b');
      a.textContent = o.dataset.n;
      b.textContent = 'Q' + o.dataset.p;
      li.appendChild(a);
      li.appendChild(b);
      sum.appendChild(li);
    });

    tot.textContent = 'Q' + t;
  }

  opts.forEach(function (o) {
    o.addEventListener('click', function () {
      o.setAttribute('aria-pressed', o.getAttribute('aria-pressed') !== 'true');
      upd();
    });
  });

  d.getElementById('clear').addEventListener('click', function () {
    opts.forEach(function (o) {
      o.setAttribute('aria-pressed', 'false');
    });
    upd();
  });

  d.getElementById('send').addEventListener('click', function () {
    var s = sel(), t = 0, m;

    if (!s.length) {
      m = 'Hola, quisiera más información sobre sus servicios';
    } else {
      m = 'Hola, quisiera más información y cotización de:';
      s.forEach(function (o) {
        t += +o.dataset.p;
        m += '\n- ' + o.dataset.n + ' (Q' + o.dataset.p + ')';
      });
      m += '\nTotal estimado: Q' + t;
    }

    window.open(WA + encodeURIComponent(m), '_blank', 'noopener');
  });

  upd();
}

/* Resaltar la sección activa en el menú */
if (d.getElementById('inicio') && 'IntersectionObserver' in window) {
  var links = [].slice.call(d.querySelectorAll('nav ul a[href^="index.html#"]'));

  var so = new IntersectionObserver(function (e) {
    e.forEach(function (x) {
      if (x.isIntersecting) {
        links.forEach(function (a) {
          var on = a.getAttribute('href') === 'index.html#' + x.target.id;
          a.classList.toggle('on', on);
          if (on) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  ['inicio', 'mantenimiento', 'servicios', 'contacto'].forEach(function (id) {
    var n = d.getElementById(id);
    if (n) so.observe(n);
  });
}
})();