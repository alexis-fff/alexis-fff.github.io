// Portada en movimiento: dos personajes inclinados a los lados, cambios tipo glitch y diamantes tallados que caen girando.
window.Escena = (() => {
  const cv = document.getElementById('escena'); if (!cv) return { usar() {} };
  const c = cv.getContext('2d'), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, azar = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, fotos = [], par = [0, 1], corte = [0, 0], t = 0, turno = 0, col = {}, gemas = [], chispas = [], antes = 0, ficha = 0, mx = 0;

  // Diamante tallado: mesa, corona y pabellon con 8 lados
  const V = [], C8 = i => i % 8, ang = i => i * Math.PI / 4 + .39;
  for (let i = 0; i < 8; i++) V.push([Math.cos(ang(i)) * .56, -.42, Math.sin(ang(i)) * .56]);
  for (let i = 0; i < 8; i++) V.push([Math.cos(ang(i)), -.08, Math.sin(ang(i))]); V.push([0, .95, 0]);
  const CARAS = [[0, 1, 2, 3, 4, 5, 6, 7]]; for (let i = 0; i < 8; i++) CARAS.push([i, C8(i + 1), 8 + C8(i + 1), 8 + i], [8 + i, 8 + C8(i + 1), 16]);
  const TONO = ['#052a6e', '#0a56c4', '#128df0', '#2fc3ff', '#7fe6ff', '#d6faff', '#ffffff'];
  function gema(g) {
    const a = Math.cos(g.a), b = Math.sin(g.a), d = Math.cos(g.b), e = Math.sin(g.b);
    const Q = V.map(([x, y, z]) => { const x1 = x * a + z * b, z1 = z * a - x * b; return [x1 * .94 - (y * d - z1 * e) * .34, (y * d - z1 * e) * .94 + x1 * .34, y * e + z1 * d]; });
    CARAS.forEach((f, k) => {
      const [p, q, r] = [Q[f[0]], Q[f[1]], Q[f[2]]]; let nx = (q[1] - p[1]) * (r[2] - p[2]) - (q[2] - p[2]) * (r[1] - p[1]), ny = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]), nz = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
      const m = f.reduce((s, i) => [s[0] + Q[i][0], s[1] + Q[i][1], s[2] + Q[i][2]], [0, 0, 0]), L = Math.hypot(nx, ny, nz) || 1, s = nx * m[0] + ny * m[1] + nz * m[2] < 0 ? -1 : 1; nx *= s / L; ny *= s / L; nz *= s / L;
      if (nz <= .02) return; const luz = Math.max(0, -.45 * nx - .7 * ny + .55 * nz), br = Math.abs(Math.sin(nx * 9 + ny * 7 + k * 1.7));
      c.fillStyle = c.strokeStyle = TONO[Math.min(6, Math.floor(luz * 3.4 + br * 3.4))]; c.lineWidth = .7; c.beginPath(); f.forEach((i, j) => c[j ? 'lineTo' : 'moveTo'](g.x + Q[i][0] * g.s, g.y + Q[i][1] * g.s)); c.closePath(); c.fill(); c.stroke();
    });
    if (g.s > 16 && Math.sin(g.a * 3) > .9) { c.fillStyle = '#fff'; const r = g.s * .9, x = g.x - g.s * .3, y = g.y - g.s * .4; c.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4, l = i % 2 ? r * .09 : r; c.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l); } c.fill(); }
  }
  // En computador los diamantes caen por los lados, para no tapar los botones
  const lugar = () => { if (W < 900) return azar(0, W); const m = W / 2 - 250; return Math.random() < .5 ? azar(0, m) : azar(W - m, W); };
  function medir() {
    const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!W) return; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); c.imageSmoothingQuality = 'high';
    gemas = Array.from({ length: Math.round(Math.max(13, Math.min(34, W / 44))) }, (_, i) => { const s = i % 5 ? azar(6, 17) : azar(20, Math.min(40, W / 16)); return { x: lugar(), y: azar(0, H), s, v: 1.2 + s * .16, a: azar(0, 6), b: azar(-.7, .7), w: azar(.07, .16) }; }).sort((a, b) => a.s - b.s);
    chispas = Array.from({ length: Math.round(W / 26) }, () => ({ x: lugar(), y: azar(0, H), v: azar(3, 11), l: azar(3, 16) })); pintar();
  }
  // Resplandor de color detras de cada personaje, hecho una sola vez
  function aura(im, color) {
    const z = 360 / Math.max(im.width, im.height), m = 40, k = document.createElement('canvas'), s = document.createElement('canvas'); s.width = im.width * z; s.height = im.height * z; k.width = s.width + 2 * m; k.height = s.height + 2 * m;
    let x = s.getContext('2d'); x.drawImage(im, 0, 0, s.width, s.height); x.globalCompositeOperation = 'source-in'; x.fillStyle = color; x.fillRect(0, 0, s.width, s.height);
    x = k.getContext('2d'); x.shadowColor = color; x.shadowBlur = 22; for (let i = 0; i < 2; i++) x.drawImage(s, m, m); return { k, mx: m / s.width, my: m / s.height };
  }
  function personaje(lado, dx) {
    const f = fotos[par[lado]]; if (!f || !f.ok) return; const im = f.img, ancho = im.width > im.height, movil = W < 900, sg = lado ? 1 : -1;
    let w, h, x, y, r;
    if (ancho) { w = movil ? W * .82 : Math.min(W * .47, H * .9); h = w * im.height / im.width; x = movil ? W * (.5 + sg * .2) : W * (.5 + sg * .335); y = H * (movil ? .36 : .42); r = sg * -.1; }
    else { h = H * (movil ? 1.32 : 1.22); w = h * im.width / im.height; if (w > W * (movil ? .72 : .5)) { w = W * (movil ? .72 : .5); h = w * im.height / im.width; } x = W * (.5 + sg * (movil ? .285 : .325)); y = H * (movil ? .06 : .07) + h / 2; r = sg * .15; }
    const q = quieto ? 0 : Math.floor(t / 4 + lado * 2) % 4; r += [0, .009, .014, .005][q] * sg; y += [0, 3, 5, 2][q]; x += dx - mx * 16 * (lado ? 1.3 : .8);
    c.save(); c.translate(x, y); c.rotate(r); if (ancho && lado === 0) c.scale(-1, 1);
    const a = f.aura; c.drawImage(a.k, -w / 2 - a.mx * w, -h / 2 - a.my * h, w * (1 + 2 * a.mx), h * (1 + 2 * a.my));
    c.drawImage(im, -w / 2, -h / 2, w, h); c.restore();
  }
  function lado(i) {
    if (!corte[i]) return personaje(i, 0); const x0 = i ? W / 2 : 0; let y = 0;
    while (y < H) { const a = azar(H * .02, H * .13); c.save(); c.beginPath(); c.rect(x0, y, W / 2, a); c.clip(); personaje(i, azar(-1, 1) * corte[i] * 13); c.restore(); y += a; }
    for (let k = 0; k < corte[i] * 2; k++) { c.fillStyle = k % 3 ? col.acento : col.fuerte; c.fillRect(x0 + azar(0, W * .4), azar(0, H), azar(20, W * .22), azar(2, 9)); }
  }
  function pintar() {
    if (!W || !col.acento) return; c.clearRect(0, 0, W, H); const mitad = gemas.length >> 1;
    gemas.slice(0, mitad).forEach(gema); lado(0); lado(1); c.fillStyle = col.fuerte; chispas.forEach(k => c.fillRect(k.x, k.y, 2, k.l)); gemas.slice(mitad).forEach(gema);
    // el pie de los personajes se funde con el fondo
    c.save(); c.globalCompositeOperation = 'destination-out'; const g = c.createLinearGradient(0, H * .72, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); c.fillStyle = g; c.fillRect(0, H * .72, W, H * .28); c.restore();
  }
  function cambiar(i) { const n = fotos.length; for (let k = 1; k <= n; k++) { const j = (Math.max(...par) + k) % n; if (fotos[j].ok && !par.includes(j)) { par[i] = j; break; } } corte[i] = 7; }
  function paso(ahora) {
    requestAnimationFrame(paso); if (ahora - antes < 60 || scrollY > H) return; antes = ahora; t++;
    gemas.forEach(g => { g.y += g.v; g.a += g.w; if (g.y > H + g.s * 1.2) { g.y = -g.s * 1.2; g.x = lugar(); } }); chispas.forEach(k => { k.y -= k.v; if (k.y < -20) { k.y = H; k.x = lugar(); } });
    corte = corte.map(v => Math.max(0, v - 1)); const m = t % 75; if (m === 0) { cambiar(turno); turno = 1 - turno; const n = document.getElementById('canal'); n.classList.remove('raro'); void n.offsetWidth; n.classList.add('raro'); } if (m === 40) corte[turno] = 2; pintar();
  }
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mx = e.clientX / innerWidth * 2 - 1; });
  new ResizeObserver(medir).observe(cv); if (!quieto) requestAnimationFrame(paso);
  return { usar(lista, colores) {
    const yo = ++ficha; col = colores; par = [0, 1];
    fotos = lista.map(src => { const f = { img: new Image(), ok: false }; f.img.onload = () => { if (yo !== ficha) return; f.aura = aura(f.img, col.acento); f.ok = true; if (fotos.indexOf(f) < 2) corte[fotos.indexOf(f)] = quieto ? 0 : 8; pintar(); }; f.img.src = src; return f; }); pintar();
  } };
})();
