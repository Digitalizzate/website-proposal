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

/* ========== helpers de reserva ========== */
const todayPlus = d => { const t = new Date(); t.setDate(t.getDate() + d); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };
const fmtDate = v => v ? new Date(v + 'T12:00').toLocaleDateString('es-GT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'por definir';

function bookingFields(preRoom) {
  return `
  <div class="f f--sel"><label>Habitación</label>
    <select name="room">${ROOMS.map(r => `<option ${r.name === preRoom ? 'selected' : ''}>${r.name}</option>`).join('')}</select></div>
  <div class="f f--sel"><label>Plan</label>
    <select name="plan">${TARIFAS.plans.map(p => `<option value="${p.id}">${p.name} · ${Q(p.price)}</option>`).join('')}</select></div>
  <div class="f"><label>Fecha</label><input type="date" name="date" min="${todayPlus(0)}" value="${todayPlus(0)}" required></div>
  <button class="btn btn--silver go" type="submit"><span>Reserva ahora</span>${ico('arrow')}</button>
  <p class="rform__note"><span><b>Hospedaje 3 horas Q300</b> · <b>Hospedaje toda la noche Q350</b></span><span>Eliges el horario en el siguiente paso</span></p>`;
}
function wireBooking(form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form)), r = ROOMS.find(x => x.name === d.room) || ROOMS[0];
    location.href = `producto.html?r=${r.slug}&plan=${d.plan}&date=${d.date}`;
  });
}
$$('form[data-booking]').forEach(f => { f.innerHTML = bookingFields(f.dataset.room); wireBooking(f); });

/* enlaces con # (solo despliegan su menú) no navegan */
document.addEventListener('click', e => { const a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });

/* ========== nav / footer dinámicos ========== */
const mega = $('#navMega');
if (mega) mega.innerHTML = ROOMS.map(r => `<a href="habitacion.html?r=${r.slug}"><img src="${IMG(r.cover, 1)}" alt="" loading="lazy" width="64" height="64"><span><b>${r.name}</b><small>${r.kicker}</small></span></a>`).join('');
const navPk = $('#navPk');
if (navPk) navPk.innerHTML = PACKAGES.map(p => `<a href="paquete.html?p=${p.id}"><img src="${IMG(p.img, 1)}" alt="" loading="lazy" width="64" height="64"><span><b>${p.name}</b><small>Q${p.price}</small></span></a>`).join('');
const dR = $('#drawRooms'), dP = $('#drawPk');
if (dR) dR.innerHTML = ROOMS.map(r => `<a href="habitacion.html?r=${r.slug}">${r.name}</a>`).join('');
if (dP) dP.innerHTML = PACKAGES.map(p => `<a href="paquete.html?p=${p.id}">${p.name}</a>`).join('');
const foot = $('#footRooms');
if (foot) foot.innerHTML = ROOMS.map(r => `<li><a href="habitacion.html?r=${r.slug}">${r.name}</a></li>`).join('');
const navEl = $('#nav');
if (navEl && $('#productPage')) navEl.classList.add('force-solid');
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
  if (inline) inline.scrollIntoView({ behavior: 'smooth', block: 'center' }); else location.href = 'habitaciones.html';
}));

