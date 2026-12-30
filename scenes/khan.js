(() => {
// ---------- the figure kit: faceless men, a beast, labels, trees and gazelles (S.khan.F) ----------
// blob/limb/man/manM/SIT/sit/sitM/glow/beast/label copied from jawad-life/scenes/shayba.js (its kit S.shayba.F); tree and
// gazelle are redrawn from the draft. Units of man(): a man = 1 = his standing height; y up is negative; facing +x.
// No face is ever drawn; al-Hadi is drawn only by Holy.draw (scenes/holy.js, who 'hadi'), never by this kit.
const L = (a, b, k) => a + (b - a) * k;
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand held out and up (o.up 0..1 raises it; returns its
// point in px); o.bow 0..1 bends him forward from the hips; rim: a light edge laid under the fill, offset (o.rx, o.ry)
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  const up = [], P2 = () => { const q = new Path2D(); up.push(q); return q; };
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.14, -.5], [.14, -.5], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  blob(P2(), [[-.15, -.46], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.46]]);
  P2().arc(hx, hy, .068, 0, TAU);
  blob(P2(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { const u = o.up || 0; limb(P2(), [[.06, -.8], [.2, -.7 - u * .14], [.29, -.62 - u * .3]], [.04, .035, .03]); lp = [.3, -.64 - u * .3]; }
  const bow = (o.bow || 0) * .9;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const paint = (fill) => {
    g.fillStyle = fill; parts.forEach((q) => g.fill(q));
    g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); up.forEach((q) => g.fill(q)); g.restore();
  };
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); paint(rim); g.restore(); }
  paint(col);
  g.restore();
  if (!lp) return null;
  const c = Math.cos(bow), sn = Math.sin(bow), ly = lp[1] + .48;
  return [x + (lp[0] * c - ly * sn) * h * dir, y + (lp[0] * sn + ly * c - .48) * h];
}
// man() made to read as a man and not a veiled woman: broad shoulders, a turban wound over the head (the hood hangs as
// its tail) with the turn of its cloth, and a sash, all turning with the bow. o.tc: the turban's own colour.
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
const turbanOf = (g) => {
  g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
  g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
};
const clothOf = (g) => {
  g.strokeStyle = 'rgba(160,134,98,.78)'; g.lineWidth = .011; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
};
function manM(g, x, y, h, dir, o, col, rim) {
  const hp = man(g, x, y, h, dir, o, col, rim), sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate((o.bow || 0) * .9); g.translate(0, .48);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    turbanOf(g);
    g.restore();
  };
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  if (o.tc) { g.fillStyle = o.tc; turbanOf(g); }
  clothOf(g);
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  g.restore();
  return hp;
}
// a seated man, cross-legged, one Path2D made once and placed by setTransform; h = standing height
const SIT = new Path2D();
blob(SIT, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
SIT.moveTo(.072, -.55); SIT.arc(0, -.55, .072, 0, TAU);
SIT.moveTo(.088, -.585); SIT.ellipse(0, -.585, .088, .05, 0, 0, TAU);
const sit = (g, x, y, h, col) => { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = col; g.fill(SIT); g.restore(); };
// a seated man whose turban has its own colour (the old man's pale turban on the cover: art)
const sitM = (g, x, y, h, col, tc) => {
  sit(g, x, y, h, col);
  if (tc) { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = tc; g.beginPath(); g.ellipse(0, -.585, .088, .05, 0, 0, TAU); g.fill(); g.restore(); }
};
// a soft round light, made once per colour, drawn with 'lighter' by the caller
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = a0; }; // keeps the caller's alpha
// a side-on equid (mule by default; horse: shorter ears, longer neck); faces +x, dir -1 mirrors; s = height at the withers
function beast(g, x, y, s, col, dir = 1, T = 0, walk = 0, horse = false) {
  g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  const legH = s * .52, by = -legH - s * .17;
  [[-.32, 0], [-.2, Math.PI], [.2, Math.PI], [.32, 0]].forEach(([lx, ph]) => {
    const sw = walk * Math.sin(T * 6 + ph) * s * .07;
    g.lineWidth = s * .075; g.beginPath(); g.moveTo(lx * s, by + s * .06); g.lineTo(lx * s + sw * .5, -legH * .45); g.stroke();
    g.lineWidth = s * .05; g.beginPath(); g.moveTo(lx * s + sw * .5, -legH * .45); g.lineTo(lx * s + sw, -s * .02); g.stroke();
  });
  g.beginPath(); g.ellipse(0, by, s * .46, s * .2, 0, 0, TAU); g.fill();
  const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * (horse ? .48 : .4);
  g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
  g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
  g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (horse ? .1 : el + .04)); g.stroke(); });
  g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * (horse ? .54 : .5), by + s * (horse ? .36 : .3)); g.stroke();
  g.restore();
}
// a canvas label (plain words from the draft, or words cut from a checked caption), with a soft dark shadow under it
function label(g, txt, x, y, size, a, col = '243,217,143', font = FONT.naskh, weight = '', align = 'center') {
  if (a <= .01) return;
  g.font = `${weight}${weight ? ' ' : ''}${size.toFixed(1)}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = align === 'center' ? enFit(g, s, x) : x;
  if (window.EN?.on && align === 'right') { const w = g.measureText(s).width; if (w > x - 6) g.font = g.font.replace(/([\d.]+)px/, (m, v) => `${(v * (x - 6) / w).toFixed(1)}px`); } // English runs wider: a right-set label stays inside the frame
  g.fillStyle = `rgba(0,0,0,${(.6 * Math.min(1, a)).toFixed(3)})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`; g.fillText(s, tx, y);
}
// a tapering line of leaf dabs: the one brush every tree is made of
const dab = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r * .62, -.5, 0, TAU); g.fill(); };
// trees are painted once into a layer, so they can afford hundreds of leaves. lit = which side the light is on (-1 | 1);
// haze 0..1 fades a far tree into the air. Kinds: round, bloom, cyp, palm.
const AIR = [126, 190, 208], LEAF = { round: [[9, 42, 40], [24, 88, 70], [104, 170, 118]], bloom: [[20, 56, 58], [122, 140, 150], [244, 226, 226]], cyp: [[7, 36, 40], [16, 66, 62], [62, 128, 108]], palm: [[10, 44, 42], [28, 92, 74], [120, 176, 118]] };
function tree(g, x, y, h, kind, R, lit = 1, haze = 0) {
  const [lo, mid, hi] = LEAF[kind].map((c) => mixc(c, AIR, haze)), bark = rgb(mixc([38, 32, 28], AIR, haze)), n = Math.round(60 + Math.min(1, h / 420) * 260);
  g.fillStyle = bark; g.strokeStyle = bark; g.lineCap = 'round';
  if (kind === 'cyp') {
    for (let i = 0; i < n; i++) { const v = i / n, w = h * .105 * Math.sin(Math.PI * Math.min(1, v * .9 + .1)) ** .7, u = R() * 2 - 1; dab(g, x + u * w, y - h * (.04 + v * .95), h * .022 * (1.2 - v * .6), rgb(mixc(R() > .4 ? lo : mid, hi, c01(u * lit) * R() * .8))); }
    return;
  }
  const lean = (R() - .5) * .14 * h, tx = x + lean, ty = y - h * (kind === 'palm' ? .8 : .5);
  g.beginPath(); limb(g, [[x, y], [x + lean * .2, y - h * .25], [tx, ty]], kind === 'palm' ? [h * .026, h * .018, h * .015] : [h * .04, h * .026, h * .02]); g.fill();
  if (kind === 'palm') {
    for (let i = 0; i < 15; i++) {
      const an = -Math.PI * (-.08 + i * 1.16 / 14), len = h * (.34 + R() * .06), ex = tx + Math.cos(an) * len, ey = ty + Math.sin(an) * len * .55 + h * .1, mx = tx + Math.cos(an) * len * .55, my = ty + Math.sin(an) * len * .95 - h * .02;
      const c = rgb(mixc(i % 2 ? lo : mid, hi, c01(Math.cos(an) * lit) * .55)); g.strokeStyle = c; g.lineWidth = Math.max(.7, h * .007);
      g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
      g.lineWidth = Math.max(.5, h * .0045); g.beginPath();
      for (let k = 2; k < 15; k++) { const u = k / 15, a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u, px = a * tx + b * mx + d * ex, py = a * ty + b * my + d * ey, l = h * .085 * Math.sin(Math.PI * (u * .8 + .15)); g.moveTo(px + Math.cos(an) * l * .5, py + l); g.lineTo(px, py); g.lineTo(px + Math.cos(an) * l * .8, py - l * .35); }
      g.stroke();
    }
    for (const s of [-1, 1]) for (let i = 0; i < 14; i++) { g.fillStyle = rgb(mixc([190, 120, 50], AIR, haze)); g.beginPath(); g.arc(tx + s * h * .03 + (R() - .5) * h * .03, ty + h * (.02 + R() * .09), h * .007, 0, TAU); g.fill(); }
    return;
  }
  g.lineWidth = h * .018; for (const s of [-.24, -.1, .12, .26]) { g.beginPath(); g.moveTo(tx, ty + h * .06); g.quadraticCurveTo(tx + s * h * .4, ty - h * .06, tx + s * h, ty - h * (.2 - Math.abs(s) * .3)); g.stroke(); }
  const C = [[-.25, .56, .16], [.26, .58, .16], [-.12, .7, .19], [.14, .73, .19], [0, .84, .15], [0, .58, .15]];
  for (const pass of [0, 1, 2]) for (const [cx, cy, cr] of C) for (let i = 0; i < n * [.3, .28, .16][pass]; i++) {
    const a = R() * TAU, q = Math.sqrt(R()), dx = Math.cos(a) * q, dy = Math.sin(a) * q;
    if (pass === 2 && dx * lit - dy < .1) continue; // the light catches the upper side turned to it
    dab(g, tx + (cx + dx * cr * (pass ? 1 : 1.08)) * h, y - (cy - dy * cr * .8) * h, h * (.03 - pass * .007) * (.7 + R() * .6), rgb([lo, mid, hi][pass], pass ? .85 : 1));
  }
}
// a gazelle, side on, faces +x; s = height at the shoulder; graze 0..1 brings the head to the grass
function gazelle(g, x, y, s, dir, graze, coat = '#9c6b41', dark = '#4d3323') {
  const X = (a, b) => L(a, b, graze), hx = X(.46, .66), hy = X(-1.42, -.2);
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  const leg = (lx, k, c) => { g.fillStyle = c; g.beginPath(); limb(g, [[lx, -.72], [lx + k, -.38], [lx + k * .3, 0]], [.06, .026, .018]); g.fill(); };
  leg(-.24, -.07, dark); leg(.2, .03, dark); leg(-.32, -.08, coat); leg(.27, .02, coat);
  g.fillStyle = coat; g.beginPath(); blob(g, [[-.42, -.92], [-.15, -.98], [.15, -.96], [.36, -1], [.38, -.8], [.22, -.64], [-.1, -.66], [-.38, -.62], [-.46, -.78]]); g.fill();
  g.beginPath(); limb(g, [[.24, -.86], [X(.38, .5), X(-1.12, -.62)], [hx, hy]], [.13, .075, .055]); g.fill();
  g.fillStyle = '#e9dcc4'; g.beginPath(); blob(g, [[-.28, -.7], [.1, -.72], [.28, -.7], [.1, -.62], [-.2, -.61]]); g.fill();
  g.beginPath(); g.ellipse(-.43, -.82, .035, .08, .2, 0, TAU); g.fill();
  g.save(); g.translate(hx, hy); g.rotate(X(.3, .95)); g.fillStyle = coat; g.beginPath(); blob(g, [[-.08, -.05], [.03, -.08], [.2, -.01], [.21, .04], [.06, .07], [-.07, .05]]); g.fill();
  g.beginPath(); g.ellipse(-.1, -.07, .085, .03, .45, 0, TAU); g.fill();
  g.strokeStyle = dark; g.lineWidth = .028; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.01, -.06); g.quadraticCurveTo(-.14, -.22, -.03, -.4); g.moveTo(.03, -.06); g.quadraticCurveTo(-.07, -.22, .04, -.38); g.stroke(); g.restore();
  g.strokeStyle = dark; g.lineWidth = .045; g.beginPath(); g.moveTo(-.44, -.88); g.lineTo(-.51, -.7); g.stroke();
  g.restore();
}
const F = { L, mixc, rgb, blob, limb, man, manM, SIT, sit, sitM, glow, beast, label, tree, gazelle };

// ---------- الغلاف «خان الصعاليك» (al-Kafi 1:498 h2, Salih b. Sa'id) ----------
// Ported from the draft (proto/preview/_script.js, drawHero): there a 38 s clock, here scroll progress p, once and forward.
//   -.05–.19 the title; the inn at dusk, he sits on a mat in a stall
//   .21–.41  caption 1: Salih comes in from the right .21–.3; «أرادوا إطفاء نورك…» .29–.39
//   .42–.58  caption 2: «هاهنا أنت يا ابن سعيد» .43–.49; his hand .48–.53, «انظر» .5–.57; the inn opens .53–.67
//   .59–.78  caption 3: Salih turns to look .55–.59; the gardens; «فحار بصري وحسرت عيني» .69–.77
//   .79–1    caption 4: he turns back; «حيث كنّا فهذا لنا عتيد، لسنا في خان الصعاليك» from .81, held to the end
// «خيراتٌ عطرات» and the «ولدان» are pearls of light, never figures; the inn's people leave with the inn, so in the
// gardens only the two are left. The gardens' light stands low at the horizon, off to his side: it is not from him.
const R0 = rng(498), many = (n, f) => Array.from({ length: n }, f);
const BIRDS = many(13, (_, i) => ({ u: R0(), v: R0(), sp: .012 + R0() * .012, ph: R0() * TAU, s: .7 + R0() * .7 }));
const PEARLS = many(30, () => ({ u: R0(), v: R0(), ph: R0() * TAU, r: .6 + R0() * .8 }));
const GLINTS = many(64, () => ({ u: R0(), v: R0() * 2 - 1, sp: .05 + R0() * .05, l: .5 + R0() }));
// a stream from the horizon to the foot of the stage: k 0..1 → [x, y, half width]; xs are in U from vx
const STREAMS = [[.08, -.16, -.42, -.52, -.5, .1], [.36, .3, .5, .6, .42, .075], [1.25, 1.1, 1.36, 1.5, 1.3, .1]];
const at = (S0, k, m) => { const f = Math.min(3.999, k * 4), i = f | 0, u = smooth(f - i), y = m.yh + (m.H - m.yh) * k ** 1.7; return [m.vx + L(S0[i], S0[i + 1], u) * m.U, y, (.006 + S0[5] * k ** 1.5) * m.U]; };
const SPRINGS = [[0, .62, 1], [1, .56, .8], [2, .6, 1], [0, .36, .45]]; // stream, where along it, size

const sheet = (m) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(m.W * m.q); cv.height = Math.ceil(m.H * m.q); const g = cv.getContext('2d'); g.scale(m.q, m.q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, y0, y1, stops) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };

// the inn: two low storeys of stalls pressed round a dirt yard, patched mats, sleepers, beasts, a low fire (all art)
function paintInn(m) {
  const { W, H, U, vx, gy, fh, seatX, fireX } = m, [cv, g] = sheet(m), R = rng(77), roof = gy - U * .94, floor = gy - U * .5;
  g.fillStyle = lin(g, 0, roof, [[0, '#0a0d15'], [.6, '#2a2833'], [1, '#7c5a4b']]); g.fillRect(0, 0, W, roof + U * .1);
  g.beginPath(); g.moveTo(0, gy); g.lineTo(0, roof); for (let x = 0; x <= W + U * .08; x += U * .08) g.lineTo(x, roof + (R() - .5) * U * .035); g.lineTo(W, gy); g.closePath();
  g.fillStyle = lin(g, roof, gy, [[0, '#372a21'], [.5, '#291f18'], [1, '#1b1510']]); g.fill();
  g.save(); g.clip(); // stains, bare brick and cracks in the plaster
  for (let i = 0; i < 90; i++) { g.fillStyle = R() > .5 ? 'rgba(0,0,0,.09)' : 'rgba(150,112,76,.055)'; g.beginPath(); g.ellipse(R() * W, L(roof, gy, R()), U * (.03 + R() * .12), U * (.02 + R() * .07), R() * 3, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(0,0,0,.38)'; g.lineWidth = 1; for (let i = 0; i < 22; i++) { let x = R() * W, y = L(roof, floor, R()); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) g.lineTo(x += (R() - .5) * U * .04, y += R() * U * .035); g.stroke(); }
  g.restore();
  const bw = U * .4, first = seatX - bw / 2 - Math.ceil(seatX / bw) * bw, n = Math.ceil((W - first) / bw) + 1;
  for (let i = 0; i < n; i++) {
    const x0 = first + i * bw, mid = x0 + bw / 2, his = Math.abs(mid - seatX) < 2, top = gy - U * (.38 + R() * .035);
    // the upper storey: a small dark mouth behind a broken rail, a rag hung over it
    const ut = floor - U * (.25 + R() * .04); g.fillStyle = '#0b0908'; g.fillRect(x0 + bw * .16, ut, bw * .68, floor - ut);
    g.strokeStyle = '#4a3828'; g.lineWidth = U * .009; g.beginPath(); g.moveTo(x0 + bw * .1, floor - U * .1); g.lineTo(x0 + bw * .92, floor - U * (.1 - (R() - .5) * .04)); for (let k = 0; k < 6; k++) if (R() > .22) { g.moveTo(x0 + bw * (.18 + k * .13), floor - U * .095); g.lineTo(x0 + bw * (.18 + k * .13), floor); } g.stroke();
    if (R() > .45) { const rx = x0 + bw * (.25 + R() * .25); g.fillStyle = ['#4a3a34', '#3a3d42', '#54422e'][i % 3]; g.beginPath(); g.moveTo(rx, floor - U * .1); g.lineTo(rx + bw * .24, floor - U * .098); g.lineTo(rx + bw * .22, floor + U * .035); g.lineTo(rx + bw * .13, floor + U * .012); g.lineTo(rx + bw * .02, floor + U * .045); g.closePath(); g.fill(); }
    // the stall: a sagging mouth, darker within
    g.fillStyle = lin(g, top, gy, [[0, '#060504'], [1, his ? '#1c140d' : '#0e0a07']]); g.beginPath(); g.moveTo(x0 + bw * .08, gy); g.lineTo(x0 + bw * .1, top + U * .03); g.quadraticCurveTo(mid, top - U * .045, x0 + bw * .9, top + U * .02); g.lineTo(x0 + bw * .93, gy); g.closePath(); g.fill();
    // a reed mat propped over it, frayed
    g.strokeStyle = 'rgba(124,96,60,.8)'; g.lineWidth = Math.max(1, U * .005); const sag = R() * U * .03; g.beginPath();
    for (let k = 0; k < 30; k++) { const u = k / 29, x = x0 + bw * (.03 + u * .94), y = top - U * .035 + Math.sin(u * Math.PI) * sag; g.moveTo(x, y); g.lineTo(x + U * .006, y + U * (.045 + R() * .035)); } g.stroke();
    g.strokeStyle = '#3d2d1f'; g.lineWidth = U * .013; g.beginPath(); g.moveTo(x0, floor + U * .02); g.lineTo(x0 + bw * .015, gy); g.stroke();
    if (his) { m.lamp = [mid - bw * .3, top + U * .12]; continue; }
    if (Math.abs(mid - fireX) < bw * .5) continue;
    const who = i % 3;
    if (who === 0) sit(g, mid + bw * .08, gy - 1, fh * .82, '#241b15');
    else if (who === 1) { g.fillStyle = '#2b2119'; g.beginPath(); blob(g, [[mid - bw * .36, gy], [mid - bw * .33, gy - U * .05], [mid - bw * .1, gy - U * .055], [mid + bw * .16, gy - U * .075], [mid + bw * .3, gy - U * .04], [mid + bw * .34, gy]]); g.fill(); }
    else { g.fillStyle = '#2a2018'; g.beginPath(); g.ellipse(mid - bw * .12, gy - U * .035, U * .05, U * .045, 0, 0, TAU); g.ellipse(mid + bw * .1, gy - U * .028, U * .045, U * .035, 0, 0, TAU); g.fill(); }
  }
  g.fillStyle = '#17110c'; g.fillRect(0, floor - U * .004, W, U * .022); g.fillStyle = 'rgba(170,122,82,.2)'; g.fillRect(0, floor - U * .004, W, Math.max(1, U * .004));
  g.fillStyle = lin(g, gy, H, [[0, '#33271c'], [.45, '#1b1511'], [1, '#080a0e']]); g.fillRect(0, gy, W, H - gy);
  g.lineWidth = 1; for (let i = 0; i < 220; i++) { const x = R() * W, y = gy + R() ** 1.4 * (H - gy), l = U * .018 * (.5 + R()); g.strokeStyle = `rgba(170,134,82,${(.1 + R() * .22).toFixed(2)})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (R() - .5) * l * .7); g.stroke(); }
  beast(g, m.beastX, gy + U * .02, U * .24, '#0e0b09', 1); if (m.wide) beast(g, m.beastX - U * .27, gy + U * .01, U * .2, '#120e0b', -1);
  sit(g, fireX + U * .13, gy - 1, fh * .82, '#0d0a08'); if (m.wide) sit(g, fireX - U * .15, gy - 1, fh * .78, '#0d0a08');
  return cv;
}
// behind the gardens: the sky, the light low at the horizon, two ridges, the farthest groves
function paintBack(m) {
  const { W, H, U, vx, yh, lx } = m, [cv, g] = sheet(m), R = rng(212);
  g.fillStyle = lin(g, 0, yh, [[0, '#071524'], [.4, '#0f3f60'], [.78, '#4f9fbe'], [1, '#cfe9e6']]); g.fillRect(0, 0, W, H);
  glow(g, lx, yh, U * .95, '255,236,190', .75); glow(g, lx, yh, U * .4, '255,246,220', .8);
  g.save(); g.globalCompositeOperation = 'lighter'; g.translate(lx, yh); // shafts of light
  for (let i = 0; i < 9; i++) { const a = -Math.PI * (.1 + i * .1 + R() * .03), l = U * 1.5, q = g.createLinearGradient(0, 0, Math.cos(a) * l, Math.sin(a) * l); q.addColorStop(0, 'rgba(255,236,190,.13)'); q.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - .05) * l, Math.sin(a - .05) * l); g.lineTo(Math.cos(a + .05) * l, Math.sin(a + .05) * l); g.closePath(); g.fill(); }
  g.restore();
  [[.2, '#6fb0c0', 1.7], [.1, '#4c94a2', 2.9]].forEach(([k, c, f], j) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, yh + 4); for (let x = 0; x <= W + 8; x += 8) { const u = (x - vx) / U; g.lineTo(x, yh - U * k * (.55 + .3 * Math.sin(u * f + j * 2) + .15 * Math.sin(u * f * 2.7 + 1))); } g.lineTo(W, yh + 4); g.closePath(); g.fill(); });
  const step = U * .055; for (let x = -step; x < W + step; x += step * (.6 + R() * .8)) { const r = R(); tree(g, x, yh + 3, U * (.1 + R() * .09), r > .7 ? 'cyp' : r > .55 ? 'palm' : r > .4 ? 'bloom' : 'round', R, x < lx ? 1 : -1, .55); }
  return cv;
}
// the gardens: meadow, groves in ranks coming nearer, the beds of the streams, flowers
function paintNear(m) {
  const { W, H, U, vx, gy, yh, lx } = m, [cv, g] = sheet(m), R = rng(254), side = (x) => (x < lx ? 1 : -1);
  g.fillStyle = lin(g, yh, H, [[0, '#8cc79c'], [.18, '#3f8e6c'], [.55, '#1b5a4a'], [1, '#061a1e']]); g.fillRect(0, yh, W, H - yh);
  glow(g, lx, yh + U * .02, U * .7, '255,240,190', .5);
  const wet = (x, y, pad) => STREAMS.some((s) => { const k = c01((y - yh) / (H - yh)) ** (1 / 1.7), [sx, , w] = at(s, k, m); return Math.abs(x - sx) < w + pad; });
  const rank = (k, h, gap, kinds, haze) => { // one rank of trees along a line of the meadow, none in the water nor behind the two
    const y = L(yh, gy, k); for (let x = -U * .1; x < W + U * .1; x += U * gap * (.7 + R() * .6)) { const u = (x - vx) / U; if ((k > .2 && u > -.34 && u < .4) || wet(x, y, U * .015)) continue; tree(g, x, y + R() * U * .012, U * h * (.8 + R() * .4), kinds[(R() * kinds.length) | 0], R, side(x), haze); }
  };
  rank(.05, .2, .13, ['round', 'cyp', 'bloom', 'palm'], .34); rank(.15, .3, .24, ['cyp', 'round', 'bloom', 'palm'], .18);
  for (const s of STREAMS) { // the bed: a dark lip, then the water, pale far off and deep near
    for (const [pad, fill] of [[.012, 'rgba(6,40,44,.55)'], [0, lin(g, yh, H, [[0, '#f1fbff'], [.2, '#a9dcf4'], [.55, '#4fa3d3'], [1, '#174f78']])]]) {
      g.fillStyle = fill; g.beginPath(); const A = [], N = 48; for (let i = 0; i <= N; i++) A.push(at(s, i / N, m));
      A.forEach(([x, y, w], i) => g.lineTo(x - w - U * pad * i / N, y)); A.reverse().forEach(([x, y, w], i) => g.lineTo(x + w + U * pad * (1 - i / N), y)); g.closePath(); g.fill();
    }
  }
  rank(.42, .5, .5, ['round', 'palm', 'bloom'], .06);
  for (let i = 0; i < 1500; i++) { // grass and flowers, larger as they come nearer
    const k = R() ** .8, y = yh + 3 + (H - yh) * k, x = R() * W, z = U * (.004 + .024 * k); if (wet(x, y, z * .4)) continue;
    if (i % 4) { g.strokeStyle = `rgba(${R() > .5 ? '150,206,140' : '8,44,40'},${(.18 + R() * .25).toFixed(2)})`; g.lineWidth = Math.max(.6, z * .12); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - z * .6, x + (R() - .5) * z, y - z); g.stroke(); }
    else { g.fillStyle = ['#f4ead0', '#f3d98f', '#e8b6c0', '#bfe3f7'][(R() * 4) | 0]; g.globalAlpha = .85; g.beginPath(); g.arc(x, y - z * .6, Math.max(.7, z * .15), 0, TAU); g.fill(); g.globalAlpha = 1; }
  }
  const e = m.wide ? 1.16 : .62; // two great trees close the frame
  tree(g, vx - U * (m.wide ? .6 : .64), gy - U * (m.wide ? .13 : -.03), U * 1.12 * (m.wide ? 1 : .8), 'round', R, 1, 0); tree(g, vx + U * (e + .04), gy + U * .02, U * .84, 'palm', R, -1, 0);
  if (m.wide) { tree(g, vx + U * 1.75, gy + U * .04, U * 1.1, 'round', R, -1, 0); }
  return cv;
}

