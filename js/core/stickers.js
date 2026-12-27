/* js/core/stickers.js · BDAY.stickers: displays & cycles transparent animated stickers from assets/GIF/ */
(function (BDAY) {
  'use strict';
  var layer, stage, btn, imgEl, fxEl, bubbleEl;
  var list = [], idx = 0, sceneNow = 'dark', phaseNow = 'locked';
  var curX = 12, loopId = 0, bubbleId = 0, heartLoop = 0, started = false, paused = false;

  var SCENE_MAP = {
    dark: ['assets/GIF/milk-and-mocha (1).webp', 'assets/GIF/clean/hug.png', 'assets/GIF/milk-and-mocha.webp', 'assets/GIF/clean/kiss.png'],
    record: ['assets/GIF/milk-and-mocha.webp', 'assets/GIF/play-fight.webp'],
    projector: ['assets/GIF/clean/choco.png', 'assets/GIF/milk-mocha-bear-falling.webp'],
    cake: ['assets/GIF/milk-and-mocha (1).webp', 'assets/GIF/clean/hug.png'],
    peak: ['assets/GIF/clean/hug.png', 'assets/GIF/milk-and-mocha (1).webp'],
    card: ['assets/GIF/milk-mocha-bear-falling.webp', 'assets/GIF/clean/kiss.png'],
    curtain: ['assets/GIF/clean/kiss.png', 'assets/GIF/clean/hug.png'],
    celebrate: ['assets/GIF/clean/iloveyou.png', 'assets/GIF/clean/hug.png']
  };
  var WHISPERS = {
    'hug.png': ['Huggg! ❤️', 'Chellow! 🫂', 'Tight hug! 💗'],
    'kiss.png': ['Ummah! 😘', 'Sweetest! 💕', 'Blush! 🙈'],
    'iloveyou.png': ['I Love You! 💖', 'Always yours ❤️', 'Forever! 🤍'],
    'choco.png': ['Chocolate share! 🍫', 'Cute! 😋'],
    'milk-and-mocha (1).webp': ['Happy mood! 🎉', 'For you! 💗'],
    'milk-and-mocha.webp': ['Chellow! ✨', 'Blushing! 🥹'],
    'milk-mocha-bear-falling.webp': ['Always beside you 🫂', 'Cuddle! 💕'],
    'play-fight.webp': ['Loosu comedy! 😂', 'Naughty! 😜']
  };

  function reduced() { return !!(BDAY.env && BDAY.env.reducedMotion); }
  function isHero() { return sceneNow === 'dark' && phaseNow === 'locked'; }
  function btnW() { return btn ? (btn.offsetWidth || 110) : 110; }
  function maxX() { return Math.max(8, (window.innerWidth || 390) - btnW() - 8); }
  function baseName(p) { return String(p || '').split('/').pop(); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function homeX() {
    var W = window.innerWidth || 390;
    if (isHero()) return Math.round((W - btnW()) / 2);
    if (W < 760) return 8;
    return Math.round(Math.min(56, W * 0.04));
  }
  function roamX() {
    var W = window.innerWidth || 390;
    if (isHero()) {
      var span = Math.min(110, Math.max(24, (W - btnW()) * 0.28));
      var mid = (W - btnW()) / 2;
      return Math.round(mid + (curX <= mid ? span : -span));
    }
    if (W < 760) return 8;
    return curX < W / 2 ? Math.max(8, W - btnW() - 56) : 56;
  }
  function moveTo(x, ms) {
    if (!stage) return;
    curX = Math.max(8, Math.min(maxX(), x));
    stage.style.setProperty('--sticker-move-ms', Math.max(0, ms) + 'ms');
    stage.style.transform = 'translate3d(' + Math.round(curX) + 'px, 0, 0)';
  }
  function syncHero() {
    if (layer) layer.setAttribute('data-hero', isHero() ? 'true' : 'false');
  }
  function showBubble(src, ms) {
    if (!bubbleEl) return;
    var msgs = WHISPERS[baseName(src)];
    if (!msgs) return;
    clearTimeout(bubbleId);
    bubbleEl.textContent = pick(msgs);
    bubbleEl.classList.add('is-on');
    bubbleId = setTimeout(function () { bubbleEl.classList.remove('is-on'); }, ms || 2200);
  }
  function spawnHearts(n) {
    if (!fxEl || reduced()) return;
    var glyphs = ['❤️', '💗', '💖', '💕'];
    for (var i = 0; i < (n || 2); i++) {
      (function (k) {
        setTimeout(function () {
          if (!fxEl) return;
          var h = document.createElement('span');
          h.className = 'stickers-heart';
          h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
          h.style.left = (22 + Math.random() * 56).toFixed(0) + '%';
          h.style.setProperty('--sx', ((Math.random() - 0.5) * 44).toFixed(0) + 'px');
          h.style.fontSize = (13 + Math.random() * 10).toFixed(0) + 'px';
          fxEl.appendChild(h);
          setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 1700);
        }, k * 140);
      })(i);
    }
  }
  function setSrc(nextSrc, o) {
    if (!imgEl || !nextSrc) return;
    o = o || {};
    var matched = list.indexOf(nextSrc);
    if (matched >= 0) idx = matched;
    if (imgEl.getAttribute('src') === nextSrc) {
      if (o.say) showBubble(nextSrc, o.ms);
      if (o.hearts) spawnHearts(o.hearts);
      return;
    }
    imgEl.classList.add('is-swap');
    setTimeout(function () {
      imgEl.src = nextSrc;
      imgEl.classList.remove('is-swap');
      if (o.say) showBubble(nextSrc, o.ms);
      if (o.hearts) spawnHearts(o.hearts);
    }, reduced() ? 0 : 180);
  }
  function schedule() {
    clearTimeout(loopId);
    if (reduced() || paused || list.length < 2) return;
    loopId = setTimeout(function () {
      if (paused) return;
      if (isHero() || sceneNow === 'curtain' || sceneNow === 'peak') {
        idx = (idx + 1) % list.length;
        setSrc(list[idx], { say: Math.random() < 0.5, hearts: isHero() ? 2 : 1 });
        if (isHero()) moveTo(roamX(), 2400);
      } else if (sceneNow !== 'projector') {
        var pool = SCENE_MAP[sceneNow] || list;
        var next = pool[Math.floor(Math.random() * pool.length)];
        if (list.indexOf(next) >= 0) setSrc(next, { say: false, hearts: 1 });
      }
      schedule();
    }, sceneNow === 'projector' ? 9500 : 5200);
  }
  function onTap() {
    if (!list.length) return;
    idx = (idx + 1) % list.length;
    if (BDAY.sfx && BDAY.sfx.play) BDAY.sfx.play('pop', { gain: 0.4 });
    setSrc(list[idx], { say: true, hearts: 4 });
    if (isHero() && !reduced()) moveTo(roamX(), 1600);
    schedule();
  }

  function init() {
    if (started) return;
    list = (BDAY.cfg && Array.isArray(BDAY.cfg.bearStickers)) ? BDAY.cfg.bearStickers.slice() : [];
    if (!list.length) return;
    started = true;

    /* preload all stickers smoothly so swaps are instant */
    list.forEach(function (src) { var im = new Image(); im.src = src; });

    layer = document.createElement('div');
    layer.className = 'stickers-layer';
    stage = document.createElement('div');
    stage.className = 'stickers-stage';
    bubbleEl = document.createElement('div');
    bubbleEl.className = 'stickers-bubble';
    bubbleEl.setAttribute('aria-hidden', 'true');

    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'stickers-btn';
    btn.setAttribute('aria-label', 'Cute bear sticker — tap to change');

    imgEl = document.createElement('img');
    imgEl.className = 'stickers-img';
    imgEl.alt = '';
    imgEl.decoding = 'async';
    imgEl.src = list[0];

    fxEl = document.createElement('div');
    fxEl.className = 'stickers-fx';
    fxEl.setAttribute('aria-hidden', 'true');
    btn.appendChild(imgEl);
    btn.appendChild(fxEl);

    stage.appendChild(bubbleEl);
    stage.appendChild(btn);
    layer.appendChild(stage);
    document.body.appendChild(layer);

    btn.addEventListener('click', onTap);

    sceneNow = (BDAY.state && BDAY.state.scene) || 'dark';
    phaseNow = (BDAY.state && BDAY.state.phase) || 'locked';
    syncHero();
    moveTo(homeX(), 0);
    if (isHero()) {
      showBubble(list[0], 2400);
      spawnHearts(2);
    }
    schedule();

    if (BDAY.on) {
      BDAY.on('scene:enter', function (d) {
        clearInterval(heartLoop); heartLoop = 0;
        sceneNow = (d && d.id) || sceneNow;
        phaseNow = (d && d.phase) || phaseNow;
        syncHero();
        moveTo(homeX(), 700);
        var pool = SCENE_MAP[sceneNow];
        if (pool && pool.length && list.indexOf(pool[0]) >= 0) {
          setSrc(pool[0], { say: sceneNow === 'peak' || sceneNow === 'curtain', hearts: sceneNow === 'peak' ? 3 : 1 });
        }
        schedule();
      });
      BDAY.on('phase', function (d) {
        if (!d || d.scene !== sceneNow) return;
        phaseNow = d.phase || phaseNow;
        syncHero();
        if (sceneNow === 'dark') moveTo(homeX(), 700);
      });
      BDAY.on('stickers', function (d) {
        if (!d) return;
        clearInterval(heartLoop); heartLoop = 0;
        if (d.mood === 'celebrate') {
          var ilove = 'assets/GIF/clean/iloveyou.png';
          setSrc(list.indexOf(ilove) >= 0 ? ilove : list[0], { say: true, ms: 3400, hearts: 6 });
          heartLoop = setInterval(function () { if (!paused && sceneNow === 'curtain') spawnHearts(2); }, 1100);
        } else if (d.mood === 'peek') {
          var fall = 'assets/GIF/milk-mocha-bear-falling.webp';
          if (list.indexOf(fall) >= 0) setSrc(fall, { say: false, hearts: 1 });
        }
        schedule();
      });
      BDAY.on('visibility', function (d) {
        paused = !!(d && d.hidden);
        if (paused) { clearTimeout(loopId); loopId = 0; }
        else schedule();
      });
      BDAY.on('resize', function () {
        if (isHero()) moveTo(homeX(), 0);
        else if (curX > maxX()) moveTo(maxX(), 0);
      });
    }
  }

  BDAY.stickers = { init: init };
})(window.BDAY = window.BDAY || {});
