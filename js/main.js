/* Autohotel Balmoral — propuesta de rediseño · interacciones y render */
(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const IMG = (n, sm) => `assets/img/${n}${sm ? '-sm' : ''}.webp`;
const ico = (n, cls = '') => `<svg class="ico ${cls}"><use href="#i-${n}"/></svg>`;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const Q = n => 'Q' + n;

/* ========== helpers de reserva (WhatsApp) ========== */
const todayPlus = d => { const t = new Date(); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10); };
const fmtDate = v => v ? new Date(v + 'T12:00').toLocaleDateString('es-GT', { weekday: 'long', day: 'numeric', month: 'long' }) : 'por definir';
function waLink(o) {
  const plan = TARIFAS.plans.find(p => p.id === o.plan);
  const lines = ['Hola Balmoral, quisiera reservar:',
    `• Habitación: ${o.room}`,
    `• Plan: ${plan.name} (${Q(plan.price)})`,
    `• Fecha: ${fmtDate(o.date)}`,
    `• Hora de entrada: ${o.plan === 'noche' ? '20:00' : (o.time || 'por definir')}`,
    '', `Entiendo que al reservar se cobra un fee de Q100 por gastos administrativos.`];
  return `https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function bookingFields(preRoom) {
  return `
  <div class="f f--sel"><label>Habitación</label>
    <select name="room">${ROOMS.map(r => `<option ${r.name === preRoom ? 'selected' : ''}>${r.name}</option>`).join('')}</select></div>
  <div class="f f--sel"><label>Plan</label>
    <select name="plan">${TARIFAS.plans.map(p => `<option value="${p.id}">${p.name} · ${Q(p.price)}</option>`).join('')}</select></div>
  <div class="f"><label>Fecha</label><input type="date" name="date" min="${todayPlus(2)}" value="${todayPlus(2)}" required></div>
  <div class="f"><label>Hora de entrada</label><input type="time" name="time" min="06:00" max="23:00" value="20:00" step="1800"></div>
  <button class="btn btn--silver go" type="submit"><span>Reservar</span>${ico('arrow')}</button>
  <p class="rform__note"><span><b>3 horas Q300</b> · <b>Toda la noche Q350</b></span><span>Confirmas los detalles en el siguiente paso</span></p>`;
}
function wireBooking(form) {
  const plan = $('[name=plan]', form), time = $('[name=time]', form);
  const sync = () => { const n = plan.value === 'noche'; time.disabled = n; if (n) time.value = '20:00'; time.parentElement.style.opacity = n ? .45 : 1; };
  plan.addEventListener('change', sync); sync();
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    d.time = time.value;
    location.href = 'reservar.html?' + new URLSearchParams(d).toString();
  });
}
$$('form[data-booking]').forEach(f => { f.innerHTML = bookingFields(f.dataset.room); wireBooking(f); });

/* ========== nav / footer dinámicos ========== */
const mega = $('#navMega');
if (mega) mega.innerHTML = ROOMS.map(r => `<a href="habitacion.html?r=${r.slug}"><img src="${IMG(r.cover, 1)}" alt="" loading="lazy" width="64" height="64"><span><b>${r.name}</b><small>${r.kicker}</small></span></a>`).join('');
const foot = $('#footRooms');
if (foot) foot.innerHTML = ROOMS.map(r => `<li><a href="habitacion.html?r=${r.slug}">${r.name}</a></li>`).join('');
const navEl = $('#nav');
if (navEl) {
  const pg = navEl.dataset.page;
  $$('[data-nav]', navEl).forEach(a => a.dataset.nav === pg && a.classList.add('is-on'));
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    navEl.classList.toggle('is-solid', y > 40);
    navEl.classList.toggle('is-hidden', y > 500 && y > lastY + 4 && !drawer.classList.contains('is-open'));
    if (y < lastY - 4) navEl.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
}
const burger = $('#burger'), drawer = $('#drawer');
if (burger) {
  const toggle = open => {
    burger.setAttribute('aria-expanded', open);
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('is-locked', open);
  };
  burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', drawer).forEach(a => a.addEventListener('click', () => toggle(false)));
}

/* ========== botones de reserva ========== */
$$('[data-reserve]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  const inline = $('#reservar');
  if (inline) inline.scrollIntoView({ behavior: 'smooth', block: 'center' }); else location.href = 'reservar.html';
}));

/* ========== render: home ========== */
const panels = $('#panels');
if (panels) {
  panels.innerHTML = ROOMS.map((r, i) => `
  <a class="panel${i === 0 ? ' is-on' : ''}" href="habitacion.html?r=${r.slug}" style="--mood:${r.mood}" data-cursor="Ver">
    <img src="${IMG(r.cover)}" alt="Habitación ${r.name}" loading="lazy">
    <span class="panel__num">0${i + 1}</span>
    <span class="panel__price">Desde Q300</span>
    <span class="panel__vert">${r.name}</span>
    <div class="panel__info"><span class="kick">${r.kicker}</span><h3>${r.name}</h3><p>${r.short}</p>
      <span class="link-arrow">Ver habitación ${ico('arrow')}</span></div>
    <i class="panel__glow"></i>
  </a>`).join('');
  const ps = $$('.panel', panels);
  const act = p => ps.forEach(x => x.classList.toggle('is-on', x === p));
  ps.forEach(p => { p.addEventListener('mouseenter', () => act(p)); p.addEventListener('focus', () => act(p)); });
}
const pk = $('#pk');
if (pk) {
  pk.innerHTML = PACKAGES.map(p => `
  <article class="pk__card" data-tilt data-cursor="Ver">
    <img src="${IMG(p.img)}" alt="${p.name}" loading="lazy"><i class="pk__shine"></i>
    <div class="pk__body"><div class="pk__price">${Q(p.price)}<small>desde</small></div><h3>${p.name}</h3><p>${p.text}</p>
    <a class="link-arrow" href="paquete.html?p=${p.id}">Ver más ${ico('arrow')}</a></div>
  </article>`).join('');
}
const gal = $('#gal');
if (gal) {
  const pics = ['jacuzzi-5', 'techo-3', 'pole-1', 'redonda-5', 'sillon-2', 'paquete-romantico', 'mini-2', 'redonda-6', 'techo-6', 'pole-5', 'jacuzzi-2', 'sillon-5'];
  const fig = (n, clone) => `<figure data-cursor="Ampliar"${clone ? ' aria-hidden="true"' : ''}><img src="${IMG(n, 1)}" data-full="${IMG(n)}" ${clone ? 'data-clone' : 'data-lightbox="gal"'} alt="${clone ? '' : 'Galería Balmoral'}" loading="lazy" draggable="false"></figure>`;
  gal.innerHTML = `<div class="gal__track">${pics.map(n => fig(n)).join('')}${pics.map(n => fig(n, 1)).join('')}</div>`;
  gal.addEventListener('click', e => { const c = e.target.closest('[data-clone]'); if (c) { const o = $$('[data-lightbox="gal"]').find(x => x.dataset.full === c.dataset.full); if (o) o.click(); } });
}
/* ========== render: listado ========== */
const rcards = $('#rcards');
if (rcards) {
  const plans = TARIFAS.plans.map(p => `<li><span>${p.name}</span><b>${Q(p.price)}</b></li>`).join('');
  rcards.innerHTML = ROOMS.map((r, i) => `
  <article class="rc" style="--mood:${r.mood};--d:${(i % 3) * .1}s" data-reveal>
    <a class="rc__media" href="habitacion.html?r=${r.slug}" data-cursor="Ver" aria-label="${r.full}">
      ${r.images.slice(0, 4).map((n, k) => `<img src="${IMG(n, k > 0 ? 1 : 0)}" alt="${k ? '' : r.full}" class="${k ? '' : 'on'}" loading="${i < 3 && !k ? 'eager' : 'lazy'}">`).join('')}
      <span class="rc__dots">${r.images.slice(0, 4).map((n, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</span>
    </a>
    <div class="rc__body">
      <h2>${r.full}</h2>
      <p>${r.short}</p>
      <ul class="rc__plans">${plans}</ul>
      <div class="rc__cta">
        <a class="btn btn--sm" href="habitacion.html?r=${r.slug}"><span>Ver más</span></a>
        <a class="btn btn--sm btn--silver" href="reservar.html?room=${encodeURIComponent(r.name)}"><span>Reserva ahora</span></a>
      </div>
    </div>
  </article>`).join('');
  /* cada tarjeta recorre sus fotos al pasar el cursor */
  $$('.rc', rcards).forEach(card => {
    const im = $$('.rc__media img', card), dots = $$('.rc__dots i', card); let k = 0, t;
    const go = n => { k = (n + im.length) % im.length; im.forEach((x, j) => x.classList.toggle('on', j === k)); dots.forEach((x, j) => x.classList.toggle('on', j === k)); };
    card.addEventListener('mouseenter', () => { go(1); t = setInterval(() => go(k + 1), 1200); });
    card.addEventListener('mouseleave', () => { clearInterval(t); go(0); });
  });
}
const tar = $('#tarifas');
if (tar) {
  tar.innerHTML = TARIFAS.plans.map(p => `
  <div class="tar__card spot" data-reveal>
    <h3>${p.name}</h3><div class="tar__price"><small>Q</small>${p.price}</div><p>${p.desc}</p>
    <ul><li>${ico('check')}Mismas tarifas en todas las habitaciones</li><li>${ico('check')}Elige hora de entrada dentro del horario</li></ul>
    <button class="btn btn--silver" data-reserve><span>Reserva ahora</span>${ico('arrow')}</button>
  </div>`).join('');
}

/* ========== render: ficha de habitación ========== */
const rp = $('#roomPage');
if (rp) {
  const slug = new URLSearchParams(location.search).get('r');
  const r = ROOMS.find(x => x.slug === slug) || ROOMS[0];
  const idx = ROOMS.indexOf(r);
  document.title = `Habitación ${r.name} — Autohotel Balmoral`;
  document.documentElement.style.setProperty('--mood', r.mood);
  rp.innerHTML = `
  <section class="rhero" id="rhero">
    <div class="rhero__img"><img src="${IMG(r.hero)}" alt="Habitación ${r.name}" data-parallax=".1"></div>
    <div class="wrap rhero__body">
      <div class="crumbs" data-reveal><a href="index.html">Inicio</a><span>/</span><a href="habitaciones.html">Habitaciones</a><span>/</span><span>${r.name}</span></div>
      <span class="script" data-reveal data-d=".1s">${r.kicker}</span>
      <h1 class="h-xl split" id="rTitle">${r.name}</h1>
      <div class="rhero__row">
        <div style="display:flex;gap:18px;flex-wrap:wrap" data-reveal data-d=".3s">
          <a class="btn btn--silver" href="#reservar-hab" data-magnetic><span>Reserva ahora</span>${ico('arrow')}</a>
          <a class="btn" href="#galeria"><span>Ver galería</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="section light">
    <div class="wrap rlayout">
      <div>
        <p class="eyebrow" data-reveal>${r.full}</p>
        <h2 class="h-lg split" style="margin:22px 0 28px">${r.title}</h2>
        <p class="lead" data-reveal>${r.long}</p>

        <h3 class="h-md" style="margin-top:70px" data-reveal>Nuestra habitación <em>incluye</em></h3>
        <ul class="amen">${r.amenities.map((a, i) => `<li data-reveal style="--d:${(i % 3) * .08}s">${ico(a[0])}<span>${a[1]}</span></li>`).join('')}</ul>

        <h3 class="h-md" style="margin-top:90px" id="galeria" data-reveal>Explora <em>nuestra habitación</em></h3>
        <div class="masonry">${r.images.map((n, i) => `<figure data-reveal style="--d:${(i % 3) * .1}s" data-cursor="Ampliar"><img src="${IMG(n, 1)}" data-full="${IMG(n)}" data-lightbox="room" alt="Habitación ${r.name} — foto ${i + 1}" loading="lazy"></figure>`).join('')}</div>
      </div>

      <aside class="rside" id="reservar-hab" data-reveal="left">
        <p class="eyebrow">Reserva</p>
        <h3>Reserva tu habitación</h3>
        <form id="sideForm" style="display:grid;gap:18px">
          ${TARIFAS.plans.map((p, i) => `<label class="opt"><input type="radio" name="plan" value="${p.id}" ${i ? '' : 'checked'}><b>${p.name}<span>${Q(p.price)}</span></b><small>${p.desc}</small></label>`).join('')}
          <div class="two">
            <div class="f"><label class="l">Fecha</label><input type="date" name="date" min="${todayPlus(2)}" value="${todayPlus(2)}" required></div>
            <div class="f"><label class="l">Entrada</label><input type="time" name="time" min="06:00" max="23:00" value="20:00" step="1800"></div>
          </div>
          <button class="btn btn--silver btn--block" type="submit"><span>Continuar con la reserva</span>${ico('arrow')}</button>
          <p class="fine">${TARIFAS.notice}</p>
        </form>
      </aside>
    </div>
  </section>

  <section class="section silver">
    <div class="wrap">
      <div class="sec-head"><p class="eyebrow">Sigue explorando</p><h2 class="h-lg split">Otras <em>habitaciones</em></h2></div>
      <div class="next">${ROOMS.filter(x => x !== r).slice(0, 4).map(x => `<a href="habitacion.html?r=${x.slug}" data-reveal data-cursor="Ver"><img src="${IMG(x.cover, 1)}" alt="" loading="lazy"><span><small>${x.kicker}</small><b>${x.name}</b></span></a>`).join('')}</div>
    </div>
  </section>

  <section class="cta">
    <div class="cta__bg"><img src="${IMG(ROOMS[(idx + 2) % ROOMS.length].hero)}" alt="" loading="lazy" data-parallax=".08"></div>
    <div class="wrap">
      <span class="script" data-reveal>Escápate a una experiencia inolvidable</span>
      <h2 class="h-lg split">¿Tienes dudas o quieres <em>reservar</em>?</h2>
      <p data-reveal>En Autohotel Balmoral te brindamos atención discreta, rápida y personalizada. Si deseas reservar una habitación, cotizar un paquete o consultar disponibilidad, envíanos un mensaje y con gusto te atenderemos.</p>
      <a class="btn btn--silver" href="reservar.html?room=${encodeURIComponent(r.name)}" data-magnetic><span>Hacer una reserva</span>${ico('arrow')}</a>
    </div>
  </section>`;

  const sf = $('#sideForm'), tm = $('[name=time]', sf);
  const sync = () => { const n = $('[name=plan]:checked', sf).value === 'noche'; tm.disabled = n; if (n) tm.value = '20:00'; tm.parentElement.style.opacity = n ? .45 : 1; };
  $$('[name=plan]', sf).forEach(x => x.addEventListener('change', sync)); sync();
  sf.addEventListener('submit', e => { e.preventDefault(); const d = Object.fromEntries(new FormData(sf)); d.room = r.name; d.time = tm.value; location.href = 'reservar.html?' + new URLSearchParams(d).toString(); });
}

/* ========== página de paquete ========== */
const pp = $('#pkgPage');
if (pp) {
  const p = PACKAGES.find(x => x.id === new URLSearchParams(location.search).get('p')) || PACKAGES[2];
  document.title = `${p.name} — Autohotel Balmoral`;
  const msg = `https://wa.me/${WA}?text=${encodeURIComponent('Hola Balmoral, quisiera reservar el ' + p.name)}`;
  pp.innerHTML = `
  <header class="phero" style="min-height:62svh">
    <div class="phero__bg"><img src="${IMG(p.images[0])}" alt="" data-parallax=".1"></div>
    <div class="wrap">
      <div class="crumbs" data-reveal><a href="index.html">Inicio</a><span>/</span><a href="index.html#paquetes">Paquetes</a><span>/</span><span>${p.name}</span></div>
      <h1 class="h-xl split">${p.name}</h1>
      <div data-reveal data-d=".3s"><a class="btn btn--silver" href="#reservar-paquete" data-magnetic><span>Reserva ahora</span>${ico('arrow')}</a></div>
    </div>
  </header>
  <section class="section light">
    <div class="wrap rlayout">
      <div>
        <h2 class="h-lg split" style="margin-bottom:28px">${p.title}</h2>
        ${p.long.map(t => `<p class="lead" style="margin-bottom:20px" data-reveal>${t}</p>`).join('')}
        <h3 class="h-md" style="margin-top:60px" data-reveal>El paquete <em>incluye</em></h3>
        <ul class="amen">${p.includes.map(a => `<li data-reveal>${ico(a[0])}<span>${a[1]}</span></li>`).join('')}</ul>
        <div class="masonry" style="margin-top:60px">${p.images.map((n, i) => `<figure data-reveal data-cursor="Ampliar"><img src="${IMG(n, 1)}" data-full="${IMG(n)}" data-lightbox="pkg" alt="${p.name} — foto ${i + 1}" loading="lazy"></figure>`).join('')}</div>
      </div>
      <aside class="rside" id="reservar-paquete" data-reveal="left">
        <p class="eyebrow">Paquete</p>
        <h3>${p.name}</h3>
        <p class="pk__big">Precio del paquete <b>${Q(p.price)}</b></p>
        <a class="btn btn--silver btn--block" href="${msg}" target="_blank" rel="noopener"><span>Reserva ahora</span>${ico('wa')}</a>
        <a class="btn btn--block" href="reservar.html"><span>Reservar una habitación</span></a>
      </aside>
    </div>
  </section>
  <section class="section silver">
    <div class="wrap"><div class="sec-head"><h2 class="h-lg split">Otros <em>paquetes</em></h2></div>
      <div class="pk">${PACKAGES.filter(x => x !== p).map(x => `<article class="pk__card" data-tilt data-cursor="Ver"><img src="${IMG(x.img)}" alt="${x.name}" loading="lazy"><i class="pk__shine"></i><div class="pk__body"><div class="pk__price">${Q(x.price)}</div><h3>${x.name}</h3><p>${x.text}</p><a class="link-arrow" href="paquete.html?p=${x.id}">Ver más ${ico('arrow')}</a></div></article>`).join('')}</div></div>
  </section>`;
}

/* ========== página de reserva ========== */
const rv = $('#reservaPage');
if (rv) {
  const q = new URLSearchParams(location.search);
  let room = ROOMS.find(r => r.name === q.get('room')) || ROOMS[0], plan = q.get('plan') === 'noche' ? 'noche' : '3h';
  const date0 = q.get('date') || todayPlus(2), time0 = q.get('time') || '20:00';
  rv.innerHTML = `
  <div class="wrap rlayout">
    <form id="rvForm" style="display:grid;gap:46px">
      <section><h2 class="h-md">1. Elige tu habitación</h2>
        <div class="pick">${ROOMS.map(r => `<label class="pick__i" style="--mood:${r.mood}"><input type="radio" name="room" value="${r.name}" ${r === room ? 'checked' : ''}><img src="${IMG(r.cover, 1)}" alt="" loading="lazy"><b>${r.name}</b></label>`).join('')}</div></section>
      <section><h2 class="h-md">2. Elige tu plan</h2>
        <div class="plans">${TARIFAS.plans.map(p => `<label class="opt opt--light"><input type="radio" name="plan" value="${p.id}" ${p.id === plan ? 'checked' : ''}><b>${p.name}<span>${Q(p.price)}</span></b><small>${p.desc}</small></label>`).join('')}</div></section>
      <section><h2 class="h-md">3. Fecha y hora</h2>
        <div class="two2"><label class="f2">Fecha de entrada<input type="date" name="date" min="${todayPlus(2)}" value="${date0}" required></label>
        <label class="f2" id="timeWrap">Hora de entrada<input type="time" name="time" min="06:00" max="23:00" value="${time0}" step="1800"></label></div>
        <p class="mute" style="margin-top:12px">El plan de 3 horas permite entrar entre las 06:00 y las 23:00. El de toda la noche va de 20:00 a 08:00.</p></section>
    </form>
    <aside class="rside" style="top:100px">
      <p class="eyebrow">Resumen</p>
      <img id="sumImg" class="sum__img" alt="">
      <h3 id="sumRoom"></h3>
      <ul class="sum"><li><span id="sumPlan"></span><b id="sumPrice"></b></li><li><span>Fee administrativo al reservar</span><b>Q100</b></li><li><span>Fecha</span><b id="sumDate"></b></li></ul>
      <button class="btn btn--silver btn--block" id="rvGo" type="button"><span>Reservar por WhatsApp</span>${ico('wa')}</button>
      <p class="fine">Confirmamos tu reserva por WhatsApp. El fee de Q100 por gastos administrativos se cobra al momento de reservar.</p>
    </aside>
  </div>`;
  const f = $('#rvForm'), tm = $('[name=time]', f);
  const data = () => { const d = Object.fromEntries(new FormData(f)); d.time = tm.value; return d; };
  const upd = () => {
    const d = data(), r = ROOMS.find(x => x.name === d.room), p = TARIFAS.plans.find(x => x.id === d.plan);
    const n = d.plan === 'noche'; tm.disabled = n; if (n) tm.value = '20:00'; $('#timeWrap').style.opacity = n ? .45 : 1;
    $('#sumImg').src = IMG(r.cover, 1); $('#sumRoom').textContent = r.name; $('#sumPlan').textContent = p.name; $('#sumPrice').textContent = Q(p.price);
    $('#sumDate').textContent = fmtDate(d.date);
  };
  f.addEventListener('input', upd); upd();
  $('#rvGo').addEventListener('click', () => { if (f.reportValidity()) window.open(waLink(data()), '_blank', 'noopener'); });
}

/* ========== contacto ========== */
const cf = $('#contactForm');
if (cf) {
  const sel = $('[name=room]', cf);
  sel.innerHTML = '<option value="">Sin preferencia</option>' + ROOMS.map(r => `<option>${r.name}</option>`).join('') + PACKAGES.map(p => `<option>${p.name}</option>`).join('');
  const msg = () => { const d = Object.fromEntries(new FormData(cf)); return `Hola Balmoral, soy ${d.name}.${d.room ? `\nMe interesa: ${d.room}.` : ''}\n${d.message}\n\nMi correo: ${d.email}`; };
  $('#sendWa').addEventListener('click', () => { if (!cf.reportValidity()) return; window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg())}`, '_blank', 'noopener'); });
  cf.addEventListener('submit', e => {
    e.preventDefault();
    location.href = `mailto:autohotelbalmoralguatemala@gmail.com?subject=${encodeURIComponent('Consulta desde el sitio web')}&body=${encodeURIComponent(msg())}`;
    $('.cform__ok', cf).classList.add('is-on');
  });
  $$('.fld select', cf).forEach(s => s.parentElement.classList.add('sel'));
}

/* ========== preloader ========== */
const ready = [];
const whenReady = fn => document.body.classList.contains('is-ready') ? fn() : ready.push(fn);
const go = () => { document.body.classList.add('is-ready'); ready.splice(0).forEach(f => f()); };
if (reduce) go(); else {
  let loaded = false;
  const fire = () => { if (loaded) return; loaded = true; setTimeout(go, 1500); };
  addEventListener('load', fire); setTimeout(() => { loaded = false; fire(); }, 4500);
}

/* ========== split de texto + reveal ========== */
function splitNode(node, counter) {
  [...node.childNodes].forEach(ch => {
    if (ch.nodeType === 3) {
      const frag = document.createDocumentFragment();
      ch.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (/^\s+$/.test(w)) { frag.append(' '); return; }
        const s = document.createElement('span'); s.className = 'w';
        const i = document.createElement('span'); i.textContent = w; i.style.setProperty('--i', counter.n++);
        s.append(i); frag.append(s);
      });
      ch.replaceWith(frag);
    } else if (ch.nodeType === 1) splitNode(ch, counter);
  });
}
$$('.split').forEach(el => splitNode(el, { n: 0 }));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target; io.unobserve(t);
  if (t.dataset.d) t.style.setProperty('--d', t.dataset.d);
  whenReady(() => t.classList.add('is-in'));
}), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
const observe = () => $$('[data-reveal],.split,[data-count]').forEach(el => !el.dataset.seen && (el.dataset.seen = 1, io.observe(el)));
observe();

/* contadores */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, pre = el.dataset.pre || '', t0 = performance.now();
  const tick = t => { const p = Math.min((t - t0) / 1600, 1), v = Math.round(to * (1 - Math.pow(1 - p, 4))); el.textContent = pre + v; p < 1 && requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* ========== hero slideshow ========== */
const hs = $$('.hero__slide');
if (hs.length) {
  const dots = $$('.hero__dots button'), lab = $('#heroLabel');
  const names = hs.map(s => s.dataset.name);
  let cur = 0, timer;
  const show = i => {
    cur = (i + hs.length) % hs.length;
    hs.forEach((s, k) => s.classList.toggle('is-on', k === cur));
    dots.forEach((d, k) => { d.classList.remove('is-on'); void d.offsetWidth; d.classList.toggle('is-on', k === cur); });
    if (lab) lab.textContent = `0${cur + 1} — ${names[cur]}`;
    clearTimeout(timer); timer = setTimeout(() => show(cur + 1), 6500);
  };
  dots.forEach((d, k) => d.addEventListener('click', () => show(k)));
  whenReady(() => show(0));
  const hero = $('.hero');
  if (fine && !reduce) hero.addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
    $('.hero__slides').style.transform = `translate(${x * -24}px,${y * -16}px)`;
  });
}

/* ========== parallax por scroll ========== */
const px = $$('[data-parallax]');
if (px.length && !reduce) {
  let ticking = false;
  const upd = () => {
    ticking = false;
    px.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const c = r.top + r.height / 2 - innerHeight / 2;
      el.style.transform = `translate3d(0,${c * parseFloat(el.dataset.parallax)}px,0)`;
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd); upd();
}

/* ========== spotlight, tilt, magnético ========== */
document.addEventListener('mousemove', e => {
  const t = e.target.closest && e.target.closest('.spot,.exp__item');
  if (t) { const r = t.getBoundingClientRect(); t.style.setProperty('--mx', e.clientX - r.left + 'px'); t.style.setProperty('--my', e.clientY - r.top + 'px'); t.classList.add('spot'); }
});
if (fine && !reduce) {
  $$('[data-tilt]').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `rotateY(${(x - .5) * 12}deg) rotateX(${(.5 - y) * 12}deg) translateZ(0)`;
      c.style.setProperty('--sx', x * 100 + '%'); c.style.setProperty('--sy', y * 100 + '%');
    });
    c.addEventListener('mouseleave', () => c.style.transform = '');
  });
  document.addEventListener('mousemove', e => {
    $$('[data-magnetic]').forEach(m => {
      const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, d = Math.hypot(e.clientX - cx, e.clientY - cy);
      m.style.transform = d < 110 ? `translate(${(e.clientX - cx) * .25}px,${(e.clientY - cy) * .35}px)` : '';
    });
  });
}

/* ========== cursor personalizado ========== */
if (fine && !reduce) {
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), lab = $('b', ring);
  if (cur) {
    document.body.classList.add('has-cursor');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const l = e.target.closest('[data-cursor]');
      if (l) { lab.textContent = l.dataset.cursor; cur.classList.add('is-label'); cur.classList.remove('is-link'); return; }
      cur.classList.remove('is-label');
      cur.classList.toggle('is-link', !!e.target.closest('a,button,input,select,textarea,summary,label'));
    });
  }
}

/* ========== lightbox ========== */
const lb = $('#lightbox');
if (lb) {
  const im = $('img', lb), cnt = $('.lb__count', lb);
  let set = [], i = 0;
  const show = n => { i = (n + set.length) % set.length; im.src = set[i].dataset.full; cnt.textContent = `${i + 1} / ${set.length}`; };
  const open = el => { set = $$(`[data-lightbox="${el.dataset.lightbox}"]`); lb.hidden = false; document.body.classList.add('is-locked'); show(set.indexOf(el)); };
  const close = () => { lb.hidden = true; document.body.classList.remove('is-locked'); };
  document.addEventListener('click', e => { const t = e.target.closest('[data-lightbox]') || (e.target.querySelector && e.target.querySelector('[data-lightbox]')); if (t && !lb.contains(e.target)) open(t); });
  $('.lb__x', lb).addEventListener('click', close);
  $('.lb__prev', lb).addEventListener('click', () => show(i - 1));
  $('.lb__next', lb).addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', e => e.target === lb && close());
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
}
})();