function water(g, m, T) {
  const { U } = m;
  g.strokeStyle = 'rgba(240,251,255,.62)';
  STREAMS.forEach((s, j) => { if (m.vx + (Math.min(...s.slice(0, 5)) - .1) * U > m.W) return;
    for (const w of [0, 1]) { g.lineWidth = Math.max(.8, U * (w ? .0045 : .0022)); g.beginPath();
      for (const q of GLINTS) { const k = (q.u + T * q.sp + j * .37) % 1; if ((k > .5) !== !!w) continue; const [x, y, hw] = at(s, k, m), [x2, y2, h2] = at(s, Math.min(1, k + .012 + .02 * k), m); g.moveTo(x + q.v * hw * .85, y); g.lineTo(x2 + q.v * h2 * .85 + Math.sin(T * 3 + q.u * 40) * hw * .05, y2); }
      g.stroke(); } });
  for (const [j, k, z] of SPRINGS) { // «أنهارٌ تفور»: the water boils up out of its bed
    const [x, y] = at(STREAMS[j], k, m), r = U * .085 * z; if (x - r > m.W) continue;
    glow(g, x, y - r * .3, r * 1.9, '214,241,252', .5);
    g.lineWidth = Math.max(.8, U * .003); for (let i = 0; i < 3; i++) { const u = (T * .45 + i / 3) % 1; g.strokeStyle = `rgba(240,251,255,${(.7 * (1 - u)).toFixed(3)})`; g.beginPath(); g.ellipse(x, y, r * (.25 + u * .95), r * (.08 + u * .26), 0, 0, TAU); g.stroke(); }
    g.fillStyle = 'rgba(244,252,255,.92)'; g.beginPath();
    for (let i = 0; i < 26; i++) { const u = (T * (.75 + (i % 5) * .07) + i * .381) % 1, a = ((i * 7) % 13 / 6 - 1) * .8, px = x + a * r * u, py = y - r * (1.05 - Math.abs(a) * .5) * 4 * u * (1 - u), d = Math.max(.7, r * .055 * (1 - u * .5)); g.moveTo(px + d, py); g.arc(px, py, d, 0, TAU); }
    g.fill();
    const up = 1 + .12 * Math.sin(T * 7 + k * 9); g.fillStyle = 'rgba(232,248,255,.75)'; g.beginPath(); blob(g, [[x - r * .3, y + r * .06], [x - r * .16, y - r * .3 * up], [x, y - r * .5 * up], [x + r * .16, y - r * .28 * up], [x + r * .3, y + r * .06]]); g.fill();
  }
}

