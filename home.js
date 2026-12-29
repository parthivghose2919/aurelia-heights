/* Home page: fills in the words from site.js, opens the 3D tour, and runs the booking form.
   The heavy 3D file (assets/main.js) is only loaded when it is needed. */
(function () {
  var S = window.SITE, WA = window.WA, b = document.body;
  var home = document.getElementById('homepage'), dlg = document.getElementById('book'), form = document.getElementById('form');
  var all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var num = function (n) { return n.toLocaleString('en-IN'); };
  var isHome = function () { return b.hasAttribute('data-home'); };
  var put = function (sel, text, root) { all(sel, root || home).forEach(function (e) { e.textContent = text; }); };
  var withUnit = function (e, n, unit) { e.textContent = n; var s = document.createElement('small'); s.textContent = unit; e.appendChild(s); };

  /* ---------- words and numbers ---------- */
  var H = S.home, B = S.towers.B;
  put('[data-brand]', S.brandBig); put('[data-brand-sub]', S.brandSmall); put('[data-location]', S.location);
  put('[data-headline]', H.headline); put('[data-intro-title]', H.introTitle); put('[data-intro-text]', H.introText);
  put('[data-visit-title]', H.visitTitle); put('[data-visit-text]', H.visitText);
  put('[data-demo-short]', S.demoLabel ? ' | ' + S.demoLabel : ''); put('[data-homes]', S.homes.length); put('[data-homes-title]', S.homesTitle); put('[data-price-note]', S.priceNote.toLowerCase()); put('[data-demo]', S.demoLabel ? S.demoLabel + ', not a real building. Sizes and availability are samples. ' : '');
  withUnit(home.querySelector('[data-biggest]'), num(Math.max.apply(null, S.homes.map(function (h) { return h.terrace; }))), 'sq ft');
  all('[data-room-name]', home).forEach(function (e) { e.textContent = S.rooms[e.dataset.roomName][0]; });
  all('[data-room-sub]', home).forEach(function (e) { e.textContent = S.rooms[e.dataset.roomSub][1]; });

  var top = B.floors.length;

  /* ---------- the homes: cards, filters and details (all from S.homes in site.js) ---------- */
  var less = matchMedia('(prefers-reduced-motion:reduce)'), calm = less.matches; /* people who ask their device for less movement get none */
  if (less.addEventListener) less.addEventListener('change', function () { calm = less.matches; });
  function fade(e, ms, from) { if (!calm && e.animate) e.animate([{ opacity: from || 0 }, { opacity: 1 }], { duration: ms, easing: 'ease-out' }); }
  var grid = document.getElementById('homes'), filters = document.getElementById('filters'), detail = document.getElementById('detail');
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function add(parent) { [].slice.call(arguments, 1).forEach(function (c) { if (c) parent.appendChild(c); }); return parent; }
  /* sizes: how wide the picture is shown. Phones then get the small copy from assets/home/small. If that copy is missing, the full picture is used */
  function photo(p, lazy, sizes) {
    var i = el('img'); if (lazy) i.loading = 'lazy'; i.decoding = 'async'; i.width = 1200; i.height = 825; i.alt = p[1];
    if (sizes) { i.sizes = sizes; i.srcset = 'assets/home/small/' + p[0] + ' 720w, assets/home/' + p[0] + ' 1500w'; i.addEventListener('error', function () { i.removeAttribute('srcset'); }, { once: true }); }
    i.src = 'assets/home/' + p[0]; return i;
  }
  function facts(z) {
    var dl = el('dl');
    [['Size', num(z.size), 'sq ft'], ['Terrace', num(z.terrace), 'sq ft'], ['Bedrooms', z.bedrooms]].forEach(function (f) {
      var d = el('dd', '', f[1]); if (f[2]) withUnit(d, f[1], f[2]); add(dl, add(el('div'), el('dt', '', f[0]), d));
    });
    return dl;
  }
  function price(z) { return add(el('p', 'cost', z.price), el('small', '', S.priceNote)); }
  function enquire(z, place) {
    if (!WA.valid) return null;
    var a = el('a', 'btn gold', 'Enquire Now'); a.href = WA.url(WA.apartment(z, z.filter + ' ' + place)); a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Enquire Now about the ' + z.name + ' on WhatsApp'); return a;
  }
  function opener(z, cls, text) { var x = el('button', cls, text); x.dataset.details = z.id; x.setAttribute('aria-label', 'View Details of the ' + z.name); return x; }
  S.homes.forEach(function (z) {
    var c = el('article', 'home-card' + (z.penthouse ? ' ph' : '')); c.dataset.home = z.id;
    var pic = opener(z, 'pic-btn'); pic.tabIndex = -1; pic.setAttribute('aria-hidden', 'true'); /* the button below does the same */
    add(grid, add(c, add(pic, photo(z.photos[0], true, '(max-width:760px) 100vw, (max-width:1000px) 750px, ' + (z.penthouse ? '850px' : '460px'))), add(el('div', 'body'), el('h3', '', z.name), el('p', 'say', z.line), facts(z), price(z),
      add(el('div', 'acts'), enquire(z, 'card'), opener(z, 'btn edge', 'View Details')))));
  });
  [{ id: 'all', filter: 'All' }].concat(S.homes).forEach(function (z) {
    var x = el('button', '', z.filter); x.dataset.filter = z.id; x.setAttribute('aria-pressed', z.id === 'all'); filters.appendChild(x);
  });
  var turn = 0, moving;
  function filter(id) {
    var mine = ++turn;
    all('button', filters).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.filter === id); });
    function swap() {
      if (mine !== turn) return;
      var from = grid.offsetHeight, n = 0;
      if (moving) moving.cancel();
      all('.home-card', grid).forEach(function (c) { var on = id === 'all' || c.dataset.home === id; c.hidden = !on; if (on) { n++; if (id !== 'all') c.classList.add('seen'); } });
      grid.classList.toggle('solo', n === 1);
      document.getElementById('shown').textContent = 'Showing ' + n + (n === 1 ? ' home' : ' homes');
      grid.classList.remove('out');
      if (!calm && grid.animate) moving = grid.animate([{ height: from + 'px' }, { height: grid.offsetHeight + 'px' }], { duration: 380, easing: 'cubic-bezier(.22,.8,.24,1)' });
    }
    if (calm) swap(); else { grid.classList.add('out'); setTimeout(swap, 160); }
  }
  function floorOf(id) { /* the highest free floor with this type of home */
    var hit;
    ['B', 'A'].forEach(function (t) { for (var f = S.towers[t].floors.length; f > 0 && !hit; f--) if (window.homeType(t, f).id === id && !(S.towers[t].status || {})[f]) hit = t + f; });
    return hit;
  }
  function details(id) {
    var z = S.homes.filter(function (h) { return h.id === id; })[0]; if (!z) return;
    var main = photo(z.photos[0]), thumbs = el('div', 'thumbs'), h = el('h2', '', z.name), x = el('button', 'dx', '\u00d7'), tour = el('button', 'btn edge', 'See the 3D tour');
    h.id = 'dth'; x.setAttribute('aria-label', 'Close'); x.dataset.close = ''; tour.dataset.enter = z.penthouse ? 'penthouse' : 'floor';
    z.photos.forEach(function (p, i) { var t = add(el('button'), photo(p, false, '170px')); t.firstChild.alt = ''; t.dataset.photo = i; t.setAttribute('aria-label', 'Show picture: ' + p[1]); t.setAttribute('aria-pressed', !i); thumbs.appendChild(t); });
    detail.textContent = ''; detail.classList.toggle('ph', !!z.penthouse);
    add(detail, x, add(el('div', 'dt'), add(el('div', 'look'), main, thumbs),
      add(el('div', 'tell'), h, el('p', 'say', z.line), facts(z), price(z), add(el('div', 'acts'), enquire(z, 'details window'), tour),
        el('p', 'fine', 'The 3D view shows a sample layout for this type of home, drawn larger than life. The 360-degree room pictures are samples, not pictures of this exact home.'))));
    detail.onclick = function (e) {
      var k = e.target.closest('button');
      if (e.target === detail || (k && 'close' in k.dataset)) return detail.close();
      if (!k) return;
      if (k.dataset.photo) { var p = z.photos[k.dataset.photo]; var ready = new Image(); ready.src = 'assets/home/' + p[0]; main.dataset.want = p[0]; ready.onload = function () { if (main.dataset.want !== p[0]) return; main.src = ready.src; main.alt = p[1]; fade(main, 320, .35); }; all('button', thumbs).forEach(function (t) { t.setAttribute('aria-pressed', t === k); }); }
      else if (k.dataset.enter) { detail.close(); enter(k.dataset.enter, floorOf(z.id)); }
    };
    detail.showModal();
  }
  all('[data-ask-general]').forEach(function (a) { if (WA.valid) a.href = WA.url(WA.general('home page (visit section)')); else a.remove(); });

  /* ---------- 3D tour ---------- */
  var loading;
  function load3d() {
    return loading || (loading = new Promise(function (ok, no) {
      var oops = document.getElementById('oops'), tries = 0;
      oops.style.display = 'none';
      (function get() { /* a dropped download is tried again: 4 tries in all */
        var s = document.createElement('script'); s.src = 'assets/main.js'; tries++;
        s.onerror = function () { s.remove(); if (tries < 4) return setTimeout(get, tries * 1500); clearInterval(t); oops.style.display = 'grid'; loading = null; no(new Error('3D file did not load')); };
        b.appendChild(s);
      })();
      var t = setInterval(function () {
        if (window.ready) { clearInterval(t); hold(); ok(); }
        else if (oops.style.display === 'grid') { clearInterval(t); no(new Error('3D is not supported here')); }
      }, 80);
    }));
  }
  /* the 3D view rests while the home page covers it */
  function hold() { window.__hold = isHome() && !!window.ready; }
  var camefrom;
  function setHome(on) {
    b.toggleAttribute('data-home', on);
    [].forEach.call(b.children, function (e) { if (e !== home && !/^(SCRIPT|DIALOG)$/.test(e.tagName) && e.id !== 'wa') e.inert = on; });
    home.inert = !on; hold();
    if (on) setTimeout(function () { if (isHome() && !document.querySelector('dialog[open]')) (camefrom && home.contains(camefrom) ? camefrom : home).focus({ preventScroll: true }); }, 80); /* back to the button they pressed, once the page is visible again */
  }
  var inTour = function () { return location.hash === '#tour' || /[?&](floor|room|arrival|quick)\b/.test(location.search); };
  var press = function (key, value) { /* same as clicking that button inside the 3D view */
    var x = document.createElement('button'); x.hidden = true; x.dataset[key] = value; b.appendChild(x); x.click(); x.remove();
  };
  var settled = function () {
    return new Promise(function (ok) { var n = 0, t = setInterval(function () { if (!window.__aurum.state.flying || ++n > 120) { clearInterval(t); ok(); } }, 80); });
  };
  var trip = 0;
  function enter(where, place) {
    var mine = ++trip, still = function () { return mine === trip && !isHome(); };
    camefrom = document.activeElement;
    history.pushState({ mode: 'tower', at: { t: 'B', f: 14 } }, '', location.pathname + '#tour');
    setHome(false);
    load3d().then(function () {
      if (!still()) return;
      var mode = window.__aurum.state.mode;
      if (where === 'tower') { if (mode !== 'tower') press('go', 'tower'); }
      else if (where === 'floor') press('floor', place || 'B14');
      else if (where === 'room') {
        press('floor', ['salon', 'skyspa', 'gallery', 'suite'].indexOf(place) < 0 ? 'B14' : 'B' + top);
        setTimeout(function () { settled().then(function () { if (still() && window.__aurum.state.mode === 'floor') press('room', place); }); }, 200);
      } else press('go', where);
    }).catch(function (e) { console.error(e); });
  }
  document.getElementById('again').onclick = function () { location.reload(); };
  document.getElementById('goback').onclick = function (e) { e.stopPropagation(); trip++; history.pushState(null, '', location.pathname); setHome(true); };
  document.getElementById('home').addEventListener('click', function (e) { /* logo in the 3D view */
    e.stopPropagation(); trip++; history.pushState(null, '', location.pathname); setHome(true);
    var s = window.__aurum && window.__aurum.state; if (s && (s.mode === 'floor' || s.mode === 'room')) pickFloor(s.at.t, s.at.f); /* keep the floor they were looking at */
  });
  addEventListener('popstate', function () { trip++; if (dlg.open) dlg.close(); if (detail.open) detail.close(); if (viewer.open) viewer.close(); setHome(!inTour()); if (!isHome()) load3d().catch(function () {}); });
  /* keys belong to the home page while it is open */
  addEventListener('keydown', function (e) {
    if (!isHome()) return;
    e.stopImmediatePropagation();
    var lv = e.target.closest && e.target.closest('.level'), to = lv && (e.key === 'ArrowUp' ? lv.previousElementSibling : e.key === 'ArrowDown' ? lv.nextElementSibling : null);
    if (to) { e.preventDefault(); to.focus(); to.click(); }
    else if (viewer.open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); showPic(picAt + (e.key === 'ArrowRight' ? 1 : -1)); }
    else if (e.key === 'Escape' && links.classList.contains('open')) { menu(false); menuBtn.focus(); }
  }, true);

  /* ---------- booking from the home page (works before the 3D is loaded) ---------- */
  var own = false;
  function info(v) {
    var t = v[0], f = +v.slice(1), ph = t === 'B' && f === top, z = window.homeType(t, f);
    return { t: t, f: f, ph: ph, code: ph ? 'PH ' + top : f + t, name: 'The ' + S.towers[t].floors[f - 1], status: (S.towers[t].status || {})[f] || 'Available', area: z.size, terrace: z.terrace, beds: z.bedrooms, type: z.filter, kind: z.name, photo: z.photos[0][0], price: z.price || '', height: Math.round(7.5 + (f - 1) * 3.8) };
  }
  function showPick() {
    var h = info(form.res.value), c = document.getElementById('bkc'), im = new Image();
    document.getElementById('bkn').textContent = h.code + ', ' + h.name;
    document.getElementById('bkd').textContent = WA.line(h);
    im.onload = function () { var k = Math.max(c.width / im.width, c.height / im.height); c.getContext('2d').drawImage(im, (c.width - im.width * k) * .3, (c.height - im.height * k) / 2, im.width * k, im.height * k); };
    im.src = 'assets/home/' + h.photo;
  }
  function visit(want) {
    own = true;
    form.res.textContent = '';
    ['B', 'A'].forEach(function (t) {
      var g = document.createElement('optgroup'); g.label = S.towers[t].name;
      for (var f = S.towers[t].floors.length; f > 0; f--) {
        var h = info(t + f); if (h.status === 'Sold') continue;
        g.appendChild(new Option(h.code + ', ' + h.type + ', ' + h.name + (h.status === 'Available' ? '' : ' (' + h.status.toLowerCase() + ')'), t + f));
      }
      form.res.appendChild(g);
    });
    var d = new Date(), iso = function (x) { return new Date(x - x.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
    form.date.min = iso(d); d.setDate(d.getDate() + 1); if (!form.date.value) form.date.value = iso(d);
    if (want) form.res.value = want;
    showPick(); dlg.showModal();
  }
  dlg.addEventListener('close', function () { own = false; });
  document.getElementById('bkx').addEventListener('click', function () { if (dlg.open) dlg.close(); });
  dlg.addEventListener('pointerdown', function (e) { if (own && e.target === dlg) dlg.close(); });
  document.addEventListener('change', function (e) { if (own && e.target === form.res) { e.stopPropagation(); showPick(); } }, true);

  /* ---------- checking and sending forms (the enquiry form and the visit form share this) ---------- */
  function rules(f, list) { /* list: field name -> function that gives back a message, or '' when it is fine */
    var names = Object.keys(list), msg = {};
    f.noValidate = true;
    names.forEach(function (n) {
      var i = f.elements[n], lab = i.closest('label'), w = el('div', 'field'), m = msg[n] = el('p', 'err');
      m.id = f.id + '-' + n + '-err'; i.setAttribute('aria-describedby', m.id);
      lab.parentNode.insertBefore(w, lab); add(w, lab, m);
      i.addEventListener('blur', function () { if (i.value.trim()) show(n); });
      i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') show(n); });
    });
    function show(n) { var i = f.elements[n], t = list[n](i.value.trim()); i.setAttribute('aria-invalid', !!t); if (msg[n].textContent !== t) msg[n].textContent = t; return !t; }
    return {
      ok: function () { var bad = names.filter(function (n) { return !show(n); }); if (bad[0]) f.elements[bad[0]].focus(); return !bad.length; },
      clear: function () { names.forEach(function (n) { f.elements[n].removeAttribute('aria-invalid'); msg[n].textContent = ''; }); }
    };
  }
  var needName = function (v) { return v ? '' : 'Please write your name.'; };
  function phoneRule(must) {
    return function (v) {
      var d = v.replace(/\D/g, '').length;
      return !v ? (must ? 'Please write your phone number.' : '') : /[^0-9+()\s-]/.test(v) ? 'Please use only numbers in the phone number.' : d < 10 ? 'This number is too short. It needs at least 10 digits.' : d > 15 ? 'This number is too long. Please check it.' : '';
    };
  }
  function tell(note, kind, text, url) {
    note.className = note.className.replace(/ (good|wrong)\b/g, '') + ' ' + kind; note.textContent = text;
    if (url) { var a = el('a', '', 'Open WhatsApp again'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; note.append(' ', a); }
    fade(note, 250);
  }
  function send(f, note, url) {
    var btn = f.querySelector('button:not([type=button])'), words = btn.firstChild, was = words.nodeValue;
    if (btn.disabled) return;
    if (!url) return tell(note, 'wrong', window.WA.off || 'WhatsApp is not set up yet. Owner: check the number in site.js.');
    if (navigator.onLine === false) return tell(note, 'wrong', 'You seem to be offline. Your details are still here. Please connect and press the button again.');
    var a = el('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; f.appendChild(a); a.click(); a.remove();
    btn.disabled = true; btn.setAttribute('aria-busy', 'true'); words.nodeValue = 'Opening WhatsApp';
    setTimeout(function () {
      btn.disabled = false; btn.removeAttribute('aria-busy'); words.nodeValue = was;
      tell(note, 'good', 'Your message is ready in WhatsApp. Press send there to finish.', url);
    }, 900);
  }
  var visitNote = document.getElementById('note'), visitWords = visitNote.innerHTML;
  var visitCheck = rules(form, { name: needName, phone: phoneRule(true), date: function (v) { return !v ? 'Please choose a date.' : v < form.date.min ? 'Please choose today or a later date.' : ''; } });
  dlg.addEventListener('close', function () { visitCheck.clear(); visitNote.className = 'note'; visitNote.innerHTML = visitWords; });
  document.addEventListener('submit', function (e) { /* the same form is used on the home page and inside the 3D tour */
    if (e.target !== form) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!visitCheck.ok()) return;
    var from = 'home page', v = !own && window.__view ? window.__view() : null;
    if (v) from = v.mode === 'tower' ? 'main towers page' : v.mode === 'arrival' ? 'arrival page' : (v.home && v.home.ph ? 'penthouse ' : 'residence ') + v.mode + ' page';
    var day = new Date(form.date.value + 'T12:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    send(form, visitNote, WA.url(WA.visit(info(form.res.value), { name: form.name.value.trim(), phone: form.phone.value.trim(), date: day, time: new FormData(form).get('slot') }, 'booking form (opened from the ' + from + ')')));
  }, true);

  /* ---------- floor availability (statuses come from towers > status in site.js) ---------- */
  var towers = document.getElementById('towers'), stack = document.getElementById('stack'), chosen = document.getElementById('chosen'), at = { t: 'B', f: 14 };
  stack.parentNode.style.setProperty('--rows', Math.max(S.towers.A.floors.length, top)); /* keeps the space the same for both towers */
  var STATES = ['Available', 'Reserved', 'Sold'];
  function status(text, cls) { return el('span', 'state ' + text + (cls || ''), text); }
  Object.keys(S.towers).sort().forEach(function (t) { var x = el('button', '', S.towers[t].name); x.dataset.tower = t; towers.appendChild(x); });
  function drawTower() {
    var n = S.towers[at.t].floors.length, count = {};
    all('button', towers).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.tower === at.t); });
    stack.textContent = ''; stack.setAttribute('aria-label', S.towers[at.t].name + ', floors ' + n + ' to 1');
    for (var f = n; f > 0; f--) {
      var h = info(at.t + f), x = el('button', 'level ' + h.status); count[h.status] = (count[h.status] || 0) + 1;
      x.dataset.level = f; x.setAttribute('aria-label', 'Floor ' + f + ', ' + h.type + ', ' + h.status);
      stack.appendChild(add(x, el('b', '', f), el('i'), el('span', 'type', h.type), status(h.status)));
    }
    var legend = document.getElementById('legend'); legend.textContent = '';
    STATES.forEach(function (s) { add(legend, add(el('li'), status(s), el('span', '', (count[s] || 0) + ((count[s] || 0) === 1 ? ' floor' : ' floors')))); });
  }
  function drawFloor() {
    var h = info(at.t + at.f), sold = h.status === 'Sold', acts = el('div', 'acts');
    all('.level', stack).forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.level === at.f); });
    if (sold) { var no = el('button', 'btn off', 'This floor is sold'); no.disabled = true; add(acts, no); }
    else {
      if (WA.valid) { var a = el('a', 'btn gold', 'Enquire Now'); a.href = WA.url(WA.property(h, null, 'floor availability on the home page')); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', 'Enquire Now about ' + S.towers[h.t].name + ', floor ' + h.f + ' on WhatsApp'); add(acts, a); }
      var b1 = el('button', 'btn edge', 'Schedule a Visit'); b1.dataset.visitfloor = h.t + h.f; add(acts, b1);
    }
    var see = el('button', 'text-link', 'See this floor in 3D'); see.dataset.see = h.t + h.f;
    chosen.textContent = '';
    add(chosen, add(el('div', 'where'), el('h3', '', S.towers[h.t].name + ', floor ' + h.f), status(h.status, ' tag')), el('p', 'say', h.code + ', ' + h.name + '. ' + h.kind),
      facts(window.homeType(h.t, h.f)), price(window.homeType(h.t, h.f)),
      sold || h.status === 'Reserved' ? el('p', 'advice', sold ? 'Please choose a floor marked green or orange to enquire.' : 'Someone has reserved this floor. You can still enquire in case it becomes free.') : null, acts, see);
  }
  var flip = 0;
  function pickFloor(t, f) {
    var same = t === at.t && stack.firstChild, mine = ++flip, n = S.towers[t].floors.length;
    at = { t: t, f: Math.min(f || at.f, n) };
    function show() { if (mine !== flip) return; drawTower(); drawFloor(); stack.classList.remove('out'); chosen.classList.remove('out'); }
    if (same) { stack.classList.remove('out'); chosen.classList.remove('out'); drawFloor(); fade(chosen, 260, .3); }
    else if (calm || !stack.firstChild) show();
    else { all('button', towers).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.tower === t); }); stack.classList.add('out'); chosen.classList.add('out'); setTimeout(show, 200); }
  }
  var link = window.linkTo;
  pickFloor(link ? link.t : 'B', link && link.f ? link.f : 14);
  if (window.linkError) { var bad = document.getElementById('linkerror'); bad.textContent = window.linkError; bad.hidden = false; }
  if (link && isHome()) { var toFloors = function () { home.scrollTo(0, document.getElementById('avail').offsetTop - 60); }; toFloors(); addEventListener('load', toFloors, { once: true }); }

  /* ---------- highlights, amenities, location, questions ---------- */
  var ICON = {
    towers: '<path d="M7 42V14l12-5v33M19 42V20h0M25 42V6l16 6v30M4 42h40M11 20h4M11 27h4M11 34h4M30 17h6M30 24h6M30 31h6"/>',
    homes: '<path d="M6 22 24 7l18 15M11 19v22h26V19M24 19v22M11 30h26"/>',
    terrace: '<path d="M6 40h36M6 28h36M10 28v12M18 28v12M26 28v12M34 28v12M39 28v12M24 28V12M12 16c2-6 7-8 12-8s10 2 12 8z"/>',
    glass: '<path d="M8 40V14c10-7 22-7 32 0v26c-10-5-22-5-32 0zM18.500 9.500v27M29.500 9.500v27M8 26c10-6 22-6 32 0"/>',
    garden: '<path d="M24 42V22M24 30c-9 0-14-5-14-13 9 0 14 5 14 13zM24 24c0-9 5-15 14-16 0 10-5 16-14 16zM8 42h32"/>',
    view: '<path d="M24 14c10 0 18 4 18 9s-8 9-18 9S6 28 6 23s8-9 18-9zM24 32c-3-2-5-5-5-9s2-7 5-9c3 2 5 5 5 9s-2 7-5 9zM30 38l-5-4 5-4"/>'
  };
  put('[data-intro-more]', H.introMore); put('[data-high-title]', S.highlightsTitle); put('[data-amen-title]', S.amenitiesTitle); put('[data-amen-note]', S.amenitiesNote);
  put('[data-gallery-title]', S.galleryTitle); put('[data-plans-title]', S.plansTitle); put('[data-plans-note]', S.plansNote); put('[data-faq-title]', S.faqTitle); put('[data-contact-title]', S.contactTitle);
  S.highlights.forEach(function (x) {
    var i = el('span', 'ico'); i.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">' + (ICON[x.icon] || ICON.homes) + '</svg>';
    add(document.getElementById('highs'), add(el('li'), i, el('h3', '', x.name), el('p', '', x.line)));
  });
  var half = '(max-width:1000px) 100vw, 55vw', quarter = '(max-width:1000px) 50vw, 25vw';
  S.amenities.forEach(function (x, i) { var im = photo([x.image, ''], true, i === 0 || i === 3 ? half : quarter); add(document.getElementById('bento'), add(el('article', 'shot'), im, add(el('div', 'cap'), el('h3', '', x.name), el('p', '', x.line)))); });
  put('[data-place-title]', S.place.title); put('[data-place-text]', S.place.text); put('[data-place-address]', S.place.address || 'Shared when you enquire');
  home.querySelector('[data-map]').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.place.mapSearch);
  var ap = home.querySelector('[data-ask-place]'); if (WA.valid) ap.href = WA.url(WA.general('location section').replace('I would like to know more about the available apartments, pricing and site visits.', 'Please share the site address and directions.')); else ap.remove();
  function list(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  var free = 0; ['A', 'B'].forEach(function (t) { S.towers[t].floors.forEach(function (n, i) { if (info(t + (i + 1)).status === 'Available') free++; }); });
  var fill = { types: list(S.homes.map(function (z) { return z.name + ' (' + num(z.size) + ' sq ft)'; })), prices: list(S.homes.map(function (z) { return z.filter + ' ' + z.price; })), amenities: S.amenities.map(function (x) { return x.name.toLowerCase(); }).join(', '), available: free, floors: S.towers.A.floors.length + top };
  S.faq.forEach(function (x) { add(document.getElementById('faqs'), add(el('details'), el('summary', '', x.q), el('p', '', x.a.replace(/\{(\w+)\}/g, function (m, k) { return k in fill ? fill[k] : m; }) + (window.WA.off && /WhatsApp|Enquire/.test(x.a) ? ' ' + window.WA.off : '')))); });

  /* ---------- gallery and picture viewer ---------- */
  var viewer = document.getElementById('viewer'), picAt = 0, vImg = null, vText = el('p'), vCount = el('span'), vTour = el('button', 'btn gold', 'Look around in 360\u00b0'), G = S.gallery;
  G.forEach(function (x, i) { var p = add(el('button', 'pic-item'), photo([x.image, ''], true, i === 0 || i === 3 || i === 8 ? half : quarter)); if (x.room) add(p, el('span', '', '360\u00b0')); p.dataset.pic = i; p.setAttribute('aria-label', 'Open picture: ' + x.caption); add(document.getElementById('pics'), p); });
  (function () {
    function b(cls, name, d) { var x = el('button', cls); x.setAttribute('aria-label', name); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; return x; }
    var prev = b('go prev', 'Previous picture', 'M15 4 7 12l8 8'), next = b('go next', 'Next picture', 'M9 4l8 8-8 8'), shut = b('go shut', 'Close', 'M5 5l14 14M19 5 5 19');
    vText.setAttribute('aria-live', 'polite');
    add(viewer, prev, next, shut, add(el('div', 'vbar'), add(el('div'), vText, vCount), vTour));
    prev.onclick = function () { showPic(picAt - 1); }; next.onclick = function () { showPic(picAt + 1); }; shut.onclick = function () { viewer.close(); };
    vTour.onclick = function () { var r = G[picAt].room; viewer.close(); enter('room', r); };
    var x0 = null, moved = false;
    viewer.addEventListener('pointerdown', function (e) { x0 = e.clientX; moved = false; });
    viewer.addEventListener('pointerup', function (e) { if (x0 !== null && !e.target.closest('button') && Math.abs(e.clientX - x0) > 45) { moved = true; showPic(picAt + (e.clientX < x0 ? 1 : -1)); } x0 = null; });
    viewer.addEventListener('click', function (e) { if (e.target === viewer && !moved) viewer.close(); });
  })();
  var look = 0, slow;
  function showPic(i) {
    var mine = ++look, first = !viewer.open, side = i < picAt ? -1 : 1, x, im = new Image(), old;
    picAt = (i + G.length) % G.length; x = G[picAt];
    vText.textContent = x.caption; vCount.textContent = (picAt + 1) + ' of ' + G.length; vTour.hidden = !x.room;
    if (first) { all('img', viewer).forEach(function (o) { o.remove(); }); vImg = null; viewer.showModal(); }
    clearTimeout(slow); viewer.classList.remove('busy'); slow = setTimeout(function () { viewer.classList.add('busy'); }, 180); /* the ring shows only when a picture is slow */
    im.alt = x.caption; im.draggable = false;
    im.onload = function () {
      if (mine !== look) return;
      clearTimeout(slow); viewer.classList.remove('busy');
      old = vImg; vImg = im; viewer.insertBefore(im, viewer.firstChild);
      if (calm || !im.animate) { if (old) old.remove(); }
      else {
        im.animate([{ opacity: 0, transform: old ? 'translateX(' + side * 28 + 'px)' : 'scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.22,.8,.24,1)' });
        if (old) old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = function () { old.remove(); };
      }
      [1, G.length - 1].forEach(function (n) { new Image().src = 'assets/home/' + G[(picAt + n) % G.length].image; }); /* get the neighbours ready */
    };
    im.onerror = function () { if (mine !== look) return; clearTimeout(slow); viewer.classList.remove('busy'); if (vImg) { vImg.remove(); vImg = null; } vText.textContent = 'This picture could not be loaded. Try the next one.'; };
    im.src = 'assets/home/' + x.image;
  }

  /* ---------- floor plans ---------- */
  function showPlan(id) {
    var z = S.homes.filter(function (h) { return h.id === id; })[0], box = document.getElementById('plan'), side = document.getElementById('planinfo'), P = window.PLANS[id], note = home.querySelector('[data-plans-note]');
    all('button', document.getElementById('plantabs')).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.plan === id); });
    box.textContent = ''; note.hidden = !!z.plan;
    if (z.plan) add(box, photo([z.plan, 'Floor plan of the ' + z.name])); else if (P) box.innerHTML = window.drawPlan(id, 'Illustrative floor plan of the ' + z.name);
    var key = z.plan ? '' : window.planKey(id); note.textContent = (key ? key + '. ' : '') + S.plansNote;
    fade(box, 350); fade(side, 350);
    var see = floorOf(id), more = see ? el('button', 'text-link', 'See floors with this home') : null; if (more) more.dataset.floorof = see;
    side.textContent = '';
    add(side, el('h3', '', z.name), el('p', 'say', z.line), facts(z), price(z), add(el('div', 'acts'), enquire(z, 'floor plan'), opener(z, 'btn edge', 'View Details')), more);
  }
  S.homes.forEach(function (z) { var x = el('button', '', z.filter); x.dataset.plan = z.id; document.getElementById('plantabs').appendChild(x); });
  showPlan((S.homes[1] || S.homes[0]).id);

  /* ---------- enquiry form ---------- */
  var ask = document.getElementById('ask');
  if (!WA.valid) ask.remove();
  else {
    ask.home.appendChild(new Option('General enquiry', '')); S.homes.forEach(function (z) { ask.home.appendChild(new Option(z.name, z.id)); });
    var askCheck = rules(ask, { name: needName, phone: phoneRule(false) });
    ask.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!askCheck.ok()) return;
      var v = ask.elements, f = { name: v.name.value.trim(), phone: v.phone.value.trim(), text: v.text.value.trim() };
      send(ask, document.getElementById('asknote'), WA.url(WA.message(f, S.homes.filter(function (z) { return z.id === v.home.value; })[0], 'enquiry form')));
    });
  }

  /* ---------- menu on phones and tablets ---------- */
  var links = document.getElementById('menulinks'), menuBtn = home.querySelector('[data-menu]');
  function menu(on) { b.toggleAttribute('data-menu-open', on); links.classList.toggle('open', on); menuBtn.setAttribute('aria-expanded', on); document.getElementById('bartop').classList.toggle('opened', on); }

  /* ---------- buttons and scrolling ---------- */
  home.addEventListener('click', function (e) {
    var x = e.target.closest('button');
    if (x && 'menu' in x.dataset) return menu(!links.classList.contains('open'));
    menu(false); if (!x) return;
    if (x.dataset.pic) showPic(+x.dataset.pic);
    else if (x.dataset.plan) showPlan(x.dataset.plan);
    else if (x.dataset.floorof) { pickFloor(x.dataset.floorof[0], +x.dataset.floorof.slice(1)); goTo('avail'); }
    else if (x.dataset.filter) filter(x.dataset.filter);
    else if (x.dataset.details) details(x.dataset.details);
    else if (x.dataset.tower) pickFloor(x.dataset.tower);
    else if (x.dataset.level) {
      pickFloor(at.t, +x.dataset.level);
      var top1 = chosen.getBoundingClientRect().top, room = innerHeight * .55; /* phones: bring the answer into view */
      if (innerWidth <= 760 && top1 > room) home.scrollBy({ top: top1 - room, behavior: calm ? 'auto' : 'smooth' });
    }
    else if (x.dataset.visitfloor) visit(x.dataset.visitfloor);
    else if (x.dataset.see) enter('floor', x.dataset.see);
    else if ('visit' in x.dataset) visit();
    else if (x.dataset.enter) enter(x.dataset.enter, x.dataset.place);
    else if (x.dataset.to) {
      goTo(x.dataset.to);
      if (!e.detail) { var sec = document.getElementById(x.dataset.to); sec.tabIndex = -1; sec.focus({ preventScroll: true }); } /* pressed with the keyboard: carry on reading from there */
    }
  });
  function goTo(id) { home.scrollTo({ top: id === 'top' ? 0 : document.getElementById(id).offsetTop - 60, behavior: calm ? 'auto' : 'smooth' }); }
  var bar = document.getElementById('bartop');
  function scrolled() { bar.classList.toggle('solid', home.scrollTop > 60); b.toggleAttribute('data-scrolled', home.scrollTop > 300); }
  home.addEventListener('scroll', scrolled, { passive: true }); scrolled();
  if ('IntersectionObserver' in window) {
    /* mark the section you are in on the menu */
    var spy = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) all('button', links).forEach(function (k) { if (k.dataset.to === x.target.id) k.setAttribute('aria-current', 'true'); else k.removeAttribute('aria-current'); }); }); }, { root: home, rootMargin: '-40% 0px -59% 0px' });
    all('section[id]', home).forEach(function (s) { spy.observe(s); });
    /* the round WhatsApp button steps aside while the enquiry form is on screen */
    if (ask) new IntersectionObserver(function (l) { b.toggleAttribute('data-asking', l[l.length - 1].isIntersecting); }, { root: home, rootMargin: '0px 0px -120px 0px' }).observe(ask);
    if (!calm) {
      var io = new IntersectionObserver(function (l) {
        var n = 0;
        l.forEach(function (x) {
          if (!x.isIntersecting) return;
          var e = x.target; io.unobserve(e); e.style.transitionDelay = Math.min(n++, 4) * 60 + 'ms'; e.classList.add('seen');
          setTimeout(function () { e.classList.remove('rise', 'seen'); e.style.transitionDelay = ''; }, 1250); /* afterwards the hover effects are in charge */
        });
      }, { root: home, rootMargin: '0px 0px -8% 0px' });
      all('.intro>*,.res .head,.avail .head,.pickfloor>*,.high .wrap>*,.plans h2,.planrow>*,.gal .head,.pic-item,.amen .head,.loc .wrap>*,.faq .wrap>*,.home-card,.inside .head,.shot,.arrive .panel,.visit>*', home).forEach(function (e) { e.classList.add('rise'); io.observe(e); });
    }
  }
  /* pictures fade in when they have arrived */
  all('img[loading=lazy]', home).forEach(function (i) {
    if (i.complete && i.naturalWidth) return;
    i.classList.add('wait');
    i.addEventListener('load', function () { i.classList.remove('wait'); i.classList.add('came'); }, { once: true });
    i.addEventListener('error', function () { if (!i.srcset) i.classList.remove('wait'); });
  });

  /* ---------- start ---------- */
  setHome(!inTour());
  if (!isHome()) load3d().catch(function () {});
  else if (!matchMedia('(max-width:760px),(pointer:coarse)').matches && !(navigator.connection && navigator.connection.saveData)) addEventListener('load', function () {
    /* laptops: download the 3D file quietly, and start it only when the visitor has been still for 3 seconds, so scrolling never stutters */
    var link = el('link'), t, kinds = ['pointermove', 'pointerdown', 'wheel', 'scroll', 'keydown'];
    link.rel = 'prefetch'; link.as = 'script'; link.href = 'assets/main.js'; document.head.appendChild(link);
    function go() { if (document.querySelector('dialog[open]')) return wait(); kinds.forEach(function (k) { removeEventListener(k, wait, true); }); load3d().catch(function () {}); }
    function wait() { clearTimeout(t); t = setTimeout(go, 3000); }
    kinds.forEach(function (k) { addEventListener(k, wait, { capture: true, passive: true }); }); wait();
  });
})();
