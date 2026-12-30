(() => {
// الجامعة (al-Faqih 2:609–617, Musa b. 'Abdallah al-Nakha'i): he asks for words to say when he visits any one of them; he is
// taught how to come in (the door, thirty takbirs, a few steps, thirty, near the grave, forty: a hundred), then the words.
// al-Hadi only by Holy.draw (who 'hadi'), in act 1 only. The passages are HTML (.zj-w); the canvas goes quiet behind them.
//   -.05–.1   the question: the two seated, a day-lit room            .1–.135 a full dip to dark (never his seat into the tomb)
//   .135–.19  a visitor (another man) comes to the door and stops; before dawn
//   .19–.28   he goes in, sees the grave, stops: 30 lamps             .285–.375 a few short steps, stops: 30 more
//   .38–.48   near the grave: 40, the hundred; data-rest .47          .48–.915 the words; the room dimmed, dawn growing outside
//   .92–1     the farewell: he turns and goes out by the door into the dawn
// Invented (art): both rooms, the mats, the door, the jar, palms and yard, the hour, the men's clothes, the tomb's cloth (no
// name, no dome, no light of its own), and the hundred lamps on three cords, one lit for each takbir.
const { mixc, rgb, sitM, manM, glow, label, tree, blob } = S.khan.F;
const X0 = -5, X1 = 11, YT = 4.2, YB = 1.5, BASE = -.3; // the painted world, in standing heights; BASE: the foot of the back wall
const WALL = [3.15, 3.42], DOORH = 1.45, OUT = 5.3, STOP = [3.85, 2.6, 1.95, 1.3], DARK = '#0a0c11';
const R0 = rng(609), many = (n, f) => Array.from({ length: n }, f);
const STARS = many(150, () => [R0(), R0(), .4 + R0() * .9, R0() * TAU]), MOTES = many(40, () => [R0(), R0(), R0() * TAU, .5 + R0()]);
// the hundred lamps: [x, y]; three cords, lit from the door's side inwards
const CORDS = [[2.72, 30], [2.34, 30], [1.96, 40]], cordY = (y, k) => y - 1.2 * k * (1 - k);
const LAMPS = CORDS.flatMap(([y, n]) => many(n, (_, i) => { const k = (i + .5) / n; return [3.02 - k * 4.05, cordY(y, k) - .07]; }));
// the count at p: thirty, thirty, forty, only while he stands
const count = (p) => Math.floor(30 * seg(p, .222, .264) + 30 * seg(p, .325, .36) + 40 * seg(p, .415, .455) + 1e-6);

const sheet = (w, h, q) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * q)); cv.height = Math.max(1, Math.ceil(h * q)); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const archP = (g, x, w, y0, ys, ya) => { g.moveTo(x - w, y0); g.lineTo(x - w, ys); g.quadraticCurveTo(x - w * .92, ya + (ys - ya) * .3, x, ya); g.quadraticCurveTo(x + w * .92, ya + (ys - ya) * .3, x + w, ys); g.lineTo(x + w, y0); g.closePath(); };
const stains = (g, R, x0, x1, y0, y1, u, n) => { for (let i = 0; i < n; i++) { g.fillStyle = R() > .5 ? 'rgba(0,0,0,.022)' : 'rgba(255,226,180,.018)'; g.beginPath(); g.ellipse(mix(x0, x1, R()), mix(y0, y1, R()), u * (.05 + R() * .3), u * (.03 + R() * .14), R() * 3, 0, TAU); g.fill(); } };
const grain = (g, w, h, a, op) => { g.save(); g.globalCompositeOperation = op; g.globalAlpha = a; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, w, h); g.restore(); };

