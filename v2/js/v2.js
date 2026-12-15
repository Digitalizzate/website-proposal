/* Autohotel Balmoral — Propuesta 2 · interacciones. Datos en ../js/rooms.js */
(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const IMG = (n, sm) => `../assets/img/${n}${sm ? '-sm' : ''}.webp`;
const ico = n => `<svg class="ico"><use href="#i-${n}"/></svg>`;
const Q = n => 'Q' + n;
const STYLE = {
  'jacuzzi': { c: '#19B6F2', t: '#CFEFFB' }, 'pole-dance': { c: '#7A4DFF', t: '#E0D6FF' },
  'cama-redonda': { c: '#FF5DA8', t: '#FFD9EA' }, 'techo-panoramico': { c: '#FFA300', t: '#FFE9B8' },
  'sillon-tantrico': { c: '#FF2F55', t: '#FFD3DA' }, 'mini-suites': { c: '#2F6BFF', t: '#D2DEFF' }
};
const page = document.body.dataset.page;

/* ---------- reserva por WhatsApp ---------- */
const todayPlus = d => { const t = new Date(); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10); };
const fmtDate = v => v ? new Date(v + 'T12:00').toLocaleDateString('es-GT', { weekday: 'long', day: 'numeric', month: 'long' }) : 'por definir';
function waLink(o) {
  const plan = TARIFAS.plans.find(p => p.id === o.plan);
  const t = ['Hola Balmoral, quisiera reservar:', `• Habitación: ${o.room}`, `• Plan: ${plan.name} (${Q(plan.price)})`, `• Fecha: ${fmtDate(o.date)}`,
    `• Hora de entrada: ${o.plan === 'noche' ? '20:00' : (o.time || 'por definir')}`, '', 'Entiendo que se cobra un fee de Q100 por gastos administrativos y que debo reservar con 24 horas de anticipación.'];
  return `https://wa.me/${WA}?text=${encodeURIComponent(t.join('\n'))}`;
}

/* ---------- cabecera y pie ---------- */
$('#header').innerHTML = `
<a class="skip" href="#main">Ir al contenido</a>
<div class="nav"><div class="nav__in">
  <a class="brand" href="index.html" aria-label="Autohotel Balmoral, inicio"><img src="assets/logo-mono-ink.png" alt="" width="42" height="42">Balmoral</a>
  <nav class="nav__links" aria-label="Principal">
    <a href="habitaciones.html" class="${page === 'rooms' || page === 'room' ? 'is-on' : ''}">Habitaciones</a>
    <a href="index.html#paquetes">Paquetes</a>
    <a href="contacto.html" class="${page === 'contact' ? 'is-on' : ''}">Contacto</a>
  </nav>
  <a class="btn btn--blue" href="https://wa.me/${WA}" target="_blank" rel="noopener">Reservar</a>
  <button class="burger" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i></button>
</div></div>
<div class="mnav" id="mnav"><a href="habitaciones.html">Habitaciones</a><a href="index.html#paquetes">Paquetes</a><a href="contacto.html">Contacto</a></div>`;
$('.burger').addEventListener('click', e => {
  const b = e.currentTarget, o = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', o); $('#mnav').classList.toggle('is-open', o);
});
$('#footer').innerHTML = `
<footer class="foot"><div class="wrap">
  <div class="foot__grid">
    <div class="foot__brand"><img src="assets/logo-full-ink.png" alt="Autohotel Balmoral"><p class="soft">Las mejores suites de la ciudad.</p></div>
    <div><h4>Explorar</h4><ul><li><a href="index.html">Inicio</a></li><li><a href="habitaciones.html">Habitaciones</a></li><li><a href="index.html#paquetes">Paquetes</a></li><li><a href="contacto.html">Contacto</a></li></ul></div>
    <div><h4>Habitaciones</h4><ul>${ROOMS.map(r => `<li><a href="habitacion.html?r=${r.slug}">${r.name}</a></li>`).join('')}</ul></div>
    <div><h4>Escríbenos</h4><ul>
      <li><a href="tel:+50224729963">+502 2472-9963</a></li><li><a href="https://wa.me/${WA}">WhatsApp +502 3077-3346</a></li>
      <li><a href="mailto:autohotelbalmoralguatemala@gmail.com">autohotelbalmoralguatemala@gmail.com</a></li>
      <li>19 calle 13-55 zona 12, La Reformita, Ciudad de Guatemala</li>
      <li><a href="https://www.facebook.com/balmoralguatemala" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.instagram.com/balmoralgt" target="_blank" rel="noopener">Instagram</a></li></ul></div>
  </div>
  <div class="foot__bar">© 2026 Auto hotel Balmoral</div>
</div></footer>
<a class="fab" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola Balmoral, quiero hacer una reserva')}" target="_blank" rel="noopener" aria-label="Reservar por WhatsApp">${ico('wa')}</a>
<div class="lb" id="lb" hidden><button class="x" aria-label="Cerrar">&times;</button><button class="p" aria-label="Anterior">&#8249;</button><img alt=""><button class="n" aria-label="Siguiente">&#8250;</button></div>
<div class="peek" id="peek"><img alt=""></div>`;

