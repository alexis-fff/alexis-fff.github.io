// Lee EDITAR-AQUI.js y arma la pagina. Normalmente no hay que tocar este archivo.
{
const $ = i => document.getElementById(i), LOCAL = location.protocol === 'file:' || location.hostname === 'localhost';
const txt = (i, v) => { const e = $(i); if (e) e.textContent = v || ''; };
const nodo = (n, clase, texto) => { const e = document.createElement(n); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; };
let P, reloj, aviso;

const PERFIL = { youtube: 'https://www.youtube.com/@', tiktok: 'https://www.tiktok.com/@', instagram: 'https://www.instagram.com/', facebook: 'https://www.facebook.com/', twitch: 'https://www.twitch.tv/', kick: 'https://kick.com/', x: 'https://x.com/', telegram: 'https://t.me/' };
function limpio(l, red) { // acepta links sin https://, @usuario y numeros de WhatsApp de Colombia
  l = String(l || '').trim(); if (!l || /PEGUE/i.test(l)) return '';
  if (/^@[\w.-]+$/.test(l)) return PERFIL[red] ? PERFIL[red] + l.slice(1) : '';
  if (/^\+?[\d\s-]{10,16}$/.test(l)) { l = l.replace(/\D/g, ''); return 'https://wa.me/' + (l.length === 10 ? '57' + l : l); }
  if (!/^[a-z][a-z\d+.-]*:/i.test(l)) l = 'https://' + l;
  try { const u = new URL(l); return /^https?:$/.test(u.protocol) ? u.href : ''; } catch { return ''; }
}
function icono(n) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 24 24'); p.setAttribute('d', ICONOS[n] || ICONOS.enlace); s.append(p); return s; }
function decir(m) { const e = $('mensaje'); e.textContent = m; e.classList.add('ver'); clearTimeout(aviso); aviso = setTimeout(() => e.classList.remove('ver'), 3200); }
function sobre(hex) { const n = parseInt(String(hex).slice(1), 16), l = v => { v /= 255; return v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * l(n >> 16) + .7152 * l(n >> 8 & 255) + .0722 * l(n & 255) > .3 ? '#080203' : '#ffffff'; }
const direccion = () => limpio(P.direccion) || (LOCAL ? '' : location.href.split(/[?#]/)[0]);

function pintarReloj() {
  const s = P.sorteo, r = $('s-reloj'); r.textContent = '';
  const m = /^(\d{4}-\d\d-\d\d)[ T](\d\d:\d\d)$/.exec(String(s.cierra || '').trim()), f = m ? new Date(m[1] + 'T' + m[2] + ':00-05:00') - Date.now() : NaN;
  $('s-link').hidden = !limpio(s.link) || f <= 0;
  if (isNaN(f)) return r.append(nodo('p', '', 'La fecha se anuncia en mis redes')); if (f <= 0) return r.append(nodo('p', '', 'Sorteo cerrado'));
  const x = Math.floor(f / 1000); [[Math.floor(x / 86400), 'días'], [Math.floor(x / 3600) % 24, 'horas'], [Math.floor(x / 60) % 60, 'min'], [x % 60, 'seg']].forEach(([n, e]) => { const d = nodo('div'); d.append(nodo('b', '', String(n).padStart(2, '0')), e); r.append(d); });
}
function pintarQR() {
  const b = P.botones.find(b => b.activo && limpio(b.link, b.icono)), propia = direccion(), d = propia || (b ? limpio(b.link, b.icono) : ''), k = $('qr');
  $('qr-nota').hidden = !!propia || !b; if (b) $('qr-nota').textContent = 'Por ahora lleva a ' + b.nombre + '. Al publicar la página, llevará a ella.'; k.hidden = $('bajar').hidden = !d; $('qr-falta').hidden = !!d; if (!d) return;
  const q = qrcode(0, 'M'); q.addData(d); q.make(); const n = q.getModuleCount(), z = 16; k.width = k.height = (n + 8) * z; const c = k.getContext('2d');
  c.fillStyle = '#fff'; c.fillRect(0, 0, k.width, k.height); c.fillStyle = '#080203'; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) c.fillRect((x + 4) * z, (y + 4) * z, z, z);
}
function pie() {
  const f = $('pie'); f.textContent = ''; const n = nodo('nav'); n.setAttribute('aria-label', 'Información legal');
  [['privacidad.html', 'Privacidad'], ['terminos.html', 'Términos de uso'], ['reglas-sorteo.html', 'Reglas del sorteo']].forEach(([h, t]) => { const a = nodo('a', '', t); a.href = h; n.append(a); }); f.append(n);
  f.append(nodo('p', '', 'Página de fans hecha por ' + P.canal + '. No está afiliada, patrocinada ni aprobada por Garena. Free Fire, sus personajes e imágenes pertenecen a sus dueños.')); if (P.correo) f.append(nodo('p', '', 'Contacto: ' + P.correo));
}
function armar(datos) {
  P = datos; const C = P.colores, R = document.documentElement.style;
  R.setProperty('--fondo', C.fondo); R.setProperty('--sobre', sobre(C.fondo)); R.setProperty('--fuerte', C.fuerte); R.setProperty('--sobre-fuerte', sobre(C.fuerte)); R.setProperty('--acento', C.acento); R.setProperty('--sobre-acento', sobre(C.acento)); if (window.Humo) Humo.color(C); pie();
  document.querySelectorAll('[data-dato]').forEach(e => { e.textContent = { canal: P.canal, responsable: P.responsable || 'el administrador del canal ' + P.canal, contacto: P.correo ? 'al correo ' + P.correo : 'por mensaje directo en cualquiera de las redes del canal' }[e.dataset.dato]; });
  if (!$('botones')) return;
  document.title = P.canal + ' | Redes y sorteos de diamantes'; txt('canal', P.canal); txt('frase', P.frase);
  $('canal').style.fontSize = P.canal.length > 10 ? `calc(${10 / P.canal.length} * min(14.4vw, 66px))` : '';
  const lg = $('logo'); lg.hidden = !P.logo; if (P.logo) lg.src = 'imagenes/' + P.logo; lg.alt = 'Logo de ' + P.canal;
  const B = $('botones'); B.textContent = '';
  P.botones.filter(b => b.activo).forEach(b => {
    const l = limpio(b.link, b.icono); if (!l && !LOCAL) return; // publicado: sin link no se muestra
    const a = nodo(l ? 'a' : 'button', 'boton' + (l ? '' : ' falta')), i = nodo('i'), s = nodo('span', '', b.nombre); i.append(icono(b.icono)); s.append(nodo('small', '', l ? b.detalle : 'Sin link todavía')); a.append(i, s);
    if (l) { a.href = l; a.target = '_blank'; a.rel = 'noopener noreferrer'; } else { a.type = 'button'; a.onclick = () => decir('Falta el link de ' + b.nombre + '. Se pone en EDITOR.html'); } B.append(a);
  });
  const T = $('cinta'); T.textContent = ''; const frases = P.cinta.filter(Boolean); if (frases.length) for (let k = 0; k < 2 * Math.ceil(10 / frases.length); k++) frases.forEach(f => { const s = nodo('span', '', f); s.append(icono('sorteo')); T.append(s); });
  document.querySelector('.cinta').hidden = !frases.length;
  const S = P.sorteo; $('sorteo').hidden = !S.activo; clearInterval(reloj);
  if (S.activo) { txt('s-titulo', S.titulo); txt('s-premio', S.premio); txt('s-aut', S.autorizacion && 'Autorización Coljuegos: ' + S.autorizacion); $('s-foto').src = 'imagenes/' + S.foto; $('s-link').href = limpio(S.link) || '#'; const o = $('s-pasos'); o.textContent = ''; S.pasos.filter(Boolean).forEach(p => o.append(nodo('li', '', p))); pintarReloj(); reloj = setInterval(pintarReloj, 1000); }
  const G = $('crew'); G.textContent = ''; P.personajes.forEach((p, i) => { const f = nodo('figure'), m = nodo('img'); m.src = 'imagenes/' + p.foto; m.alt = p.nombre; m.onload = () => m.classList.toggle('ancha', m.naturalWidth > m.naturalHeight); f.style.setProperty('--g', [-9, 8, -6, 10][i % 4] + 'deg'); f.append(m, nodo('figcaption', '', p.nombre)); G.append(f); }); document.querySelector('.crew').hidden = !P.personajes.length;
  // Avisos del sorteo: salen solo si el sorteo esta activo.
  document.querySelectorAll('[data-sorteo]').forEach(e => { e.hidden = !S.activo; }); txt('crew-titulo', S.activo ? 'Sorteo de diamantes' : 'El parche');
  document.querySelectorAll('.letrero i').forEach(i => i.replaceChildren(icono('sorteo')));
  const W = P.botones.find(b => b.activo && b.icono === 'whatsapp' && limpio(b.link, b.icono)); if (W) $('crew-grupo').href = limpio(W.link, W.icono); else $('crew-grupo').hidden = true;
  pintarQR(); Escena.usar(P.personajes.map(p => 'imagenes/' + p.foto), C);
}
if ($('compartir')) {
  $('compartir').onclick = async () => {
    const url = direccion(); if (!url) return decir('Primero publique la página. Los pasos están en LEEME.txt');
    try { if (navigator.share) await navigator.share({ title: P.canal, text: P.frase, url }); else { await navigator.clipboard.writeText(url); decir('Link copiado'); } } catch (e) { if (e.name !== 'AbortError') decir(url); }
  };
  $('bajar').onclick = () => $('qr').toBlob(b => { const a = nodo('a'); a.href = URL.createObjectURL(b); a.download = 'QR-' + P.canal + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); });
}
if (window.PAGINA) armar(window.PAGINA);
else document.body.innerHTML = '<p style="padding:40px;font-size:22px">EDITAR-AQUI.js tiene un error, casi siempre una coma o una comilla borrada. Abra EDITOR.html y guarde de nuevo.</p>';
if (LOCAL && parent !== self) { addEventListener('message', e => { if (e.source === parent && e.data && e.data.pagina) armar(e.data.pagina); }); parent.postMessage('lista', '*'); }
}