// the room of the grave with its door and yard, once cold (lit 0) and once in lamplight (lit 1)
function paintRoom(u, lit) {
  const w = (X1 - X0) * u, h = (YT + YB) * u, q = Math.min(1, 4200 / w), [cv, g] = sheet(w, h, q), R = rng(6100);
  const X = (x) => (x - X0) * u, Y = (y) => (YT - y) * u, s2 = (a, b) => (lit ? b : a), c = (a, b) => rgb(s2(a, b)), xe = X(WALL[0]), by = Y(BASE);
  // ----- the yard: palms, a low wall, beaten earth, the water jar -----
  const yw = Y(.62);
  tree(g, X(6.1), Y(.1), u * 2.5, 'palm', R, -1, .12); tree(g, X(8.3), Y(.1), u * 2.1, 'palm', R, -1, .2); tree(g, X(7.3), Y(.1), u * 1.2, 'round', R, -1, .25); tree(g, X(10), Y(.1), u * 1.5, 'round', R, -1, .2);
  g.fillStyle = 'rgba(12,20,34,.55)'; g.globalCompositeOperation = 'source-atop'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over'; // the hour before dawn on the leaves
  g.fillStyle = lin(g, 0, yw, 0, by, [[0, '#4d5160'], [1, '#30333f']]); g.fillRect(xe, yw, w - xe, by - yw + 1); g.fillStyle = 'rgba(196,204,220,.28)'; g.fillRect(xe, yw, w - xe, u * .025);
  stains(g, R, X(3.6), w, yw, by, u * .5, 40);
  g.fillStyle = lin(g, 0, by, 0, h, [[0, '#4a4a53'], [.35, '#33343d'], [1, '#12141a']]); g.fillRect(xe, by, w - xe, h - by);
  for (let i = 0; i < 420; i++) { const k = R() ** 1.5, x = mix(xe, w, R()), y = by + k * (h - by), s = u * (.006 + .02 * k); g.fillStyle = R() > .5 ? 'rgba(200,206,220,.13)' : 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(x, y, s * 1.5, s * .5, 0, 0, TAU); g.fill(); }
  g.fillStyle = '#4b3a31'; g.beginPath(); blob(g, [[X(4.42), Y(-.2)], [X(4.36), Y(.02)], [X(4.42), Y(.18)], [X(4.5), Y(.28)], [X(4.6), Y(.28)], [X(4.68), Y(.18)], [X(4.74), Y(.02)], [X(4.68), Y(-.2)]]); g.fill();
  g.fillStyle = '#2b211d'; g.beginPath(); g.ellipse(X(4.55), Y(.26), u * .07, u * .02, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(214,190,170,.25)'; g.lineWidth = u * .012; g.beginPath(); g.moveTo(X(4.43), Y(.1)); g.quadraticCurveTo(X(4.55), Y(.06), X(4.67), Y(.1)); g.stroke();
  // ----- the room's back wall -----
  g.fillStyle = lin(g, 0, 0, 0, by, [[0, DARK], [.3, c([20, 23, 31], [66, 46, 31])], [.62, c([33, 37, 47], [134, 97, 62])], [1, c([42, 44, 52], [150, 112, 74])]]); g.fillRect(0, 0, xe, by);
  stains(g, R, 0, xe, Y(3), by, u, 110);
  const hi = s2('rgba(170,186,214,.13)', 'rgba(255,220,160,.3)'), lo = s2('rgba(4,6,12,.5)', 'rgba(44,24,12,.5)');
  for (const x of [-3.7, -2.45, -1.35, .02, 1.3, 2.35]) { // shallow blind niches, plain
    g.fillStyle = lin(g, X(x - .36), 0, X(x + .36), 0, [[0, s2('rgba(5,7,13,.6)', 'rgba(52,30,16,.6)')], [.3, s2('rgba(8,11,18,.42)', 'rgba(70,42,22,.4)')], [1, s2('rgba(12,16,24,.3)', 'rgba(96,60,32,.22)')]]);
    g.beginPath(); archP(g, X(x), u * .36, Y(.24), Y(1.02), Y(1.42)); g.fill();
    g.strokeStyle = hi; g.lineWidth = u * .014; g.beginPath(); archP(g, X(x), u * .385, Y(.22), Y(1.03), Y(1.47)); g.stroke();
  }
  g.fillStyle = lo; g.fillRect(0, Y(.12), xe, u * .02); g.fillStyle = hi; g.fillRect(0, Y(.14), xe, u * .014); // a dado line
  g.fillStyle = lin(g, 0, Y(.12), 0, by, [[0, 'rgba(0,0,0,.1)'], [1, 'rgba(0,0,0,.34)']]); g.fillRect(0, Y(.12), xe, by - Y(.12));
  // the floor and its reed mats
  g.fillStyle = lin(g, 0, by, 0, h, [[0, c([30, 32, 39], [104, 76, 50])], [.3, c([24, 26, 33], [78, 55, 37])], [1, '#0b0b0e']]); g.fillRect(0, by, xe, h - by);
  const vx = X(1), fl = (x, y) => [vx + (X(x) - vx) * (1 + (BASE - y) * .5), Y(y)]; // lines on the floor spread toward the viewer
  g.save(); g.beginPath(); g.rect(0, by, xe, h); g.clip();
  for (let x = -4.5; x < 2.95; x += 1.07) {
    const P = [fl(x, BASE - .05), fl(x + 1.02, BASE - .05), fl(x + 1.02, -.62), fl(x, -.62)];
    g.fillStyle = c([44, 45, 48], [142, 110, 68]); g.beginPath(); P.forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); g.fill();
    g.strokeStyle = s2('rgba(6,8,12,.4)', 'rgba(60,38,18,.38)'); g.lineWidth = Math.max(.7, u * .006); g.beginPath();
    for (let k = 1; k < 15; k++) { g.moveTo(...fl(x + k * .068, BASE - .05)); g.lineTo(...fl(x + k * .068, -.62)); }
    for (let k = 1; k < 5; k++) { const y = mix(BASE - .05, -.62, (k / 5) ** 1.3); g.moveTo(...fl(x, y)); g.lineTo(...fl(x + 1.02, y)); }
    g.stroke();
  }
  g.restore();
  g.fillStyle = lin(g, 0, by, 0, by + u * .12, [[0, 'rgba(0,0,0,.45)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(0, by, xe, u * .12);
  // ----- the wall of the door, cut through: the slab above, the far jamb below, the leaf folded back inside -----
  const xa = X(WALL[0]), xb = X(WALL[1]), dt = Y(DOORH), xl = X(2.74);
  g.fillStyle = lin(g, xl, 0, xa, 0, [[0, c([36, 28, 24], [96, 60, 34])], [1, c([22, 18, 17], [58, 36, 22])]]); g.beginPath(); g.moveTo(xl, Y(1.32)); g.lineTo(xa, dt); g.lineTo(xa, by + u * .04); g.lineTo(xl, by); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = u * .012; g.beginPath(); for (const k of [.25, .5, .75]) { const x = mix(xl, xa, k); g.moveTo(x, mix(Y(1.32), dt, k)); g.lineTo(x, by); } g.stroke();
  g.fillStyle = 'rgba(190,160,110,.35)'; for (const y of [.2, .62, 1.04]) g.fillRect(xl, Y(y), xa - xl, u * .02);
  g.fillStyle = lin(g, xa, 0, xb, 0, [[0, c([40, 42, 50], [128, 94, 62])], [1, '#4b4f5c']]); g.fillRect(xa, dt, xb - xa, by - dt);
  g.fillStyle = lin(g, xa, 0, xb, 0, [[0, c([52, 54, 62], [110, 82, 56])], [.18, '#3a3533'], [.85, '#3a3a42'], [1, '#6a7080']]); g.fillRect(xa, 0, xb - xa, dt);
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = u * .01; g.beginPath(); for (let y = dt, i = 0; y > 0; y -= u * .11, i++) { g.moveTo(xa, y); g.lineTo(xb, y); const x = mix(xa, xb, i % 2 ? .35 : .65); g.moveTo(x, y); g.lineTo(x, y - u * .11); } g.stroke();
  g.fillStyle = '#3c281b'; g.fillRect(xa - u * .05, dt - u * .05, xb - xa + u * .1, u * .085); g.fillStyle = 'rgba(255,214,160,.16)'; g.fillRect(xa - u * .05, dt - u * .05, xb - xa + u * .1, u * .012);
  g.fillStyle = '#5b5a60'; g.beginPath(); g.moveTo(xa, by); g.lineTo(xb, by); g.lineTo(xb + u * .06, Y(-.6)); g.lineTo(xa + u * .02, Y(-.6)); g.closePath(); g.fill(); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(xa + u * .02, Y(-.6), xb - xa + u * .04, u * .03); // the threshold
  // ----- the covered tomb: a plain cloth, two plain bands, a stone foot; no name, no dome -----
  const Z = -.26, tY = (y) => Y(y + Z); // it stands on the mats, a little behind the visitor's line
  g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(X(.03), tY(-.12), u * 1.08, u * .1, 0, 0, TAU); g.fill();
  g.fillStyle = c([62, 64, 72], [156, 132, 102]); g.fillRect(X(-.93), tY(-.02), u * 1.86, u * .1); g.fillStyle = c([84, 88, 98], [200, 174, 136]); g.beginPath(); g.moveTo(X(-.93), tY(-.02)); g.lineTo(X(-.88), tY(.04)); g.lineTo(X(.88), tY(.04)); g.lineTo(X(.93), tY(-.02)); g.closePath(); g.fill();
  const top = tY(.6), hem = (x) => tY(.02) + Math.sin(x * 15) * u * .008;
  g.fillStyle = lin(g, 0, top, 0, tY(0), [[0, c([16, 34, 44], [30, 84, 96])], [1, c([9, 20, 28], [16, 50, 62])]]); g.beginPath(); g.moveTo(X(-.85), top); g.lineTo(X(.85), top); for (let x = .86; x >= -.861; x -= .04) g.lineTo(X(x), hem(x)); g.closePath(); g.fill();
  for (let x = -.8, i = 0; x < .84; x += .066 + R() * .03, i++) { const k = (R() - .5) * .03; g.strokeStyle = i % 2 ? 'rgba(0,0,0,.26)' : s2('rgba(150,190,210,.07)', 'rgba(170,226,226,.13)'); g.lineWidth = u * (.014 + R() * .02); g.beginPath(); g.moveTo(X(x), top + u * (.03 + R() * .1)); g.quadraticCurveTo(X(x + k), tY(.3), X(x + k * 1.6), hem(x) - u * .012); g.stroke(); }
  g.fillStyle = s2('rgba(120,122,116,.32)', 'rgba(206,176,108,.62)'); g.fillRect(X(-.852), tY(.5), u * 1.704, u * .022); g.fillRect(X(-.857), tY(.12), u * 1.714, u * .03);
  g.fillStyle = lin(g, 0, tY(.73), 0, top, [[0, s2('#122833', '#22626f')], [1, s2('#1d3d4b', '#3f97a4')]]); g.beginPath(); g.moveTo(X(-.76), tY(.73)); g.lineTo(X(.76), tY(.73)); g.lineTo(X(.85), top); g.lineTo(X(-.85), top); g.closePath(); g.fill();
  // ----- the three cords and their unlit glass -----
  g.strokeStyle = s2('rgba(120,130,150,.3)', 'rgba(60,40,24,.8)'); g.lineWidth = Math.max(.8, u * .008);
  for (const [y] of CORDS) { g.beginPath(); for (let k = 0; k <= 1.001; k += .04) g.lineTo(X(3.12 - k * 4.27), Y(cordY(y, k))); g.stroke(); for (const x of [3.12, -1.15]) { g.fillStyle = '#2b211a'; g.beginPath(); g.arc(X(x), Y(y), u * .022, 0, TAU); g.fill(); } }
  for (const [x, y] of LAMPS) { const a = X(x), b = Y(y), r = u * .021; g.beginPath(); g.moveTo(a, b - u * .06); g.lineTo(a, b - r); g.stroke(); g.fillStyle = s2('rgba(136,152,178,.38)', 'rgba(236,206,150,.55)'); g.beginPath(); g.moveTo(a - r * 1.15, b - r * .8); g.quadraticCurveTo(a - r, b + r * 1.3, a, b + r * 1.35); g.quadraticCurveTo(a + r, b + r * 1.3, a + r * 1.15, b - r * .8); g.closePath(); g.fill(); }
  grain(g, w, h, .035, 'source-atop');
  return cv;
}

// act 1: a plain room by day where the two sit (art: the report names neither town nor hour)
function paintSeat(W, H, m, d) {
  const [cv, g] = sheet(W, H, Math.min(d, 1.5)), R = rng(245), { u, x, y } = m, by = y - u * .34;
  g.fillStyle = lin(g, 0, by - u * 2.9, 0, by, [[0, '#2f2822'], [.45, '#8b7355'], [1, '#c0a27a']]); g.fillRect(0, 0, W, by); stains(g, R, 0, W, 0, by, u, 90);
  // the window: a wooden lattice, the day behind it
  const wx = x + u * m.win, wt = by - u * 1.95, ww = u * .34, wb = by - u * .95;
  g.fillStyle = '#5f4630'; g.beginPath(); archP(g, wx, ww * 1.16, wb + u * .05, wt + u * .36, wt - u * .07); g.fill();
  g.save(); g.beginPath(); archP(g, wx, ww, wb, wt + u * .36, wt); g.clip(); g.fillStyle = lin(g, 0, wt, 0, wb, [[0, '#9ccbe0'], [1, '#fbf0d2']]); g.fillRect(wx - ww, wt, ww * 2, wb - wt);
  g.strokeStyle = '#4a3422'; g.lineWidth = u * .016; g.beginPath(); for (let i = -14; i < 15; i++) { const a = wx + i * u * .1; g.moveTo(a - u, wb); g.lineTo(a + u, wb - u * 2); g.moveTo(a + u, wb); g.lineTo(a - u, wb - u * 2); } g.stroke(); g.restore();
  // a niche with books lying flat and a jar
  const nx = x + u * m.niche, nb = by - u * .72; g.fillStyle = lin(g, 0, nb - u * .85, 0, nb, [[0, '#4a3626'], [1, '#755a3e']]); g.beginPath(); archP(g, nx, u * .4, nb, nb - u * .46, nb - u * .84); g.fill();
  let yy = nb; for (const [w, c] of [[.44, '#5a2f28'], [.4, '#2f4a56'], [.42, '#6d5630'], [.34, '#3f3a4e']]) { yy -= u * .065; g.fillStyle = c; g.fillRect(nx - u * .32, yy, u * w, u * .06); g.fillStyle = '#d8cba8'; g.fillRect(nx - u * .32 + u * w - u * .03, yy + u * .012, u * .03, u * .036); }
  g.fillStyle = '#84604a'; g.beginPath(); g.ellipse(nx + u * .24, nb - u * .1, u * .075, u * .1, 0, 0, TAU); g.fill(); g.fillRect(nx + u * .205, nb - u * .24, u * .07, u * .08);
  g.fillStyle = 'rgba(70,44,24,.3)'; g.fillRect(0, by - u * .32, W, u * .32); g.fillStyle = 'rgba(255,236,196,.35)'; g.fillRect(0, by - u * .335, W, u * .016);
  // the floor, the rug, the bolster behind him
  g.fillStyle = lin(g, 0, by, 0, H, [[0, '#9d8260'], [.4, '#6a543d'], [1, '#17130f']]); g.fillRect(0, by, W, H - by);
  g.strokeStyle = 'rgba(40,26,14,.22)'; g.lineWidth = 1; for (let i = 0; i < 260; i++) { const a = R() * W, b = by + R() ** 1.3 * (H - by), l = u * (.03 + R() * .08); g.beginPath(); g.moveTo(a, b); g.lineTo(a + l, b); g.stroke(); }
  const rug = (k, c) => { const cx = x + u * .66, w = u * 1.5 * k, h = u * .26 * k; g.fillStyle = c; g.beginPath(); g.moveTo(cx - w * .9, y - h); g.lineTo(cx + w * .9, y - h); g.lineTo(cx + w, y + h * .75); g.lineTo(cx - w, y + h * .75); g.closePath(); g.fill(); };
  rug(1, '#1f3a4c'); rug(.95, '#b0905a'); rug(.92, '#28506a'); rug(.78, '#8f7448'); rug(.76, '#1f4157');
  g.fillStyle = lin(g, 0, y - u * .42, 0, y - u * .05, [[0, '#b79a68'], [1, '#6e5636']]); g.beginPath(); g.roundRect(x - u * .46, y - u * .4, u * .92, u * .34, u * .1); g.fill();
  // the window's light across the wall and the floor
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lin(g, wx, wb, wx + u * m.ray, y + u * .4, [[0, 'rgba(255,236,190,.26)'], [1, 'rgba(255,236,190,0)']]); g.beginPath(); g.moveTo(wx - ww, wb); g.lineTo(wx + ww, wb); g.lineTo(wx + ww, wt + u * .5); g.lineTo(wx + u * m.ray + u * .75, y + u * .4); g.lineTo(wx + u * m.ray - u * .5, y + u * .4); g.closePath(); g.fill(); g.restore();
  grain(g, W, H, .06, 'overlay');
  const q = g.createRadialGradient(x + u * .6, y - u * .6, u, x + u * .6, y - u * .6, Math.hypot(W, H) * .72); q.addColorStop(0, 'rgba(10,8,8,0)'); q.addColorStop(1, 'rgba(10,9,10,.72)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  return cv;
}

// where the visitor is at p: [from p, to p, from x, to x, radians of stride per unit]; «قارب بين خطاك»: more and shorter steps
const WALKS = [[.12, .162, OUT, STOP[0], 9], [.188, .218, STOP[0], STOP[1], 9], [.288, .32, STOP[1], STOP[2], 17], [.382, .41, STOP[2], STOP[3], 17], [.932, .995, STOP[3], 4.05, 9]];
function visitor(p) {
  const o = { x: OUT, dir: -1, walk: false, ph: 0 };
  for (const [a, b, x0, x1, k] of WALKS) { if (p < a) break; const e = smooth(seg(p, a, b)); o.x = mix(x0, x1, e); o.walk = e > 0 && e < 1; o.ph = Math.abs(o.x - x0) * k; }
  if (p > .922) o.dir = 1;
  return o;
}

S.jamia = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: one screen at the stage's foot
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#080c13'; g.fillRect(0, 0, W, Hc); g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, u0 = wide ? Math.min(W * .125, H * .225) : Math.min(W * .226, H * .13), gy = H * (wide ? .81 : .8), key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      st.key = key; const u = wide ? Math.min(H * .31, W * .19) : Math.min(W * .36, H * .19);
      st.m = { u, x: wide ? W * .2 : W * .28, y: H * (wide ? .8 : .82), win: wide ? .66 : .62, niche: wide ? -.55 : 1.55, ray: .9 };
      st.seat = paintSeat(W, H, st.m, d); const lu = Math.min(u0 * 1.3 * d, 262); st.cold = paintRoom(lu, 0); st.warm = paintRoom(lu, 1);
    }

    if (p < .118) { // ----- 1: the question -----
      const { u, x, y } = st.m, mx = x + u * 1.32;
      g.drawImage(st.seat, 0, 0, W, H);
      g.globalCompositeOperation = 'lighter'; for (const [a, b, ph, s] of MOTES) { const k = (b + T * .012 * s) % 1; glow(g, x + u * (st.m.win - .2 + a * .5 + k * .9) + Math.sin(T * .4 + ph) * 4, y - u * (2 - k * 1.9), u * .016 * s, '255,240,206', .6 * Math.sin(k * Math.PI)); } g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(12,14,20,.4)'; g.beginPath(); g.ellipse(x + u * .05, y + u * .01, u * .36, u * .05, 0, 0, TAU); g.ellipse(mx + u * .05, y + u * .01, u * .34, u * .05, 0, 0, TAU); g.fill();
      Holy.draw(g, { who: 'hadi', pose: 'sit', x, y, h: u, t: T, amb: .9, glow: .14 });
      sitM(g, mx, y - u * .012, u * .96, 'rgba(236,206,156,.5)', null); sitM(g, mx, y, u * .96, '#4d3626', '#c4a878');
      const fs = Math.max(15, Math.min(23, u * .1)), a = reduced ? 0 : seg(p, .03, .045) * (1 - seg(p, .085, .098)), lx = wide ? mx : W * .56; g.save(); g.translate(lx, y - u * .94); g.scale(1, .32); { const q = g.createRadialGradient(0, 0, 0, 0, 0, fs * 7); q.addColorStop(0, `rgba(20,15,12,${.62 * a})`); q.addColorStop(.55, `rgba(20,15,12,${.46 * a})`); q.addColorStop(1, 'rgba(20,15,12,0)'); g.fillStyle = q; g.fillRect(-fs * 7, -fs * 7, fs * 14, fs * 14); } g.restore();
      label(g, 'قولاً أقوله بليغاً كاملاً', lx, y - u * .9, fs * 1.1, a, '250,240,214');
      const k = seg(p, .098, .116); if (k > 0) { g.fillStyle = `rgba(8,12,19,${k})`; g.fillRect(0, 0, W, H); }
      return;
    }

    // ----- 2 to 4: the room of the grave. V: [p, height of a man, world x at the screen's fraction f, f] -----
    const V = [[.118, 1.3, 3.95, wide ? .33 : .5], [.182, 1.3, 3.8, wide ? .33 : .5], [.222, 1, 1.03, wide ? .3 : .5], [.48, 1, 1.03, wide ? .3 : .5], [.52, wide ? .96 : 1, 1.1, .5], [.92, wide ? 1.04 : 1.06, .9, .5], [.985, 1.1, 3, .5]];
    let i = 0; while (i < V.length - 2 && p > V[i + 1][0]) i++;
    const e = smooth(seg(p, V[i][0], V[i + 1][0])), v = V[i].map((a, j) => mix(a, V[i + 1][j], e)), u = u0 * v[1], X = (x) => v[3] * W + (x - v[2]) * u, Y = (y) => gy - y * u;
    const dawn = smooth(seg(p, .5, .99)), n = count(p), warm = n / 100, words = smooth(seg(p, .478, .5)) * (1 - .55 * smooth(seg(p, .925, .975)));

    // the sky over the yard, from the hour before dawn to the dawn
    const hz = Y(.5); g.fillStyle = lin(g, 0, 0, 0, hz, [[0, rgb(mixc([8, 13, 28], [36, 66, 104], dawn))], [.6, rgb(mixc([22, 36, 62], [120, 140, 160], dawn))], [1, rgb(mixc([74, 92, 118], [246, 196, 138], dawn))]]); g.fillRect(0, 0, W, H);
    if (X(WALL[1]) < W) {
      for (const [a, b, r, ph] of STARS) { const al = (1 - dawn) * (.35 + .3 * Math.sin(T * 1.1 + ph)); if (al > .02) { g.fillStyle = `rgba(226,234,250,${al.toFixed(3)})`; g.beginPath(); g.arc(a * W, b * hz * .85, r, 0, TAU); g.fill(); } }
      glow(g, X(7.6), hz, u * 4.2, '255,196,130', .12 + .55 * dawn);
    }
    const wx = X(X0), wy = Y(YT), ww = (X1 - X0) * u, wh = (YT + YB) * u;
    g.fillStyle = DARK; g.fillRect(0, 0, Math.max(0, X(WALL[0])), H); g.fillStyle = '#3a3638'; g.fillRect(X(WALL[0]), 0, (WALL[1] - WALL[0]) * u, Math.max(0, wy + 2)); g.fillStyle = '#12141a'; g.fillRect(0, wy + wh - 2, W, H);
    g.drawImage(st.cold, wx, wy, ww, wh);
    if (warm > 0) { g.save(); g.beginPath(); g.rect(0, 0, X(WALL[0] + .06), H); g.clip(); g.globalAlpha = warm; g.drawImage(st.warm, wx, wy, ww, wh); g.restore(); }
    // before the lamps the night's blue comes in at the door; then their light goes out by it; at the end the dawn comes in
    const beam = (x0, x1, x2, x3, c, a) => { if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lin(g, X(x0), 0, X(x2), 0, [[0, `rgba(${c},${a})`], [1, `rgba(${c},0)`]]); g.beginPath(); g.moveTo(X(x0), Y(BASE)); g.lineTo(X(x1), Y(-.6)); g.lineTo(X(x3), Y(-.6)); g.lineTo(X(x2), Y(BASE)); g.closePath(); g.fill(); g.restore(); };
    beam(3.15, 3.2, 1.5, 1.1, '150,176,220', .3 * (1 - warm)); beam(3.15, 3.2, .9, .6, '255,206,150', .4 * dawn); beam(3.42, 3.5, 4.9, 5.2, '255,186,110', .34 * warm * (1 - dawn));

    // the visitor: one faceless man, not Musa
    const o = visitor(p), m = u * .98, near = o.x < 3.3 ? warm : warm * .4, fy = Y(-.42);
    g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(X(o.x), fy, m * .24, m * .035, 0, 0, TAU); g.fill();
    manM(g, X(o.x), fy, m, o.dir, { pose: o.walk ? 1 : 0, ph: o.ph, bow: .1 * smooth(seg(p, .48, .5)) * (1 - smooth(seg(p, .912, .925))), tc: rgb(mixc([176, 184, 200], [236, 226, 204], near)), rx: .008, ry: -.013 }, rgb(mixc([34, 42, 58], [48, 58, 72], near)), rgb(mixc([146, 166, 200], [255, 206, 140], Math.max(near, dawn)), .5));

    // the hundred: a flame in the glass for each takbir
    if (n > 0) {
      g.save(); g.globalCompositeOperation = 'lighter';
      const r = u * .13, quiet = mix(1, .5, words);
      for (let j = 0; j < n; j++) {
        const x = X(LAMPS[j][0]), y = Y(LAMPS[j][1]); if (x < -r || x > W + r) continue;
        const f = (reduced ? 1 : .9 + .1 * Math.sin(T * 6 + j * 1.7)) * mix(1, .62 + .38 * Math.sin(j * .21 - p * 70), words) * quiet, nw = j === n - 1 && n < 100 ? 1.8 : 1;
        glow(g, x, y, r * nw, '255,184,104', .62 * f); glow(g, x, y - u * .005, u * .032 * nw, '255,240,206', f);
      }
      g.restore();
    }
    // quiet behind the words; the near edge in shade
    if (words > 0) { g.fillStyle = `rgba(6,10,16,${.46 * words})`; g.fillRect(0, 0, W, H); }
    g.fillStyle = lin(g, 0, Y(-.55), 0, H, [[0, 'rgba(8,12,19,0)'], [1, 'rgba(8,12,19,.75)']]); g.fillRect(0, Y(-.55), W, H);
    const q = g.createRadialGradient(W * v[3], gy - u, Math.min(W, H) * .4, W * v[3], gy - u, Math.hypot(W, H) * .72); q.addColorStop(0, 'rgba(5,8,14,0)'); q.addColorStop(1, 'rgba(5,8,14,.5)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    // the words of the takbir over him, and its count
    if (!reduced) {
      const a = Math.max(...[[.22, .275], [.323, .37], [.413, .47]].map(([b, c]) => seg(p, b, b + .006) * (1 - seg(p, c - .008, c)))), fs = Math.max(15, Math.min(22, u * .13));
      label(g, 'الله أكبر', X(o.x), Y(.72), fs * 1.15, a); label(g, enNum(n), X(o.x), Y(.72) - fs * 1.8, fs, a * .9, '238,236,230');
    }
    const up = 1 - seg(p, .118, .138); if (up > 0) { g.fillStyle = `rgba(8,12,19,${up})`; g.fillRect(0, 0, W, H); } // up from the dip
  },
};
})();