S.khan = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#060a10'; g.fillRect(0, 0, W, Hc);
    // a still page lets the stage grow with its stacked captions: the picture keeps one screen at the stage's foot
    const H = Math.min(Hc, innerHeight), oy = Hc - H; g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      const U = wide ? Math.min(W * .42, H * .78) : Math.min(W * .95, H * .34), vx = wide ? W * .27 : W * .52, gy = wide ? H * .84 : H * .86;
      const m = { W, H, U, vx, gy, wide, q: Math.min(d, 1.5), fh: U * .3, yh: gy - U * .36, seatX: vx - U * .12, salX: vx + U * .2, lx: vx + U * (wide ? .78 : .46), fireX: vx + U * (wide ? .72 : .47), beastX: vx - U * .5 };
      st.m = m; st.inn = paintInn(m); st.back = paintBack(m); st.near = paintNear(m); st.tmp = sheet(m); st.key = key;
    }
    const m = st.m, { U, vx, gy, yh, fh, seatX, salX, fireX } = m;
    const K = seg(p, .53, .67), open = ease.io(K); // 0 = the inn, 1 = what he showed Salih

    if (K > 0) {
      const z = 1 + .05 * seg(p, .53, 1); // the far country comes slowly nearer
      g.drawImage(st.back, m.lx - m.lx * z, yh - yh * z, W * z, H * z);
      g.strokeStyle = g.fillStyle = 'rgba(8,34,50,.85)';
      for (const b of BIRDS) { const x = ((b.u + T * b.sp) % 1.1 - .05) * W, y = gy - U * (.5 + b.v * .62), f = Math.sin(T * 7 + b.ph), s = U * .024 * b.s; g.beginPath(); g.moveTo(x - s, y - s * .55 * f); g.quadraticCurveTo(x - s * .4, y - s * .35, x, y); g.quadraticCurveTo(x + s * .4, y - s * .35, x + s, y - s * .55 * f); g.quadraticCurveTo(x + s * .4, y - s * .05, x, y + s * .2); g.quadraticCurveTo(x - s * .4, y - s * .05, x - s, y - s * .55 * f); g.fill(); }
      g.drawImage(st.near, 0, 0, W, H);
      water(g, m, T);
      const gr = (a) => smooth(c01(.5 + 1.1 * Math.sin(T * .35 + a)));
      gazelle(g, vx - U * .36, yh + U * .09, U * .09, 1, gr(0)); gazelle(g, vx - U * .52, yh + U * .11, U * .1, 1, gr(2.4)); gazelle(g, vx + U * .55, yh + U * .11, U * .1, -1, 0); // clear of the two and of the water
      if (wide) { gazelle(g, vx + U * .8, gy - U * .03, U * .19, -1, 0); gazelle(g, vx + U, gy, U * .18, -1, gr(4)); }
      // «كأنّهنّ اللؤلؤ المكنون»: pearls of light, never figures
      for (const q of PEARLS) { const x = q.u * W + Math.sin(T * .3 + q.ph) * U * .03, y = yh - U * .1 + q.v * U * .42 + Math.sin(T * .8 + q.ph) * U * .014; glow(g, x, y, U * .034 * q.r, '246,248,255', .75); g.fillStyle = '#fdfdff'; g.beginPath(); g.arc(x, y, Math.max(1, U * .0052 * q.r), 0, TAU); g.fill(); }
    }
    if (K < 1) {
      let src = st.inn;
      if (K > 0) { // the wall thins from where he points, wide and faint at first, and then gives way
        const [tc, tg] = st.tmp, r = U * .9 + open * Math.hypot(W, H) * 1.25, a = smooth(seg(K, 0, .4)), hx = vx + U * .12, hy = gy - U * .42, q = tg.createRadialGradient(hx, hy, 0, hx, hy, r);
        q.addColorStop(0, `rgba(0,0,0,${a})`); q.addColorStop(L(.15, .6, open), `rgba(0,0,0,${a})`); q.addColorStop(1, 'rgba(0,0,0,0)');
        tg.globalCompositeOperation = 'copy'; tg.drawImage(st.inn, 0, 0, W, H); tg.globalCompositeOperation = 'destination-out'; tg.fillStyle = q; tg.fillRect(0, 0, W, H); src = tc;
      }
      g.drawImage(src, 0, 0, W, H);
    }

    // ----- he sits on a mat; Salih b. Sa'id before him -----
    g.fillStyle = 'rgba(4,10,14,.4)'; g.beginPath(); g.ellipse(seatX, gy + fh * .05, fh * .62, fh * .085, 0, 0, TAU); g.fill();
    g.fillStyle = rgb(mixc([92, 72, 46], [150, 126, 82], open)); g.beginPath(); g.ellipse(seatX, gy + fh * .02, fh * .54, fh * .07, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(40,28,16,.45)'; g.lineWidth = 1; for (const k of [.72, .45]) { g.beginPath(); g.ellipse(seatX, gy + fh * .02, fh * .54 * k, fh * .07 * k, 0, 0, TAU); g.stroke(); }
    const hand = ease.io(seg(p, .48, .53)) * (1 - ease.io(seg(p, .68, .74)));
    if (window.Holy) Holy.draw(g, { who: 'hadi', pose: 'sit', x: seatX, y: gy, h: fh, t: T, amb: mix(.42, .8, open), glow: .55, arms: hand > 0 ? [[mix(.13, .4, hand), mix(-.27, -.47, hand)]] : undefined });
    const inn = ease.io(seg(p, .21, .3)), sa = seg(p, .21, .23);
    if (sa > 0) {
      const x = mix(vx + U * (wide ? 1 : .8), salX, inn), turn = ease.io(seg(p, .55, .59)) * (1 - ease.io(seg(p, .78, .81))), dir = turn > .5 ? 1 : -1;
      g.fillStyle = 'rgba(4,10,14,.38)'; g.beginPath(); g.ellipse(x, gy + 1, fh * .24, fh * .035, 0, 0, TAU); g.fill();
      g.save(); g.globalAlpha = sa; // his steps follow the scroll, so he never walks on the spot
      manM(g, x, gy, fh * .97, dir, { pose: inn > 0 && inn < 1 ? 1 : 0, ph: inn * 16, bow: .1 * (inn >= 1 ? 1 - turn : 0) + .16 * seg(p, .69, .73) * turn, tc: 'rgba(206,198,182,.95)', rx: .018, ry: -.012 }, rgb(mixc([58, 44, 34], [30, 46, 56], open)), rgb(mixc([200, 130, 76], [190, 226, 236], open), .42));
      g.restore();
    }

    // ----- the inn's lamp and its fire, which stands nearer than the path: Salih passes behind it -----
    const a = 1 - seg(K, 0, .35), fl = reduced ? 1 : .82 + .18 * Math.sin(T * 9) * Math.sin(T * 5.3), [ox, oy2] = m.lamp, fy = gy + U * .075;
    if (a > 0) {
      g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'lighter';
      glow(g, fireX, fy - U * .05, U * .42, '255,140,64', .42 * fl); glow(g, ox, oy2, U * .16, '255,180,100', .4 * fl);
      g.globalCompositeOperation = 'source-over';
      for (const [x, y, s] of [[fireX, fy, 1], [fireX - U * .014, fy + 1, .6], [fireX + U * .015, fy + 1, .7], [ox, oy2, .28]]) { const f = U * .06 * s * (reduced ? 1 : .85 + .25 * Math.sin(T * 11 + x)); g.fillStyle = 'rgba(255,190,110,.92)'; g.beginPath(); g.moveTo(x - U * .014 * s, y); g.quadraticCurveTo(x - U * .014 * s, y - f * .5, x, y - f); g.quadraticCurveTo(x + U * .014 * s, y - f * .5, x + U * .014 * s, y); g.closePath(); g.fill(); }
      g.fillStyle = '#3b2a1c'; g.beginPath(); g.ellipse(ox, oy2 + 1, U * .016, U * .006, 0, 0, TAU); g.fill();
      for (let i = 0; i < 6; i++) { const u = (T * .09 + i / 6) % 1; glow(g, fireX + Math.sin(u * 5 + i) * U * .03 + u * U * .06, fy - U * (.08 + u * .7), U * (.04 + u * .09), '150,130,120', .1 * Math.sin(u * Math.PI)); }
      g.restore();
    }

    // ----- the words: the draft's labels, cut from the captions -----
    const fs = Math.max(13, Math.min(20, U * .042)), big = Math.max(26, Math.min(54, U * .088)) * (wide && window.EN?.on ? .8 : 1), light = '235,240,244', cl = (x) => Math.max(fs * 7.5, Math.min(W - fs * 7.5, x)), say = (a, b, c, e) => seg(p, a, b) * (1 - seg(p, c, e));
    const lab = (s, x, y, z, a, col) => { if (a <= 0) return; if (open > 0) { g.save(); g.translate(x, y - z * .35); g.scale(1, .3); glow(g, 0, 0, z * 7, '4,16,26', .95 * a); g.restore(); } label(g, s, x, y, z, a, col); };
    lab('أرادوا إطفاء نورك والتقصير بك', cl(salX), gy - fh * 1.5, fs, say(.29, .315, .37, .39), light);
    lab('حتّى أنزلوك هذا الخان الأشنع', cl(salX), gy - fh * 1.24, fs, say(.32, .345, .37, .39), light);
    lab('هاهنا أنت يا ابن سعيد', cl(seatX), gy - fh * .86, fs * 1.1, say(.43, .45, .475, .49));
    lab('انظر', seatX, gy - fh * .86, fs * 1.6, say(.5, .52, .555, .57));
    lab('فحار بصري وحسرت عيني', cl(salX), gy - fh * 1.22, fs * 1.1, say(.69, .715, .755, .775), light);
    const end = seg(p, .81, .86);
    if (end > 0) {
      const zx = wide ? vx + U * .24 : W * .5, zy = wide ? gy - U * .9 : gy - fh * 2.4; // in the sky, clear of the great tree and the gloss
      lab('لسنا في خان الصعاليك', zx, zy, big, end); lab('حيث كنّا فهذا لنا عتيد', zx, zy - big * 1.3, big * .72, end, light);
    }
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const q = g.createRadialGradient(vx, gy - U * .3, Math.min(W, H) * .35, vx, gy - U * .3, Math.hypot(W, H) * .75);
    q.addColorStop(0, 'rgba(4,8,14,0)'); q.addColorStop(1, 'rgba(4,8,14,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
