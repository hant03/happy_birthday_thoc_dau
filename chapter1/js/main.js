(function () {
  'use strict';

  var C = window.CARD || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isSmall = window.innerWidth < 600;

  function get(path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }

  /* ---------- Đổ chữ từ config ---------- */
  $$('[data-bind]').forEach(function (el) {
    var v = get(el.getAttribute('data-bind'));
    if (v != null && v !== '') el.textContent = v;
  });
  // Chip tính cách của từng bé
  $$('[data-traits]').forEach(function (ul) {
    (get(ul.getAttribute('data-traits')) || []).forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
  });
  $$('.bubble').forEach(function (el) { el.setAttribute('data-text', el.textContent.trim()); });
  if (C.pageTitle) document.title = C.pageTitle;

  /* ---------- Ảnh ---------- */
  function placeholder(name) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#e9f4fc"/>' +
      '<text x="200" y="250" text-anchor="middle" font-family="Arial" font-size="20" fill="#4386ca">' + name + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function setImg(img, src) {
    if (!img) return;
    var name = String(src || '').split('/').pop() || 'chưa có ảnh';
    img.decoding = 'async';
    img.addEventListener('error', function onErr() { img.removeEventListener('error', onErr); img.src = placeholder(name); });
    img.src = src || placeholder(name);
  }
  var P = C.photos || {};
  Object.keys(P).forEach(function (k) { setImg($('#img-' + k), P[k]); });

  /* ---------- Hiện dần khi cuộn ---------- */
  var revealIO = null;
  function observe(el) {
    if (revealIO) revealIO.observe(el);
    else if (reduceMotion || !('IntersectionObserver' in window)) el.classList.add('is-in');
  }
  function startReveal() {
    var items = $$('[data-reveal]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (el) { revealIO.observe(el); });
  }

  /* ============================================================
     ALBUM
     ============================================================ */
  var A = (C.album || []).slice();
  var DRIVE = 'https://lh3.googleusercontent.com/d/';
  function fullSrc(it) { return it.src || (DRIVE + it.id + '=w1600'); }
  function thumbSrc(it) { return it.thumb || (it.src ? it.src : DRIVE + it.id + '=w600'); }
  function hasTag(it, t) { return t === 'all' || (' ' + (it.tags || '') + ' ').indexOf(' ' + t + ' ') > -1; }

  var gallery = $('#gallery'), chipsEl = $('#chips'), moreBtn = $('#more-btn');
  var PAGE = isSmall ? 12 : 16;
  var filter = 'all', view = [], lbSource = [], offset = 0, shown = 0;

  if (!A.length) {
    $('#album').style.display = 'none';
  } else {
    // Ảnh bìa = ảnh đầu tiên
    var first = A[0];
    setImg($('#cover-img'), fullSrc(first));
    $('#cover-img').alt = first.caption || '';
    $('#cover-bg').style.backgroundImage = 'url("' + thumbSrc(first) + '")';
    $('#cover-cap').textContent = first.caption || '';
    $('#album-count').textContent = A.length;
    $('#album-cover').addEventListener('click', function () { openLightbox(A, 0, true); });

    // Bộ lọc
    (C.albumFilters || [{ id: 'all', label: 'Tất cả' }]).forEach(function (f) {
      var n = A.filter(function (it) { return hasTag(it, f.id); }).length;
      if (!n) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (f.id === 'all' ? ' is-active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', f.id === 'all' ? 'true' : 'false');
      b.innerHTML = '<b></b><span></span>';
      b.children[0].textContent = f.label;
      b.children[1].textContent = n;
      b.addEventListener('click', function () {
        if (filter === f.id) return;
        filter = f.id;
        $$('.chip', chipsEl).forEach(function (c) { c.classList.toggle('is-active', c === b); c.setAttribute('aria-selected', c === b ? 'true' : 'false'); });
        gallery.classList.add('is-switching');
        setTimeout(function () { build(); gallery.classList.remove('is-switching'); }, reduceMotion ? 0 : 320);
      });
      chipsEl.appendChild(b);
    });

    build();
    moreBtn.addEventListener('click', function () { renderMore(); });
  }

  function build() {
    lbSource = A.filter(function (it) { return hasTag(it, filter); });
    // Ở chế độ "Tất cả", ảnh đầu tiên đã nằm ở ảnh bìa nên lưới bắt đầu từ ảnh 2
    offset = (filter === 'all') ? 1 : 0;
    view = lbSource.slice(offset);
    gallery.innerHTML = '';
    shown = 0;
    renderMore();
  }

  function renderMore() {
    var cols = window.innerWidth >= 1200 ? 5 : window.innerWidth >= 900 ? 4 : window.innerWidth >= 600 ? 3 : 2;
    var end = Math.min(shown + PAGE, view.length);
    for (var i = shown; i < end; i++) gallery.appendChild(makeTile(view[i], i, i - shown, cols));
    shown = end;
    var left = view.length - shown;
    moreBtn.hidden = left <= 0;
    $('#more-left').textContent = left;
  }

  function makeTile(it, i, k, cols) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tile';
    b.setAttribute('data-reveal', '');
    b.setAttribute('aria-label', 'Xem ảnh: ' + (it.caption || ('ảnh ' + (i + 1))));
    var r = Math.min(Math.max(it.ratio || 0.75, 0.56), 1.4);
    b.style.aspectRatio = String(r);
    b.style.setProperty('--d', ((k % cols) * 0.08) + 's');
    b.innerHTML = '<img alt="" loading="lazy"><span class="tile__shade"></span>' +
      '<span class="tile__heart"><svg><use href="#i-heart"/></svg></span>' +
      (it.caption ? '<span class="tile__cap"></span>' : '');
    var img = $('img', b);
    img.addEventListener('load', function () { img.classList.add('is-loaded'); });
    img.addEventListener('error', function () { img.classList.add('is-loaded'); });
    setImg(img, thumbSrc(it));
    if (it.caption) $('.tile__cap', b).textContent = it.caption;
    b.addEventListener('click', function () { openLightbox(lbSource, i + offset, false); });
    observe(b);
    return b;
  }

  /* ============================================================
     LIGHTBOX + TRÌNH CHIẾU
     ============================================================ */
  var lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-cap'), lbCount = $('#lightbox-count');
  var lbBg = $('#lightbox-bg'), lbThumbs = $('#lightbox-thumbs'), lbProg = $('#lightbox-progress'), lbPlay = $('#lightbox-play');
  var list = [], idx = 0, isOpen = false, playing = false, raf = 0, t0 = 0, swapTimer = 0;
  var DURATION = 4200;

  function buildThumbs() {
    lbThumbs.innerHTML = '';
    list.forEach(function (it, i) {
      var t = document.createElement('button');
      t.type = 'button';
      t.setAttribute('aria-label', 'Ảnh ' + (i + 1));
      t.innerHTML = '<img alt="" loading="lazy">';
      $('img', t).src = thumbSrc(it);
      t.addEventListener('click', function () { go(i); });
      lbThumbs.appendChild(t);
    });
  }

  function show(i, instant) {
    idx = (i + list.length) % list.length;
    var it = list[idx];
    lbCount.textContent = (idx + 1) + ' / ' + list.length;
    lbCap.textContent = it.caption || '';
    lbBg.style.backgroundImage = 'url("' + thumbSrc(it) + '")';
    clearTimeout(swapTimer);
    function swap() {
      lbImg.onload = function () { lbImg.classList.remove('is-fading'); };
      lbImg.onerror = lbImg.onload;
      lbImg.src = fullSrc(it);
      lbImg.alt = it.caption || '';
      if (lbImg.complete) lbImg.classList.remove('is-fading');
    }
    if (instant || reduceMotion) swap();
    else { lbImg.classList.add('is-fading'); swapTimer = setTimeout(swap, 280); }

    $$('button', lbThumbs).forEach(function (b, k) { b.classList.toggle('is-active', k === idx); });
    var cur = lbThumbs.children[idx];
    if (cur) {
      var left = cur.offsetLeft - lbThumbs.clientWidth / 2 + cur.offsetWidth / 2;
      if (lbThumbs.scrollTo) lbThumbs.scrollTo({ left: left, behavior: instant ? 'auto' : 'smooth' });
      else lbThumbs.scrollLeft = left;
    }
    // tải trước ảnh kế tiếp
    var nx = list[(idx + 1) % list.length];
    if (nx) { var pre = new Image(); pre.src = fullSrc(nx); }
    t0 = performance.now();
  }
  function go(i) { show(i, false); }

  function openLightbox(source, i, autoplay) {
    list = source.slice();
    buildThumbs();
    show(i, true);
    isOpen = true;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    if (autoplay && !reduceMotion) startPlay(); else stopPlay();
  }
  function closeLightbox() {
    isOpen = false;
    stopPlay();
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
  }

  function tick(now) {
    if (!playing) return;
    var p = Math.min((now - t0) / DURATION, 1);
    lbProg.style.width = (p * 100) + '%';
    if (p >= 1) go(idx + 1);
    raf = requestAnimationFrame(tick);
  }
  function startPlay() {
    playing = true; t0 = performance.now();
    lbPlay.classList.add('is-on'); lbPlay.setAttribute('aria-label', 'Tạm dừng trình chiếu');
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function stopPlay() {
    playing = false; cancelAnimationFrame(raf);
    lbProg.style.width = '0';
    lbPlay.classList.remove('is-on'); lbPlay.setAttribute('aria-label', 'Trình chiếu');
  }

  lbPlay.addEventListener('click', function () { playing ? stopPlay() : startPlay(); });
  $('.lightbox__close', lb).addEventListener('click', closeLightbox);
  $('.lightbox__nav--next', lb).addEventListener('click', function () { go(idx + 1); });
  $('.lightbox__nav--prev', lb).addEventListener('click', function () { go(idx - 1); });
  $('#lightbox-stage').addEventListener('click', function (e) {
    if (e.target.id === 'lightbox-stage' || e.target.classList.contains('lightbox__fig')) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowRight') go(idx + 1);
    else if (e.key === 'ArrowLeft') go(idx - 1);
    else if (e.key === ' ') { e.preventDefault(); playing ? stopPlay() : startPlay(); }
  });
  var sx = 0, sy = 0;
  var stage = $('#lightbox-stage');
  stage.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLightbox();
  }, { passive: true });

  /* ---------- Thanh điều hướng: đánh dấu mục đang xem ---------- */
  (function navSpy() {
    var links = $$('.nav__link');
    if (!('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === 'thanks' ? 'love' : e.target.id;
        links.forEach(function (a) { a.classList.toggle('is-active', a === map[id]); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'about', 'love', 'album', 'thanks'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  })();

  /* ---------- Nền trôi nhẹ: tim, sao, bong bóng, bóng bay ---------- */
  (function buildSky() {
    if (reduceMotion) return;
    var sky = $('#sky');
    var kinds = ['i-heart', 'i-sparkle', 'bubble', 'i-star', 'i-balloon', 'i-heart-line', 'bubble', 'i-sparkle'];
    var colors = ['#add4f2', '#f5c451', '#95c7ed', '#d5e9f9', '#e7c9f2', '#bfe3d6'];
    var count = isSmall ? 12 : 18;
    for (var i = 0; i < count; i++) {
      var k = kinds[i % kinds.length];
      var s = k === 'i-balloon' ? 18 + Math.random() * 10 : k === 'bubble' ? 12 + Math.random() * 18 : 9 + Math.random() * 10;
      var p = document.createElement('div');
      p.className = 'sky__p';
      p.style.left = (3 + Math.random() * 94) + '%';
      p.style.width = s + 'px';
      p.style.height = (k === 'i-balloon' ? s * 1.75 : s) + 'px';
      p.style.opacity = (0.35 + Math.random() * 0.35).toFixed(2);
      var dur = (k === 'i-balloon' ? 34 : 20) + Math.random() * 18;
      p.style.animationDuration = dur + 's';
      p.style.animationDelay = (-Math.random() * dur) + 's';
      var d = (-Math.random() * 6).toFixed(1);
      p.innerHTML = k === 'bubble'
        ? '<div class="sky__bubble" style="width:100%;height:100%;animation:sway 6s ease-in-out ' + d + 's infinite"></div>'
        : '<svg style="color:' + colors[i % colors.length] + ';animation-delay:' + d + 's"><use href="#' + k + '"/></svg>';
      sky.appendChild(p);
    }
  })();

  /* ---------- Sao lấp lánh đầu trang ---------- */
  (function stars() {
    var st = $('.hero__stars');
    if (!st || reduceMotion) return;
    for (var j = 0; j < (isSmall ? 14 : 22); j++) {
      var e = document.createElement('i'), z = (2 + Math.random() * 3).toFixed(1) + 'px';
      e.style.left = (Math.random() * 100) + '%';
      e.style.top = (Math.random() * 90) + '%';
      e.style.width = e.style.height = z;
      e.style.animationDelay = (-Math.random() * 3).toFixed(2) + 's';
      e.style.animationDuration = (2.5 + Math.random() * 3).toFixed(2) + 's';
      st.appendChild(e);
    }
  })();

  /* ---------- Dây cờ sinh nhật ---------- */
  (function bunting() {
    var NS = 'http://www.w3.org/2000/svg', colors = ['#a5d1f3', '#f9d28a', '#bfe3d6', '#cbb8f0', '#d5e9f9'];
    $$('[data-bunting]').forEach(function (box) {
      var n = isSmall ? 9 : 15, svg = document.createElementNS(NS, 'svg'), str = '';
      svg.setAttribute('viewBox', '0 0 400 46');
      svg.setAttribute('preserveAspectRatio', 'none');
      str += '<path d="M-4 4 Q200 40 404 4" stroke="#b6d0e4" stroke-width="1.4" fill="none"/>';
      for (var i = 1; i <= n; i++) {
        var t = i / (n + 1), x = -4 + 408 * t, y = 4 + 72 * t * (1 - t);
        str += '<path class="flag" style="animation-delay:' + (-i * 0.6).toFixed(1) + 's" d="M' + (x - 10).toFixed(1) + ' ' + y.toFixed(1) +
          'L' + (x + 10).toFixed(1) + ' ' + y.toFixed(1) + 'L' + x.toFixed(1) + ' ' + (y + 20).toFixed(1) + 'Z" fill="' + colors[i % colors.length] + '"/>';
      }
      svg.innerHTML = str;
      box.appendChild(svg);
    });
  })();

  /* ---------- Chạm màn hình bung tim nhỏ ---------- */
  (function tapFx() {
    if (reduceMotion) return;
    var last = 0, kinds = ['i-heart', 'i-sparkle', 'i-star'], colors = ['#95c7ed', '#f5c451', '#cbb8f0', '#add4f2'];
    document.addEventListener('pointerdown', function (e) {
      var now = Date.now();
      if (now - last < 250) return;
      last = now;
      for (var i = 0; i < 6; i++) {
        var h = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        h.setAttribute('class', 'tap-fx');
        h.innerHTML = '<use href="#' + kinds[i % 3] + '"/>';
        var ang = Math.random() * Math.PI * 2, dist = 24 + Math.random() * 30;
        h.style.left = (e.clientX - 7) + 'px';
        h.style.top = (e.clientY - 7) + 'px';
        h.style.setProperty('--x', Math.cos(ang) * dist + 'px');
        h.style.setProperty('--y', (Math.sin(ang) * dist - 16) + 'px');
        h.style.setProperty('--r', (Math.random() * 60 - 30) + 'deg');
        h.style.color = colors[i % colors.length];
        document.body.appendChild(h);
        setTimeout(function (n) { return function () { n.remove(); }; }(h), 1000);
      }
    }, { passive: true });
  })();

  /* ============================================================
     NHẠC NỀN – Hộp nhạc tự chơi (Web Audio, không cần file nhạc)
     Giai điệu "Happy Birthday" và "Twinkle Twinkle Little Star" đều là
     nhạc dân gian / phạm vi công cộng → không vướng bản quyền.
     Mèo linh vật: chạm để tạm dừng / phát tiếp.
     (Vẫn hỗ trợ file mp3 – music.src/drive – hoặc MV YouTube – music.youtube.)
     ============================================================ */
  var M = C.music || {};
  if (typeof M === 'string') M = { src: M };
  var tunes = $('#tunes'), cat = $('#cat-btn'), card = $('#tunes-card'), bubble = $('#cat-bubble');
  var src = M.src || (M.drive ? 'https://drive.google.com/uc?export=download&id=' + M.drive : '');
  var AC = window.AudioContext || window.webkitAudioContext;
  var mode = src ? 'audio' : (M.box && AC ? 'box' : (M.youtube ? 'yt' : ''));
  var yt = null, ytReady = false, wantPlay = false, audio = null, audioWanted = false;

  /* ---------- Hộp nhạc ---------- */
  var box = (function () {
    var ctx = null, master = null, timer = 0, on = false, userOff = false;
    var events = [], idx = 0, loopStart = 0, loopLen = 0;
    var NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    function hz(n) { // "C5", "F#4"
      var s = NOTE[n[0]] + (n[1] === '#' ? 1 : 0), o = +n[n.length - 1];
      return 440 * Math.pow(2, (s + (o + 1) * 12 - 69) / 12);
    }
    var CH = { C: ['C3', 'E3', 'G3'], F: ['F2', 'A3', 'C4'], G: ['G2', 'B3', 'D4'] };
    function song(mel, bars, beatsPerBar, pickup, bpm, t0, lift) {
      var q = 60 / bpm, t = t0;
      mel.forEach(function (m) {
        events.push({ t: t, f: hz(m[0]) * lift, v: 0.32, d: 1.6 });
        t += m[1] * q;
      });
      var b = t0 + pickup * q;
      bars.forEach(function (c) {
        var ch = CH[c];
        events.push({ t: b, f: hz(ch[0]) * lift, v: 0.2, d: 2.4 });
        for (var k = 1; k < beatsPerBar; k++) {
          events.push({ t: b + k * q, f: hz(ch[1 + (k + 1) % 2]) * lift, v: 0.09, d: 1.2 });
        }
        b += beatsPerBar * q;
      });
      return Math.max(t, b);
    }
    function build() {
      var HB = [['G4', .75], ['G4', .25],
        ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2], ['G4', .75], ['G4', .25],
        ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2], ['G4', .75], ['G4', .25],
        ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 1], ['F5', .75], ['F5', .25],
        ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3]];
      var l1 = [['C5', 1], ['C5', 1], ['G5', 1], ['G5', 1], ['A5', 1], ['A5', 1], ['G5', 2]];
      var l2 = [['F5', 1], ['F5', 1], ['E5', 1], ['E5', 1], ['D5', 1], ['D5', 1], ['C5', 2]];
      var l3 = [['G5', 1], ['G5', 1], ['F5', 1], ['F5', 1], ['E5', 1], ['E5', 1], ['D5', 2]];
      var TW = [].concat(l1, l2, l3, l3, l1, l2);
      var twB = ['C', 'F', 'F', 'G', 'C', 'G', 'C', 'G', 'C', 'F', 'F', 'G'];
      events = [];
      var end = song(HB, ['C', 'G', 'G', 'C', 'C', 'F', 'C', 'C'], 3, 1, 92, 0, 1);
      end = song(TW, twB, 4, 0, 100, end + 1.6, 1);
      events.sort(function (a, b) { return a.t - b.t; });
      loopLen = end + 2.4;
    }
    function pluck(e, when) {
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(e.v, when + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, when + e.d);
      g.connect(master);
      [[1, 1], [2, 0.28], [3.01, 0.1], [4.2, 0.05]].forEach(function (p) {
        var o = ctx.createOscillator(), pg = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = e.f * p[0];
        pg.gain.value = p[1];
        o.connect(pg); pg.connect(g);
        o.start(when); o.stop(when + e.d + 0.05);
      });
    }
    function tick() {
      var ahead = ctx.currentTime + 0.5;
      while (true) {
        var e = events[idx], at = loopStart + e.t;
        if (at < ctx.currentTime - 0.3) { idx++; if (idx >= events.length) { idx = 0; loopStart += loopLen; } continue; }
        if (at > ahead) break;
        if (at >= ctx.currentTime - 0.05) pluck(e, Math.max(at, ctx.currentTime));
        idx++;
        if (idx >= events.length) { idx = 0; loopStart += loopLen; }
      }
    }
    function init() {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
      var dl = ctx.createDelay(); dl.delayTime.value = 0.27;
      var fb = ctx.createGain(); fb.gain.value = 0.32;
      var wet = ctx.createGain(); wet.gain.value = 0.28;
      master.connect(lp); lp.connect(ctx.destination);
      lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(ctx.destination);
      build();
      loopStart = ctx.currentTime + 0.15;
      timer = setInterval(tick, 120);
      tick();
    }
    function fade(to, sec) {
      var t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(to, t + sec);
    }
    function play() {
      userOff = false;
      if (!ctx) init();
      if (ctx.resume) ctx.resume();
      fade(0.55, 1.2);
      on = true; setPlaying(true);
    }
    function pause(byUser) {
      if (!ctx) return;
      if (byUser !== false) userOff = true;
      on = false; setPlaying(false);
      fade(0, 0.35);
      setTimeout(function () { if (!on && ctx.suspend) ctx.suspend(); }, 400);
    }
    document.addEventListener('visibilitychange', function () {
      if (!ctx) return;
      if (document.hidden) { if (on) pause(false); }
      else if (!userOff && !on) play();
    });
    return { play: play, pause: pause, isOn: function () { return on === true; } };
  })();

  function setPlaying(p) {
    cat.classList.toggle('is-playing', p);
    tunes.classList.toggle('is-playing', p);
    cat.setAttribute('aria-pressed', p ? 'true' : 'false');
  }
  function hideBubble() { bubble.classList.add('is-hidden'); }
  function openCard() { card.classList.add('is-open'); card.setAttribute('aria-hidden', 'false'); }
  function closeCard() { card.classList.remove('is-open'); card.setAttribute('aria-hidden', 'true'); }
  function playMusic() {
    hideBubble();
    if (mode === 'box') box.play();
    else if (mode === 'yt') {
      openCard();
      if (ytReady) yt.playVideo(); else wantPlay = true;
    } else if (mode === 'audio' && audio) {
      audioWanted = true;
      audio.volume = 0.05;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      var v = 0.05, iv = setInterval(function () {
        v = Math.min(0.7, v + 0.05);
        if (audio) audio.volume = v;
        if (v >= 0.7) clearInterval(iv);
      }, 120);
    }
  }
  function pauseMusic() {
    if (mode === 'box') box.pause();
    else if (mode === 'yt') {
      wantPlay = false;
      if (ytReady) yt.pauseVideo();
      closeCard();
      setPlaying(false);
    } else if (audio) {
      audioWanted = false;
      audio.pause();
    }
  }
  function isOn() {
    if (mode === 'box') return box.isOn();
    return mode === 'yt' ? card.classList.contains('is-open') : (audio && !audio.paused);
  }

  if (mode) {
    tunes.hidden = false;
    $('#tunes-title').textContent = '♪ ' + (M.title || 'Nhạc nền');
    if (mode === 'box') bubble.textContent = M.hint || 'Chạm vào mèo để tắt / bật nhạc nhé!';
    setTimeout(hideBubble, 9000);
    cat.addEventListener('click', function () { isOn() ? pauseMusic() : playMusic(); });
    $('#tunes-min').addEventListener('click', pauseMusic);

    if (mode === 'yt') {
      window.onYouTubeIframeAPIReady = function () {
        yt = new YT.Player('yt-player', {
          width: 220, height: 200, videoId: M.youtube,
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, start: M.start || 0 },
          events: {
            onReady: function () { ytReady = true; if (wantPlay) yt.playVideo(); },
            onStateChange: function (e) {
              if (e.data === 1) setPlaying(true);
              else if (e.data === 2) setPlaying(false);
              else if (e.data === 0) { yt.seekTo(M.start || 0); yt.playVideo(); }
            }
          }
        });
      };
      var s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    } else if (mode === 'audio') {
      audio = new Audio();
      audio.loop = true;
      audio.preload = 'auto';
      // chưa có / lỗi file nhạc → tự chuyển sang hộp nhạc
      audio.addEventListener('error', function () {
        audio = null;
        if (M.box && AC) { mode = 'box'; if (audioWanted) box.play(); }
        else tunes.hidden = true;
      });
      audio.addEventListener('play', function () { setPlaying(true); });
      audio.addEventListener('pause', function () { setPlaying(false); });
      audio.src = src;
    }
  }

  /* ---------- Mở thiệp ---------- */
  function heartBurst(x, y) {
    if (reduceMotion) return;
    for (var i = 0; i < 9; i++) {
      var h = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      h.setAttribute('class', 'burst');
      h.innerHTML = '<use href="#' + (i % 3 === 0 ? 'i-sparkle' : 'i-heart') + '"/>';
      var ang = (-160 + i * 17.5) * Math.PI / 180;
      var dist = 90 + Math.random() * 70;
      h.style.left = (x - 9) + 'px';
      h.style.top = (y - 9) + 'px';
      h.style.setProperty('--x', Math.cos(ang) * dist + 'px');
      h.style.setProperty('--y', (Math.sin(ang) * dist - 40) + 'px');
      h.style.setProperty('--r', (Math.random() * 40 - 20) + 'deg');
      h.style.color = ['#95c7ed', '#f5c451', '#add4f2'][i % 3];
      document.body.appendChild(h);
      setTimeout(function (n) { return function () { n.remove(); }; }(h), 1900);
    }
  }

  var intro = $('#intro');
  $('#open-btn').addEventListener('click', function (e) {
    var r = e.currentTarget.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + r.height / 2);
    // phát nhạc ngay trong lần chạm (trình duyệt điện thoại yêu cầu)
    // hộp nhạc / mp3: phát ngay; MV YouTube: chỉ mở khi khách chạm mèo
    if (mode === 'audio' || mode === 'box') playMusic();
    else if (mode) { bubble.classList.remove('is-hidden'); setTimeout(hideBubble, 7000); }
    setTimeout(function () {
      intro.classList.add('is-leaving');
      document.body.classList.remove('is-locked');
      document.body.classList.add('is-open');
      window.scrollTo(0, 0);
      setTimeout(startReveal, 300);
      setTimeout(function () { intro.style.display = 'none'; }, 1300);
    }, reduceMotion ? 0 : 450);
  });

  /* ---------- Tự cuộn chậm ---------- */
  (function autoScroll() {
    var btn = $('#autoscroll-btn'), label = $('span', btn);
    var on = false, raf2 = 0, pos = 0, last = 0, SPEED = 40;
    function step(ts) {
      if (!on) return;
      var dt = last ? Math.min(ts - last, 50) : 16;
      last = ts;
      pos += SPEED * dt / 1000;
      window.scrollTo(0, pos);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) { stop(); return; }
      raf2 = requestAnimationFrame(step);
    }
    function start() {
      on = true; last = 0; pos = window.scrollY;
      document.documentElement.style.scrollBehavior = 'auto';
      btn.classList.add('is-on'); label.textContent = 'Đang tự cuộn';
      raf2 = requestAnimationFrame(step);
    }
    function stop() {
      on = false; cancelAnimationFrame(raf2);
      document.documentElement.style.scrollBehavior = '';
      btn.classList.remove('is-on'); label.textContent = 'Chạm để tự cuộn';
    }
    btn.addEventListener('click', function () { on ? stop() : start(); });
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function (e) { if (on && !btn.contains(e.target)) stop(); }, { passive: true });
    });
    $$('.nav a, #album-cover, .tile, .more-btn').forEach(function (a) { a.addEventListener('click', function () { if (on) stop(); }); });
    gallery && gallery.addEventListener('click', function () { if (on) stop(); });
  })();
})();
