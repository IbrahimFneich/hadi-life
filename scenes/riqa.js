(() => {
// عشر رقاع (al-Kafi 1:324 h2; al-Husayn b. Muhammad ← al-Khayrani ← his father). Three places, dissolving into each other:
//   0–.34    (a) night at al-Jawad's door. The doorkeeper sits on the bench; Ahmad b. Muhammad b. 'Isa comes with a lantern
//            (.015–.07) and sits; the messenger comes out (.09–.125); Ahmad gets up and goes round to the corner of the house
//            (.112–.17); the words (.195–.31) while the dawn begins; the messenger goes in (.31–.335)
//   .345–.48 (b1) morning, the ten notes from above: written one by one (.358–.421), folded (.427–.452), sealed (.444–.468)
//   .5–.59   (b2) ten men in a file take one each (.5–.572) and stand behind, all ten holding theirs
//   .61–1    (c) night, Muhammad b. al-Faraj's house: the doorkeeper comes (.62–.66); the notes come out (.668–.69), rise
//            (.685–.72) and unfold (.712–.747), the same words in each; they go down to their men (.772–.8); he stands and
//            calls Ahmad (.788–.812), who turns away (.814–.83); the mubahala (.84–.855); «قد سمعت ذلك» (.872–.9); the
//            light passes over them all (.895–.935). Reduced motion (data-rest .76): the ten notes unfolded over the gathering.
// Neither al-Jawad nor al-Hadi is drawn: a lit door and a lit lattice only. Everyone is faceless.
// Invented (art): the house, door, bench, lamps and lattice; the notes' shape, folds and seals; the file of ten and their
// look; the room, its night, the men in it beyond the ten; the notes rising; the light at the end.
const F = S.khan.F, { mixc, rgb, glow } = F;
const MSG = 'إنّي ماضٍ والأمر صائرٌ إلى ابني عليّ، وله عليكم بعدي ما كان لي عليكم بعد أبي';
const KEEP = { c: [62, 78, 84], tc: '#e2d8c0' }, AHMAD = { c: [98, 58, 44], tc: '#86aabd' }, MESS = { c: [66, 74, 56], tc: '#bd9860' };
const CLOTH = [[84, 70, 58], [58, 72, 82], [98, 84, 64], [80, 58, 54], [70, 78, 66], [92, 72, 80]], TC = ['#d8ceb8', '#bda988', '#a08c6e', '#e4decf'];
const show = (p, a, b, c = 9, d = 10) => seg(p, a, b) * (1 - seg(p, c, d));
const face = (v) => (Math.abs(v) < .45 ? (v < 0 ? -.45 : .45) : v); // a turn narrows him, never to a line

// ----- painting helpers for the cached sets -----
const parch = (g, x, y, hw, h) => { g.beginPath(); g.moveTo(x - hw, y); g.lineTo(x - hw, y - h + hw * 1.1); g.quadraticCurveTo(x - hw * .92, y - h + hw * .3, x, y - h); g.quadraticCurveTo(x + hw * .92, y - h + hw * .3, x + hw, y - h + hw * 1.1); g.lineTo(x + hw, y); g.closePath(); };
function brick(g, x0, y0, x1, y1, bh, R, c, v = 14) {
  g.fillStyle = rgb(mixc(c, [30, 22, 18], .3)); g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
  for (let y = y0, r = 0; y < y1; y += bh, r++) for (let x = x0 - (r % 2) * bh * 1.3; x < x1; x += bh * 2.6) { const k = (R() - .5) * v * 2; g.fillStyle = rgb(c.map((q) => Math.max(0, Math.round(q + k)))); g.fillRect(x, y, bh * 2.6 - 1, bh - 1); }
  g.restore();
}
function rad(g, x, y, r, stops, W, H) { const q = g.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([k, c]) => q.addColorStop(k, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); }
const lin = (g, y0, y1, a, b) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
function lattice(g, x, y, w, h, n) { // a turned-wood screen: light through small lozenges
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = '#2a1a10'; const s = w / n; g.lineWidth = s * .3;
  g.beginPath(); for (let i = -n * 2; i < n * 3; i++) { g.moveTo(x + i * s, y); g.lineTo(x + i * s + h, y + h); g.moveTo(x + i * s, y); g.lineTo(x + i * s - h, y + h); } g.stroke(); g.restore();
}
function lampShape(g, x, y, r, top) {
  g.strokeStyle = '#8a6a3c'; g.lineWidth = Math.max(1, r * .08); g.beginPath(); g.moveTo(x, top); g.lineTo(x, y - r * 1.5); g.moveTo(x - r * .6, y - r * .5); g.lineTo(x, y - r * 1.5); g.lineTo(x + r * .6, y - r * .5); g.stroke();
  g.fillStyle = '#ffdc9a'; g.beginPath(); g.moveTo(x - r * .62, y - r * .6); g.quadraticCurveTo(x - r * .3, y - r * .3, x - r * .6, y + r * .1); g.quadraticCurveTo(x, y + r * 1.1, x + r * .6, y + r * .1); g.quadraticCurveTo(x + r * .3, y - r * .3, x + r * .62, y - r * .6); g.closePath(); g.fill();
  g.strokeStyle = '#9a7238'; g.stroke();
}

// ----- the notes -----
let SH = {};
function sheet(w, d) { // paper and ink apart, so the words can be written in
  const key = `${Math.round(w)}|${d}|${window.EN?.on ? 1 : 0}`; if (SH[key]) return SH[key];
  if (Object.keys(SH).length > 5) SH = {};
  const h = w * 1.32, mk = () => { const c = document.createElement('canvas'); c.width = Math.ceil(w * d); c.height = Math.ceil(h * d); const q = c.getContext('2d'); q.scale(d, d); return [c, q]; };
  const [paper, a] = mk(), [ink, b] = mk(), R = rng(10);
  a.fillStyle = lin(a, 0, h, '#f3e8cb', '#e0cfa4'); a.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { a.fillStyle = `rgba(140,104,52,${.05 + R() * .08})`; a.fillRect(R() * w, R() * h, w * (.01 + R() * .05), .7); }
  a.strokeStyle = 'rgba(120,88,44,.45)'; a.lineWidth = 1; a.strokeRect(.5, .5, w - 1, h - 1);
  b.fillStyle = '#2c1a10'; b.textAlign = 'center'; b.textBaseline = 'middle'; b.direction = enDir();
  const words = enTr(MSG).split(' '); let fs = w * .15, lines;
  for (; ; fs *= .94) { // the largest size at which it all fits
    b.font = `${fs}px ${FONT.naskh}`; lines = ['']; for (const x of words) { const n = lines[lines.length - 1], s = n ? n + ' ' + x : x; if (n && b.measureText(s).width > w * .84) lines.push(x); else lines[lines.length - 1] = s; }
    if (lines.length * fs * 1.5 < h * .88 || fs < 3) break;
  }
  const lh = fs * 1.5, y0 = (h - lines.length * lh) / 2; lines.forEach((s, i) => b.fillText(s, w / 2, y0 + (i + .5) * lh));
  return (SH[key] = { paper, ink, w, h, lh, y0, n: lines.length });
}
const clay = (g, r) => { g.fillStyle = '#7e2a1c'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.fillStyle = '#b8432c'; g.beginPath(); g.arc(-r * .06, -r * .08, r * .84, 0, TAU); g.fill(); g.strokeStyle = 'rgba(80,20,12,.8)'; g.lineWidth = Math.max(.6, r * .12); g.beginPath(); g.arc(0, 0, r * .5, 0, TAU); g.moveTo(-r * .3, 0); g.lineTo(r * .3, 0); g.stroke(); };
// a note about (x, y): s its scale, flat 1..0 (its upper and lower thirds fold over the middle), write 0..1, seal 0..1.
// Returns the pen's place while it is being written.
function note(g, sh, x, y, s, { flat = 1, write = 1, seal = 0, a = 1, rot = 0 } = {}) {
  if (a <= 0) return null; const { w, h, lh, y0, n } = sh, th = h / 3, kx = sh.paper.width / w; let pen = null;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const oh = flat > .5 ? th * (1 + 2 * Math.abs(Math.cos((1 - flat) * Math.PI))) : th;
  g.fillStyle = 'rgba(10,8,14,.32)'; g.fillRect(-w / 2 + w * .025, -oh / 2 + w * .035, w, oh);
  if (write < 1) {
    g.drawImage(sh.paper, -w / 2, -h / 2, w, h); const L = write * n, i = Math.floor(L), f = L - i, ltr = window.EN?.on;
    g.save(); g.beginPath(); if (i) g.rect(-w / 2, -h / 2, w, y0 + i * lh); g.rect(ltr ? -w / 2 : w / 2 - w * f, -h / 2 + y0 + i * lh, w * f, lh); g.clip(); g.drawImage(sh.ink, -w / 2, -h / 2, w, h); g.restore();
    pen = [x + (ltr ? -w / 2 + w * f : w / 2 - w * f) * s, y + (-h / 2 + y0 + (i + .6) * lh) * s];
  } else {
    const part = (k, dy, dh) => { for (const im of [sh.paper, sh.ink]) g.drawImage(im, 0, k * th * kx, w * kx, th * kx, -w / 2, dy, w, dh); };
    part(1, -th / 2, th);
    for (const [k, c] of [[2, Math.cos(c01((1 - flat) * 1.6) * Math.PI)], [0, Math.cos(c01((1 - flat) * 1.6 - .6) * Math.PI)]]) {
      const hh = th * Math.abs(c), dy = k ? (c > 0 ? th / 2 : th / 2 - hh) : (c > 0 ? -th / 2 - hh : -th / 2); if (hh < .3) continue;
      if (c > 0) part(k, dy, hh); else { g.fillStyle = k ? '#d6c69c' : '#e6d8b2'; g.fillRect(-w / 2, dy, w, hh); g.strokeStyle = 'rgba(120,88,44,.5)'; g.lineWidth = Math.max(.6, w * .008); g.strokeRect(-w / 2, dy, w, hh); }
      if (flat < 1) { g.fillStyle = `rgba(60,40,20,${(.3 * (1 - Math.abs(c))).toFixed(3)})`; g.fillRect(-w / 2, dy, w, hh); }
    }
  }
  if (seal > 0) { g.globalAlpha *= Math.min(1, seal * 2); g.scale(1.5 - .5 * seal, 1.5 - .5 * seal); clay(g, w * .1); }
  g.restore(); return pen;
}

// ----- the men -----
const shade = (g, x, y, h, a = .34) => { g.fillStyle = `rgba(6,8,16,${a})`; g.beginPath(); g.ellipse(x, y, h * .24, h * .045, 0, 0, TAU); g.fill(); };
// up 0 seated .. 1 standing (both faceless kits: shukr's seated man, khan's standing one); lit 0..1 the light on his edge
function guy(g, G, m, x, y, h, up, dir, o, lit, dim) {
  const c = mixc(m.c, [12, 16, 26], dim), edge = rgb(mixc(c, [255, 206, 140], .25 + .5 * lit));
  shade(g, x, y, h);
  if (up < .5) {
    g.save(); g.strokeStyle = 'rgba(8,8,14,.4)'; g.lineWidth = .014;
    S.shukr.F.sit(g, { x, y, h: h * (1 + up * .16), flip: dir < 0 ? -1 : 1, tc: m.tc, col: rgb(c), edge, head: rgb(mixc(c, [14, 16, 22], .6)) }, G.d, G.oy); g.restore(); return null;
  }
  return F.manM(g, x, y, h * (.7 + .3 * seg(up, .5, 1)), face(dir), { rx: .012, ...o, tc: m.tc }, rgb(c), edge);
}

// ================= (a) the door at night =================
const ga = (G) => { const { cx, hw, gy, fh } = G; return { dx: cx + hw * .46, x0: cx - hw * .56, top: gy - fh * 2.45, by: gy - fh * .12, ly: gy - fh * 1.52, bench: gy - fh * .2 }; };
function paintA(g, G) {
  const { W, H, gy, fh } = G, { dx, x0, top, by, ly, bench } = ga(G), R = rng(220);
  g.fillStyle = '#26303f'; for (let x = -20; x < x0 + 40;) { const w = fh * (.4 + R() * .5), h = fh * (1 + R() * .7); g.fillRect(x, by - h, w, h); x += w; } // the town
  F.tree(g, x0 - fh * .62, by, fh * 2.5, 'palm', R, 1, 0);
  brick(g, -4, by - fh * .92, x0 + 4, by, fh * .06, R, [120, 92, 68]); g.fillStyle = '#8f7050'; g.fillRect(-4, by - fh * .96, x0 + 8, fh * .05); // the garden wall
  brick(g, x0, top, W + 10, by, fh * .062, R, [168, 128, 90]);
  g.fillStyle = '#b48a5e'; g.fillRect(x0 - fh * .04, top, W, fh * .09); for (let x = x0; x < W + 20; x += fh * .3) g.fillRect(x, top - fh * .15, fh * .18, fh * .16); // coping, merlons
  g.strokeStyle = 'rgba(66,42,26,.65)'; g.lineWidth = fh * .018; const zy = top + fh * .26, zs = fh * .15; // a band of lozenges in the brick
  g.beginPath(); for (let x = x0; x < W + zs; x += zs) { g.moveTo(x, zy); g.lineTo(x + zs / 2, zy - zs / 2); g.lineTo(x + zs, zy); g.lineTo(x + zs / 2, zy + zs / 2); g.closePath(); } g.stroke();
  g.fillStyle = lin(g, top, by, '#a67c54', '#8b6442'); g.fillRect(x0 - fh * .06, top, fh * .2, by - top); g.fillStyle = 'rgba(30,18,12,.45)'; g.fillRect(x0 + fh * .14, top + fh * .09, fh * .05, by - top); // the corner pier
  g.fillStyle = '#7b5738'; g.fillRect(dx - fh * .52, by - fh * 1.66, fh * 1.04, fh * 1.66); g.strokeStyle = '#c69a68'; g.lineWidth = fh * .025; g.strokeRect(dx - fh * .48, by - fh * 1.62, fh * .96, fh * 1.62); // the door's frame
  // the ground, and the bench by the door
  g.fillStyle = lin(g, by, H, '#8d7050', '#54412f'); g.fillRect(0, by, W, H - by + 4);
  for (let i = 0; i < 240; i++) { const v = R(); g.fillStyle = `rgba(${R() > .5 ? '205,170,122' : '40,28,20'},.16)`; g.beginPath(); g.ellipse(R() * W, by + v * v * (H - by), fh * (.03 + v * .1), fh * .012, 0, 0, TAU); g.fill(); }
  const b0 = dx - fh * 1.86, b1 = dx - fh * .56; g.fillStyle = '#6e4f33'; g.fillRect(b0, bench, b1 - b0, gy - bench - fh * .02); g.fillStyle = '#c09566'; g.fillRect(b0 - fh * .02, bench - fh * .1, b1 - b0 + fh * .04, fh * .12);
  g.fillStyle = '#7a3a34'; g.fillRect(b0 + fh * .1, bench - fh * .09, b1 - b0 - fh * .2, fh * .07);
  // the night over all of it, thinner round the lamp
  g.globalCompositeOperation = 'source-atop'; rad(g, dx - fh * .1, ly + fh * .35, fh * (G.wide ? 3.3 : 2.7), [[0, 'rgba(8,10,20,.08)'], [.3, 'rgba(8,11,22,.42)'], [.7, 'rgba(7,11,22,.76)'], [1, 'rgba(6,10,20,.88)']], W, H); g.globalCompositeOperation = 'source-over';
  // the lit doorway: a passage, a step, a curtain at its end
  parch(g, dx, by, fh * .36, fh * 1.42); g.save(); g.clip(); g.fillStyle = lin(g, by - fh * 1.4, by, '#8d5c2e', '#e2a85c'); g.fillRect(dx - fh, by - fh * 2, fh * 2, fh * 2);
  parch(g, dx + fh * .05, by - fh * .1, fh * .19, fh * .98); g.fillStyle = '#f7cf88'; g.fill(); g.strokeStyle = 'rgba(140,82,36,.55)'; g.lineWidth = fh * .014; g.beginPath(); for (let i = -3; i < 4; i++) { g.moveTo(dx + fh * (.05 + i * .05), by - fh * .1); g.lineTo(dx + fh * (.05 + i * .035), by - fh); } g.stroke();
  g.fillStyle = '#a87440'; g.fillRect(dx - fh, by - fh * .1, fh * 2, fh * .1); g.restore();
  g.fillStyle = '#3b2414'; g.beginPath(); g.moveTo(dx + fh * .36, by); g.lineTo(dx + fh * .36, by - fh * 1.04); g.lineTo(dx + fh * .22, by - fh * 1.0); g.lineTo(dx + fh * .22, by + fh * .06); g.closePath(); g.fill(); // its leaf, swung in
  // the lattice over the bench: light and nothing else
  const wx = dx - fh * 1.45, wy = top + fh * .46, ww = fh * .5, wh = fh * .36; g.fillStyle = '#4a2f1c'; g.fillRect(wx - fh * .05, wy - fh * .05, ww + fh * .1, wh + fh * .1); g.fillStyle = lin(g, wy, wy + wh, '#e0a458', '#ffd896'); g.fillRect(wx, wy, ww, wh); lattice(g, wx, wy, ww, wh, 8);
}
const R0 = rng(324), STARS = Array.from({ length: 120 }, () => [R0(), R0(), .6 + R0() * 1.2, .3 + R0() * .6, R0() * TAU]);
function setA(g, G, p, T, lay) {
  const { W, H, gy, fh, fq, say } = G, { dx, x0, top, by, ly, bench } = ga(G), dawn = smooth(seg(p, .06, .34));
  const q = g.createLinearGradient(0, 0, 0, by); q.addColorStop(0, rgb(mixc([5, 9, 20], [16, 28, 54], dawn))); q.addColorStop(.55, rgb(mixc([12, 22, 42], [46, 66, 98], dawn))); q.addColorStop(1, rgb(mixc([26, 40, 64], [186, 140, 116], dawn)));
  g.fillStyle = q; g.fillRect(0, 0, W, H);
  for (const [x, y, r, a, f] of STARS) { g.fillStyle = `rgba(226,234,244,${(a * (1 - dawn * .8) * (.75 + .25 * Math.sin(T * 1.3 + f))).toFixed(3)})`; g.fillRect(x * W, y * by * .8, r, r); }
  g.drawImage(lay, 0, 0, W, H);
  const fl = .93 + .05 * Math.sin(T * 9) * Math.sin(T * 5.3); g.globalCompositeOperation = 'lighter';
  glow(g, dx, by - fh * .5, fh * 1.5, '255,176,96', .3 * fl); glow(g, dx - fh * 1.2, top + fh * .64, fh * .7, '255,190,110', .26); g.save(); g.translate(dx - fh * .15, gy + fh * .1); g.scale(1, .22); glow(g, 0, 0, fh * 1.7, '255,180,100', .42 * fl); g.restore();
  g.globalCompositeOperation = 'source-over';
  const lx = dx - fh * .68; lampShape(g, lx, ly, fh * .085, ly - fh * .2); g.fillStyle = '#8a6a3c'; g.fillRect(lx - 1, ly - fh * .22, fh * .2, fh * .02);
  g.globalCompositeOperation = 'lighter'; glow(g, lx, ly, fh * .75, '255,190,110', .7 * fl); g.globalCompositeOperation = 'source-over';
  // Ahmad: in from the dark, a seat on the bench, then round to the corner
  const come = smooth(seg(p, .015, .07)), sat = show(p, .068, .082, .112, .124), go = smooth(seg(p, .122, .162)), sx = dx - fh * 1.5, cor = x0 - fh * .2;
  const ax = p < .12 ? mix(-fh * .4, sx, come) : mix(sx, cor, go), aw = (come > 0 && come < 1) || (go > 0 && go < 1), ay = mix(gy + fh * .02, bench - fh * .08, sat), back = seg(p, .162, .172);
  const hand = guy(g, G, AHMAD, ax, ay, fh, 1 - sat, go > 0 ? mix(-1, 1, back) : 1, { pose: aw ? 1 : 0, ph: p * 460, lamp: come < 1, bow: .1 * back }, go > .5 ? .25 : .6, go > .5 ? .5 : .35);
  if (hand && come < 1) { g.fillStyle = '#ffd890'; g.fillRect(hand[0] - fh * .025, hand[1] + fh * .02, fh * .05, fh * .08); g.globalCompositeOperation = 'lighter'; glow(g, hand[0], hand[1] + fh * .06, fh * .6, '255,186,104', .75 * fl); g.globalCompositeOperation = 'source-over'; }
  // the messenger, from the door and back into it
  const out = smooth(seg(p, .09, .125)) - smooth(seg(p, .31, .335)), mW = out > .01 && out < .99;
  if (out > 0) { g.save(); g.globalAlpha *= Math.min(1, out * 14); guy(g, G, MESS, mix(dx + fh * .06, dx - fh * .2, out), mix(by, gy + fh * .02, out), fh, 1, p > .31 ? 1 : -1, { pose: mW ? 1 : 0, ph: p * 420, lamp: p > .185 && p < .31, up: .1, bow: .06 * show(p, .18, .2, .3, .31) }, 1, .3); g.restore(); }
  // the doorkeeper gets up for the messenger and sits again
  const ku = smooth(seg(p, .1, .118)) - smooth(seg(p, .325, .34));
  guy(g, G, KEEP, mix(dx - fh * .95, dx - fh * .82, ku), mix(bench - fh * .08, gy + fh * .02, ku), fh, ku, 1, { bow: .1 * show(p, .19, .21, .3, .32) }, .8, .3);
  const y1 = gy - fh * 1.13;
  say('أحمد بن محمّد بن عيسى الأشعريّ', ax, y1, fq * .82, show(p, .04, .05, .085, .1), 1);
  say('ووقف أحمد حيث يسمع', cor, y1, fq * .9, show(p, .145, .155, .18, .19), 1);
  say('إنّي ماضٍ والأمر صائرٌ إلى ابني عليّ', dx - fh * .5, gy - fh * 1.22, fq, show(p, .195, .21, .245, .255));
  say('وله عليكم بعدي ما كان لي عليكم بعد أبي', dx - fh * .5, gy - fh * 1.22, fq, show(p, .258, .27, .3, .312));
}

// ================= (b1) the ten notes from above =================
function paintMat(g, G) {
  const { W, H } = G, R = rng(10), s = Math.max(7, G.fh * .05); g.fillStyle = '#7c6238'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += s * .42) for (let x = -R() * s * 20; x < W;) { const l = s * (14 + R() * 26), k = R() * 34; g.fillStyle = rgb([132 + k, 106 + k, 64 + k * .7].map(Math.round)); g.fillRect(x, y, l, s * .42 - .8); x += l + 1; } // reeds
  for (let x = s; x < W; x += s * 5) { g.fillStyle = 'rgba(52,34,18,.5)'; g.fillRect(x, 0, s * .22, H); g.fillStyle = 'rgba(214,180,120,.35)'; for (let y = 0; y < H; y += s * .84) g.fillRect(x - s * .1, y, s * .42, s * .3); } // the threads that bind them
  rad(g, G.cx, H * .45, Math.max(W, H) * .8, [[0, 'rgba(20,14,16,.12)'], [1, 'rgba(14,12,20,.72)']], W, H);
}
function setB1(g, G, p, T, lay) {
  const { W, H, cx, hw, wide, d } = G; g.drawImage(lay, 0, 0, W, H);
  // the morning through a lattice, moving with the hour
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(cx + hw * mix(-.5, .1, seg(p, .345, .48)), H * (wide ? .42 : .66)); g.transform(1, .12, -.45, 1, 0, 0); const u = hw * .3; g.fillStyle = 'rgba(255,206,136,.17)';
  for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) { g.beginPath(); g.moveTo(i * u, j * u - u * .42); g.lineTo(i * u + u * .42, j * u); g.lineTo(i * u, j * u + u * .42); g.lineTo(i * u - u * .42, j * u); g.closePath(); g.fill(); } g.restore();
  const pw = hw * (wide ? 1.84 : 1.9) / 5, w = Math.min(pw * .87, H * (wide ? .2 : .095)), sh = sheet(w, d), y0 = H * (wide ? .27 : .565), dy = sh.h * 1.13; let pen = null;
  for (let i = 0; i < 10; i++) { // right to left, as one writes
    const x = cx + (2 - i % 5) * pw, y = y0 + (i / 5 | 0) * dy, a = .358 + i * .0062, wr = seg(p, a, a + .0072), fo = smooth(seg(p, .427 + i * .0012, .441 + i * .0012)), se = seg(p, .444 + i * .002, .45 + i * .002);
    const q = note(g, sh, x, y, 1, { flat: 1 - fo, write: wr, seal: se, rot: Math.sin(i * 2.4) * .018 }); if (wr > 0 && wr < 1) pen = q;
  }
  // the inkwell, the reed, the seal
  const ty = Math.min(H * (wide ? .84 : .86), y0 + dy * 1.5 + H * .1), r = w * .2, ix = cx + hw * .2;
  g.fillStyle = 'rgba(10,8,14,.4)'; g.beginPath(); g.ellipse(ix + r * .2, ty + r * .25, r * 1.1, r, 0, 0, TAU); g.fill(); g.fillStyle = '#2f5f73'; g.beginPath(); g.arc(ix, ty, r, 0, TAU); g.fill(); g.strokeStyle = '#8cc0cf'; g.lineWidth = r * .1; g.beginPath(); g.arc(ix, ty, r * .82, 0, TAU); g.stroke(); g.fillStyle = '#120c0e'; g.beginPath(); g.arc(ix, ty, r * .56, 0, TAU); g.fill();
  const [px, py] = pen || [ix + r * 1.7, ty + r * .2], L = w * .95; g.strokeStyle = 'rgba(10,8,14,.35)'; g.lineWidth = w * .05; g.beginPath(); g.moveTo(px + 3, py + 5); g.lineTo(px + L * .72, py + L * .62); g.stroke(); g.strokeStyle = '#b8823e'; g.beginPath(); g.moveTo(px + w * .06, py + w * .05); g.lineTo(px + L * .7, py + L * .55); g.stroke(); g.strokeStyle = '#2a170c'; g.lineWidth = w * .022; g.beginPath(); g.moveTo(px, py); g.lineTo(px + w * .07, py + w * .058); g.stroke();
  g.save(); g.translate(cx - hw * .22, ty); g.fillStyle = 'rgba(10,8,14,.4)'; g.fillRect(-r * .7, -r * .5, r * 1.9, r * 1.4); g.fillStyle = '#5a4030'; g.fillRect(-r * .9, -r * .7, r * 1.9, r * 1.4); clay(g, r * .5); g.restore();
}

