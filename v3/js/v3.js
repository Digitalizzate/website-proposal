/* Autohotel Balmoral — Propuesta 3 · "Noche". Datos: ../js/rooms.js */
(() => {
'use strict';
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const IMG = (n, sm) => `../assets/img/${n}${sm ? '-sm' : ''}.webp`;
const ico = n => `<svg class="ico"><use href="#i-${n}"/></svg>`, Q = n => 'Q' + n;
const page = document.body.dataset.page;
const GLOW = { 'jacuzzi': '#19B6F2', 'pole-dance': '#7A4DFF', 'cama-redonda': '#FF5DA8', 'techo-panoramico': '#FFA300', 'sillon-tantrico': '#FF2F55', 'mini-suites': '#2F6BFF' };
const todayPlus = d => { const t = new Date(); t.setDate(t.getDate() + d); return t.toISOString().slice(0, 10); };
const fmt = v => v ? new Date(v + 'T12:00').toLocaleDateString('es-GT', { weekday: 'long', day: 'numeric', month: 'long' }) : 'por definir';
function wa(o) {
  const p = TARIFAS.plans.find(x => x.id === o.plan);
  const t = ['Hola Balmoral, quisiera reservar:', `• Habitación: ${o.room}`, `• Plan: ${p.name} (${Q(p.price)})`, `• Fecha: ${fmt(o.date)}`, `• Hora de entrada: ${o.plan === 'noche' ? '20:00' : (o.time || 'por definir')}`, '', 'Entiendo que se cobra un fee de Q100 por gastos administrativos y que debo reservar con 24 horas de anticipación.'];
  return `https://wa.me/${WA}?text=${encodeURIComponent(t.join('\n'))}`;
}
/* cabecera / pie */
$('#header').innerHTML = `<a class="skip" href="#main">Ir al contenido</a>
<header class="nav" id="nav"><div class="nav__in">
<a class="brand" href="index.html" aria-label="Autohotel Balmoral, inicio"><img src="assets/logo-mono-white.png" alt="" width="40" height="40"><span><small>AUTOHOTEL</small>BALMORAL</span></a>
<nav class="links" aria-label="Principal"><a href="habitaciones.html" class="${page === 'rooms' || page === 'room' ? 'on' : ''}">Habitaciones</a><a href="index.html#paquetes">Paquetes</a><a href="contacto.html" class="${page === 'contact' ? 'on' : ''}">Contacto</a></nav>
<a class="btn btn--fill" href="https://wa.me/${WA}" target="_blank" rel="noopener" style="padding:12px 24px">Reservar</a>
<button class="burger" aria-label="Abrir menú" aria-expanded="false"><i></i><i></i></button></div></header>
<div class="drawer" id="drawer"><a href="habitaciones.html">Habitaciones</a><a href="index.html#paquetes">Paquetes</a><a href="contacto.html">Contacto</a></div>`;
const nav = $('#nav'); const sc = () => nav.classList.toggle('solid', scrollY > 40); sc(); addEventListener('scroll', sc, { passive: true });
$('.burger').addEventListener('click', e => { const o = e.currentTarget.getAttribute('aria-expanded') !== 'true'; e.currentTarget.setAttribute('aria-expanded', o); $('#drawer').classList.toggle('open', o); document.body.classList.toggle('lock', o); });
$('#footer').innerHTML = `<footer class="foot"><div class="wrap"><div class="foot__g">
<div><img src="assets/logo-full-white.png" alt="Autohotel Balmoral" width="96"><p class="small">LAS MEJORES SUITES DE LA CIUDAD</p></div>
<div><h4>Explorar</h4><ul><li><a href="index.html">Inicio</a></li><li><a href="habitaciones.html">Habitaciones</a></li><li><a href="index.html#paquetes">Paquetes</a></li><li><a href="contacto.html">Contacto</a></li></ul></div>
<div><h4>Habitaciones</h4><ul>${ROOMS.map(r => `<li><a href="habitacion.html?r=${r.slug}">${r.name}</a></li>`).join('')}</ul></div>
<div><h4>Contacto</h4><ul><li><a href="tel:+50224729963">+502 2472-9963</a></li><li><a href="https://wa.me/${WA}">WhatsApp +502 3077-3346</a></li><li><a href="mailto:autohotelbalmoralguatemala@gmail.com">autohotelbalmoralguatemala@gmail.com</a></li><li>19 calle 13-55 zona 12, La Reformita, Ciudad de Guatemala</li><li><a href="https://www.facebook.com/balmoralguatemala" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.instagram.com/balmoralgt" target="_blank" rel="noopener">Instagram</a></li></ul></div>
</div><div class="foot__b">© 2026 Auto hotel Balmoral</div></div></footer>
<a class="fab" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola Balmoral, quiero hacer una reserva')}" target="_blank" rel="noopener" aria-label="Reservar por WhatsApp">${ico('wa')}</a>
<div class="lb" id="lb" hidden><button class="x" aria-label="Cerrar">&times;</button><button class="p" aria-label="Anterior">&#8249;</button><img alt=""><button class="n" aria-label="Siguiente">&#8250;</button></div>`;

/* inicio: hero con riel */
const hb = $('#heroBg');
if (hb) {
  hb.innerHTML = ROOMS.map((r, i) => `<img src="${IMG(r.hero)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join('');
  const imgs = $$('img', hb), rail = $('#rail'), hero = $('#hero');
  rail.innerHTML = ROOMS.map(r => `<a href="habitacion.html?r=${r.slug}"><b>${r.name}</b><small>${r.kicker}</small></a>`).join('');
  const items = $$('a', rail); let cur = 0, tm;
  const go = i => { cur = i; imgs.forEach((m, k) => m.classList.toggle('on', k === i)); items.forEach((m, k) => m.classList.toggle('on', k === i)); hero.style.setProperty('--glow', GLOW[ROOMS[i].slug]); clearTimeout(tm); tm = setTimeout(() => go((cur + 1) % ROOMS.length), 6500); };
  items.forEach((a, i) => { a.addEventListener('mouseenter', () => go(i)); a.addEventListener('focus', () => go(i)); });
  go(0);
}
const sce = $('#scenes');
if (sce) sce.innerHTML = ROOMS.map(r => `<article class="scene" style="--g:${GLOW[r.slug]}">
<div class="scene__txt"><span class="scene__k"><i></i>${r.kicker}</span><h2>${r.name}</h2><p class="lead">${r.short}</p>
<div class="scene__feats">${r.amenities.filter(a => !/solicitud/.test(a[1])).slice(5, 8).map(a => `<span>${ico(a[0])}${a[1]}</span>`).join('')}</div>
<div class="scene__row"><a class="btn" href="habitacion.html?r=${r.slug}">Ver habitación</a><span class="small">DESDE Q300 · 3 HORAS</span></div></div>
<a class="scene__img" href="habitacion.html?r=${r.slug}" aria-label="Ver habitación ${r.name}"><img src="${IMG(r.cover)}" alt="Habitación ${r.name}" loading="lazy"></a></article>`).join('');
const pk = $('#pkgs');
if (pk) pk.innerHTML = PACKAGES.map(p => `<article class="pkg"><div class="pkg__img"><img src="${IMG(p.img, 1)}" alt="${p.name}" loading="lazy"></div>
<div class="pkg__cap"><span>${p.name.replace('Paquete ', '')}</span><a class="line" href="https://wa.me/${WA}?text=${encodeURIComponent('Hola Balmoral, quisiera cotizar el ' + p.name)}" target="_blank" rel="noopener">Cotizar</a></div><p>${p.text} Desde ${Q(p.price)}.</p></article>`).join('');
const gal = $('#gal');
if (gal) gal.innerHTML = [['jacuzzi-5', 'Jacuzzi'], ['pole-1', 'Pole Dance'], ['redonda-5', 'Cama Redonda'], ['techo-3', 'Techo Panorámico'], ['sillon-2', 'Sillón Tántrico'], ['mini-2', 'Mini Suites'], ['paquete-romantico', 'Paquete Romántico'], ['redonda-6', 'Cama Redonda']].map(p => `<a href="${IMG(p[0])}" data-lb="g"><img src="${IMG(p[0], 1)}" alt="${p[1]}" loading="lazy"></a>`).join('');
const rates = $('#rates');
if (rates) rates.innerHTML = TARIFAS.plans.map(p => `<div class="rate"><b><sup>Q</sup>${p.price}</b><h3 class="t3">${p.name}</h3><p>${p.desc}</p></div>`).join('');

/* habitaciones */
const g6 = $('#grid6');
if (g6) g6.innerHTML = ROOMS.map(r => `<a class="poster" href="habitacion.html?r=${r.slug}" style="--g:${GLOW[r.slug]}"><div class="poster__img"><img src="${IMG(r.cover, 1)}" alt="Habitación ${r.name}" loading="lazy"></div>
<div class="poster__cap"><h3>${r.name}</h3><span>desde Q300</span></div><p>${r.short}</p></a>`).join('');

/* ficha */
const rm = $('#room');
if (rm) {
  const r = ROOMS.find(x => x.slug === new URLSearchParams(location.search).get('r')) || ROOMS[0];
  document.title = `Habitación ${r.name} — Autohotel Balmoral`; document.body.style.setProperty('--g', GLOW[r.slug]);
  rm.innerHTML = `<section class="rh"><div class="rh__bg"><img src="${IMG(r.hero)}" alt="Habitación ${r.name}"></div>
<div class="wrap"><a class="small" href="habitaciones.html">← HABITACIONES</a><span class="small">${r.kicker.toUpperCase()}</span><h1 class="t1">${r.name}</h1></div></section>
<section class="sec" style="padding-bottom:160px"><div class="wrap rg"><div>
<h2 class="t2">${r.title}</h2><p class="lead" style="margin-top:26px">${r.long}</p>
<h3 class="t3" style="margin-top:60px">Tu habitación incluye</h3><ul class="am">${r.amenities.map(a => `<li>${ico(a[0])}${a[1]}</li>`).join('')}</ul>
<p class="fine">${TARIFAS.notice} ${TARIFAS.fee}</p></div>
<div class="ph2">${r.images.slice(0, r.images.length - r.images.length % 2).map((n, i) => `<a href="${IMG(n)}" data-lb="r"><img src="${IMG(n, 1)}" alt="Habitación ${r.name}, foto ${i + 1}" ${i > 1 ? 'loading="lazy"' : ''}></a>`).join('')}</div></div></section>`;
  $('#rbar').innerHTML = `<form><b>${r.name}</b>
<label>Plan<select name="plan">${TARIFAS.plans.map(p => `<option value="${p.id}">${p.name} · ${Q(p.price)}</option>`).join('')}</select></label>
<label>Fecha<input type="date" name="date" min="${todayPlus(1)}" value="${todayPlus(1)}" required></label>
<label>Hora<input type="time" name="time" min="06:00" max="23:00" value="20:00" step="1800"></label>
<button class="btn btn--fill" type="submit">Reservar ${ico('wa')}</button></form>`;
  const f = $('#rbar form'), tm = $('[name=time]', f), pl = $('[name=plan]', f);
  const sy = () => { const n = pl.value === 'noche'; tm.disabled = n; if (n) tm.value = '20:00'; tm.parentElement.style.opacity = n ? .4 : 1; }; pl.addEventListener('change', sy); sy();
  f.addEventListener('submit', e => { e.preventDefault(); const d = Object.fromEntries(new FormData(f)); d.room = r.name; d.time = tm.value; window.open(wa(d), '_blank', 'noopener'); });
  const rb = $('#rbar'), hh = $('.rh'); const t = () => rb.classList.toggle('on', scrollY > hh.offsetHeight * .6); t(); addEventListener('scroll', t, { passive: true });
}
/* contacto */
const cf = $('#cf');
if (cf) {
  $('[name=room]', cf).innerHTML = '<option value="">Sin preferencia</option>' + ROOMS.map(r => `<option>${r.name}</option>`).join('') + PACKAGES.map(p => `<option>${p.name}</option>`).join('');
  const msg = () => { const d = Object.fromEntries(new FormData(cf)); return `Hola Balmoral, soy ${d.name}.${d.room ? `\nMe interesa: ${d.room}.` : ''}\n${d.message}\n\nMi correo: ${d.email}`; };
  $('#sendWa').addEventListener('click', () => { if (cf.reportValidity()) window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg())}`, '_blank', 'noopener'); });
  cf.addEventListener('submit', e => { e.preventDefault(); location.href = `mailto:autohotelbalmoralguatemala@gmail.com?subject=${encodeURIComponent('Consulta desde el sitio web')}&body=${encodeURIComponent(msg())}`; $('.ok', cf).classList.add('on'); });
}
/* lightbox */
const lb = $('#lb'); let set = [], at = 0;
const show = n => { at = (n + set.length) % set.length; $('img', lb).src = set[at].href; };
document.addEventListener('click', e => { const a = e.target.closest('[data-lb]'); if (!a) return; e.preventDefault(); set = $$(`[data-lb="${a.dataset.lb}"]`); lb.hidden = false; document.body.classList.add('lock'); show(set.indexOf(a)); });
const cl = () => { lb.hidden = true; document.body.classList.remove('lock'); };
$('.x', lb).onclick = cl; $('.p', lb).onclick = () => show(at - 1); $('.n', lb).onclick = () => show(at + 1); lb.onclick = e => e.target === lb && cl();
addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') cl(); if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
})();