/* ---------- llaves (tarjetas) ---------- */
const deckHTML = (rooms) => rooms.map(r => `
<a class="kcard" href="habitacion.html?r=${r.slug}" style="--m:${STYLE[r.slug].c}" data-t="${STYLE[r.slug].t}" aria-label="Habitación ${r.name}">
  <i class="kcard__hole"></i><i class="kcard__led"></i>
  <img src="${IMG(r.cover, 1)}" alt="" loading="lazy">
  <span class="kcard__body"><b>${r.name}</b><small>${r.kicker}</small></span><i class="kcard__bar"></i>
</a>`).join('');
const deck = $('#deck');
if (deck) {
  const cur = new URLSearchParams(location.search).get('r');
  deck.innerHTML = deckHTML(ROOMS.filter(r => r.slug !== cur));
  const hero = $('#hero');
  if (hero) {
    const set = (c, t) => { hero.style.setProperty('--mood', c); hero.style.setProperty('--tint', t); };
    $$('.kcard', deck).forEach(k => {
      k.addEventListener('mouseenter', () => set(k.style.getPropertyValue('--m'), k.dataset.t));
      k.addEventListener('focus', () => set(k.style.getPropertyValue('--m'), k.dataset.t));
    });
    deck.addEventListener('mouseleave', () => set('#1747A6', '#EDEFF3'));
  }
}
/* la llave entra al lector: el color de la habitación inunda la página */
document.addEventListener('click', e => {
  const a = e.target.closest('.kcard'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const r = a.getBoundingClientRect(), c = a.style.getPropertyValue('--m');
  a.classList.add('is-read');
  const w = document.createElement('div'); w.className = 'wipe'; w.style.background = c;
  w.style.setProperty('--x', r.left + r.width / 2 + 'px'); w.style.setProperty('--y', r.top + r.height / 2 + 'px');
  document.body.append(w); sessionStorage.setItem('wipe', c);
  requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('go')));
  setTimeout(() => location.href = a.href, 680);
});
addEventListener('pageshow', () => $$('.wipe').forEach(x => x.remove()));
const arrive = sessionStorage.getItem('wipe');
if (arrive && page === 'room') { const w = document.createElement('div'); w.className = 'wipe arrive'; w.style.background = arrive; document.body.append(w); setTimeout(() => w.remove(), 900); }
sessionStorage.removeItem('wipe');

/* ---------- inicio ---------- */
const stmt = $('#statement');
if (stmt) stmt.innerHTML = `Un espacio íntimo, moderno y <span class="chip" style="background-image:url(${IMG('jacuzzi-4', 1)})"></span> diseñado para el disfrute de las parejas. Cada habitación combina comodidad, <span class="chip" style="background-image:url(${IMG('pole-2', 1)})"></span> privacidad y detalles que convierten la visita en un momento <span class="chip" style="background-image:url(${IMG('redonda-4', 1)})"></span> inolvidable.`;

function clockHTML() {
  const seg = (l, w, txt, cls = '') => `<span class="seg ${cls}" style="left:${l}%;width:${w}%">${txt}</span>`;
  return `
  <div class="clock__row"><div class="clock__label"><b>Q300</b><span>3 horas</span></div>
    <div class="clock__track">${seg(25, 70.83, 'Entras a la hora que elijas entre las 06:00 y las 23:00')}</div></div>
  <div class="clock__row"><div class="clock__label"><b>Q350</b><span>Toda la noche</span></div>
    <div class="clock__track">${seg(83.33, 16.67, '20:00', 'seg--night')}${seg(0, 33.33, 'hasta las 08:00', 'seg--night')}</div></div>
  <div class="clock__axis"><span></span><div><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div></div>`;
}
const clk = $('#clock'); if (clk) clk.innerHTML = clockHTML();

