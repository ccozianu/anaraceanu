(function () {
  var book = document.querySelector('.folio');
  var pages = Array.prototype.slice.call(document.querySelectorAll('.leaf'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!book || !pages.length) return;

  var open = Math.max(0, pages.findIndex(function (p) { return p.classList.contains('is-open'); }));
  var busy = false;
  var waiting = null;

  function syncInert() {
    pages.forEach(function (page, i) {
      if (i === open) {
        page.removeAttribute('inert');
      } else {
        page.setAttribute('inert', '');
      }
    });
  }

  function pageFor(hash) {
    var id = decodeURIComponent((hash || '').replace(/^#/, ''));
    if (!id) return 0;
    var el = document.getElementById(id);
    var leaf = el && el.closest('.leaf');
    return leaf ? pages.indexOf(leaf) : -1;
  }

  function mark() {
    tabs.forEach(function (tab) {
      var current = tab.getAttribute('href') === '#' + pages[open].id;
      if (current) {
        tab.setAttribute('aria-current', 'page');
        tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: still.matches ? 'auto' : 'smooth' });
      } else {
        tab.removeAttribute('aria-current');
      }
    });
    syncInert();
  }

  function toTop() {
    return new Promise(function (done) {
      var anchor = document.querySelector('.folio-tabs') || book;
      var top = Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - 14);
      if (window.scrollY <= top + 6) {
        done();
        return;
      }
      window.scrollTo({ top: top, behavior: still.matches ? 'auto' : 'smooth' });
      var started = performance.now();
      function watch() {
        if (window.scrollY <= top + 6 || performance.now() - started > 750) {
          done();
        } else {
          requestAnimationFrame(watch);
        }
      }
      watch();
    });
  }

  function scrollInsideIfNeeded(hash) {
    var id = decodeURIComponent((hash || '').replace(/^#/, ''));
    if (!id || id === pages[open].id) return;
    var target = document.getElementById(id);
    if (target && pages[open].contains(target)) {
      target.scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function turn(to, targetHash) {
    if (to < 0 || to >= pages.length) return;
    if (to === open) {
      mark();
      scrollInsideIfNeeded(targetHash || location.hash);
      return;
    }
    if (busy) {
      waiting = { to: to, hash: targetHash };
      return;
    }

    busy = true;
    book.dataset.turning = '';
    var from = open;
    open = to;
    mark();

    toTop().then(function () {
      if (still.matches) {
        pages[from].classList.remove('is-open');
        pages[to].classList.add('is-open');
        finishTurn(from, to, targetHash);
        return;
      }

      var box = book.getBoundingClientRect();
      book.style.perspectiveOrigin = '50% ' + Math.round(window.innerHeight / 2 - box.top) + 'px';

      var forward = to > from;
      var moving = forward ? pages[from] : pages[to];
      moving.removeAttribute('inert');
      pages[to].classList.add('is-open');
      book.classList.add('is-turning', forward ? 'forward' : 'backward');
      moving.classList.add('is-moving', forward ? 'turn-away' : 'turn-back');

      var ended = false;
      function done() {
        if (ended) return;
        ended = true;
        moving.removeEventListener('animationend', onEnd);
        clearTimeout(guard);
        pages[from].classList.remove('is-open');
        moving.classList.remove('is-moving', 'turn-away', 'turn-back');
        book.classList.remove('is-turning', 'forward', 'backward');
        finishTurn(from, to, targetHash);
      }
      function onEnd(event) {
        if (event.target === moving) done();
      }
      var guard = setTimeout(done, 1800);
      moving.addEventListener('animationend', onEnd);
    });
  }

  function finishTurn(from, to, targetHash) {
    syncInert();
    pages[to].focus({ preventScroll: true });
    busy = false;
    if (waiting && waiting.to !== open) {
      var next = waiting;
      waiting = null;
      turn(next.to, next.hash);
    } else {
      waiting = null;
      delete book.dataset.turning;
      scrollInsideIfNeeded(targetHash || location.hash);
    }
  }

  function visit(to, customHash) {
    if (to < 0 || to >= pages.length) return;
    var hash = customHash || (to === 0 ? '' : '#' + pages[to].id);
    var currentHash = location.hash || '';
    if (to === open && currentHash === hash) {
      scrollInsideIfNeeded(hash);
      return;
    }
    history.pushState(null, '', hash || location.pathname + location.search);
    turn(to, hash);
  }

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    if (link.origin !== location.origin || link.pathname !== location.pathname || !link.hash) return;
    var to = pageFor(link.hash);
    if (to < 0) return;
    event.preventDefault();
    var keepSubHash = link.hash !== '#' + pages[to].id ? link.hash : undefined;
    visit(to, keepSubHash);
  });

  window.addEventListener('popstate', function () {
    var to = pageFor(location.hash);
    if (to >= 0) turn(to, location.hash);
  });

  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    if (event.target.closest && event.target.closest('input, textarea, select, [contenteditable]')) return;
    if (event.key === 'ArrowRight') visit(open + 1);
    if (event.key === 'ArrowLeft') visit(open - 1);
  });

  var startX = 0;
  var startY = 0;
  book.addEventListener('touchstart', function (event) {
    startX = event.changedTouches[0].clientX;
    startY = event.changedTouches[0].clientY;
  }, { passive: true });
  book.addEventListener('touchend', function (event) {
    var dx = event.changedTouches[0].clientX - startX;
    var dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 70 || Math.abs(dx) < 2.2 * Math.abs(dy)) return;
    visit(open + (dx < 0 ? 1 : -1));
  }, { passive: true });

  mark();
})();