// ================= (b2) the ten men =================
function paintB(g, G) {
  const { W, H, cx, hw, gy, fh } = G, R = rng(34), top = gy - fh * 2.05, by = gy - fh * .62, bay = fh * 1.18;
  g.fillStyle = lin(g, 0, by, '#5f8fae', '#e6d2b2'); g.fillRect(0, 0, W, H);
  F.tree(g, cx - hw * .72, by, fh * 2.7, 'palm', R, 1, .18); F.tree(g, cx + hw * .5, by, fh * 2.45, 'palm', R, 1, .3);
  brick(g, 0, top, W, by, fh * .055, R, [190, 158, 118], 9); g.fillStyle = '#d6b88c'; g.fillRect(0, top - fh * .03, W, fh * .08); g.fillStyle = 'rgba(60,40,30,.35)'; g.fillRect(0, top + fh * .05, W, fh * .035);
  for (let x = cx % bay - bay; x < W + bay; x += bay) {
    parch(g, x, by, fh * .46, fh * 1.26); g.fillStyle = '#d9bd92'; g.fill(); parch(g, x, by, fh * .4, fh * 1.17); g.fillStyle = lin(g, by - fh * 1.2, by, '#4a3c3a', '#7d6350'); g.fill();
    g.save(); g.clip(); g.fillStyle = 'rgba(255,214,150,.3)'; g.beginPath(); g.moveTo(x - fh * .4, by); g.lineTo(x - fh * .4, by - fh * .5); g.lineTo(x + fh * .15, by); g.closePath(); g.fill(); g.restore();
  }
  g.fillStyle = lin(g, by, H, '#d3b385', '#7f6446'); g.fillRect(0, by, W, H - by + 2);
  g.strokeStyle = 'rgba(90,64,42,.22)'; g.lineWidth = 1; g.beginPath(); for (let y = by, s = fh * .07; y < H; y += s, s *= 1.3) { g.moveTo(0, y); g.lineTo(W, y); } for (let i = -30; i < 31; i++) { g.moveTo(cx + i * fh * .3, by); g.lineTo(cx + i * fh * .95, H); } g.stroke(); // paving
  g.fillStyle = 'rgba(48,40,56,.26)'; g.beginPath(); g.moveTo(0, by); g.lineTo(W, by); g.lineTo(W, by + fh * .16); g.lineTo(0, by + fh * .3); g.closePath(); g.fill();
}
const MEN = Array.from({ length: 14 }, (_, i) => ({ c: CLOTH[(i * 5 + (i / 6 | 0)) % 6], tc: TC[(i * 3 + (i / 4 | 0)) % 4] }));
function setB2(g, G, p, T, lay) {
  const { W, H, cx, hw, gy, fh, d, fq, say } = G; g.drawImage(lay, 0, 0, W, H);
  const kx = cx + hw * (G.wide ? .84 : .66), rx = kx - fh * .66, y0 = gy - fh * .3, sh = sheet(hw * .16, d), ns = fh * .19 / sh.w;
  const raw = seg(p, .5, .572) * 10, q = Math.min(10, Math.floor(raw) + smooth(seg(raw % 1, .25, 1))), pitch = hw * .34, home0 = cx - hw * .88, sp = (rx - home0 - fh * .05) / 9;
  const men = [];
  for (let i = 0; i < 10; i++) {
    const s = q - i, home = home0 + i * sp, away = s > 0 ? Math.min(1, s * pitch * 1.6 / Math.max(1, rx - home + fh * .3)) : 0;
    men.push({ i, s, x: s <= 0 ? rx + s * pitch : mix(rx, home, away), y: mix(gy, y0, smooth(c01(s * 2))), home: away >= 1, dir: s <= 0 || away >= 1 ? 1 : -1, mv: s <= 0 ? Math.abs(q - Math.round(q)) > .03 : away < 1 });
  }
  men.sort((a, b) => a.y - b.y || a.x - b.x);
  const held = () => { for (const m of men) if (m.home) note(g, sh, m.x + fh * .02, m.y - fh * .57, ns * .9, { flat: 0, seal: 1 }); }; // at the chest, over the whole row
  let row = false;
  for (const m of men) {
    if (!row && m.y > y0 + 1) { row = true; held(); }
    const hp = guy(g, G, MEN[m.i], m.x, m.y, fh * mix(.88, 1, seg(m.y, y0, gy)), 1, m.dir, { pose: m.mv ? 1 : 0, ph: m.x / fh * 9 + m.i, lamp: m.s > -.5 && !m.home, up: .06 }, .75, .12);
    if (m.s > 0 && hp) note(g, sh, hp[0], hp[1], ns, { flat: 0, seal: 1 });
  }
  if (!row) held();
  const rest = 10 - Math.ceil(q - .001), hp = guy(g, G, KEEP, kx, gy, fh * 1.02, 1, -1, { lamp: 1, up: .06 }, .75, .1);
  if (rest > 0) note(g, sh, hp[0], hp[1], ns, { flat: 0, seal: 1 });
  // the ones not yet given, on a low stand beside him
  const tx = kx + fh * .34, ty = gy + fh * .08; g.fillStyle = '#5b3d26'; g.fillRect(tx - fh * .17, ty - fh * .32, fh * .34, fh * .05); g.fillRect(tx - fh * .14, ty - fh * .28, fh * .035, fh * .28); g.fillRect(tx + fh * .105, ty - fh * .28, fh * .035, fh * .28);
  for (let i = 0; i < rest - 1; i++) note(g, sh, tx + (i % 2 ? 1 : -1) * fh * .015, ty - fh * (.355 + i * .022), ns, { flat: 0, seal: i === rest - 2 ? 1 : 0 });
  say('إلى عشرةٍ من وجوه العصابة', cx - hw * .05, gy - fh * 1.5, fq, show(p, .505, .52, .572, .585));
}