const pk = $('#pkgs');
if (pk) pk.innerHTML = PACKAGES.map(p => `
<article class="pkg"><div class="pkg__img"><img src="${IMG(p.img, 1)}" alt="${p.name}" loading="lazy"><span class="pkg__price"><span>${Q(p.price)}<br><small>desde</small></span></span></div>
<div class="pkg__body"><h3 class="h3">${p.name}</h3><p class="soft">${p.text}</p>
<a class="btn" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola Balmoral, quisiera cotizar el ' + p.name)}" target="_blank" rel="noopener">Cotizar</a></div></article>`).join('');

const gal = $('#gal');
if (gal) {
  const pics = [['jacuzzi-5', 'Jacuzzi'], ['pole-1', 'Pole Dance'], ['redonda-5', 'Cama Redonda'], ['techo-3', 'Techo Panorámico'], ['sillon-2', 'Sillón Tántrico'], ['mini-2', 'Mini Suites'], ['paquete-romantico', 'Paquete Romántico'], ['redonda-6', 'Cama Redonda']];
  gal.innerHTML = pics.map(p => `<a href="${IMG(p[0])}" data-lb="gal"><img src="${IMG(p[0], 1)}" alt="${p[1]}" loading="lazy"><span>${p[1]}</span></a>`).join('');
}

/* ---------- habitaciones ---------- */
const dir = $('#dir');
if (dir) {
  dir.innerHTML = ROOMS.map(r => `
  <a class="row" href="habitacion.html?r=${r.slug}" style="--m:${STYLE[r.slug].c};--tint:${STYLE[r.slug].t}" data-img="${IMG(r.cover)}">
    <span class="row__name">${r.name}</span>
    <span class="row__mid"><b>${r.kicker}</b><span class="soft">${r.short}</span>
      <span class="row__chips">${r.amenities.filter(a => !/solicitud/.test(a[1])).slice(3, 6).map(a => `<span class="chip2">${ico(a[0])}${a[1]}</span>`).join('')}</span></span>
    <span class="row__price"><b>Q300</b>3 horas<br>Q350 toda la noche</span>
    <img class="row__thumb" src="${IMG(r.cover, 1)}" alt="" loading="lazy">
  </a>`).join('');
  const peek = $('#peek'), pi = $('img', peek); let x = 0, y = 0, tx = 0, ty = 0, on = false;
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    dir.addEventListener('mousemove', e => { tx = e.clientX + 40; ty = e.clientY; });
    $$('.row', dir).forEach(r => {
      r.addEventListener('mouseenter', () => { pi.src = r.dataset.img; peek.classList.add('is-on'); on = true; });
      r.addEventListener('mouseleave', () => { peek.classList.remove('is-on'); on = false; });
    });
    (function loop() { x += (tx - x) * .16; y += (ty - y) * .16; peek.style.left = x + 'px'; peek.style.top = y + 'px'; peek.style.transform = `translate(0,-50%) rotate(${(tx - x) * .05}deg) scale(${on ? 1 : .85})`; requestAnimationFrame(loop); })();
  }
}