/* ========== render: home ========== */
const panels = $('#panels');
if (panels) {
  panels.className = 'hgrid';
  panels.innerHTML = ROOMS.map((r, i) => `
  <a class="hg" href="habitacion.html?r=${r.slug}" style="--mood:${r.mood};--d:${(i % 3) * .1}s" data-reveal>
    <span class="hg__img"><img src="${IMG(r.cover)}" alt="${r.name}" loading="lazy"></span>
    <span class="hg__cap"><b>${r.name}</b><small>${r.short}</small><em>Ver habitación</em></span>
  </a>`).join('');
}
const pk = $('#pk');
if (pk) {
  pk.innerHTML = PACKAGES.map(p => `
  <article class="pk__card" data-tilt data-cursor="Ver">
    <img src="${IMG(p.img)}" alt="${p.name}" loading="lazy"><i class="pk__shine"></i>
    <div class="pk__body"><div class="pk__head"><h3>${p.name}</h3><div class="pk__price">${Q(p.price)}</div></div><p>${p.text}</p>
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
  const svc0 = new URLSearchParams(location.search).get('service'), svcQ = svc0 ? '&service=' + encodeURIComponent(svc0) : '';
  const bn = $('#svcBanner'); if (bn && svc0) { bn.hidden = false; bn.innerHTML = `${ico('check')}<span>Elige tu habitación y tu horario para agregar <b>${svc0}</b> como servicio adicional.</span>`; }
  rcards.innerHTML = ROOMS.map((r, i) => `
  <article class="rc" style="--mood:${r.mood};--d:${(i % 3) * .1}s" data-reveal>
    <a class="rc__media" href="habitacion.html?r=${r.slug}" data-cursor="Ver" aria-label="${r.full}">
      ${r.images.slice(0, 4).map((n, k) => `<img src="${IMG(n, k > 0 ? 1 : 0)}" alt="${k ? '' : r.full}" class="${k ? '' : 'on'}" loading="${i < 3 && !k ? 'eager' : 'lazy'}">`).join('')}
      <span class="rc__dots">${r.images.slice(0, 4).map((n, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</span>
    </a>
    <div class="rc__body">
      <h2><a href="habitacion.html?r=${r.slug}">${r.full}</a></h2>
      <p>${r.short}</p>
      <a class="btn btn--block rc__more" href="habitacion.html?r=${r.slug}"><span>Ver más</span></a>
      <div class="rc__book">${TARIFAS.plans.map(p => `<a class="rc__b" href="producto.html?r=${r.slug}&plan=${p.id}${svcQ}"><small>Reservar</small><span>${p.id === 'noche' ? 'Toda la noche' : '3 horas'}</span><b>${Q(p.price)}</b></a>`).join('')}</div>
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
/* ========== propuesta C: panorama inmersivo ========== */
const pano = $('#pano');
if (pano) {
  pano.innerHTML = `
  <div class="pano__bg">${ROOMS.map((r, i) => `<img src="${IMG(r.hero)}" alt="${r.name}" class="${i ? '' : 'on'}" ${i ? 'loading="lazy"' : ''}>`).join('')}</div>
  <div class="pano__shade"></div>
  <div class="wrap pano__body">
    <p class="pano__tag">Habitaciones</p>
    <div class="pano__txt" id="panoTxt"></div>
  </div>
  <div class="wrap pano__nav">
    <div class="pano__tabs">${ROOMS.map((r, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}"><i></i><span>${r.name}</span></button>`).join('')}</div>
    <div class="pano__arrows"><button type="button" data-d="-1" aria-label="Anterior">&#8249;</button><button type="button" data-d="1" aria-label="Siguiente">&#8250;</button></div>
  </div>`;
  const imgs = $$('.pano__bg img', pano), tabs = $$('.pano__tabs button', pano), txt = $('#panoTxt');
  let cur = 0, tm;
  const paint = i => {
    const r = ROOMS[i];
    txt.classList.remove('in'); void txt.offsetWidth;
    txt.innerHTML = `<h2>${r.name}</h2><p>${r.short}</p>
      <div class="pano__cta"><a class="pano__more" href="habitacion.html?r=${r.slug}">Ver más</a>
      <div class="sc__seg">${TARIFAS.plans.map(p => `<a href="producto.html?r=${r.slug}&plan=${p.id}"><small>Reservar</small><span>${p.id === 'noche' ? 'Toda la noche' : '3 horas'}</span><b>${Q(p.price)}</b></a>`).join('')}</div></div>`;
    txt.classList.add('in');
  };
  const go = i => {
    cur = (i + ROOMS.length) % ROOMS.length;
    imgs.forEach((m, k) => m.classList.toggle('on', k === cur));
    tabs.forEach((m, k) => { m.classList.remove('on'); void m.offsetWidth; m.classList.toggle('on', k === cur); });
    paint(cur); clearTimeout(tm); tm = setTimeout(() => go(cur + 1), 7500);
  };
  tabs.forEach((b, i) => b.addEventListener('click', () => go(i)));
  $$('.pano__arrows button', pano).forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.d)));
  go(0);
}

/* ========== propuesta B: escaparate de habitaciones ========== */
const sc = $('#showcase');
if (sc) {
  sc.innerHTML = `
  <ul class="sc__list" role="tablist" aria-label="Habitaciones">${ROOMS.map((r, i) => `<li><button type="button" role="tab" class="${i ? '' : 'on'}" data-i="${i}">${r.name}</button></li>`).join('')}</ul>
  <div class="sc__stage">
    <div class="sc__img">${ROOMS.map((r, i) => `<img src="${IMG(r.hero)}" alt="${r.name}" class="${i ? '' : 'on'}" ${i ? 'loading="lazy"' : ''}>`).join('')}</div>
    <div class="sc__info" id="scInfo"></div>
  </div>`;
  const imgs = $$('.sc__img img', sc), btns = $$('.sc__list button', sc), info = $('#scInfo');
  let cur = 0, auto;
  const paint = i => {
    const r = ROOMS[i];
    info.classList.remove('in'); void info.offsetWidth;
    info.innerHTML = `<h3>${r.name}</h3><p>${r.short}</p>
      <div class="sc__cta"><a class="sc__more" href="habitacion.html?r=${r.slug}">Ver más</a>
        <div class="sc__seg">${TARIFAS.plans.map(p => `<a href="producto.html?r=${r.slug}&plan=${p.id}"><small>Reservar</small><span>${p.id === 'noche' ? 'Toda la noche' : '3 horas'}</span><b>${Q(p.price)}</b></a>`).join('')}</div></div>`;
    info.classList.add('in');
  };
  const go = (i, user) => {
    cur = i; imgs.forEach((m, k) => m.classList.toggle('on', k === i)); btns.forEach((m, k) => { m.classList.toggle('on', k === i); m.setAttribute('aria-selected', k === i); });
    paint(i); clearInterval(auto); if (!user) return; auto = null;
  };
  btns.forEach((b, i) => { b.addEventListener('click', () => go(i, true)); b.addEventListener('mouseenter', () => matchMedia('(hover:hover)').matches && go(i, true)); });
  paint(0);
  auto = setInterval(() => go((cur + 1) % ROOMS.length), 7000);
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
      <h1 class="h-xl split" id="rTitle">${r.name}</h1>
      <p class="lead phero__lead" data-reveal data-d=".2s">${r.short}</p>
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
        <p class="fine">Elige el tipo de reserva según tu horario. Todas las habitaciones manejan las mismas tarifas.</p>
        <ul class="rside__plans">${TARIFAS.plans.map(p => `<li><div><span>${p.name}</span><b>${Q(p.price)}</b></div><a class="btn btn--sm btn--silver" href="producto.html?r=${r.slug}&plan=${p.id}"><span>Reserva ahora</span></a></li>`).join('')}</ul>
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
      <div class="cta-btns" data-reveal>
        <a class="btn" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola Balmoral, tengo una duda')}" target="_blank" rel="noopener" data-magnetic><span>Tengo alguna duda</span>${ico('wa')}</a>
        <a class="btn btn--silver" href="habitaciones.html#rcards" data-magnetic><span>Quiero reservar</span>${ico('arrow')}</a>
      </div>
    </div>
  </section>`;

}

/* ========== página de paquete ========== */
const pp = $('#pkgPage');
if (pp) {
  const p = PACKAGES.find(x => x.id === new URLSearchParams(location.search).get('p')) || PACKAGES[2];
  document.title = `${p.name} — Autohotel Balmoral`;
  const go = `habitaciones.html?service=${encodeURIComponent(p.name)}`;
  pp.innerHTML = `
  <header class="phero" style="min-height:62svh">
    <div class="phero__bg"><img src="${IMG(p.images[0])}" alt="" data-parallax=".1"></div>
    <div class="wrap">
      <div class="crumbs" data-reveal><a href="index.html">Inicio</a><span>/</span><a href="index.html#paquetes">Paquetes</a><span>/</span><span>${p.name}</span></div>
      <h1 class="h-xl split">${p.name}</h1>
      <p class="lead phero__lead" data-reveal data-d=".2s">${p.text}</p>
    </div>
  </header>
  <section class="section light">
    <div class="wrap rlayout">
      <div>
        <h2 class="h-lg split" style="margin-bottom:28px">${p.title}</h2>
        ${p.long.map(t => `<p class="lead" style="margin-bottom:20px" data-reveal>${t}</p>`).join('')}
        ${p.video ? `<div class="pvideo" data-reveal style="margin:34px 0 0"><video controls playsinline preload="none" poster="${p.poster}"><source src="${p.video}" type="video/mp4"></video></div>` : ''}
        <h3 class="h-md" style="margin-top:60px" data-reveal>El paquete <em>incluye</em></h3>
        <ul class="amen amen--check">${p.includes.map(a => `<li data-reveal>${ico('check')}<span>${a[1]}</span></li>`).join('')}</ul>
        <div class="masonry" style="margin-top:50px">${p.images.map((n, i) => `<figure data-reveal data-cursor="Ampliar"><img src="${IMG(n, 1)}" data-full="${IMG(n)}" data-lightbox="pkg" alt="${p.name} — foto ${i + 1}" loading="lazy"></figure>`).join('')}</div>
      </div>
      <aside class="rside" id="reservar-paquete" data-reveal="left">
        <p class="eyebrow">Paquete</p>
        <h3>${p.name}</h3>
        <p class="pk__big">Precio del paquete <b>${Q(p.price)}</b></p>
        <p class="fine">El paquete se agrega como servicio adicional al reservar tu habitación.</p>
        <a class="btn btn--silver btn--block" href="${go}"><span>Reserva ahora</span>${ico('arrow')}</a>
      </aside>
    </div>
  </section>
  <section class="section silver">
    <div class="wrap"><div class="sec-head"><h2 class="h-lg split">Otros <em>paquetes</em></h2></div>
      <div class="pk pk--2">${PACKAGES.filter(x => x !== p).map(x => `<article class="pk__card" data-tilt data-cursor="Ver"><img src="${IMG(x.img)}" alt="${x.name}" loading="lazy"><i class="pk__shine"></i><div class="pk__body"><div class="pk__head"><h3>${x.name}</h3><div class="pk__price">${Q(x.price)}</div></div><p>${x.text}</p><a class="link-arrow" href="paquete.html?p=${x.id}">Ver más ${ico('arrow')}</a></div></article>`).join('')}</div></div>
  </section>`;
}

/* ========== plantilla de producto de reserva (WooCommerce + Elementor Pro) ========== */
const pg = $('#productPage');
if (pg) {
  const q = new URLSearchParams(location.search);
  const room = ROOMS.find(r => r.slug === q.get('r')) || ROOMS[0];
  const plan = TARIFAS.plans.find(p => p.id === q.get('plan')) || TARIFAS.plans[0];
  const other = TARIFAS.plans.find(p => p !== plan);
  const FEE = ONLINE_FEE, MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const now = new Date(), todayIso = iso(now);
  const st = { date: (q.get('date') && q.get('date') >= todayIso) ? q.get('date') : '', slot: '', svc: new Set(), y: now.getFullYear(), m: now.getMonth() };
  if (st.date) { const d = new Date(st.date + 'T12:00'); st.y = d.getFullYear(); st.m = d.getMonth(); }
  const pre = SERVICES.findIndex(x => x[0] === q.get('service')); if (pre >= 0) st.svc.add(pre);
  const title = room.name + (plan.id === 'noche' ? ' nocturna' : '');
  document.title = `${title} — Autohotel Balmoral`;
  const imgs = room.images;

  pg.innerHTML = `
  <div class="wrap">
    <div class="crumbs crumbs--dark"><a href="index.html">Inicio</a><span>/</span><a href="habitaciones.html">Habitaciones</a><span>/</span><span>${title}</span></div>
    <div class="prod">
      <div class="prod__gal">
        <a class="prod__main" id="pMain" href="${IMG(imgs[0])}" data-lightbox="prod" data-cursor="Ampliar"><img src="${IMG(imgs[0])}" alt="${title}" data-full="${IMG(imgs[0])}"></a>
        <div class="prod__thumbs">${imgs.map((n, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}" aria-label="Foto ${i + 1}"><img src="${IMG(n, 1)}" alt="" loading="lazy"></button>`).join('')}</div>
      </div>
      <div class="prod__info">
        <span class="prod__badge">${plan.name}</span>
        <h1 class="h-lg prod__title">${title}</h1>
        <p class="lead">${room.prodShort || room.short}</p>
        <p class="prod__price"><b>${Q(plan.price)}</b><small>${plan.id === 'noche' ? '20:00 a 08:00' : 'por 3 horas'}</small></p>
        <p class="prod__other">También disponible: <a href="producto.html?r=${room.slug}&plan=${other.id}">${other.name} · ${Q(other.price)}</a></p>

        <section class="bk__s"><h2 class="h-md">Elige tu fecha</h2>
          <div class="legend"><span><i class="lg lg--on"></i>Fechas disponibles</span><span><i class="lg lg--off"></i>Fechas no disponibles</span></div>
          <div class="cal" id="stCal"></div>
          <div id="stSlots" class="slots-wrap"></div></section>
        <section class="bk__s"><h2 class="h-md">Servicios adicionales</h2>
          <ul class="svc" id="stSvc">${SERVICES.map((x, i) => `<li><label><input type="checkbox" value="${i}" ${st.svc.has(i) ? 'checked' : ''}><span>${x[0]}</span><b>${Q(x[1])}</b></label></li>`).join('')}</ul>
          <p class="prod__qty">Cantidad: <b>1</b></p></section>
        <div class="prod__cost" id="stSum"></div>
      </div>
    </div>
    <div class="tabs">
      <div class="tabs__nav" role="tablist"><button role="tab" class="on" data-t="d">Descripción</button><button role="tab" data-t="v">Valoraciones (0)</button></div>
      <div class="tabs__p on" data-p="d"><p>${room.tab}</p><ul class="amen">${room.amenities.map(a => `<li>${ico(a[0])}<span>${a[1]}</span></li>`).join('')}</ul></div>
      <div class="tabs__p" data-p="v"><p class="mute">Aún no hay valoraciones.</p></div>
    </div>
  </div>`;

  const renderCal = () => {
    const first = new Date(st.y, st.m, 1), off = (first.getDay() + 6) % 7, start = new Date(st.y, st.m, 1 - off), cells = [];
    for (let i = 0; i < 42; i++) { const d = new Date(start); d.setDate(start.getDate() + i); cells.push(d); }
    const canPrev = st.y > now.getFullYear() || st.m > now.getMonth();
    $('#stCal').innerHTML = `
      <div class="cal__head"><button type="button" data-nav="-1" ${canPrev ? '' : 'disabled'} aria-label="Mes anterior">&#8249;</button>
        <span><select id="calM" aria-label="Mes">${MONTHS.map((n, i) => `<option value="${i}" ${i === st.m ? 'selected' : ''}>${n}</option>`).join('')}</select><b>${st.y}</b></span>
        <button type="button" data-nav="1" aria-label="Mes siguiente">&#8250;</button></div>
      <div class="cal__dow">${['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => `<span>${d}</span>`).join('')}</div>
      <div class="cal__grid">${cells.map(d => { const k = iso(d), ok = k >= todayIso; return `<button type="button" class="cal__d${ok ? ' on' : ''}${d.getMonth() !== st.m ? ' out' : ''}${k === st.date ? ' sel' : ''}" data-d="${k}" ${ok ? '' : 'disabled'}>${d.getDate()}</button>`; }).join('')}</div>`;
  };
  const renderSlots = () => {
    const box = $('#stSlots');
    if (!st.date) { box.innerHTML = '<p class="mute">Elige una fecha para ver los horarios disponibles.</p>'; return; }
    if (plan.id === 'noche') { st.slot = '20:00 - 08:00'; box.innerHTML = `<h3 class="bk__h">Horario</h3><div class="slots"><button type="button" class="slot sel" data-s="20:00 - 08:00">20:00 - 08:00</button></div>`; return; }
    const hrs = []; for (let h = 6; h <= 20; h++) hrs.push(h);
    box.innerHTML = `<h3 class="bk__h">Elige tu horario de 3 horas</h3><div class="slots">${hrs.map(h => { const lab = `${pad(h)}:00 - ${pad(h + 3)}:00`, off = st.date === todayIso && h <= now.getHours(); return `<button type="button" class="slot${lab === st.slot ? ' sel' : ''}" data-s="${lab}" ${off ? 'disabled' : ''}>${lab}</button>`; }).join('')}</div>`;
  };
  const renderSum = () => {
    const svc = [...st.svc].map(i => SERVICES[i]), svcTotal = svc.reduce((a, x) => a + x[1], 0), total = plan.price + svcTotal + FEE, ready = st.date && st.slot;
    $('#stSum').innerHTML = `
      <p class="eyebrow">Resumen de tu reserva</p>
      <ul class="sum">
        <li><span>Fecha</span><b>${st.date ? fmtDate(st.date) : 'Por elegir'}</b></li>
        <li><span>Horario</span><b>${st.slot || 'Por elegir'}</b></li>
        <li><span>Coste del servicio</span><b>${Q(svcTotal)}</b></li>
        <li><span>Coste base</span><b>${Q(plan.price)}</b></li>
        <li><span>Cuota por reserva en línea</span><b>${Q(FEE)}</b></li>
        <li class="tot"><span>Total</span><b>${Q(total)}</b></li>
      </ul>
      <button class="btn btn--silver btn--block" id="rvGo" type="button" ${ready ? '' : 'disabled'}><span>Reserva ahora</span>${ico('arrow')}</button>
      ${ready ? '' : '<p class="fine">Elige fecha y horario para continuar.</p>'}`;
    $('#rvGo').addEventListener('click', () => {
      const t = ['Hola Balmoral, quisiera reservar:', `• ${title} (${plan.name})`, `• Fecha: ${fmtDate(st.date)}`, `• Horario: ${st.slot}`];
      if (svc.length) t.push(`• Servicios adicionales: ${svc.map(x => `${x[0]} (${Q(x[1])})`).join(', ')}`);
      t.push(`• Coste base: ${Q(plan.price)}`, `• Cuota por reserva en línea: ${Q(FEE)}`, `• Total: ${Q(total)}`);
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t.join('\n'))}`, '_blank', 'noopener');
    });
  };
  pg.addEventListener('change', e => {
    if (e.target.id === 'calM') { st.m = +e.target.value; renderCal(); return; }
    if (e.target.closest('#stSvc')) { e.target.checked ? st.svc.add(+e.target.value) : st.svc.delete(+e.target.value); renderSum(); }
  });
  pg.addEventListener('click', e => {
    const nav = e.target.closest('[data-nav]'), day = e.target.closest('.cal__d.on'), slot = e.target.closest('.slot:not([disabled])'), th = e.target.closest('.prod__thumbs button'), tb = e.target.closest('.tabs__nav button');
    if (nav) { st.m += +nav.dataset.nav; if (st.m < 0) { st.m = 11; st.y--; } if (st.m > 11) { st.m = 0; st.y++; } renderCal(); }
    if (day) { st.date = day.dataset.d; const d = new Date(st.date + 'T12:00'); st.y = d.getFullYear(); st.m = d.getMonth(); if (st.date === todayIso) st.slot = ''; renderCal(); renderSlots(); renderSum(); }
    if (slot) { st.slot = slot.dataset.s; renderSlots(); renderSum(); }
    if (th) { const i = +th.dataset.i, m = $('#pMain'); $$('.prod__thumbs button').forEach(x => x.classList.toggle('on', x === th)); $('img', m).src = IMG(imgs[i]); $('img', m).dataset.full = IMG(imgs[i]); m.href = IMG(imgs[i]); }
    if (tb) { $$('.tabs__nav button').forEach(x => x.classList.toggle('on', x === tb)); $$('.tabs__p').forEach(x => x.classList.toggle('on', x.dataset.p === tb.dataset.t)); }
  });
  renderCal(); renderSlots(); renderSum();
}

/* ========== menú ========== */
const mp = $('#menuList');
if (mp) {
  mp.innerHTML = MENU.map(c => `<section class="mn" data-reveal><h2 class="h-md mn__cat">${c.cat}</h2><ul>${c.items.map(i => `<li><span class="mn__n"><b>${i.name}</b>${i.note ? `<small>${i.note}</small>` : ''}</span><i class="mn__dots"></i><span class="mn__p">${i.price}</span></li>`).join('')}</ul></section>`).join('');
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
const seenPre = document.documentElement.classList.contains('no-pre');
try { sessionStorage.setItem('pre', '1'); } catch (e) {}
if (reduce || seenPre) go(); else {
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

/* ========== carruseles con efecto Ken Burns ========== */
$$('[data-kb]').forEach(box => {
  const im = $$('img', box); if (im.length < 2) return;
  let k = 0; const go = n => { k = (n + im.length) % im.length; im.forEach((x, j) => x.classList.toggle('on', j === k)); };
  setInterval(() => go(k + 1), 6500);
});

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