// ================= (c) Muhammad b. al-Faraj's house =================
const SEATS = [[-.8, -.8], [-.48, -.84], [-.16, -.86], [.16, -.86], [.48, -.84], [.8, -.8], [-.94, -.28], [-.64, -.24], [-.82, .34], [.84, .34], [.95, -.28], [-.46, .42], [.48, .42]]; // the first ten hold the notes
const AH = [.62, -.22], KP = [-.12, -.04];
const gc = (G) => { const { cx, hw, H, wide } = G, f = wide ? Math.min(H * .19, hw * .37) : Math.min(H * .118, hw * .5), iy = H * (wide ? .8 : .85); return { f, iy, fy: iy - f * 1.08, X: (u) => cx + u * hw, Y: (v) => iy + v * f }; };
function paintC(g, G) {
  const { W, H, cx, hw, wide } = G, { f, iy, fy } = gc(G), R = rng(300), ct = fy - f * 3.6;
  g.fillStyle = lin(g, ct, fy, '#7a5a40', '#a88058'); g.fillRect(0, 0, W, fy);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${R() > .5 ? '222,180,130' : '50,32,22'},.05)`; g.beginPath(); g.ellipse(R() * W, R() * fy, f * R() * .5, f * R() * .16, 0, 0, TAU); g.fill(); }
  g.fillStyle = '#3e2818'; g.fillRect(0, 0, W, Math.max(0, ct)); for (let x = cx % (f * .7); x < W; x += f * .7) { g.fillStyle = '#5c3d24'; g.fillRect(x, 0, f * .16, ct + f * .1); }
  const bay = hw * .62; // niches, with what a house keeps in them
  for (let i = -2; cx + i * bay < W + bay; i++) {
    const x = cx + i * bay, nw = Math.min(f * .5, bay * .36); parch(g, x, fy - f * .5, nw * 1.14, f * 1.72); g.fillStyle = '#c79c6c'; g.fill(); parch(g, x, fy - f * .5, nw, f * 1.58); g.fillStyle = lin(g, fy - f * 2, fy - f * .5, '#4d3424', '#6d4b32'); g.fill();
    g.fillStyle = '#8d653f'; g.fillRect(x - nw, fy - f * 1.12, nw * 2, f * .05);
    for (let k = 0; k < 4; k++) { g.fillStyle = ['#6b2f2a', '#3b5560', '#7d6a3a', '#4a3a52'][(k + i + 8) % 4]; g.fillRect(x - nw * .8, fy - f * (.56 + k * .08), nw * (1.1 - k * .12), f * .07); }
    g.fillStyle = '#3f6c78'; g.beginPath(); g.ellipse(x + nw * .2, fy - f * 1.26, f * .1, f * .14, 0, 0, TAU); g.fill(); g.fillRect(x + nw * .2 - f * .035, fy - f * 1.46, f * .07, f * .1);
  }
  g.fillStyle = '#5a3c2a'; g.fillRect(0, fy - f * .34, W, f * .34); g.strokeStyle = 'rgba(210,164,104,.5)'; g.lineWidth = Math.max(1, f * .014); const z = f * .22; g.beginPath(); for (let x = -z; x < W + z; x += z) { g.moveTo(x, fy - f * .3); g.lineTo(x + z, fy - f * .06); g.moveTo(x + z, fy - f * .3); g.lineTo(x, fy - f * .06); } g.stroke();
  g.fillStyle = lin(g, fy, H, '#7f5f42', '#4b3626'); g.fillRect(0, fy, W, H - fy + 2);
  const rug = (k, c) => { const a = hw * 1.02 * k, b = hw * 1.16 * k, my = iy - f * .22, r = f * .95 * k; g.fillStyle = c; g.beginPath(); g.moveTo(cx - a, my - r * .85); g.lineTo(cx + a, my - r * .85); g.lineTo(cx + b, my + r); g.lineTo(cx - b, my + r); g.closePath(); g.fill(); };
  rug(1, '#4a1f22'); rug(.96, '#b08a4c'); rug(.93, '#6d2b2e'); rug(.78, '#274652'); rug(.75, '#7a3232'); rug(.36, '#b08a4c'); rug(.33, '#274652');
  // the night of the room, thinner over the carpet
  rad(g, cx, iy - f * .9, hw * (wide ? 1.7 : 2.1), [[0, 'rgba(9,8,16,.02)'], [.5, 'rgba(9,8,16,.3)'], [1, 'rgba(8,8,16,.62)']], W, H);
  g.fillStyle = lin(g, iy, H, 'rgba(8,8,16,0)', 'rgba(8,8,16,.7)'); g.fillRect(0, iy, W, H - iy);
}
function setC(g, G, p, T, lay) {
  const { W, H, cx, hw, wide, d, fq, say } = G, { f, iy, fy, X, Y } = gc(G); g.drawImage(lay, 0, 0, W, H);
  const fl = .94 + .05 * Math.sin(T * 8) * Math.sin(T * 4.7), all = smooth(seg(p, .9, .935)), read = smooth(show(p, .7, .74, .77, .8));
  const ly = fy - f * (wide ? 2.5 : 1.75); for (const s of [-1, 1]) lampShape(g, X(s * .93), ly, f * .14, 0);
  g.globalCompositeOperation = 'lighter'; for (const s of [-1, 1]) glow(g, X(s * .93), ly, f * 1.9, '255,184,104', .62 * fl); glow(g, cx, fy - f * 1.3, hw * 1.15, '255,214,150', .3 * read + .3 * all); g.save(); g.translate(cx, iy); g.scale(1, .34); glow(g, 0, 0, hw * 1.2, '255,186,110', (.34 + .22 * all) * fl); g.restore(); g.globalCompositeOperation = 'source-over';
  // the men, far to near
  const wave = (u) => seg(p, .895 + Math.abs(u - AH[0]) * .012, .915 + Math.abs(u - AH[0]) * .012);
  const enter = smooth(seg(p, .62, .652)), kup = 1 - smooth(seg(p, .652, .662)) + smooth(seg(p, .788, .8)), near = smooth(seg(p, .84, .855)), ku = mix(-1.35, KP[0], enter) + .16 * near;
  const au = smooth(seg(p, .8, .812)), turn = mix(-1, 1, smooth(seg(p, .814, .824))) - 2 * smooth(seg(p, .862, .874)), aside = show(p, .816, .83, .862, .876), au2 = AH[0] + .05 * aside;
  const list = SEATS.map(([u, v], i) => ({ v, f: () => guy(g, G, MEN[i], X(u), Y(v), f, 0, u < 0 ? 1 : -1, {}, .45 + .55 * wave(u), .34 - .22 * wave(u)) }));
  list.push({ v: KP[1], f: () => guy(g, G, KEEP, X(ku), Y(KP[1]), f, kup, 1, { pose: (enter > 0 && enter < 1) || (near > 0 && near < 1) ? 1 : 0, ph: ku * hw / f * 9, lamp: p > .8, up: .1 + .3 * near }, .8, .12) });
  list.push({ v: AH[1], f: () => guy(g, G, AHMAD, X(au2), Y(AH[1]), f, au, au < .5 ? -1 : turn, { bow: .22 * aside }, .6 + .4 * wave(AH[0]), .16) });
  list.sort((a, b) => a.v - b.v).forEach((m) => m.f());
  // the ten notes: from the men, up over them, unfolded, and down again
  const head = Y(-.86) - f * .72, pw = hw * (wide ? 1.5 : 1.66) / 5, w = pw * .87, sh = sheet(w, d), dy = sh.h * 1.07, gy1 = head - sh.h * .5 - f * (wide ? .12 : .02);
  for (let i = 0; i < 10; i++) {
    const [u, v] = SEATS[i], j = i * .0014, up = smooth(seg(p, .685 + j, .708 + j)) * (1 - smooth(seg(p, .772 + j * .6, .792 + j * .6))), op = smooth(seg(p, .712 + j, .734 + j));
    const gx = cx + (2 - i % 5) * pw, gy = gy1 - (i < 5 ? 1 : 0) * dy, s0 = f * (op > .5 ? .2 : .26) / w;
    note(g, sh, mix(X(u), gx, up), mix(Y(v) - f * .17, gy, up) + Math.sin(T * .9 + i) * f * .012 * up, mix(s0, 1, up), { flat: op, seal: 1 - seg(p, .708 + j, .714 + j), a: seg(p, .668 + j, .676 + j), rot: Math.sin(i * 1.7) * mix(.12, .015, up) });
  }
  const ty = Y(-.86) - f * 1.02;
  say('هذا ما أُمرت به', cx, Y(.42), fq, reduced ? 1 : show(p, .742, .75, .765, .775));
  say('شاهدٌ آخر', X(-.3), ty, fq, show(p, .794, .802, .812, .82)); say('أحمد بن محمّد بن عيسى', X(AH[0]), ty, fq * .85, show(p, .818, .826, .846, .854), 1);
  say('قد سمعت ذلك', X(AH[0]), ty, fq * 1.15, show(p, .872, .88, .895, .902)); say('قالوا بالحقّ جميعاً', cx, ty, fq * 1.15, show(p, .905, .918));
}

const SETS = [[paintA, setA], [paintMat, setB1], [paintB, setB2], [paintC, setC]], CUT = [[.338, .356], [.478, .498], [.592, .614]]; // the dissolves
S.riqa = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); st.lay = []; },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv); const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const H = Math.min(Hc, innerHeight), oy = Hc - H, d = cv.width / W, wide = W >= 1180, T = reduced && t === 0 ? 1.3 : t; // a still page: the picture keeps one screen at the stage's foot
    const hw = wide ? (W - 640) / 2 : Math.min(W / 2, H * .5), cx = wide ? hw : W / 2, fh = wide ? Math.min(H * .25, hw * .54) : Math.min(H * .145, hw * .6), fq = wide ? Math.max(18, Math.min(25, hw * .058)) : 17;
    const G = { W, H, d, oy, wide, hw, cx, fh, fq, gy: H * (wide ? .84 : .88) }, key = `${W}x${H}x${d}`; if (st.key !== key) { st.key = key; st.lay = []; }
    const layer = (i) => { if (!st.lay[i]) { const c = st.lay[i] = document.createElement('canvas'), k = Math.min(d, 1.5); c.width = Math.ceil(W * k); c.height = Math.ceil(H * k); const q = c.getContext('2d'); q.scale(k, k); q.lineJoin = 'round'; SETS[i][0](q, G); } return st.lay[i]; };
    const run = (g, i) => {
      g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#070b13'; g.fillRect(0, 0, W, Hc); g.translate(0, oy); g.lineCap = g.lineJoin = 'round';
      G.say = (s, x, y, size, a, pale) => S.shukr.F.label(g, s, x, y, size, a, W, pale ? '232,234,236' : undefined);
      SETS[i][1](g, G, p, T, layer(i));
    };
    let i = 0; while (i < 3 && p >= CUT[i][1]) i++;
    run(st.g, i);
    const k = i < 3 ? smooth(seg(p, ...CUT[i])) : 0;
    if (k > 0) { const b = st.b || (st.b = document.createElement('canvas')); if (b.width !== cv.width || b.height !== cv.height) { b.width = cv.width; b.height = cv.height; } run(b.getContext('2d'), i + 1); st.g.setTransform(1, 0, 0, 1, 0, 0); st.g.globalAlpha = k; st.g.drawImage(b, 0, 0); st.g.globalAlpha = 1; }
  },
};
})();
