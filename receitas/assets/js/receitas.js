/* Tiemy Higa — Receitas · comportamento.
 * Script clássico, sem dependências e sem módulos, para abrir até em file://.
 * Cada parte só liga se a página tiver o elemento dela: o mesmo arquivo serve
 * a página inicial das receitas e cada receita.
 */
(function (window, document) {
  'use strict';

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var slug = document.body.getAttribute('data-recipe') || 'receitas';

  var store = {
    get: function (k) { try { return JSON.parse(window.localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* modo privado */ } }
  };

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* ---------------------------------------------------------------- aviso */

  var toastEl = document.querySelector('[data-toast]');
  var toastTimer = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ------------------------------------------- forma que vai se montando */

  var build = document.querySelector('[data-build]');
  var steps = build ? Array.prototype.slice.call(document.querySelectorAll('.step[data-stage]')) : [];
  var prepSec = document.getElementById('preparo');
  var stageNow = -1;
  var LAYERS = [0, 1, 1, 3, 4, 5];
  var CAPS = [
    'Forma vazia, esperando a base.',
    '<strong>Base de bolacha</strong> pressionada no fundo e nas paredes.',
    '<strong>Base assada</strong> e dourada. Agora é esperar esfriar.',
    '<strong>Doce de leite</strong> e, por cima, as rodelas de <strong>banana</strong>.',
    '<strong>Chantilly</strong> por cima das bananas.',
    '<strong>Canela</strong> por cima de tudo. Pronto!'
  ];

  /* no celular a forma fica numa janelinha no canto: um toque amplia,
     outro toque (ou Esc) volta. Sai do preparo, ela volta sozinha. */
  var zoomBtn = build ? build.querySelector('[data-build-zoom]') : null;
  var zoomLabel = zoomBtn ? zoomBtn.querySelector('[data-build-zoom-label]') : null;

  function setBig(on) {
    if (!build || !zoomBtn) return;
    build.classList.toggle('is-big', on);
    zoomBtn.setAttribute('aria-expanded', String(on));
    if (zoomLabel) zoomLabel.textContent = on ? 'Diminuir a forma' : 'Ampliar a forma';
  }

  if (zoomBtn) {
    zoomBtn.addEventListener('click', function () { setBig(!build.classList.contains('is-big')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setBig(false); });
  }

  function setStage(s) {
    if (!build || s === stageNow) return;
    stageNow = s;
    for (var k = 1; k <= 5; k++) build.classList.toggle('s' + k, k <= s);
    var n = build.querySelector('[data-build-n]');
    if (n) n.textContent = LAYERS[s] + ' de 5';
    var cap = build.querySelector('[data-build-cap]');
    if (cap) cap.innerHTML = CAPS[s];
  }

  function updateBuild() {
    if (!build) return;
    var mid = window.innerHeight * 0.55;
    var s = 0;
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].getBoundingClientRect().top < mid) s = Math.max(s, +steps[i].getAttribute('data-stage'));
    }
    setStage(s);
    if (prepSec) {
      var r = prepSec.getBoundingClientRect();
      var on = r.top < window.innerHeight * 0.6 && r.bottom > window.innerHeight * 0.45;
      build.classList.toggle('is-on', on);
      if (!on) setBig(false);
    }
  }

  /* ------------------------------------------- barra fixa e fio de leitura */

  var nav = document.getElementById('nav');
  var readbar = nav && nav.querySelector('.readbar');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      if (nav) nav.classList.toggle('is-stuck', window.scrollY > 8);
      if (readbar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        readbar.style.setProperty('--read', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0');
      }
      updateBuild();
      updateDock();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ------------------------------------ atalhos da receita fixos na barra
   * Os atalhos do topo (01 a 04) têm uma cópia dentro da barra fixa, que
   * entra quando os do topo saem da tela. Ao descer, a barra se recolhe e
   * deixa só o fio de leitura; ao subir, volta. O atalho da parte em que a
   * pessoa está fica marcado e vai enchendo conforme ela lê.             */

  var dock = document.querySelector('[data-dock]');
  var heroJumps = document.querySelector('[data-jumps]');
  var jumpLinks = Array.prototype.slice.call(document.querySelectorAll('.jumps a[href^="#"]'));
  var PARTS = ['compre', 'vetem', 'preparo', 'montagem'];
  var navHidden = false;
  var lastY = window.scrollY;

  function setNavHidden(on) {
    if (on === navHidden) return;
    navHidden = on;
    nav.classList.toggle('is-hidden', on);
  }

  function updateDock() {
    if (!dock || !nav) return;

    var docked = !heroJumps || heroJumps.getBoundingClientRect().bottom < (nav.offsetHeight || 66);
    nav.classList.toggle('is-docked', docked);

    // só se recolhe depois que os atalhos já estão na barra; pequenos
    // trancos de rolagem (menos de 8 px) não contam
    var y = window.scrollY;
    if (!docked) {
      setNavHidden(false);
      lastY = y;
    } else if (Math.abs(y - lastY) > 8) {
      setNavHidden(y > lastY);
      lastY = y;
    }

    // a parte atual é a que passa pela linha a 30 % da altura da tela
    var ref = window.innerHeight * 0.3;
    var prep = document.getElementById('preparo');
    var current = null;
    var progress = 0;
    for (var i = 0; i < PARTS.length; i++) {
      var el = document.getElementById(PARTS[i]);
      if (!el) continue;
      var start = el.getBoundingClientRect().top;
      var next = i + 1 < PARTS.length ? document.getElementById(PARTS[i + 1]) : null;
      // a montagem fica dentro da seção do preparo e termina com ela
      var end = next ? next.getBoundingClientRect().top : (prep ? prep.getBoundingClientRect().bottom : start);
      if (start <= ref && ref < end) {
        current = PARTS[i];
        progress = (ref - start) / Math.max(1, end - start);
      }
    }

    jumpLinks.forEach(function (a) {
      if (a.getAttribute('href').slice(1) === current) {
        a.setAttribute('aria-current', 'true');
        a.style.setProperty('--p', progress.toFixed(3));
      } else if (a.hasAttribute('aria-current')) {
        a.removeAttribute('aria-current');
        a.style.removeProperty('--p');
      }
    });
  }

  /* ------------------------------------------------------ revelação ao rolar */

  var revealables = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    each(revealables, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    each(revealables, function (el) { io.observe(el); });
  }

  /* ------------------------------------------------ listas para marcar */

  function copyText(text, okMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      toast(ok ? okMsg : 'Não deu para copiar por aqui.');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast(okMsg); }, fallback);
    } else {
      fallback();
    }
  }

  each(document.querySelectorAll('[data-list]'), function (list) {
    var id = list.getAttribute('data-list');
    var key = 'tiemy.receitas.' + slug + '.' + id;
    var bar = document.querySelector('[data-bar="' + id + '"]');
    var items = list.querySelectorAll('[data-item]');
    var saved = store.get(key) || [];

    function sync() {
      var on = [];
      each(items, function (b) { if (b.getAttribute('aria-pressed') === 'true') on.push(b.getAttribute('data-item')); });
      store.set(key, on);
      if (bar) {
        var c = bar.querySelector('[data-count]');
        if (c) c.textContent = String(on.length);
        bar.classList.toggle('is-complete', on.length === items.length);
      }
    }

    each(items, function (btn) {
      if (saved.indexOf(btn.getAttribute('data-item')) > -1) btn.setAttribute('aria-pressed', 'true');
      btn.addEventListener('click', function () {
        btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        sync();
      });
    });

    var clear = document.querySelector('[data-clear="' + id + '"]');
    if (clear) {
      clear.addEventListener('click', function () {
        each(items, function (b) { b.setAttribute('aria-pressed', 'false'); });
        sync();
      });
    }

    var share = document.querySelector('[data-share="' + id + '"]');
    if (share) {
      var canShare = typeof navigator.share === 'function';
      share.textContent = canShare ? 'Mandar a lista' : 'Copiar a lista';
      share.addEventListener('click', function () {
        var all = [];
        var missing = [];
        each(items, function (b) {
          var name = b.querySelector('.check__name').textContent.trim();
          all.push(name);
          if (b.getAttribute('aria-pressed') !== 'true') missing.push(name);
        });
        var partial = missing.length > 0 && missing.length < all.length;
        var use = missing.length ? missing : all;
        var h1 = document.querySelector('h1');
        var title = (h1 ? h1.textContent.trim() : 'Receita') + ' da Tiemy';
        var url = window.location.href.split('#')[0];
        var text = title + ' · ' + (partial ? 'ainda falta comprar' : 'lista de compras') + '\n' +
          use.map(function (n) { return '• ' + n; }).join('\n');
        if (canShare) {
          navigator.share({ title: title, text: text, url: url }).catch(function (err) {
            // fechar a janela de compartilhar não é erro; qualquer outra falha cai na cópia
            if (!err || err.name !== 'AbortError') copyText(text + '\n\n' + url, 'Lista copiada. É só colar!');
          });
        } else {
          copyText(text + '\n\n' + url, 'Lista copiada. É só colar!');
        }
      });
    }

    sync();
  });

  /* o teste do punho é só CSS: roda sozinho, em loop (ver receitas.css) */

  /* ------------------------------------------------------------ timer */

  var audioCtx = null;
  function beep() {
    if (!audioCtx) return;
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      [0, 0.35, 0.7].forEach(function (t) {
        var o = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        var at = audioCtx.currentTime + t;
        o.type = 'sine';
        o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(0.25, at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.28);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(at);
        o.stop(at + 0.3);
      });
    } catch (e) { /* sem som, sem problema */ }
  }

  var timer = document.querySelector('[data-timer]');
  if (timer) {
    var total = (parseFloat(timer.getAttribute('data-minutes')) || 30) * 60000;
    var tTime = timer.querySelector('[data-timer-time]');
    var tBar = timer.querySelector('[data-timer-bar]');
    var tGo = timer.querySelector('[data-timer-go]');
    var tReset = timer.querySelector('[data-timer-reset]');
    var tMsg = timer.querySelector('[data-timer-msg]');
    var C = 2 * Math.PI * 58;
    var left = total;
    var endAt = 0;
    var tick = 0;
    var baseTitle = document.title;

    var fmt = function (ms) {
      var s = Math.ceil(ms / 1000);
      var m = Math.floor(s / 60);
      s = s % 60;
      return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    };
    var paint = function () {
      tTime.textContent = fmt(left);
      tBar.style.strokeDashoffset = (C * (1 - left / total)).toFixed(2);
      document.title = tick ? fmt(left) + ' · ' + baseTitle : baseTitle;
    };
    // além do intervalo que pinta o relógio, um aviso único marcado para o
    // fim: com a aba em segundo plano o navegador atrasa intervalos, não ele
    var doneAt = 0;
    var stop = function () { clearInterval(tick); tick = 0; clearTimeout(doneAt); doneAt = 0; };
    var done = function () {
      stop();
      left = 0;
      paint();
      document.title = 'Deu o tempo! · ' + baseTitle;
      tGo.textContent = 'Começar';
      tGo.disabled = true;
      tMsg.textContent = 'Deu 30 minutos! Agora é olho no cheiro e na cor: tem que estar dourada.';
      timer.classList.add('is-ringing');
      beep();
      if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
    };

    tBar.style.strokeDasharray = C.toFixed(2);

    tGo.addEventListener('click', function () {
      if (!audioCtx) {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) { try { audioCtx = new Ctx(); } catch (e) { audioCtx = null; } }
      }
      if (tick) {
        left = Math.max(0, endAt - Date.now());
        stop();
        tGo.textContent = 'Continuar';
        tMsg.textContent = 'Pausado.';
        paint();
        return;
      }
      endAt = Date.now() + left;
      tick = setInterval(function () {
        left = Math.max(0, endAt - Date.now());
        if (left <= 0) done(); else paint();
      }, 250);
      doneAt = setTimeout(done, left);
      tGo.textContent = 'Pausar';
      tMsg.textContent = 'Assando. Pode seguir lendo, o aviso aparece aqui.';
      paint();
    });

    tReset.addEventListener('click', function () {
      stop();
      left = total;
      tGo.disabled = false;
      tGo.textContent = 'Começar';
      tMsg.textContent = '';
      timer.classList.remove('is-ringing');
      paint();
    });

    document.addEventListener('visibilitychange', function () {
      if (!tick) return;
      left = Math.max(0, endAt - Date.now());
      if (left <= 0) done(); else paint();
    });

    paint();
  }

  /* ---------------------------------------------- versões do recheio */

  each(document.querySelectorAll('[data-versions]'), function (box) {
    var btns = box.querySelectorAll('[data-v]');
    each(btns, function (b) {
      b.addEventListener('click', function () {
        box.setAttribute('data-version', b.getAttribute('data-v'));
        each(btns, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
  });

  /* ------------------------------------------------------------ bate-papo */

  var chat = document.querySelector('[data-chat]');
  if (chat && !reduce && 'IntersectionObserver' in window) {
    var msgs = chat.querySelectorAll('.msg');
    var typing = chat.querySelector('.typing');
    chat.classList.add('is-waiting');

    var play = function () {
      var i = 0;
      var next = function () {
        if (i >= msgs.length) { typing.classList.remove('is-on'); return; }
        var m = msgs[i];
        if (m.classList.contains('msg--tiemy')) {
          typing.classList.add('is-on');
          setTimeout(function () {
            typing.classList.remove('is-on');
            m.classList.add('is-shown');
            i++;
            setTimeout(next, 650);
          }, i === 1 ? 1400 : 1700);
        } else {
          m.classList.add('is-shown');
          i++;
          setTimeout(next, 700);
        }
      };
      next();
    };

    var chatIo = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      chatIo.disconnect();
      play();
    }, { threshold: 0.5 });
    chatIo.observe(chat);
  }

  /* --------------------------------------------------- banana oxidando */

  var ox = document.querySelector('[data-ox]');
  if (ox) {
    var oxRange = ox.querySelector('[data-ox-range]');
    var oxOut = ox.querySelector('[data-ox-out]');
    var oxPaint = function () {
      var v = Number(oxRange.value) / 100;
      ox.style.setProperty('--ox', v.toFixed(2));
      oxOut.textContent = v < 0.26 ? 'Cortou agorinha: clarinha.'
        : v < 0.61 ? 'Já começou a escurecer.'
        : 'Oxidou: ficou escura.';
      oxOut.classList.toggle('is-bad', v >= 0.61);
    };
    oxRange.addEventListener('input', oxPaint);
    oxPaint();
  }

  /* ---------------------------------------------------------- batedômetro */

  var whip = document.querySelector('[data-whip]');
  if (whip) {
    var wBtn = whip.querySelector('[data-whip-btn]');
    var wReset = whip.querySelector('[data-whip-reset]');
    var wMsg = whip.querySelector('[data-whip-msg]');
    var HINT = 'Segure o botão e solte quando virar chantilly.';
    // faixa do ponto: de 50 % a 68 % (a mesma do CSS, .whip__zone--ok)
    var OK0 = 50;
    var OK1 = 68;
    var lvl = 0;
    var holding = false;
    var over = false;
    var last = 0;
    var raf = 0;

    var wPaint = function () { whip.style.setProperty('--lvl', lvl.toFixed(1)); };

    var release = function () {
      if (!holding) return;
      holding = false;
      cancelAnimationFrame(raf);
      whip.classList.remove('is-whipping');
      if (lvl >= OK1) {
        over = true;
        whip.classList.add('is-bad');
        wMsg.textContent = 'Talhou! Quebrou e virou pedaços de manteiga e água.';
        wBtn.disabled = true;
      } else if (lvl >= OK0) {
        whip.classList.add('is-ok');
        wMsg.textContent = 'Virou chantilly. Pare de bater!';
      } else {
        wMsg.textContent = lvl > 0 ? 'Ainda está mole. Segure mais um pouco.' : HINT;
      }
    };

    var loop = function (t) {
      if (!holding) return;
      // começa devagar e acelera: no fim, uma batidinha a mais já passa do ponto
      if (last) lvl = Math.min(100, lvl + (t - last) / 1000 * (lvl < 40 ? 22 : 30));
      last = t;
      wPaint();
      if (lvl >= OK1) { release(); return; }
      raf = requestAnimationFrame(loop);
    };

    var press = function () {
      if (over || holding) return;
      holding = true;
      last = 0;
      whip.classList.add('is-whipping');
      whip.classList.remove('is-ok', 'is-bad');
      wMsg.textContent = 'Batendo…';
      raf = requestAnimationFrame(loop);
    };

    wBtn.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      e.preventDefault();
      if (wBtn.setPointerCapture) { try { wBtn.setPointerCapture(e.pointerId); } catch (err) { /* ok */ } }
      press();
    });
    wBtn.addEventListener('pointerup', release);
    wBtn.addEventListener('pointercancel', release);
    wBtn.addEventListener('lostpointercapture', release);
    wBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    wBtn.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      if (!e.repeat) press();
    });
    wBtn.addEventListener('keyup', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      release();
    });
    wBtn.addEventListener('blur', release);

    wReset.addEventListener('click', function () {
      holding = false;
      cancelAnimationFrame(raf);
      lvl = 0;
      over = false;
      wBtn.disabled = false;
      whip.classList.remove('is-ok', 'is-bad', 'is-whipping');
      wMsg.textContent = HINT;
      wPaint();
    });

    wPaint();
  }

  /* -------------------------------------------------------------- canela */

  var cinBtn = document.querySelector('[data-cinnamon]');
  var dustTimer = 0;
  if (cinBtn && build) {
    cinBtn.addEventListener('click', function () {
      setStage(5);
      build.classList.add('is-on');
      if (reduce) return;
      var dust = build.querySelector('[data-dust]');
      // o desenho da forma, não o ícone do botão de ampliar (que também é um svg)
      var svg = build.querySelector('.build__svgbox svg');
      if (!dust || !svg) return;
      var box = dust.getBoundingClientRect();
      var r = svg.getBoundingClientRect();
      var sc = r.width / 480;
      var x0 = r.left - box.left + 50 * sc;
      var x1 = r.left - box.left + 260 * sc;
      var yTop = r.top - box.top + (204 - 150) * sc;
      dust.innerHTML = '';
      for (var i = 0; i < 48; i++) {
        var g = document.createElement('i');
        var size = (2 + Math.random() * 2.6).toFixed(1) + 'px';
        g.style.left = (x0 + Math.random() * (x1 - x0)).toFixed(1) + 'px';
        g.style.width = size;
        g.style.height = size;
        g.style.setProperty('--x', ((Math.random() - 0.5) * 14).toFixed(1) + 'px');
        g.style.setProperty('--y', (yTop + 4 + Math.random() * 8).toFixed(1) + 'px');
        g.style.setProperty('--d', (Math.random() * 0.6).toFixed(2) + 's');
        g.style.setProperty('--t', (0.7 + Math.random() * 0.6).toFixed(2) + 's');
        dust.appendChild(g);
      }
      // um segundo clique logo depois não pode apagar a canela que ainda está caindo
      clearTimeout(dustTimer);
      dustTimer = setTimeout(function () { dust.innerHTML = ''; }, 2300);
    });
  }

  /* ---------------------------------------------------------------- ano */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  onScroll();
})(window, document);
