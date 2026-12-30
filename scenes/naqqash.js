(() => {
// يونس النقّاش (Amali al-Tusi pp288–289 no. 559, told by Kafur al-Khadim; every chip dashed as in the host chapter): a lane
// of craftsmen beside his house, «كالقرية». Yunus the engraver comes to him; the gem broke in two; «إلى غدٍ فرج»; the next
// morning the messenger; he goes and comes back: it may be made two stones. al-Hadi only by Holy.draw ('hadi'), seated in
// the shade of his door; Yunus (slate-blue cloak, pale turban throughout), the messenger and the craftsmen are faceless men of the kit (S.khan.F).
// Musa b. Bugha and the women are not drawn; trembling, the smile and the laugh are left to the captions.
// Two sets, each painted once per size: A the lane (a pinhole camera in metres: x across, y up, z away; on phones the
// picture pans after Yunus), B the engraver's bench close up.
//   A  -.05–.085 the craftsmen at work, Yunus at his bench; a laden beast goes by   .085–.135 he walks to him   –.222 speaks
//   B  .222–.385 the stone whole; the graver on it (.25–.3); it cracks (.3–.315); two halves (.315–.345)
//   A  .385–.49 before him: «إلى غدٍ فرج»   .49–.53 he goes home, dusk   .54–.597 night, a lamp by him in his shop, dawn
//   A  .597–.635 morning, the messenger at his door, Yunus comes   –.745   .745–.795 he goes to the messenger, they leave
//      .8–.845 he comes back   –.952 before him
//   B  .952–1 the two stones in two rings (art: the report ends before they are made)
//   reduced motion (data-rest .9): the lane by day, Yunus before him
const R0 = rng(559), F0 = () => S.khan.F;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const fillPoly = (q, pts, fs) => { q.beginPath(); pts.forEach((a, i) => (i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1]))); q.closePath(); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, c) => { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const lin = (q, x0, y0, x1, y1, st) => { const gr = q.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const rad = (q, x, y, r, st) => { const gr = q.createRadialGradient(x, y, 0, x, y, Math.max(.01, r)); st.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const keyAt = (K, v) => { let i = 1; while (i < K.length - 1 && v > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(seg(v, A[0], B[0])); return Array.isArray(A[1]) ? mixA(A[1], B[1], k) : mix(A[1], B[1], k); };
const oval = (q, x, y, rx, ry, c) => { q.fillStyle = c; q.beginPath(); q.ellipse(x, y, rx, ry, 0, 0, TAU); q.fill(); };
function grain(q, W, H, a) { q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore(); }

// ---------- A: the lane. The house fronts stand in the plane z = 12; an alley opens between Yunus's shop and his house ----------
const ZF = 12, EYE = 2.4, AL = [-1.35, 1.15], XL = -11, XR = 19;
const HADI = [3.25, 11.05], BY_HIM = [1.62, 10.35], AT_SHOP = [-2.7, 10.5], YSEAT = [-3.75, 11.62], RASUL = [-3.85, 10.35];
// [x0, x1, wall height, awning colours, craft]
const SHOPS = [[-8.6, -6, 3.5, ['#8f4a38', '#d8c7a4'], 'pots'], [-5.05, -2.35, 3.85, ['#2f5870', '#d9cdb2'], 'gems'], [7.6, 10, 3.4, ['#a9762f', '#e0cfa6'], 'jars'], [10.9, 13.5, 3.8, ['#5d6b3c', '#d8caa6'], 'cloth'], [14.4, 16.8, 3.5, ['#7c3f4a', '#d9c6a4'], 'wood']];
const WALLS = [[XL, -5.55, 3.5], [-5.55, AL[0], 3.85], [AL[1], 6.9, 4.05], [6.9, 10.45, 3.4], [10.45, 13.95, 3.8], [13.95, XR, 3.5]];
const BACK = [[-15, -11, 22, 6.4], [-11.4, -7.6, 20, 5.4], [-8.4, -4.4, 21, 6.6], [-4.9, -2.4, 19, 5.5], [2.6, 6.4, 20, 6.3], [6, 10.4, 22, 5.6], [10, 14.6, 20, 6.7], [14.2, 19, 21, 5.7], [18.4, 25, 20, 6.4]];
const PALMS = [[-13, 30, 12], [-8.8, 27, 10.5], [-5.6, 25, 9.8], [4.6, 26, 10.4], [8.2, 24, 9.6], [12.6, 28, 11.6], [19, 27, 10.8]];
const PEB = Array.from({ length: 1300 }, () => [R0(), R0(), R0()]);
// the craftsmen: [x, z, y of the seat, cloak, turban, craft]
const MEN = [[-7.3, 11.6, .42, [66, 58, 78], '#cfc2a4', 'hammer'], [-1.95, 11.1, 0, [74, 82, 66], '#d9d0ba', 'hammer'], [8.8, 11.6, .42, [58, 74, 82], '#c7b58e', 'wheel'], [12.2, 11.6, .42, [78, 62, 74], '#ded5c0', 'sew'], [15.6, 11.6, .42, [62, 70, 60], '#c9bb98', 'hammer'], [6.35, 10.7, 0, [70, 76, 92], '#d2c6a8', 'sew']];
const CLOTHS = [[-1.2, .7, '#33607e'], [-.45, .62, '#c08a3a'], [.2, .74, '#8a3b3a'], [.95, .5, '#5a7350']];
const YCOL = [56, 80, 112], YTUR = '#ece4d0', RCOL = [84, 48, 54], RTUR = '#39343c';

const camera = (W, H) => {
  const wide = W > 820, act = wide ? Math.max(W * .5, W * .96 - 560) : W, u = wide ? Math.min(act / 10.4, H * .098) : Math.min(W / 6.9, H * .07);
  const f = u * ZF, vy = H * (wide ? .7 : .75) - u * EYE, vx = wide ? act * .53 : W * .5;
  return { wide, u, f, vx, vy, P: (x, y, z) => [vx + f * x / z, vy - f * (y - EYE) / z] };
};
// a round-arched outline in the plane z
function archPts(P, z, x0, x1, ys) {
  const r = (x1 - x0) / 2, m = (x0 + x1) / 2, a = [P(x0, 0, z)];
  for (let i = 0; i <= 18; i++) { const t = Math.PI * (1 - i / 18); a.push(P(m + Math.cos(t) * r, ys + Math.sin(t) * r * 1.12, z)); }
  a.push(P(x1, 0, z)); return a;
}
// a wall face: lit plaster, its stains and cracks, a coping, the ends of the roof beams
function face(q, C, r, x0, x1, z, h, top, foot, detail = 1) {
  const { P, f } = C, a = P(x0, h, z), b = P(x1, 0, z), w = b[0] - a[0], hh = b[1] - a[1], m = f / z;
  q.fillStyle = lin(q, 0, a[1], 0, b[1], [[0, css(top)], [1, css(foot)]]); q.fillRect(a[0], a[1], w, hh);
  if (detail) {
    q.save(); q.beginPath(); q.rect(a[0], a[1], w, hh); q.clip();
    for (let i = 0; i < w * hh / (m * m) * 2.2; i++) { const x = a[0] + r() * w, y = a[1] + r() * hh, s = m * (.25 + r() * .7); q.fillStyle = rad(q, x, y, s, [[0, r() > .5 ? 'rgba(255,240,208,.13)' : 'rgba(96,66,44,.12)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - s, y - s, s * 2, s * 2); }
    for (let i = 0; i < (x1 - x0) * .8; i++) { let x = a[0] + r() * w, y = a[1] + r() * hh * .7; q.strokeStyle = 'rgba(88,60,40,.28)'; q.lineWidth = Math.max(.5, m * .012); q.beginPath(); q.moveTo(x, y); for (let k = 0; k < 4; k++) q.lineTo(x += (r() - .5) * m * .2, y += m * (.08 + r() * .12)); q.stroke(); }
    q.fillStyle = lin(q, 0, b[1] - m * .7, 0, b[1], [[0, 'rgba(92,62,42,0)'], [1, 'rgba(92,62,42,.34)']]); q.fillRect(a[0], b[1] - m * .7, w, m * .7);
    q.restore();
    for (let x = x0 + .3; x < x1 - .1; x += .62) { const s = P(x, h - .42, z); q.fillStyle = '#5c432e'; q.fillRect(s[0], s[1], m * .11, m * .1); q.fillStyle = 'rgba(70,46,32,.3)'; q.fillRect(s[0] + m * .04, s[1] + m * .1, m * .12, m * .24); }
  }
  q.fillStyle = css(mixA(top, [255, 246, 222], .45)); q.fillRect(a[0] - m * .04, a[1] - m * .1, w + m * .08, m * .13);
  q.fillStyle = 'rgba(80,54,38,.3)'; q.fillRect(a[0], a[1] + m * .03, w, m * .06);
}
// what each shop holds on its shelves
function goods(q, C, r, s) {
  const { P, f } = C, [x0, x1, , , kind] = s, m = f / 12.3;
  for (const y of [1.15, 1.72]) {
    const a = P(x0 + .12, y, 12.3), b = P(x1 - .12, y, 12.3); q.fillStyle = '#6d4c30'; q.fillRect(a[0], a[1], b[0] - a[0], m * .055);
    for (let x = x0 + .32; x < x1 - .2; x += .26 + r() * .12) {
      const [px, py] = P(x, y, 12.3), k = r();
      if (kind === 'pots') { oval(q, px, py - m * .11, m * .12, m * .1, css(mixA([120, 66, 34], [178, 110, 58], k))); oval(q, px - m * .04, py - m * .15, m * .03, m * .025, 'rgba(255,220,160,.6)'); q.fillStyle = '#8a5530'; q.fillRect(px - m * .07, py - m * .24, m * .14, m * .035); }
      else if (kind === 'jars') { const c = css(mixA([128, 92, 66], [92, 122, 122], k > .6 ? 1 : k * .4)); oval(q, px, py - m * .15, m * .1, m * .15, c); q.fillStyle = c; q.fillRect(px - m * .045, py - m * .36, m * .09, m * .1); oval(q, px - m * .035, py - m * .18, m * .02, m * .06, 'rgba(255,236,200,.35)'); }
      else if (kind === 'cloth') { const c = [[56, 92, 118], [150, 66, 56], [188, 142, 66], [96, 112, 74], [206, 192, 160]][k * 5 | 0]; for (let j = 0; j < 3; j++) { q.fillStyle = css(mixA(c, [0, 0, 0], j * .12)); q.fillRect(px - m * .12, py - m * (.08 + j * .085), m * .24, m * .075); } }
      else if (kind === 'wood') { q.strokeStyle = css(mixA([110, 74, 44], [160, 116, 70], k)); q.lineWidth = m * .03; q.beginPath(); q.arc(px, py - m * .15, m * .12, 0, TAU); for (let j = 0; j < 3; j++) { const an = j * 1.05 + k; q.moveTo(px - Math.cos(an) * m * .12, py - m * .15 - Math.sin(an) * m * .12); q.lineTo(px + Math.cos(an) * m * .12, py - m * .15 + Math.sin(an) * m * .12); } q.stroke(); }
      else { q.fillStyle = css(mixA([92, 62, 40], [134, 96, 60], k)); q.fillRect(px - m * .1, py - m * .13, m * .2, m * .13); q.fillStyle = 'rgba(236,204,140,.5)'; q.fillRect(px - m * .1, py - m * .09, m * .2, m * .018); oval(q, px, py - m * .06, m * .016, m * .016, '#e2b968'); }
    }
  }
}
function shop(q, C, r, s) {
  const { P, f } = C, [x0, x1, , [c0, c1]] = s, m = f / ZF, a = P(x0, 2.45, ZF), b = P(x1, 0, ZF);
  q.fillStyle = lin(q, 0, a[1], 0, b[1], [[0, '#1d1512'], [.6, '#3a2a20'], [1, '#54402f']]); q.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  goods(q, C, r, s);
  fillPoly(q, [P(x0, 2.45, ZF), P(x0 + .02, 2.45, ZF), P(x0 + .16, 2.3, 12.5), P(x0 + .16, 0, 12.5), P(x0, 0, ZF)], '#7a5e45'); // the jamb in the light
  q.fillStyle = '#6a4a30'; q.fillRect(a[0] - m * .14, a[1] - m * .16, b[0] - a[0] + m * .28, m * .18); q.fillStyle = 'rgba(255,220,170,.25)'; q.fillRect(a[0] - m * .14, a[1] - m * .16, b[0] - a[0] + m * .28, m * .03);
  // the raised floor he works on
  fillPoly(q, [P(x0 - .1, .42, 11.35), P(x1 + .1, .42, 11.35), P(x1, .42, 12.4), P(x0, .42, 12.4)], lin(q, 0, P(0, .42, 12.4)[1], 0, P(0, .42, 11.35)[1], [[0, '#7d6148'], [1, '#c9ab80']]));
  fillPoly(q, [P(x0 - .1, 0, 11.35), P(x0 - .1, .42, 11.35), P(x1 + .1, .42, 11.35), P(x1 + .1, 0, 11.35)], lin(q, 0, P(0, .42, 11.35)[1], 0, P(0, 0, 11.35)[1], [[0, '#a98a64'], [1, '#80634a']]));
  // the awning's shade, then the awning: striped cloth on two poles, its edge cut in scallops
  fillPoly(q, [P(x0 + .1, 0, 11.3), P(x1 + .7, 0, 11.3), P(x1 + .9, 0, 10.2), P(x0 + .3, 0, 10.2)], 'rgba(64,44,48,.3)');
  const y0 = P(0, 2.72, ZF)[1];
  q.fillStyle = 'rgba(64,44,48,.26)'; q.fillRect(a[0] - m * .2, y0, b[0] - a[0] + m * .5, m * .75);
  for (const x of [x0 - .12, x1 + .12]) { line(q, P(x, 0, 10.75), P(x, 2.22, 10.75), Math.max(1.4, m * .06), '#5a4030'); line(q, P(x - .015, 0, 10.75), P(x - .015, 2.22, 10.75), Math.max(.6, m * .016), 'rgba(255,224,176,.4)'); }
  const n = 9, X = (i) => mix(x0 - .22, x1 + .22, i / n), sag = (k) => .07 * Math.sin(k * Math.PI);
  for (let i = 0; i < n; i++) {
    const A = P(X(i), 2.8, ZF), B = P(X(i + 1), 2.8, ZF), D = P(X(i + 1), 2.24 - sag((i + 1) / n), 10.7), E = P(X(i), 2.24 - sag(i / n), 10.7), col = i % 2 ? c1 : c0;
    fillPoly(q, [A, B, D, E], col);
    q.fillStyle = col; q.beginPath(); q.moveTo(E[0], E[1]); q.quadraticCurveTo((D[0] + E[0]) / 2, Math.max(D[1], E[1]) + m * .3, D[0], D[1]); q.fill();
    q.fillStyle = 'rgba(40,26,30,.24)'; q.beginPath(); q.moveTo(E[0], E[1]); q.quadraticCurveTo((D[0] + E[0]) / 2, Math.max(D[1], E[1]) + m * .3, D[0], D[1]); q.fill();
  }
  fillPoly(q, [P(X(0), 2.8, ZF), P(X(n), 2.8, ZF), P(X(n), 2.24, 10.7), P(X(0), 2.24, 10.7)], lin(q, 0, y0, 0, P(0, 2.24, 10.7)[1], [[0, 'rgba(50,30,30,.34)'], [.5, 'rgba(255,240,206,.1)'], [1, 'rgba(255,240,206,.24)']]));
}
function paintLane(W, H, d, C, x0px, WW) {
  const { P, f } = C, Fk = F0(), r = rng(289), c = mk(WW * d, H * d), q = c.getContext('2d'); q.scale(d, d); q.translate(-x0px, 0); q.lineCap = 'round'; q.lineJoin = 'round';
  const air = [206, 208, 200], gy = P(0, 0, ZF)[1];
  for (const [x, z, h] of PALMS) { const [a, b] = P(x, 0, z); Fk.tree(q, a, b, f * h / z, 'palm', r, -1, .38 + (z - 24) * .03); }
  for (const [a, b, z, h] of BACK) { // the houses behind, paler with distance
    const k = .3 + (z - 19) * .08; face(q, C, r, a, b, z, h, mixA([226, 200, 160], air, k), mixA([196, 164, 124], air, k), 0);
    for (let x = a + .7; x < b - .7; x += 1.35) { const s = P(x, h - .9, z), m = f / z; q.fillStyle = css(mixA([92, 72, 62], air, k * .8)); q.beginPath(); q.roundRect(s[0], s[1], m * .42, m * .72, [m * .21, m * .21, 0, 0]); q.fill(); }
    const s = P(b, h, z), e = P(b + .9, 0, z); q.fillStyle = css(mixA([150, 122, 98], air, k)); q.fillRect(s[0] - 1, s[1], (e[0] - s[0]) * .5, e[1] - s[1]);
  }
  // the ground
  q.fillStyle = lin(q, 0, P(0, 0, 40)[1], 0, H, [[0, '#dcc7a0'], [.32, '#d3b88b'], [.6, '#bd9b70'], [1, '#7d5f45']]); q.fillRect(x0px, P(0, 0, 40)[1], WW, H);
  // the alley: its two walls in perspective, doors, a house closing it, awnings slung across
  const AZ = 34, [l, rr] = AL;
  face(q, C, r, l - 1, rr + 1, AZ, 5.6, mixA([232, 208, 168], air, .5), mixA([210, 182, 142], air, .45), 0);
  fillPoly(q, archPts(P, AZ - .1, -.75, .55, 1.9), css(mixA([110, 84, 68], air, .35)));
  fillPoly(q, [P(l, 0, ZF), P(l, 3.85, ZF), P(l, 4.6, AZ), P(l, 0, AZ)], lin(q, P(l, 0, ZF)[0], 0, P(l, 0, AZ)[0], 0, [[0, '#8a6a50'], [1, '#c4ac8a']]));
  fillPoly(q, [P(rr, 0, ZF), P(rr, 4.05, ZF), P(rr, 4.6, AZ), P(rr, 0, AZ)], lin(q, P(rr, 0, ZF)[0], 0, P(rr, 0, AZ)[0], 0, [[0, '#ecd3a6'], [1, '#dcc8a6']]));
  for (const [x, z, h] of [[l, 14, 2.1], [l, 18.5, 2.2], [l, 24, 2.1], [rr, 15.5, 2.1], [rr, 21, 2.2]]) { fillPoly(q, [P(x, 0, z), P(x, h, z), P(x, h, z + 1.3), P(x, 0, z + 1.3)], x === l ? '#3d2c24' : '#6b4c36'); fillPoly(q, [P(x, h, z - .1), P(x, h + .18, z - .1), P(x, h + .18, z + 1.4), P(x, h, z + 1.4)], '#59402d'); }
  fillPoly(q, [P(l, 0, ZF), P(l + 1.25, 0, ZF), P(l + 1.25, 0, AZ), P(l, 0, AZ)], 'rgba(72,52,58,.36)'); // the west wall's shade on the floor
  for (const [z, col] of [[27, '#b98b54'], [21.5, '#7d8f8a'], [16.8, '#a65f48']]) { const k = (z - ZF) / 30, cc = css(mixA(col.match(/\w\w/g).map((v) => parseInt(v, 16)), air, k)); q.fillStyle = cc; const a = P(l, 3.5, z), b = P(rr, 3.6, z), e = P(rr, 3.5, z + 2.4), g0 = P(l, 3.4, z + 2.4); q.beginPath(); q.moveTo(a[0], a[1]); q.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + f * .5 / z, b[0], b[1]); q.lineTo(e[0], e[1]); q.quadraticCurveTo((e[0] + g0[0]) / 2, e[1] + f * .5 / (z + 2.4), g0[0], g0[1]); q.closePath(); q.fill(); }
  // the front row
  for (const [a, b, h] of WALLS) face(q, C, r, a, b, ZF, h, a === AL[1] ? [240, 222, 184] : [228, 200, 156], a === AL[1] ? [216, 188, 144] : [200, 166, 122]);
  SHOPS.forEach((s) => shop(q, C, r, s));
  // his house: a plain arched door, one leaf open, a small lattice; a shelter of palm branches for the shade
  const m = f / ZF;
  fillPoly(q, archPts(P, ZF, 2.38, 4.12, 1.72), '#b08d63'); fillPoly(q, archPts(P, ZF, 2.52, 3.98, 1.68), lin(q, 0, P(0, 2.5, ZF)[1], 0, gy, [[0, '#1c1512'], [1, '#4b382a']]));
  fillPoly(q, [P(3.98, 0, ZF), P(3.98, 1.95, ZF), P(4.62, 1.85, 11.55), P(4.62, 0, 11.55)], lin(q, P(3.98, 0, ZF)[0], 0, P(4.62, 0, 11.55)[0], 0, [[0, '#5b3f29'], [1, '#86613e']]));
  for (const y of [.5, 1.35]) line(q, P(4.02, y, 11.98), P(4.58, y, 11.57), Math.max(1, m * .035), '#3a281b');
  for (const x of [1.55, 5.4]) { const [a, b] = P(x, 2.75, ZF), w = m * .62, h = m * .8; q.fillStyle = '#4a3527'; q.fillRect(a, b, w, h); q.strokeStyle = '#a98458'; q.lineWidth = Math.max(.7, m * .022); q.beginPath(); for (let i = 1; i < 5; i++) { q.moveTo(a + w * i / 5, b); q.lineTo(a + w * i / 5, b + h); } for (let i = 1; i < 6; i++) { q.moveTo(a, b + h * i / 6); q.lineTo(a + w, b + h * i / 6); } q.stroke(); q.strokeStyle = '#8a6844'; q.lineWidth = m * .05; q.strokeRect(a, b, w, h); }
  fillPoly(q, [P(2.05, 0, ZF), P(5.2, 0, ZF), P(5.35, 0, 10.25), P(2.2, 0, 10.25)], 'rgba(58,42,54,.36)');
  { const a = P(2.05, 2.45, ZF), b = P(5.1, 0, ZF); q.fillStyle = lin(q, 0, a[1], 0, b[1], [[0, 'rgba(58,42,54,.42)'], [1, 'rgba(58,42,54,.22)']]); q.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  fillPoly(q, [P(2.5, .015, 11.55), P(4.05, .015, 11.55), P(4.15, .015, 10.62), P(2.4, .015, 10.62)], '#a98f5e'); // a mat of palm leaf
  for (let i = 0; i < 9; i++) { const z = 10.68 + i * .1; line(q, P(2.44, .02, z), P(4.1, .02, z), Math.max(.5, m * .014), i % 2 ? 'rgba(86,64,36,.4)' : 'rgba(240,220,166,.35)'); }
  for (const x of [2.12, 4.95]) line(q, P(x, 0, 10.65), P(x, 2.5, 10.65), Math.max(1.6, m * .075), '#64472f');
  fillPoly(q, [P(1.95, 2.78, ZF), P(5.15, 2.78, ZF), P(5.2, 2.5, 10.6), P(1.9, 2.5, 10.6)], '#6e6a3e');
  for (let i = 0; i < 210; i++) { const x = 1.9 + r() * 3.3, z = 10.5 + r() * 1.45, a = P(x, 2.52 + (z - 10.6) * .2, z), len = m * (.22 + r() * .3), an = .9 + r() * 1.3; line(q, a, [a[0] + Math.cos(an) * len * .8, a[1] + Math.sin(an) * len * .42], Math.max(.7, m * .022), css(mixA([70, 72, 40], [186, 172, 104], r()), .9)); }
  // jars, a trough and baskets at the feet of the walls
  for (const [x, z, h, c0] of [[-5.45, 11.4, .62, [150, 104, 70]], [-5.75, 11.2, .44, [128, 86, 58]], [5.95, 11.5, .6, [170, 126, 86]], [7.15, 11.3, .74, [140, 96, 66]], [10.45, 11.3, .66, [156, 110, 74]], [10.75, 11.05, .42, [118, 92, 74]], [13.95, 11.3, .7, [146, 100, 68]]]) {
    const [a, b] = P(x, 0, z), s = f * h / z; oval(q, a + s * .28, b, s * .5, s * .09, 'rgba(56,38,44,.34)'); q.fillStyle = lin(q, a - s * .32, 0, a + s * .32, 0, [[0, css(mixA(c0, [255, 230, 190], .35))], [.5, css(c0)], [1, css(mixA(c0, [40, 26, 26], .5))]]);
    q.beginPath(); q.moveTo(a - s * .14, b); q.bezierCurveTo(a - s * .44, b - s * .4, a - s * .34, b - s * .74, a - s * .13, b - s * .82); q.lineTo(a - s * .16, b - s); q.lineTo(a + s * .16, b - s); q.lineTo(a + s * .13, b - s * .82); q.bezierCurveTo(a + s * .34, b - s * .74, a + s * .44, b - s * .4, a + s * .14, b); q.fill(); oval(q, a, b - s, s * .16, s * .04, '#3a2820');
  }
  // the lane's beaten earth: blots of light and dark, pebbles, the tracks of feet and hooves
  q.save(); q.beginPath(); q.rect(x0px, gy + 1, WW, H); q.clip();
  for (let i = 0; i < 90; i++) { const z = 1 / mix(1 / 11, 1 / 3.2, r()), [x, y] = P(mix(XL, XR, r()) * z / ZF, 0, z), s = f * (.5 + r()) / z; q.save(); q.translate(x, y); q.scale(1, .26); q.fillStyle = rad(q, 0, 0, s, [[0, r() > .5 ? 'rgba(255,238,204,.12)' : 'rgba(86,58,40,.12)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(-s, -s, s * 2, s * 2); q.restore(); }
  for (const [a, b, k] of PEB) { const z = 1 / mix(1 / 11.8, 1 / 3.2, b), [x, y] = P(mix(XL, XR, a) * z / ZF, 0, z), s = Math.max(.5, f * (.012 + k * .02) / z); oval(q, x + s * .5, y + s * .3, s, s * .5, 'rgba(70,46,34,.24)'); oval(q, x, y, s, s * .55, k > .5 ? 'rgba(244,226,190,.5)' : 'rgba(134,100,72,.5)'); }
  q.restore();
  q.save(); q.globalCompositeOperation = 'source-atop'; q.translate(x0px, 0); grain(q, WW, H, .1); q.restore();
  const n = mk(c.width, c.height), g = n.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(13,19,44,.8)'; g.fillRect(0, 0, n.width, n.height); // the same lane by night
  return { day: c, night: n };
}

// ---------- B: the bench ----------
const benchCam = (W, H) => { const wide = W > 820, act = wide ? Math.max(W * .5, W * .96 - 560) : W; return { wide, cx: act * .5, cy: H * (wide ? .62 : .71), s: wide ? Math.min(act * .2, H * .2) : Math.min(W * .24, H * .13) }; };
function paintBench(W, H, d, B) {
  const c = mk(W * d, H * d), q = c.getContext('2d'), r = rng(288), { cx, cy, s } = B, by = cy - s * 1.75; q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  q.fillStyle = lin(q, 0, 0, 0, by, [[0, '#2b201b'], [1, '#6d5240']]); q.fillRect(0, 0, W, by + 2); // the shop's wall, out of focus
  for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * by, z = s * (.5 + r()); q.fillStyle = rad(q, x, y, z, [[0, r() > .5 ? 'rgba(220,176,124,.09)' : 'rgba(20,12,12,.12)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(x - z, y - z, z * 2, z * 2); }
  const wx = cx - s * 1.5, wy = by - s * 2.35, ww = s * 1.5, wh = s * 1.9; // the window the daylight comes by
  q.fillStyle = lin(q, 0, wy, 0, wy + wh, [[0, '#bcd4dc'], [1, '#f4e6c4']]); q.beginPath(); q.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 0, 0]); q.fill();
  q.strokeStyle = '#3c2a20'; q.lineWidth = s * .05; q.beginPath(); for (let i = 1; i < 4; i++) { q.moveTo(wx + ww * i / 4, wy + (i === 2 ? 0 : ww * .08)); q.lineTo(wx + ww * i / 4, wy + wh); } for (let i = 1; i < 4; i++) { q.moveTo(wx, wy + wh * i / 4 + s * .06); q.lineTo(wx + ww, wy + wh * i / 4 + s * .06); } q.stroke(); q.lineWidth = s * .11; q.strokeStyle = '#8c6c50'; q.beginPath(); q.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 0, 0]); q.stroke();
  q.fillStyle = '#4a3324'; q.fillRect(0, by - s * .42, W, s * .07); // a shelf with his boxes
  for (let x = cx + s * .5; x < W; x += s * (.5 + r() * .2)) { const w = s * .38, h = s * (.24 + r() * .22), k = r(); q.fillStyle = css(mixA([84, 58, 40], [122, 86, 58], k)); q.fillRect(x, by - s * .42 - h, w, h); q.fillStyle = 'rgba(232,196,132,.35)'; q.fillRect(x, by - s * .42 - h * .7, w, s * .02); }
  q.fillStyle = lin(q, 0, by, 0, H, [[0, '#8d6747'], [.35, '#a67c55'], [1, '#4a3324']]); q.fillRect(0, by, W, H - by); // the bench: planks running away from us
  q.save(); q.beginPath(); q.rect(0, by, W, H - by); q.clip();
  for (let i = -9; i < 26; i++) { const a = cx + (i - .4) * s * 1.05, b = cx + (i - .4) * s * 1.75; line(q, [a, by], [b, H], s * .022, 'rgba(46,28,20,.6)'); for (let k = 1; k < 9; k++) { const o = k / 9 + (r() - .5) * .06; line(q, [a + s * 1.05 * o, by], [b + s * 1.75 * o, H], Math.max(.5, s * .006), `rgba(${r() > .5 ? '236,194,140' : '58,36,24'},${(.08 + r() * .14).toFixed(3)})`); } }
  q.restore();
  q.fillStyle = 'rgba(255,226,176,.3)'; q.fillRect(0, by, W, s * .035);
  q.save(); q.globalCompositeOperation = 'lighter'; fillPoly(q, [[cx - s * 1.7, by], [cx + s * .3, by], [cx + s * 2.1, H], [cx - s * 1.5, H]], lin(q, 0, by, 0, H, [[0, 'rgba(255,214,150,.26)'], [1, 'rgba(255,214,150,.03)']])); q.restore();
  // a square of linen under the stone
  const cl = [[-1.5, -.78], [-.4, -.86], [.6, -.8], [1.46, -.84], [1.62, 0], [1.76, .86], [.5, .94], [-.6, .88], [-1.78, .93], [-1.66, .1]].map(([a, b]) => [cx + a * s, cy + b * s]);
  fillPoly(q, cl.map(([a, b]) => [a + s * .07, b + s * .09]), 'rgba(36,20,14,.42)'); fillPoly(q, cl, lin(q, cx - s * 1.6, cy - s, cx + s * 1.6, cy + s, [[0, '#f4ead4'], [.55, '#e0d2b6'], [1, '#b9a688']]));
  for (const [a, b, e, h] of [[-1.3, -.5, -.7, .7], [.9, -.72, 1.35, .5], [-.3, .8, .5, .62], [1.1, .3, 1.6, .7]]) { line(q, [cx + a * s, cy + b * s], [cx + e * s, cy + h * s], s * .035, 'rgba(120,98,72,.2)'); line(q, [cx + a * s + s * .03, cy + b * s], [cx + e * s + s * .03, cy + h * s], s * .02, 'rgba(255,250,236,.5)'); }
  // his tools: gravers laid by, a bowl of water, a small bow for the drill
  const tool = (x, y, an, len, c0) => { q.save(); q.translate(cx + x * s, cy + y * s); q.rotate(an); q.fillStyle = 'rgba(30,16,12,.4)'; q.fillRect(s * .03, s * .05, len * s, s * .06); q.fillStyle = lin(q, 0, -s * .03, 0, s * .03, [[0, '#dfe2e0'], [1, '#6e6f70']]); q.beginPath(); q.moveTo(0, 0); q.lineTo(s * .1, -s * .025); q.lineTo(len * s * .6, -s * .025); q.lineTo(len * s * .6, s * .025); q.lineTo(s * .1, s * .025); q.fill(); q.fillStyle = lin(q, 0, -s * .07, 0, s * .07, [[0, c0], [1, '#3a2418']]); q.beginPath(); q.roundRect(len * s * .56, -s * .065, len * s * .44, s * .13, s * .06); q.fill(); q.restore(); };
  tool(-2.15, -.72, 1.75, 1.15, '#a4683c'); tool(-1.95, -.7, 1.68, 1.05, '#7a4a30');
  if (B.wide) { tool(-2.4, -.68, 1.82, 1.2, '#8b5a34'); }
  { const x = cx + s * 1.5, y = cy - s * 1.28, w = s * .42; oval(q, x + w * .2, y + w * .3, w * 1.05, w * .4, 'rgba(30,16,12,.4)'); q.fillStyle = lin(q, x - w, 0, x + w, 0, [[0, '#c98b56'], [1, '#6a3f28']]); q.beginPath(); q.moveTo(x - w, y); q.quadraticCurveTo(x - w * .8, y + w * .72, x, y + w * .74); q.quadraticCurveTo(x + w * .8, y + w * .72, x + w, y); q.fill(); oval(q, x, y, w, w * .32, '#e0a56c'); oval(q, x, y + w * .02, w * .88, w * .26, '#5f8a98'); oval(q, x - w * .3, y - w * .04, w * .3, w * .07, 'rgba(240,250,250,.65)'); }
  q.fillStyle = rad(q, cx, cy, Math.max(W, H) * .8, [[0, 'rgba(14,8,8,0)'], [.35, 'rgba(14,8,8,.05)'], [1, 'rgba(14,8,8,.72)']]); q.fillRect(0, 0, W, H);
  grain(q, W, H, .12);
  return c;
}
// the stone: an oval cut in facets, lit from the window at the upper left (colour and cut are art; nothing legible on it)
function gem(g, x, y, rx, ry, T) {
  const N = 16, E = (i, k) => { const a = (i + .5) / N * TAU; return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; };
  for (let i = 0; i < N; i++) {
    const a = (i + 1) / N * TAU, l = .5 - .5 * Math.cos(a - 3.9), tw = .07 * Math.sin(T * .9 + i * 2.4), c = (k) => css(mixA([72, 8, 26], [240, 84, 88], c01(k + tw)));
    fillPoly(g, [E(i, 1), E(i + 1, 1), E(i + .5, .8)], c(1 - l)); fillPoly(g, [E(i, 1), E(i + .5, .8), E(i - .5, .8)], c((1 - l) * .8 + (i % 2) * .16)); fillPoly(g, [E(i - .5, .8), E(i + .5, .8), E(i + .5, .56), E(i - .5, .56)], c(l * .62 + (i % 3) * .1));
  }
  g.beginPath(); for (let i = 0; i < N; i++) { const e = E(i + .5, .575); i ? g.lineTo(e[0], e[1]) : g.moveTo(e[0], e[1]); } g.closePath();
  g.fillStyle = lin(g, x - rx * .5, y - ry * .5, x + rx * .5, y + ry * .5, [[0, '#f0808a'], [.35, '#b8283f'], [1, '#6e0f26']]); g.fill();
  g.strokeStyle = 'rgba(255,206,200,.5)'; g.lineWidth = Math.max(.6, rx * .012); g.stroke();
  g.fillStyle = 'rgba(255,240,234,.75)'; g.beginPath(); g.ellipse(x - rx * .27, y - ry * .3, rx * .17, ry * .07, -.45, 0, TAU); g.fill();
}
const CRACK = [[.06, -1.1], [-.02, -.72], [.1, -.44], [-.05, -.12], [.07, .16], [-.06, .5], [.04, .76], [-.02, 1.1]];
function drawBench(g, p, T, W, H, B) {
  const { cx, cy, s } = B, Fk = F0(), end = p > .7;
  const cast = (x, y, w, h) => { g.save(); g.translate(x + w * .3, y + h * .42); g.scale(1, h / w); g.fillStyle = rad(g, 0, 0, w * 1.25, [[0, 'rgba(70,8,20,.62)'], [.6, 'rgba(150,34,44,.3)'], [1, 'rgba(190,60,60,0)']]); g.fillRect(-w * 1.3, -w * 1.3, w * 2.6, w * 2.6); g.restore(); };
  if (end) { // two rings, a stone in each
    const k = reduced ? 1 : smooth(seg(p, .955, .988));
    for (const sd of [-1, 1]) {
      const x = cx + sd * s * .7, y = cy - s * .06, r = s * .36, by = y + r * 1.12;
      g.lineCap = 'butt'; g.strokeStyle = 'rgba(60,36,20,.34)'; g.lineWidth = r * .2; g.beginPath(); g.ellipse(x + r * .22, by + r * .16, r * .78, r * .62, 0, 0, TAU); g.stroke();
      g.strokeStyle = lin(g, x - r, by - r, x + r, by + r, [[0, '#fbe6a4'], [.4, '#cf9d42'], [.7, '#8b6022'], [1, '#e6c06a']]); g.lineWidth = r * .19; g.beginPath(); g.ellipse(x, by, r * .78, r * .62, 0, 0, TAU); g.stroke();
      cast(x, y, r, r * .92);
      oval(g, x, y, r * 1.2, r * 1.12, '#7d541c'); g.fillStyle = lin(g, x - r, y - r, x + r, y + r, [[0, '#ffeeb4'], [.45, '#d7a74c'], [1, '#8c6124']]); g.beginPath(); g.ellipse(x, y - r * .04, r * 1.16, r * 1.08, 0, 0, TAU); g.fill();
      for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; oval(g, x + Math.cos(a) * r * 1.06, y - r * .04 + Math.sin(a) * r * .98, r * .05, r * .05, i > 13 && i < 24 ? '#fff0bc' : '#a97a30'); }
      gem(g, x, y - r * .04, r * .92, r * .84, T);
      g.globalCompositeOperation = 'lighter'; Fk.glow(g, x - r * .3, y - r * .34, r * (.7 + .5 * k), '255,232,206', .4 * k * (.8 + .2 * Math.sin(T * 1.4 + sd))); g.globalCompositeOperation = 'source-over';
    }
    return;
  }
  const crack = seg(p, .3, .312), part = ease.out(seg(p, .312, .345)), rx = s * .8, ry = s * .6;
  if (part <= 0) {
    cast(cx, cy, rx, ry); gem(g, cx, cy, rx, ry, T);
    if (crack > 0) { g.beginPath(); CRACK.forEach(([a, b], i) => { const y = cy + Math.min(b, -1.1 + crack * 2.2) * ry; i ? g.lineTo(cx + a * rx, y) : g.moveTo(cx + a * rx, y); }); g.save(); g.clip(new Path2D((() => { let q = ''; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU; q += `${i ? 'L' : 'M'}${cx + Math.cos(a) * rx} ${cy + Math.sin(a) * ry}`; } return q + 'Z'; })())); g.strokeStyle = '#2c0410'; g.lineWidth = s * .03; g.stroke(); g.strokeStyle = 'rgba(255,220,214,.8)'; g.lineWidth = s * .009; g.stroke(); g.restore(); }
  } else for (const sd of [-1, 1]) {
    g.save(); g.translate(cx + sd * s * .21 * part, cy + (sd > 0 ? s * .05 * part : 0)); g.rotate(sd * .13 * part);
    cast(sd * rx * .45, 0, rx * .56, ry * .95);
    const side = CRACK.map(([a, b]) => [a * rx, b * ry]);
    g.save(); g.beginPath(); side.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.lineTo(sd * rx * 1.2, ry * 1.1); g.lineTo(sd * rx * 1.2, -ry * 1.1); g.closePath(); g.clip(); g.beginPath(); g.ellipse(0, 0, rx * .985, ry * .985, 0, 0, TAU); g.clip(); gem(g, 0, 0, rx, ry, T);
    g.beginPath(); side.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.strokeStyle = 'rgba(56,4,18,.7)'; g.lineWidth = s * .11; g.stroke(); g.strokeStyle = 'rgba(255,196,190,.85)'; g.lineWidth = s * .022; g.stroke(); g.restore(); g.restore();
  }
  // the graver in his sleeve: it comes to the stone, works, and draws back when the stone breaks
  const inn = smooth(seg(p, .235, .255)) * (1 - smooth(seg(p, .312, .335))), wk = seg(p, .255, .3);
  if (inn > .01) {
    const hx = cx + rx * (.02 + .2 * Math.cos(wk * 19)) + s * 2.2 * (1 - inn), hy = cy + ry * (-.05 + .16 * Math.sin(wk * 25)) + s * 1.7 * (1 - inn);
    g.save(); g.translate(hx, hy); g.rotate(.66);
    g.fillStyle = 'rgba(40,14,14,.3)'; g.fillRect(s * .1, s * .1, s * 1.6, s * .12);
    g.fillStyle = lin(g, 0, -s * .04, 0, s * .04, [[0, '#f0f2ee'], [1, '#6a6c70']]); g.beginPath(); g.moveTo(0, 0); g.lineTo(s * .16, -s * .035); g.lineTo(s * .8, -s * .035); g.lineTo(s * .8, s * .035); g.lineTo(s * .16, s * .035); g.fill();
    g.fillStyle = lin(g, 0, -s * .1, 0, s * .1, [[0, '#b9794a'], [1, '#4c2e1e']]); g.beginPath(); g.roundRect(s * .7, -s * .09, s * .8, s * .18, s * .08); g.fill();
    g.fillStyle = lin(g, 0, -s * .5, 0, s * .6, [[0, css(mixA(YCOL, [230, 220, 200], .3))], [.5, css(YCOL)], [1, css(mixA(YCOL, [10, 12, 24], .6))]]); // the sleeve closed over the hand
    g.beginPath(); g.moveTo(s * 1.0, -s * .16); g.quadraticCurveTo(s * .9, s * .02, s * 1.02, s * .2); g.quadraticCurveTo(s * 1.9, s * .6, s * 5, s * 1); g.lineTo(s * 5, -s * 1); g.quadraticCurveTo(s * 1.9, -s * .56, s * 1.0, -s * .16); g.fill();
    g.strokeStyle = 'rgba(12,16,30,.4)'; g.lineWidth = s * .03; g.beginPath(); g.moveTo(s * 1.15, -s * .04); g.quadraticCurveTo(s * 1.8, -s * .1, s * 2.8, -s * .4); g.moveTo(s * 1.15, s * .1); g.quadraticCurveTo(s * 1.9, s * .22, s * 3, s * .34); g.stroke();
    g.restore();
  }
}

// ---------- the people of the lane ----------
const DARK = [26, 24, 30];
function seated(g, x, y, h, c, tc, k) { // k 0..1 night; the head a plain dark shape under the turban
  const Fk = F0(), col = mixA(c, DARK, k * .55); g.save(); g.translate(0, -h * .012); Fk.sit(g, x, y, h, css(mixA(col, [255, 226, 176], .34 * (1 - k)))); g.restore();
  Fk.sit(g, x, y, h, css(col)); g.save(); g.translate(x, y); g.scale(h, h);
  g.strokeStyle = 'rgba(12,12,20,.35)'; g.lineWidth = .014; g.beginPath(); g.moveTo(-.22, -.07); g.quadraticCurveTo(0, -.15, .2, -.05); g.moveTo(-.06, -.46); g.quadraticCurveTo(-.02, -.3, -.08, -.14); g.stroke();
  oval(g, 0, -.54, .066, .066, css(DARK)); oval(g, 0, -.585, .09, .048, tc); oval(g, 0, -.62, .06, .032, tc); g.restore();
}
function onFoot(g, x, y, h, dir, o, c, tc) {
  F0().manM(g, x, y, h, dir, o, css(c), css(mixA(c, [255, 230, 184], .45)));
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate((o.bow || 0) * .9); g.translate(0, .48);
  oval(g, .025, -.918, .064, .066, css(DARK)); g.fillStyle = tc; g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(110,88,60,.55)'; g.lineWidth = .01; g.beginPath(); g.moveTo(-.055, -.95); g.quadraticCurveTo(.02, -.985, .105, -.965); g.stroke(); g.restore();
}
// Yunus at p: where he is, whether he walks (the way it goes tied to the scroll)
const TREK = [[.085, .135, AT_SHOP, BY_HIM], [.49, .53, BY_HIM, AT_SHOP], [.597, .635, AT_SHOP, BY_HIM], [.745, .768, BY_HIM, AT_SHOP], [.775, .797, AT_SHOP, [-9.6, 10.5]], [.8, .848, [-9.6, 10.5], BY_HIM]];
function yunus(p) {
  if (reduced) return { x: BY_HIM[0], z: BY_HIM[1], dir: 1 };
  if (p < .085 || (p > .54 && p < .597)) return { x: YSEAT[0], z: YSEAT[1], sit: 1 };
  let at = AT_SHOP, dir = 1;
  for (const [a, b, A, B] of TREK) {
    if (p < a) break;
    dir = Math.sign(B[0] - A[0]); at = B;
    if (p < b) { const k = mix(seg(p, a, b), smooth(seg(p, a, b)), .5), x = mix(A[0], B[0], k); return { x, z: mix(A[1], B[1], k), dir, walk: 1, ph: Math.abs(x - A[0]) * 4.2 }; }
  }
  return { x: at[0], z: at[1], dir: at === BY_HIM ? 1 : dir };
}
const PAN = [[.08, -3.1], [.135, 2.35], [.49, 2.35], [.53, -3.1], [.6, -3.1], [.64, 2.35], [.745, 2.35], [.768, -3.2], [.803, -3.2], [.848, 2.35], [1, 2.35]];
const NIGHT = [[.485, 0], [.532, .8], [.545, 1], [.572, 1], [.6, .42], [.628, 0]];
const SUN = [[0, .15], [.49, .85], [.54, 1.1], [.545, -1.1], [.6, -1], [.75, -.6], [.94, -.12]]; // the shadows' lean, east in the afternoon, west in the morning
const SKY0 = [[0, [74, 122, 158]], [.4, [82, 122, 154]], [.51, [92, 84, 116]], [.54, [10, 15, 36]], [.572, [12, 18, 42]], [.6, [74, 92, 134]], [.65, [88, 134, 170]], [1, [70, 122, 162]]];
const SKY1 = [[0, [226, 226, 208]], [.4, [240, 222, 184]], [.51, [246, 160, 98]], [.54, [36, 44, 78]], [.572, [44, 50, 84]], [.6, [248, 188, 146]], [.65, [246, 226, 190]], [1, [226, 228, 212]]];
const STARS = Array.from({ length: 90 }, () => [R0(), R0() ** 1.4, .5 + R0() * .9, R0() * TAU]);
const CLOUDS = Array.from({ length: 7 }, () => [R0(), .1 + R0() * .6, .16 + R0() * .22, .01 + R0() * .012]);

function drawLane(g, p, T, W, H, C, st, d) {
  const { P, f, u } = C, Fk = F0(), nk = reduced ? 0 : keyAt(NIGHT, p), sun = reduced ? .3 : keyAt(SUN, p), out = p > .54 && p < .597 && !reduced;
  // the sky and its thin clouds, the stars
  g.fillStyle = lin(g, 0, 0, 0, C.vy, [[0, css(keyAt(SKY0, p))], [1, css(keyAt(SKY1, p))]]); g.fillRect(0, 0, W, H);
  for (const [a, b, l, h] of CLOUDS) { const x = ((a + p * .12) % 1.2 - .1) * W, y = b * C.vy, rx = l * W; g.save(); g.translate(x, y); g.scale(1, h * H / rx); g.fillStyle = rad(g, 0, 0, rx, [[0, `rgba(255,244,226,${(.5 * (1 - nk * .85)).toFixed(3)})`], [1, 'rgba(255,244,226,0)']]); g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); }
  if (nk > .6) for (const [a, b, r, ph] of STARS) oval(g, a * W, b * C.vy, r, r, `rgba(236,238,250,${(seg(nk, .6, 1) * (.5 + .3 * Math.sin(T * 1.3 + ph))).toFixed(3)})`);
  const pan = C.wide ? Math.sin(p * Math.PI) * -u * .18 : -(reduced ? 2.35 : keyAt(PAN, p)) * u;
  g.save(); g.translate(pan, 0);
  g.drawImage(st.L.day, st.x0, 0, st.WW, H); if (nk > 0) { g.globalAlpha = nk; g.drawImage(st.L.night, st.x0, 0, st.WW, H); g.globalAlpha = 1; }
  // dyed cloths on a line across the alley's mouth
  { const a = P(AL[0], 3.55, 12.2), b = P(AL[1], 3.6, 12.2), m = f / 12.2; g.strokeStyle = '#4c382a'; g.lineWidth = Math.max(.7, m * .018); g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + m * .16, b[0], b[1]); g.stroke();
    for (const [x, h, c] of CLOTHS) { const [px, py] = P(x - .12, 3.5, 12.2), w = m * .46, hh = m * h, sw = Math.sin(T * 1.1 + x * 3) * m * .05, col = mixA(c.match(/\w\w/g).map((v) => parseInt(v, 16)), DARK, nk * .8); g.fillStyle = lin(g, px, 0, px + w, 0, [[0, css(mixA(col, [255, 240, 210], .22 * (1 - nk)))], [.5, css(col)], [1, css(mixA(col, [20, 16, 26], .35))]]); g.beginPath(); g.moveTo(px, py); g.lineTo(px + w, py); g.quadraticCurveTo(px + w + sw * .4, py + hh * .6, px + w + sw, py + hh); g.quadraticCurveTo(px + w * .5 + sw, py + hh + m * .06, px + sw, py + hh); g.quadraticCurveTo(px + sw * .4, py + hh * .6, px, py); g.fill(); } }
  const shade = (x, z, w, a = .32) => { const [px, py] = P(x, 0, z), m = f / z, l = sun * w * 2.1; g.fillStyle = `rgba(48,34,46,${a * (1 - nk * .8)})`; g.beginPath(); g.ellipse(px + m * l * .55, py, m * (w + Math.abs(l) * .5), m * .1, 0, 0, TAU); g.fill(); };
  const all = [];
  // far passers in the alley, a man and a laden beast crossing: their way goes with the scroll
  if (!out) {
    for (const [a, z0, z1, x, c, tc] of [[0, 30, 15.5, -.35, [82, 78, 92], '#d8ceb8'], [.5, 16, 31, .3, [92, 76, 72], '#c6b894']]) { const k = (p * 1.6 + a) % 1, z = mix(z0, z1, k), [px, py] = P(x, 0, z), air = seg(z, 12, 40) * .6; all.push([z, () => onFoot(g, px, py, f * 1.68 / z, 1, { pose: 1, ph: p * 260 }, mixA(c, [206, 196, 176], air), tc)]); }
    MEN.forEach(([x, z, y0, c, tc, craft], i) => all.push([z, () => {
      const [px, py] = P(x, y0, z), h = f * 1.7 / z; if (!y0) shade(x, z, .42); seated(g, px, py, h, c, tc, nk * .6);
      const bt = T * (craft === 'hammer' ? 3.2 : 1.7) + i * 1.9, hit = craft === 'hammer' ? Math.abs(Math.sin(bt)) : .5 + .5 * Math.sin(bt), col = css(mixA(c, [10, 10, 18], .25));
      const ax = px + h * .27, ay = py - h * (.18 + (craft === 'hammer' ? hit * .16 : hit * .05));
      if (craft === 'hammer') { const cop = i === 4 ? '#8a6240' : '#b06f3a'; oval(g, px + h * .33, py - h * .06, h * .1, h * .075, cop); oval(g, px + h * .3, py - h * .085, h * .03, h * .02, 'rgba(255,226,170,.7)'); }
      else if (craft === 'wheel') { oval(g, px + h * .32, py - h * .02, h * .15, h * .04, '#6b4c36'); oval(g, px + h * .32, py - h * .1, h * .07, h * .09, '#a8744e'); oval(g, px + h * .32, py - h * .18, h * .05, h * .014, '#4c2f22'); }
      else { g.fillStyle = i === 3 ? '#2f5f7c' : '#b98a40'; g.beginPath(); g.moveTo(px - h * .05, py - h * .13); g.quadraticCurveTo(px + h * .2, py - h * .24, px + h * .33, py - h * .1); g.lineTo(px + h * .36, py); g.lineTo(px + h * .02, py); g.fill(); }
      g.fillStyle = col; g.beginPath(); Fk.limb(g, [[px + h * .12, py - h * .41], [px + h * .22, py - h * .28], [ax, ay]], [h * .05, h * .042, h * .034]); g.fill();
      if (craft === 'hammer') { line(g, [ax, ay], [ax + h * .1, ay - h * .03], h * .02, '#5c4028'); g.fillStyle = '#4a4a50'; g.fillRect(ax + h * .075, ay - h * .06, h * .035, h * .075); }
    }]));
    const bx = mix(.3, -10.5, seg(p, -.05, .1)), b2 = mix(7.2, 18, seg(p, .597, .8)); // a laden beast and its man, once each day; they never pass before him
    for (const [x, dir, z, on] of [[bx, -1, 9.1, p < .1], [b2, 1, 9.2, p > .597 && p < .8]]) if (on && !reduced) all.push([z, () => {
      const [px, py] = P(x, 0, z), m = f / z; shade(x, z, .75); Fk.beast(g, px, py, m * 1.12, '#6e655e', dir, x * .55, 1);
      g.fillStyle = '#a5794a'; g.beginPath(); g.ellipse(px - m * .05 * dir, py - m * .92, m * .34, m * .26, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(70,44,26,.6)'; g.lineWidth = m * .025; g.beginPath(); for (const o of [-.16, 0, .16]) { g.moveTo(px + m * (o - .05 * dir), py - m * 1.15); g.quadraticCurveTo(px + m * (o - .02 * dir), py - m * .92, px + m * (o - .05 * dir), py - m * .69); } g.stroke();
      const mx = x - dir * 1.25, q = P(mx, 0, z); shade(mx, z, .24); onFoot(g, q[0], q[1], m * 1.68, dir, { pose: 1, ph: Math.abs(x) * 4.4 }, [78, 84, 70], '#cdbf9c');
    }]);
  }
  // his place in the shade of his door
  if (!out) all.push([HADI[1], () => {
    const [x, y] = P(HADI[0], .02, HADI[1]), h = f * 1.74 / HADI[1];
    oval(g, x, y, h * .32, h * .05, 'rgba(40,28,36,.4)');
    Holy.draw(g, { who: 'hadi', pose: 'sit', x, y, h, t: T, amb: 1 - nk * .5, glow: .14 });
  }]);
  // Yunus; the messenger, one man, at Yunus's door the next morning
  const Y = yunus(p);
  all.push([Y.sit ? 11.6 : Y.z, () => {
    if (Y.sit) {
      const [x, y] = P(Y.x, .42, Y.z), h = f * 1.7 / Y.z; seated(g, x, y, h, YCOL, nk > .3 ? '#a89a80' : YTUR, nk * .7);
      const lit = nk > .3, bx = x + h * .34; g.fillStyle = lit ? '#5d4028' : '#8a6340'; g.fillRect(bx - h * .15, y - h * .14, h * .36, h * .035); g.fillRect(bx - h * .12, y - h * .11, h * .03, h * .11); g.fillRect(bx + h * .15, y - h * .11, h * .03, h * .11);
      if (nk < .3) { oval(g, bx, y - h * .155, h * .022, h * .017, '#c5304a'); g.fillStyle = css(mixA(YCOL, DARK, .25)); g.beginPath(); Fk.limb(g, [[x + h * .12, y - h * .41], [x + h * .23, y - h * .3], [bx - h * .02, y - h * (.19 + .012 * Math.sin(T * 3))]], [h * .05, h * .042, h * .032]); g.fill(); }
      else { oval(g, bx - h * .05, y - h * .152, h * .016, h * .013, '#c5304a'); oval(g, bx - h * .008, y - h * .152, h * .016, h * .013, '#c5304a'); oval(g, bx + h * .13, y - h * .16, h * .045, h * .02, '#9a6a3a'); }
      return;
    }
    const [x, y] = P(Y.x, 0, Y.z), h = f * 1.7 / Y.z; shade(Y.x, Y.z, .24); onFoot(g, x, y, h, Y.dir, Y.walk ? { pose: 1, ph: Y.ph } : { bow: Math.abs(Y.x - BY_HIM[0]) < .1 ? .13 : 0 }, mixA(YCOL, DARK, nk * .5), YTUR);
  }]);
  if (!reduced && p > .597 && p < .8) { const k = seg(p, .775, .797), x = mix(RASUL[0], -10.6, k); all.push([RASUL[1] - .02, () => { const q = P(x, 0, RASUL[1]), h = f * 1.74 / RASUL[1]; shade(x, RASUL[1], .24); onFoot(g, q[0], q[1], h, k > 0 ? -1 : p > .745 ? 1 : -1, k > 0 && k < 1 ? { pose: 1, ph: Math.abs(x) * 4.2 } : {}, RCOL, RTUR); }]); }
  all.sort((a, b) => b[0] - a[0]).forEach((e) => e[1]());
  // the lamp of his shop by night
  if (Y.sit && nk > .3) { const [x, y] = P(YSEAT[0], .42, YSEAT[1]), h = f * 1.7 / YSEAT[1], fl = .92 + .08 * Math.sin(T * 9) * Math.sin(T * 5.3), a = seg(nk, .3, .9) * fl, lx = x + h * .5, ly = y - h * .2; g.globalCompositeOperation = 'lighter'; Fk.glow(g, lx + u * .5, ly, u * 2.9, '255,150,70', .16 * a); Fk.glow(g, lx, ly, u * .7, '255,206,130', .7 * a); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(255,240,196,${a})`; g.beginPath(); g.ellipse(lx, ly, h * .014, h * .036, 0, 0, TAU); g.fill(); }
  g.restore();
  // the day's own light over all of it: gold toward evening, rose at dawn; the near ground falls into shade
  const w = reduced ? .12 : keyAt([[0, .1], [.35, .16], [.48, .4], [.52, .6], [.545, 0], [.572, 0], [.6, .45], [.68, .16], [1, .08]], p);
  g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(255,150,70,${w})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  g.fillStyle = lin(g, 0, H * .82, 0, H, [[0, 'rgba(20,13,14,0)'], [1, 'rgba(20,13,14,.55)']]); g.fillRect(0, H * .82, W, H * .18);
}

const CUTS = [.222, .387, .54, .597, .952];
S.naqqash = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H, T = reduced && t === 0 ? 1.3 : t; // a still page: the picture keeps one screen at the stage's foot
    const key = `${W}x${H}x${d}`, bench = (p >= CUTS[0] && p < CUTS[1]) || p >= CUTS[4];
    if (st.key !== key) { st.key = key; st.C = camera(W, H); st.B = benchCam(W, H); st.L = st.BL = null; const m = st.C.wide ? st.C.u * .3 : st.C.u * 3.4; st.x0 = -m; st.WW = W + m * 2; }
    if (!st.L) st.L = paintLane(W, H, d, st.C, st.x0, st.WW);
    if (!st.BL) st.BL = paintBench(W, H, d, st.B);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (oy > 0) { g.fillStyle = '#100d0b'; g.fillRect(0, 0, W, oy); }
    const Z = bench ? 1 + .07 * smooth(p < .5 ? seg(p, .222, .39) : seg(p, .952, 1)) : 1 + .02 * Math.sin(c01(p) * Math.PI), fx = bench ? st.B.cx : st.C.vx, fy = bench ? st.B.cy : st.C.vy + st.C.u * EYE;
    g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(fx * (1 - Z), oy + fy * (1 - Z)); g.scale(Z, Z);
    if (bench) { g.drawImage(st.BL, 0, 0, W, H); drawBench(g, p, T, W, H, st.B); } else drawLane(g, p, T, W, H, st.C, st, d);
    g.restore();
    let dip = 0; if (!reduced) for (const c of CUTS) dip = Math.max(dip, 1 - smooth(seg(Math.abs(p - c), .001, .012)));
    if (dip > 0) { g.fillStyle = `rgba(16,13,11,${dip.toFixed(3)})`; g.fillRect(0, 0, W, Hc); }
  },
};
})();