/* ---------- ficha de habitación ---------- */
const rm = $('#room');
if (rm) {
  const r = ROOMS.find(x => x.slug === new URLSearchParams(location.search).get('r')) || ROOMS[0], s = STYLE[r.slug];
  document.title = `Habitación ${r.name} — Autohotel Balmoral`;
  rm.style.setProperty('--mood', s.c); rm.style.setProperty('--tint', s.t);
  document.body.style.background = s.t;
  rm.innerHTML = `
  <div class="wrap room__grid">
    <aside class="room__info">
      <a class="back" href="habitaciones.html">${ico('arrow').replace('<svg class="ico">', '<svg class="ico" style="transform:rotate(180deg)">')}Habitaciones</a>
      <span class="room__kick"><i></i>${r.kicker}</span>
      <h1 class="room__name">${r.name}</h1>
      <form class="box" id="rf">
        <h2 class="h3">Reserva esta habitación</h2>
        ${TARIFAS.plans.map((p, i) => `<label class="opt"><input type="radio" name="plan" value="${p.id}" ${i ? '' : 'checked'}><b>${p.name}<span>${Q(p.price)}</span></b><small>${p.desc}</small></label>`).join('')}
        <div class="two"><label class="fl">Fecha<input type="date" name="date" min="${todayPlus(1)}" value="${todayPlus(1)}" required></label>
        <label class="fl">Hora de entrada<input type="time" name="time" min="06:00" max="23:00" value="20:00" step="1800"></label></div>
        <button class="btn btn--blue btn--block" type="submit">Reservar por WhatsApp ${ico('wa')}</button>
        <p class="fine">${TARIFAS.notice} ${TARIFAS.fee}</p>
      </form>
    </aside>
    <div style="display:grid;gap:44px">
      <div class="room__photos"><a href="${IMG(r.images[0])}" data-lb="room"><img src="${IMG(r.images[0])}" alt="Habitación ${r.name}"></a></div>
      <div style="display:grid;gap:18px"><h2 class="h2">${r.title}</h2><p class="room__long">${r.long}</p></div>
      <div><h2 class="h3" style="margin-bottom:14px">Tu habitación incluye</h2><ul class="amen">${r.amenities.map(a => `<li>${ico(a[0])}${a[1]}</li>`).join('')}</ul></div>
      <div class="room__photos" style="grid-template-columns:1fr 1fr">${r.images.slice(1).map((n, i) => `<a href="${IMG(n)}" data-lb="room"><img src="${IMG(n, 1)}" alt="Habitación ${r.name}, foto ${i + 2}" loading="lazy"></a>`).join('')}</div>
    </div>
  </div>
  <section class="wrap others"><h2 class="h2">Otras habitaciones</h2><div class="deck" id="deck"></div></section>`;
  $('#deck').innerHTML = deckHTML(ROOMS.filter(x => x !== r));
  const f = $('#rf'), tm = $('[name=time]', f);
  const sync = () => { const n = $('[name=plan]:checked', f).value === 'noche'; tm.disabled = n; if (n) tm.value = '20:00'; tm.closest('label').style.opacity = n ? .45 : 1; };
  $$('[name=plan]', f).forEach(i => i.addEventListener('change', sync)); sync();
  f.addEventListener('submit', e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); d.room = r.name; d.time = tm.value; window.open(waLink(d), '_blank', 'noopener'); });
}

/* ---------- contacto ---------- */
const cf = $('#cform');
if (cf) {
  $('[name=room]', cf).innerHTML = '<option value="">Sin preferencia</option>' + ROOMS.map(r => `<option>${r.name}</option>`).join('') + PACKAGES.map(p => `<option>${p.name}</option>`).join('');
  const msg = () => { const d = Object.fromEntries(new FormData(cf)); return `Hola Balmoral, soy ${d.name}.${d.room ? `\nMe interesa: ${d.room}.` : ''}\n${d.message}\n\nMi correo: ${d.email}`; };
  $('#sendWa').addEventListener('click', () => { if (cf.reportValidity()) window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg())}`, '_blank', 'noopener'); });
  cf.addEventListener('submit', e => { e.preventDefault(); location.href = `mailto:autohotelbalmoralguatemala@gmail.com?subject=${encodeURIComponent('Consulta desde el sitio web')}&body=${encodeURIComponent(msg())}`; $('.cform__ok', cf).classList.add('is-on'); });
}

/* ---------- lightbox ---------- */
const lb = $('#lb');
let set = [], at = 0;
const show = n => { at = (n + set.length) % set.length; $('img', lb).src = set[at].href; };
document.addEventListener('click', e => {
  const a = e.target.closest('[data-lb]'); if (!a) return; e.preventDefault();
  set = $$(`[data-lb="${a.dataset.lb}"]`); lb.hidden = false; document.body.classList.add('is-locked'); show(set.indexOf(a));
});
const close = () => { lb.hidden = true; document.body.classList.remove('is-locked'); };
$('.x', lb).addEventListener('click', close); $('.p', lb).addEventListener('click', () => show(at - 1)); $('.n', lb).addEventListener('click', () => show(at + 1));
lb.addEventListener('click', e => e.target === lb && close());
addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
})();
