(() => {
// عرفة بالعسكر (al-Kafi 1:498–499 h3, Ishaq al-Jallab; weak chain, the host's dashed chip on every caption).
//   -.05–.24  the stable of his house; its door gives on a wide place under a great sky (.05–.15); he stands there, the
//             sheep are shared out to men who lead them off (.1–.24)
//   .235–.41  the day of Tarwiya, the portico: the note «تقيم غداً عندنا ثمّ تنصرف»; the sky goes down to night
//   .42–.6    the day of 'Arafa at his house, sunset, the night of al-Adha: Ishaq asleep in the portico
//   .605–.705 the sahar: al-Hadi comes to him; «يا إسحاق قم»; he rises
//   .715–.785 the same man in the same spot: the portico gives way around him to his own door, at first light. Nothing
//             travels: no road, no pan, no map. al-Hadi has gone with the portico before the door shows
//   .83–1     Eid morning: he goes in, comes out with his companions, the people walk out to the Eid; the gloss from .95
// al-Hadi only by Holy.draw (who 'hadi'). Everyone else a faceless man (S.khan.F). His son Abu Ja'far, his mother and
// Ishaq's father are named in the report and are not drawn.
// Invented (art): the stable and its beasts, the wide place, its sky and hills, the sheep's number and who leads them,
// his standing among them, the portico, lamp, mat and moon, the sheet, the door, the street and town, the Eid-goers.
const { L, mixc, rgb, blob, limb, manM, sitM, glow, beast, tree } = S.khan.F;
const NAVY = [10, 17, 38], IS = [46, 72, 90], IST = 'rgba(214,206,190,.96)'; // Ishaq's cloak and turban, the same in every place
const sheet = (m) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(m.W * m.q); cv.height = Math.ceil(m.H * m.q); const g = cv.getContext('2d'); g.scale(m.q, m.q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, y0, y1, stops) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const R0 = rng(499), many = (n, f) => Array.from({ length: n }, f);
const STARS = many(150, () => [R0(), R0() ** 1.3, .4 + R0() * 1.1, R0() * TAU]);

// ---------- a sheep (the kit has none): side on, faces +x; 1 = its height at the back; graze 0..1 ----------
const WOOL = new Path2D(), CURL = new Path2D();
WOOL.ellipse(0, -.68, .5, .27, 0, 0, TAU);
for (let i = 0; i < 15; i++) { const a = i / 15 * TAU, x = Math.cos(a) * .47, y = -.68 + Math.sin(a) * .23; WOOL.moveTo(x + .12, y); WOOL.arc(x, y, .12, 0, TAU); }
WOOL.moveTo(-.43, -.5); WOOL.ellipse(-.53, -.56, .1, .19, .15, 0, TAU); // the fat tail
for (let i = 0; i < 13; i++) { const x = -.4 + (i % 5) * .2 + (i > 4 ? .08 : 0), y = -.84 + (i / 5 | 0) * .15; CURL.moveTo(x + .06, y); CURL.arc(x, y, .06, 0, Math.PI); }
const FLEECE = [[[232, 220, 196], [84, 66, 52]], [[214, 200, 174], [52, 42, 38]], [[240, 231, 212], [58, 46, 40]], [[128, 98, 72], [58, 42, 32]], [[74, 60, 52], [34, 28, 26]]];
function sheep(g, x, y, s, dir, graze, walk, c) {
  const [w, dk] = FLEECE[c], hx = L(.68, .76, graze), hy = L(-.98, -.2, graze);
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  g.strokeStyle = rgb(dk); g.lineWidth = .085; g.beginPath();
  [[-.32, 0], [-.22, 3.1], [.24, 3.1], [.34, 0]].forEach(([lx, ph]) => { const k = walk ? Math.sin(walk + ph) * .1 : 0; g.moveTo(lx, -.5); g.lineTo(lx + k * .4, -.26); g.lineTo(lx + k, -.02); }); g.stroke();
  g.fillStyle = rgb(mixc(w, dk, .22)); g.beginPath(); limb(g, [[.36, -.74], [L(.54, .62, graze), L(-.88, -.5, graze)], [hx - .04, hy]], [.17, .13, .09]); g.fill();
  g.fillStyle = rgb(mixc(w, [60, 48, 52], .42)); g.fill(WOOL);
  g.save(); g.translate(.02, -.045); g.scale(.95, .95); g.fillStyle = rgb(w); g.fill(WOOL); g.strokeStyle = rgb(mixc(w, dk, .4), .5); g.lineWidth = .022; g.stroke(CURL); g.restore();
  g.translate(hx, hy); g.rotate(L(.5, 1.1, graze)); g.fillStyle = rgb(dk); // the head: a plain dark shape
  g.beginPath(); blob(g, [[-.12, -.08], [.02, -.1], [.2, -.03], [.21, .05], [.04, .09], [-.1, .08]]); g.fill();
  g.beginPath(); g.ellipse(-.11, .02, .045, .12, .5, 0, TAU); g.fill();
  g.restore();
}
// the flock on the wide place: u = across, s = nearness (1 = the ground line of the two). Five men lead their share off:
// [u0, s0, u1, s1, start]
const GROUPS = [[-1.9, .72, -4.6, .3, .1], [1.5, .66, 2.4, .2, .115], [-2.5, 1.2, -4.8, 1.5, .125], [2.5, .95, 4.6, .42, .135], [-.7, .5, -.5, .16, .15]];
const FLOCK = [];
GROUPS.forEach((q, i) => { for (let k = 0; k < 7; k++) FLOCK.push({ gr: i, du: (R0() - .5) * 1.5, ds: (R0() - .5) * .16, c: (R0() * 5) | 0, ph: R0() * TAU }); });
for (let i = 0; i < 44; i++) FLOCK.push({ gr: -1, u: (R0() - .5) * 9, s: .2 + R0() ** 1.2 * 1.45, dir: R0() > .5 ? 1 : -1, c: (R0() * 5) | 0, ph: R0() * TAU });

// ---------- the painted layers, once per canvas size ----------
function paintWide(m) { // a broad ground under a great sky
  const { W, H, fh, vx, gy, yh } = m, [cv, g] = sheet(m), R = rng(31), lx = vx - fh * 1.3;
  g.fillStyle = lin(g, 0, yh, [[0, '#2f6288'], [.45, '#6fa3b8'], [.8, '#c9d2bf'], [1, '#f3ddb0']]); g.fillRect(0, 0, W, yh + 2);
  glow(g, lx, yh - fh * .1, fh * 3.4, '255,232,178', .6); glow(g, lx, yh - fh * .05, fh * 1.2, '255,244,212', .7);
  for (let i = 0; i < 17; i++) { // long clouds, flatter and warmer toward the horizon
    const v = R(), y = yh * (.06 + v * .84), cw = fh * (.8 + R() * 1.7) * (1.2 - v * .5), x = R() * W * 1.1, th = fh * .13 * (1.15 - v * .8);
    for (let k = 0; k < 26; k++) { const a = R() * 2 - 1, r = th * (.5 + R()) * (1 - Math.abs(a) * .6); g.fillStyle = k < 12 ? `rgba(${v > .55 ? '196,164,142' : '122,152,172'},.09)` : `rgba(255,${v > .55 ? '234,200' : '248,234'},.13)`; g.beginPath(); g.ellipse(x + a * cw, y - (k < 12 ? 0 : r * .45), r * 3.4, r, 0, 0, TAU); g.fill(); }
  }
  [[.3, '#a9b5b0', 1.1, 2], [.17, '#93a196', 2.1, 4], [.08, '#8a9076', 3.4, 1]].forEach(([k, c, f, o]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, yh + 3); for (let x = 0; x <= W + 6; x += 6) { const u = (x - vx) / fh; g.lineTo(x, yh - fh * k * (.5 + .3 * Math.sin(u * f * .6 + o) + .14 * Math.sin(u * f * 1.9 + o * 2) + .05 * Math.sin(u * f * 6))); } g.lineTo(W, yh + 3); g.closePath(); g.fill(); });
  g.fillStyle = lin(g, yh, H, [[0, '#d9c795'], [.16, '#b9ab74'], [.5, '#8b8453'], [1, '#474a33']]); g.fillRect(0, yh, W, H - yh);
  glow(g, lx, yh, fh * 2.2, '255,236,186', .42);
  for (let i = 0; i < 150; i++) { const k = R() ** 1.5, y = yh + 2 + (H - yh) * k; g.fillStyle = R() > .5 ? 'rgba(240,222,164,.09)' : 'rgba(56,62,40,.1)'; g.beginPath(); g.ellipse(R() * W, y, fh * (.25 + k * .9), fh * (.012 + k * .06), 0, 0, TAU); g.fill(); }
  g.lineWidth = Math.max(.7, fh * .006); // tufts of grass, larger as they come nearer
  for (const c of ['rgba(226,212,150,.5)', 'rgba(70,82,46,.5)', 'rgba(150,152,92,.55)', 'rgba(48,58,36,.45)']) {
    g.strokeStyle = c; g.beginPath();
    for (let i = 0; i < 475; i++) { const k = R() ** 1.25, y = yh + 3 + (H - yh) * k, x = R() * W, z = fh * (.014 + .085 * k); for (const a of [-.4, 0, .45]) { g.moveTo(x, y); g.quadraticCurveTo(x + a * z * .3, y - z * .6, x + a * z, y - z * (1 - Math.abs(a) * .5)); } }
    g.stroke();
  }
  return cv;
}
const doorway = (g, x, y, hw, top) => { g.beginPath(); g.moveTo(x - hw, y); g.lineTo(x - hw, top + hw * .8); g.quadraticCurveTo(x - hw * .92, top + hw * .16, x, top); g.quadraticCurveTo(x + hw * .92, top + hw * .16, x + hw, top + hw * .8); g.lineTo(x + hw, y); g.closePath(); };
const bricks = (g, x0, y0, x1, y1, z, c, R, a) => { for (let y = y0, r = 0; y < y1; y += z, r++) for (let x = x0 - (r % 2) * z; x < x1; x += z * 2) { const v = R(); g.fillStyle = rgb(mixc(c, v > .5 ? [250, 226, 184] : [30, 22, 20], Math.abs(v - .5) * a)); g.fillRect(x + .6, y + .6, z * 2 - 1.2, z - 1.2); } };
function paintStable(m) { // dark within, the door cut out of it
  const { W, H, fh, vx, gy } = m, [cv, g] = sheet(m), R = rng(8), top = gy - fh * 1.95, hw = fh * .98, z = fh * .075;
  g.fillStyle = '#17110d'; g.fillRect(0, 0, W, H); bricks(g, 0, 0, W, gy, z, [40, 30, 23], R, .16);
  g.fillStyle = lin(g, 0, gy, [[0, 'rgba(6,5,6,.88)'], [.5, 'rgba(8,6,6,.5)'], [1, 'rgba(8,6,6,.2)']]); g.fillRect(0, 0, W, gy);
  glow(g, vx, gy - fh * .8, fh * 2.1, '236,190,122', .3);
  for (let x = vx - fh * 6.3; x < W + fh; x += fh * 1.4) if (Math.abs(x - vx) > fh * 1.2) { g.fillStyle = '#0e0a08'; g.fillRect(x - fh * .07, 0, fh * .14, gy); g.fillStyle = 'rgba(236,186,120,.16)'; g.fillRect(x < vx ? x + fh * .05 : x - fh * .07, gy - fh * 2, fh * .02, fh * 2); } // posts
  for (const y of [top - fh * .5, top - fh * 1.05]) { g.fillStyle = '#0c0907'; g.fillRect(0, y, W, fh * .15); g.fillStyle = 'rgba(236,186,120,.1)'; g.fillRect(0, y + fh * .13, W, fh * .02); }
  g.fillStyle = lin(g, gy, H, [[0, '#4b3824'], [1, '#0d0a08']]); g.fillRect(0, gy, W, H - gy);
  g.fillStyle = lin(g, gy, H, [[0, 'rgba(255,218,150,.62)'], [1, 'rgba(255,210,140,.06)']]); g.beginPath(); g.moveTo(vx - hw, gy); g.lineTo(vx + hw, gy); g.lineTo(vx + hw * 1.9, H); g.lineTo(vx - hw * 1.5, H); g.closePath(); g.fill(); // daylight on the floor
  g.lineWidth = Math.max(1, fh * .006); for (let i = 0; i < 520; i++) { const x = R() * W, k = R(), y = gy + k * (H - gy), l = fh * (.04 + k * .09), a = R() * 3; g.strokeStyle = `rgba(${R() > .5 ? '222,180,104' : '120,88,48'},${(.2 + R() * .35).toFixed(2)})`; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l * .3); g.stroke(); } // straw
  beast(g, vx - fh * 1.95, gy - fh * .04, fh * .82, '#0a0807', -1); beast(g, vx + fh * 2.75, gy - fh * .04, fh * .8, '#0a0807', 1);
  g.fillStyle = '#241910'; g.fillRect(vx - fh * 3.3, gy - fh * .34, fh, fh * .34); g.fillRect(vx + fh * 3.2, gy - fh * .34, fh * 1.4, fh * .34); // mangers
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; doorway(g, vx, gy, hw, top); g.fill(); g.globalCompositeOperation = 'source-over';
  g.save(); g.beginPath(); g.rect(0, 0, W, gy); g.clip(); // its frame, and the light along the inner edge
  g.strokeStyle = '#2c1e14'; g.lineWidth = fh * .09; doorway(g, vx, gy + fh * .1, hw + fh * .03, top - fh * .03); g.stroke();
  g.strokeStyle = 'rgba(255,220,160,.5)'; g.lineWidth = fh * .012; doorway(g, vx, gy + fh * .1, hw - fh * .012, top + fh * .012); g.stroke(); g.restore();
  return cv;
}
// the portico from within: an arcade with the yard beyond; painted in daylight, tinted by the hour
function paintYard(m) {
  const { W, fh, vx, by } = m, [cv, g] = sheet(m), R = rng(60), wy = by - fh * .78;
  tree(g, vx - fh * 1.55, wy + fh * .3, fh * 1.25, 'palm', R, 1, .1); tree(g, vx + fh * .95, wy + fh * .3, fh * .95, 'round', R, -1, .1); tree(g, vx + fh * 3.2, wy + fh * .3, fh * 1.2, 'palm', R, -1, .1);
  g.fillStyle = '#b49c78'; g.fillRect(0, wy, W, by - wy); bricks(g, 0, wy, W, by - fh * .16, fh * .05, [178, 152, 116], R, .14);
  g.fillStyle = '#d2bc94'; g.fillRect(0, wy - fh * .04, W, fh * .05);
  g.fillStyle = lin(g, by - fh * .2, by, [[0, '#a89272'], [1, '#c7b48e']]); g.fillRect(0, by - fh * .2, W, fh * .24);
  return cv;
}
function paintArcade(m) {
  const { W, H, fh, vx, by, bay } = m, [cv, g] = sheet(m), R = rng(61), hw = bay * .4, apex = by - fh * 2.02, ceil = by - fh * 2.42, n0 = -Math.ceil(vx / bay) - 1;
  g.fillStyle = lin(g, ceil, by, [[0, '#7d6a53'], [.5, '#a08a6c'], [1, '#8a765b']]); g.fillRect(0, 0, W, by); bricks(g, 0, ceil, W, by, fh * .06, [152, 129, 99], R, .13);
  g.globalCompositeOperation = 'destination-out'; for (let i = n0; i * bay + vx < W + bay; i++) { doorway(g, vx + i * bay, by + 1, hw, apex); g.fill(); } g.globalCompositeOperation = 'source-over';
  for (let i = n0; i * bay + vx < W + bay; i++) {
    const x = vx + i * bay, cx = x + bay / 2, cw = bay / 2 - hw;
    g.save(); g.beginPath(); g.rect(0, 0, W, by); g.clip(); // the arch's edge and its moulding
    g.strokeStyle = 'rgba(60,44,34,.5)'; g.lineWidth = fh * .05; doorway(g, x, by + fh * .2, hw + fh * .02, apex - fh * .02); g.stroke();
    g.strokeStyle = 'rgba(246,226,184,.55)'; g.lineWidth = fh * .014; doorway(g, x, by + fh * .2, hw + fh * .06, apex - fh * .06); g.stroke(); g.restore();
    g.fillStyle = '#6c5a47'; g.fillRect(cx - cw * 1.15, by - fh * 1.52, cw * 2.3, fh * .07); g.fillRect(cx - cw * 1.25, by - fh * .1, cw * 2.5, fh * .12); // capital and base
    g.fillStyle = 'rgba(250,230,190,.35)'; g.fillRect(cx - cw * 1.15, by - fh * 1.52, cw * 2.3, fh * .012); g.fillRect(cx - cw * 1.25, by - fh * .1, cw * 2.5, fh * .012);
  }
  g.fillStyle = lin(g, 0, ceil, [[0, '#1c1512'], [1, '#3e3025']]); g.fillRect(0, 0, W, ceil); // the ceiling's beams run toward us
  g.strokeStyle = '#241a14'; g.lineWidth = fh * .1; for (let i = -14; i < 26; i++) { g.beginPath(); g.moveTo(vx + i * fh * .5, ceil); g.lineTo(vx + i * fh * 1.5, ceil - fh * 1.6); g.stroke(); } g.fillStyle = '#54412f'; g.fillRect(0, ceil - fh * .04, W, fh * .09);
  g.fillStyle = lin(g, by, H, [[0, '#a8906e'], [.4, '#85704f'], [1, '#43372b']]); g.fillRect(0, by, W, H - by); // the floor: square bricks
  g.strokeStyle = 'rgba(52,38,28,.32)'; g.lineWidth = 1; g.beginPath(); for (let i = -40; i < 70; i++) { g.moveTo(vx + i * fh * .26, by); g.lineTo(vx + i * fh * .62, H); } for (let k = 0; k < 9; k++) { const y = by + (H - by) * (k / 9) ** 1.5; g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  return cv;
}
// Baghdad: far roofs and palms in the haze; then his own house and door, and the street
function paintTown(m) {
  const { W, fh, by } = m, [cv, g] = sheet(m), R = rng(158);
  [[.98, .5, [142, 134, 138]], [.72, .34, [128, 110, 102]], [.5, .2, [116, 92, 76]]].forEach(([k, a, c], j) => {
    for (let x = -fh * .2; x < W;) {
      const w = fh * (.28 + R() * .42), h = fh * (k + (R() - .5) * a);
      if (R() > .62) tree(g, x + w * .5, by - h + fh * .2, fh * (.75 + R() * .3), 'palm', R, 1, .5 - j * .2);
      g.fillStyle = rgb(mixc(c, [240, 214, 180], R() * .12)); g.fillRect(x, by - h, w + 1, h + 2); g.fillStyle = 'rgba(255,232,196,.35)'; g.fillRect(x, by - h, w, Math.max(1, fh * .012));
      g.fillStyle = 'rgba(40,28,30,.4)'; for (let i = 0; i < 2; i++) if (R() > .35) g.fillRect(x + w * (.2 + i * .4), by - h * (.55 + R() * .2), fh * .045, fh * .08);
      x += w;
    }
  });
  return cv;
}
function paintHouse(m) {
  const { W, H, fh, ix, gy, by, dt, dw } = m, [cv, g] = sheet(m), R = rng(762), x0 = ix - fh * .86, x1 = ix + fh * 1.05, top = gy - fh * 2.12, t2 = gy - fh * 1.72, z = fh * .06;
  const wall = (a, b, t, c) => {
    g.save(); g.beginPath(); g.rect(a, t, b - a, by - t + 1); g.clip(); g.fillStyle = rgb(mixc(c, [40, 28, 24], .3)); g.fillRect(a, t, b - a, H); bricks(g, a, t, b, by, z, c, R, .17); g.restore();
    g.fillStyle = 'rgba(255,232,190,.5)'; g.fillRect(a - fh * .03, t - fh * .05, b - a + fh * .06, fh * .035); g.fillStyle = 'rgba(48,32,26,.45)'; g.fillRect(a - fh * .03, t - fh * .015, b - a + fh * .06, fh * .045);
  };
  wall(x1, x1 + fh * 1.7, t2, [168, 130, 96]); wall(x1 + fh * 1.7, W + fh, t2 - fh * .25, [156, 124, 96]); wall(x0, x1, top, [188, 148, 108]);
  g.fillStyle = lin(g, by - fh * .5, by, [[0, 'rgba(50,34,28,0)'], [1, 'rgba(50,34,28,.35)']]); g.fillRect(x0, by - fh * .5, W - x0, fh * .5);
  const win = (x, y) => {
    g.fillStyle = '#2a1d18'; doorway(g, x, y, fh * .085, y - fh * .3); g.fill();
    g.strokeStyle = 'rgba(214,176,128,.6)'; g.lineWidth = fh * .012; g.beginPath(); for (let k = 1; k < 4; k++) { g.moveTo(x + (k - 2) * fh * .0425, y); g.lineTo(x + (k - 2) * fh * .0425, y - fh * .22); } g.stroke();
    g.fillStyle = 'rgba(255,232,190,.35)'; g.fillRect(x - fh * .11, y, fh * .22, fh * .02);
  };
  win(ix - fh * .66, gy - fh * 1.5); win(ix + fh * .78, gy - fh * 1.5); win(x1 + fh * .55, gy - fh * 1.1); win(x1 + fh * 1.15, gy - fh * 1.1);
  bricks(g, ix - dw * 1.42, dt - fh * .2, ix + dw * 1.36, by, z * .8, [206, 166, 122], R, .16); // his door's frame
  g.strokeStyle = 'rgba(64,42,30,.6)'; g.lineWidth = fh * .022; g.strokeRect(ix - dw * 1.42, dt - fh * .2, dw * 2.84, by - dt + fh * .2); g.fillStyle = '#1a110d'; doorway(g, ix, by, dw * 1.08, dt - fh * .03); g.fill();
  g.fillStyle = lin(g, by, H, [[0, '#c2a27a'], [.35, '#9a7c5c'], [1, '#4a3a2e']]); g.fillRect(0, by, W, H - by); // the street
  g.fillStyle = 'rgba(66,46,38,.3)'; g.beginPath(); g.moveTo(x0, by); g.lineTo(W, by); g.lineTo(W, by + fh * .34); g.lineTo(x0 - fh * .3, by + fh * .2); g.closePath(); g.fill();
  for (let i = 0; i < 130; i++) { const k = R() ** 1.3; g.fillStyle = R() > .5 ? 'rgba(244,216,168,.12)' : 'rgba(52,36,30,.13)'; g.beginPath(); g.ellipse(R() * W, by + 3 + k * (H - by), fh * (.1 + k * .5), fh * (.008 + k * .03), 0, 0, TAU); g.fill(); }
  g.fillStyle = '#b08c66'; g.fillRect(ix - dw * 1.5, by - fh * .015, dw * 3, fh * .05); g.fillStyle = 'rgba(255,232,190,.4)'; g.fillRect(ix - dw * 1.5, by - fh * .015, dw * 3, fh * .012); // the step
  return cv;
}

// ---------- the hours: [p, sky top, sky foot, tint 0..1, lamp, stars] ----------
const NT = [5, 9, 23], NB = [22, 36, 64];
const PORT = [[.24, [74, 118, 150], [210, 208, 186], 0, 0, 0], [.33, [78, 98, 130], [230, 180, 126], .14, 0, 0], [.375, [32, 40, 74], [188, 100, 78], .48, .6, .1], [.405, NT, NB, .78, 1, 1], [.425, NT, NB, .78, 1, 1], [.455, [66, 116, 156], [216, 216, 198], 0, 0, 0], [.5, [70, 112, 148], [226, 206, 166], .04, 0, 0], [.53, [48, 48, 84], [226, 130, 82], .42, .5, .1], [.56, NT, NB, .78, 1, 1], [.65, NT, NB, .78, 1, 1], [.71, [9, 16, 36], [44, 62, 94], .72, .9, .85]];
const BAGH = [[.71, [12, 21, 44], [70, 84, 114], .6, 0, .5], [.79, [30, 48, 86], [204, 144, 124], .44, 0, .12], [.86, [74, 114, 154], [246, 204, 150], .12, 0, 0], [.94, [92, 142, 180], [250, 226, 178], 0, 0, 0]];
const hour = (K, p) => { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = smooth(seg(p, a[0], b[0])); return { top: mixc(a[1], b[1], k), bot: mixc(a[2], b[2], k), n: L(a[3], b[3], k), lamp: L(a[4], b[4], k), st: L(a[5], b[5], k) }; };
function sky(g, m, h, T, y1) {
  g.fillStyle = lin(g, 0, y1, [[0, rgb(h.top)], [.55, rgb(mixc(h.top, h.bot, .42))], [1, rgb(h.bot)]]); g.fillRect(0, 0, m.W, m.H);
  if (h.st > .02) for (const [u, v, r, ph] of STARS) { g.fillStyle = `rgba(226,234,248,${(h.st * (.55 + .35 * Math.sin(T * 1.6 + ph)) * (1 - v * .6)).toFixed(3)})`; g.beginPath(); g.arc(u * m.W, v * y1, r, 0, TAU); g.fill(); }
}
// a layer under the tint of its hour; repainted only when the hour changes
function tinted(st, m, k, n) {
  const c = st.tint[k] || (st.tint[k] = { s: sheet(m), n: -1 }), [cv, g] = c.s;
  if (Math.abs(c.n - n) > .004) { c.n = n; g.globalCompositeOperation = 'copy'; g.drawImage(st[k], 0, 0, m.W, m.H); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rgb(NAVY, n); g.fillRect(0, 0, m.W, m.H); }
  return cv;
}
const shade = (g, x, y, r, a = .34) => { g.fillStyle = `rgba(14,16,24,${a})`; g.beginPath(); g.ellipse(x, y, r, r * .16, 0, 0, TAU); g.fill(); };
const lit = (c, n) => rgb(mixc(c, NAVY, n * .62)), edge = (n) => (n > .3 ? rgb([150, 170, 206], .4) : rgb([255, 232, 186], .5));
// a sleeper on his side under his cloak, head at the left on a bolster; a plain dark shape, no face
function sleeper(g, x, y, h, c, tc, T) {
  const b = Math.sin(T * 1.1) * .006; g.save(); g.translate(x, y); g.scale(h, h);
  g.fillStyle = '#4a3a30'; g.beginPath(); g.ellipse(-.46, -.045, .15, .055, 0, 0, TAU); g.fill();
  g.fillStyle = '#1b1a20'; g.beginPath(); g.arc(-.42, -.12, .066, 0, TAU); g.fill();
  g.fillStyle = tc; g.beginPath(); g.ellipse(-.465, -.14, .058, .09, -.35, 0, TAU); g.fill();
  g.fillStyle = c; g.beginPath(); blob(g, [[-.38, 0], [-.38, -.13], [-.3, -.24 - b], [-.14, -.25 - b], [.06, -.19 - b], [.22, -.23], [.36, -.17], [.5, -.09], [.6, -.07], [.6, .01]]); g.fill();
  g.strokeStyle = 'rgba(190,208,232,.35)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-.33, -.17); g.quadraticCurveTo(-.22, -.255 - b, .04, -.195 - b); g.quadraticCurveTo(.22, -.235, .4, -.14); g.stroke();
  g.strokeStyle = 'rgba(8,10,16,.4)'; g.beginPath(); g.moveTo(-.16, -.2); g.quadraticCurveTo(-.06, -.1, -.1, -.01); g.moveTo(.2, -.19); g.quadraticCurveTo(.26, -.1, .2, -.01); g.stroke();
  g.restore();
}

// ---------- the three places ----------
const HERDC = [[92, 66, 48], [66, 74, 60], [98, 84, 66], [70, 60, 70], [84, 62, 54]], HERDT = ['#ddd3be', '#a99776', '#e6dfcf', '#c2b391', '#d8cdb4'];
function wide(g, st, m, p, T) {
  const { W, H, fh, vx, gy, yh, ix, hx } = m, yAt = (s) => yh + (gy - yh) * s, near = m.wide ? 1 : .7, things = [];
  g.drawImage(st.wide, 0, 0, W, H);
  const go = GROUPS.map(([u0, s0, u1, s1, a]) => { const k = smooth(seg(p, a, a + .1)); return { s: L(s0, s1, k), x: vx + L(u0 * s0 * (s0 > 1 ? 1 : near), u1 * s1, k) * fh, k, dir: u1 * s1 > u0 * s0 ? 1 : -1 }; });
  for (const f of FLOCK) {
    let x, s, dir, wk = 0, gone = false;
    if (f.gr >= 0) { const q = go[f.gr]; s = q.s * (1 + f.ds); x = q.x + (f.du - q.dir * .75) * fh * q.s; dir = q.dir; gone = q.k >= 1; wk = q.k > 0 && !gone ? q.k * 46 + f.ph : 0; }
    else { s = f.s; x = vx + f.u * fh * s; dir = f.dir; if (s > .72 && x > hx - fh * 1.05 && x < ix + fh) continue; } // clear of the two
    if (x < -fh || x > W + fh) continue;
    const y = yAt(s), gz = wk || gone ? 0 : smooth(c01(.5 + 1.3 * Math.sin(T * .3 + f.ph)));
    things.push([y, () => { shade(g, x + fh * .05 * s, y, fh * .24 * s, .26); sheep(g, x, y, fh * .37 * s, dir, gz, wk, f.c); }]);
  }
  go.forEach((q, i) => {
    const y = yAt(q.s), wk = q.k > 0 && q.k < 1; if (q.x < -fh || q.x > W + fh) return;
    things.push([y + .5, () => { shade(g, q.x + fh * .08 * q.s, y, fh * .24 * q.s, .28); manM(g, q.x, y, fh * .97 * q.s, q.dir, { pose: wk ? 1 : 0, ph: q.k * 26, tc: HERDT[i], rx: -.018, ry: -.01 }, rgb(mixc(HERDC[i], [190, 184, 150], .3 * (1 - Math.min(1, q.s)))), edge(0)); }]);
  });
  things.push([gy, () => { shade(g, hx + fh * .1, gy, fh * .3); Holy.draw(g, { who: 'hadi', pose: 'stand', x: hx, y: gy, h: fh, t: T, amb: 1, glow: .16 }); }]);
  things.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
}
function portico(g, st, m, p, T) {
  const { W, H, fh, vx, gy, by, bay, ix } = m, h = hour(PORT, p), mx = vx - bay * (m.wide ? .9 : .2), my = L(by - fh * 1.75, by - fh * .75, seg(p, .54, .605));
  sky(g, m, h, T, by - fh * .6);
  if (p > .53) { // the tenth night's moon; it sets before the sahar
    const a = h.st * (1 - seg(p, .585, .605)); glow(g, mx, my, fh * .55, '196,214,244', .3 * a);
    g.save(); g.globalAlpha = a; g.translate(mx, my); g.rotate(.5); g.fillStyle = '#eef0ea'; g.beginPath(); g.arc(0, 0, fh * .09, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, fh * .055, fh * .09, 0, Math.PI / 2, Math.PI * 1.5); g.fill(); g.restore();
  }
  g.drawImage(tinted(st, m, 'yard', h.n * .94), 0, 0, W, H); g.drawImage(tinted(st, m, 'arcade', h.n), 0, 0, W, H);
  const [pc, pa] = h.n > .6 ? ['160,190,236', .08] : ['255,232,180', .34 * (1 - h.n / .6)]; g.fillStyle = lin(g, by, by + fh * .62, [[0, `rgba(${pc},${pa.toFixed(3)})`], [1, `rgba(${pc},0)`]]); // the light of the hour lies through the arches
  const sl = h.n > .6 ? fh * .3 : L(-fh * .3, fh * .7, p < .42 ? seg(p, .24, .38) : seg(p, .43, .54));
  g.beginPath(); for (let i = -3; i * bay + vx < W + bay * 2; i++) { const x = vx + i * bay; g.moveTo(x - bay * .4, by); g.lineTo(x + bay * .4, by); g.lineTo(x + bay * .5 + sl, by + fh * .62); g.lineTo(x - bay * .5 + sl, by + fh * .62); g.closePath(); } g.fill();
  // the lamp on its chain, by a column
  const lx = vx + bay / 2, ly = by - fh * 1.32;
  g.strokeStyle = '#2a1f18'; g.lineWidth = Math.max(1, fh * .008); g.beginPath(); g.moveTo(lx, by - fh * 2.42); g.lineTo(lx, ly - fh * .1); g.stroke();
  g.fillStyle = '#6b4c2c'; g.beginPath(); blob(g, [[lx - fh * .07, ly - fh * .08], [lx + fh * .07, ly - fh * .08], [lx + fh * .045, ly + fh * .06], [lx - fh * .045, ly + fh * .06]]); g.fill();
  if (h.lamp > 0) { const fl = h.lamp * (.88 + .12 * Math.sin(T * 7) * Math.sin(T * 4.3)); g.save(); g.globalCompositeOperation = 'lighter'; glow(g, lx, ly, fh * 1.7, '255,170,86', .34 * fl); glow(g, lx, ly - fh * .05, fh * .3, '255,206,130', .7 * fl); g.translate(lx - fh * .1, gy); g.scale(1, .24); glow(g, 0, 0, fh * 1.5, '255,170,90', .3 * fl); g.restore(); }
  // a reed mat
  g.fillStyle = lit([158, 128, 80], h.n); g.beginPath(); g.moveTo(ix - fh * .66, gy - fh * .07); g.lineTo(ix + fh * .72, gy - fh * .07); g.lineTo(ix + fh * .8, gy + fh * .07); g.lineTo(ix - fh * .74, gy + fh * .07); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(40,28,20,.35)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 17; i++) { const u = i / 16; g.moveTo(ix + fh * (-.66 + u * 1.38), gy - fh * .07); g.lineTo(ix + fh * (-.74 + u * 1.54), gy + fh * .07); } g.stroke();
  const come = smooth(seg(p, .605, .65)), al = 1 - seg(p, .698, .712); // «أتاني»; he goes with the portico, before the door shows
  if (come > 0 && al > 0) { const x = L(-fh * .5, m.hx, come), wk = come < 1; shade(g, x, gy, fh * .28, .4 * al); Holy.draw(g, { who: 'hadi', pose: wk ? 'walk' : 'stand', phase: (come * 5) % 1, x, y: gy, h: fh, t: T, amb: .5, glow: .6, alpha: al, arms: p > .645 && p < .7 ? [[.24, -.56]] : undefined }); }
  return h.n;
}
const GOERS = many(11, (_, i) => ({ d: i * .62 + R0() * .3, y: [.02, .12, .06, .16, .09][i % 5], c: (R0() * 5) | 0, ph: R0() * TAU, v: .94 + R0() * .1 }));
const EID = [[196, 186, 164], [120, 104, 88], [168, 150, 122], [134, 96, 76], [208, 200, 182]];
function goer(g, m, x, y, s, ph, c, tc, n) { shade(g, x + m.fh * .06, y, m.fh * .24 * s, .3); manM(g, x, y, m.fh * .97 * s, -1, { pose: 1, ph, tc, rx: .018, ry: -.01 }, lit(c, n), edge(n)); }
function baghdad(g, st, m, p, T) {
  const { W, H, fh, ix, gy, by, dt, dw } = m, h = hour(BAGH, p), sun = seg(p, .72, .93), sx = ix - fh * (m.wide ? 1.7 : 1.25), sy = by - fh * L(.3, .95, sun);
  sky(g, m, h, T, by - fh * .3); glow(g, sx, sy, fh * 2.2, '255,206,150', .18 + .5 * sun); glow(g, sx, sy, fh * .5, '255,240,206', .75 * sun);
  g.drawImage(tinted(st, m, 'town', h.n * .9), 0, 0, W, H);
  g.save(); g.translate(sx, by - fh * .15); g.scale(1, .3); glow(g, 0, 0, fh * 2.6, '244,196,160', .16 + .22 * sun); g.restore(); // the haze over the roofs
  g.drawImage(tinted(st, m, 'house', h.n), 0, 0, W, H);
  const op = ease.io(seg(p, .828, .845)); // his door: warm within, two leaves
  g.save(); doorway(g, ix, by, dw, dt); g.clip(); g.fillStyle = '#2b1a10'; g.fillRect(ix - dw, dt, dw * 2, by - dt); glow(g, ix, by - fh * .6, fh * .9, '255,182,98', op * .95);
  for (const s of [-1, 1]) {
    const w = dw * L(1, .2, op), x = s < 0 ? ix - dw : ix + dw - w; g.fillStyle = lit([104, 68, 42], h.n); g.fillRect(x, dt, w, by - dt);
    g.strokeStyle = 'rgba(30,18,12,.65)'; g.lineWidth = Math.max(1, fh * .01); g.beginPath(); for (let k = 0; k <= 3; k++) { g.moveTo(x + w * k / 3, dt); g.lineTo(x + w * k / 3, by); } g.stroke();
    g.fillStyle = lit([190, 148, 84], h.n); for (const v of [.3, .52, .74, .94]) for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(x + w * (k + .5) / 3, dt + (by - dt) * v, fh * .009, 0, TAU); g.fill(); }
  }
  g.restore();
  // the people going out to the Eid; he comes out among his companions
  const k = seg(p, .85, 1.03), P = [], out = seg(p, .885, 1.01), a = seg(p, .885, .893), fr = .34 * Math.min(1, out * 3); // he and his companions walk nearest to us
  if (k > 0) GOERS.forEach((q) => { const x = (m.wide ? ix + fh * 2.6 : W + fh * .3) + (q.d - k * 9.5 * q.v) * fh; if (x > -fh && x < W + fh) P.push([q.y, () => goer(g, m, x, gy + q.y * fh, 1 + q.y * .32, k * 60 * q.v + q.ph, EID[q.c], IST, h.n)]); });
  P.sort((u, v) => u[0] - v[0]).forEach((q) => q[1]());
  if (a > 0) {
    g.save(); g.globalAlpha = a;
    [[.34, 0], [-.38, .04]].forEach(([dx, dy], i) => goer(g, m, ix + (dx * Math.min(1, out * 6) - out * 1.75) * fh, gy + (dy + fr - .06) * fh, 1.04, out * 22 + i * 2, EID[i + 1], '#e6dfcf', h.n));
    goer(g, m, ix - out * 1.75 * fh, gy + fh * fr, 1.07, out * 22 + 1, IS, IST, h.n); g.restore();
  }
  return h.n;
}

S.arafa = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wd = W > 820, H = Math.min(Hc, innerHeight), oy = Hc - H, T = reduced && t === 0 ? 1.3 : t;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#0a0f16'; g.fillRect(0, 0, W, Hc); g.translate(0, oy); // a still page: the picture keeps one screen at the stage's foot
    const key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      const fh = wd ? Math.min(H * .25, W * .155) : Math.min(W * .36, H * .165), vx = wd ? W * .3 : W * .5, gy = H * (wd ? .83 : .86);
      const m = { W, H, fh, vx, gy, wide: wd, q: Math.min(d, 1.5), yh: gy - fh * .8, by: gy - fh * .2, bay: fh * 1.5, ix: vx + fh * (wd ? .55 : .48), hx: vx - fh * .42, dw: fh * .36, dt: gy - fh * 1.42 };
      Object.assign(st, { key, m, tint: {}, wide: paintWide(m), stable: paintStable(m), yard: paintYard(m), arcade: paintArcade(m), town: paintTown(m), house: paintHouse(m), tmp: sheet(m) });
    }
    const m = st.m, { fh, vx, gy, ix } = m, [tc, tg] = st.tmp, X = seg(p, .235, .255), K = seg(p, .715, .785);
    let n = 0; // how dark it is where Ishaq stands
    if (X < 1) {
      wide(g, st, m, p, T);
      const z = ease.io(seg(p, .045, .15)), a = 1 - seg(z, .55, 1); // through the stable door
      if (a > 0) { const s = 1 + z * 3.2, cy = gy - fh * .5; g.save(); g.globalAlpha = a; g.drawImage(st.stable, vx - vx * s, cy - cy * s, W * s, H * s); g.restore(); n = .75 * a; }
      if (X > 0) { portico(tg, st, m, p, T); g.globalAlpha = X; g.drawImage(tc, 0, 0, W, H); g.globalAlpha = 1; }
    } else if (K < 1) n = portico(g, st, m, p, T);
    if (K >= 1) n = baghdad(g, st, m, p, T);
    else if (K > 0) { // the other door shows round him where he stands, wide and low like an eye opening
      const e = ease.in(K) * .55 + K * .45, r = fh * .5 + e * Math.hypot(W, H) * 1.5, k0 = smooth(seg(K, 0, .22)), q = tg.createRadialGradient(0, 0, 0, 0, 0, r);
      n = L(n, baghdad(tg, st, m, p, T), K);
      q.addColorStop(0, `rgba(0,0,0,${k0})`); q.addColorStop(.62, `rgba(0,0,0,${k0})`); q.addColorStop(1, 'rgba(0,0,0,0)');
      tg.save(); tg.globalCompositeOperation = 'destination-in'; tg.translate(ix, gy - fh * .5); tg.scale(1, L(.42, 1, e)); tg.fillStyle = q; tg.fillRect(-W * 2, -H * 4, W * 4, H * 8); tg.restore();
      g.drawImage(tc, 0, 0, W, H);
    }

    // ----- Ishaq: one man, one spot; only his pose changes from the stable to his door -----
    const inn = ease.out(seg(p, -.03, .075)), enter = smooth(seg(p, .842, .868)), c = lit(IS, n), rim = edge(n), tcn = (k) => lit([214, 206, 190], n * k), al = (a, b, f = .004) => seg(p, a, a + f) * (1 - seg(p, b, b + f));
    const pose = (a, f) => { if (a <= 0) return; g.save(); g.globalAlpha = a; f(); g.restore(); };
    pose(1 - seg(p, .435, .439), () => { // he comes in from the stable, stands before him, then stands with the note
      const x = L(vx + fh * 1.9, ix, inn), note = p > .262, up = smooth(seg(p, .262, .285)); shade(g, x, gy, fh * .26);
      const hp = manM(g, x, gy, fh * .97, -1, { pose: inn < 1 ? 1 : 0, ph: inn * 11, bow: note ? .05 : .13 * seg(p, .08, .1) * (1 - seg(p, .2, .22)), lamp: note, up: up * .55, tc: tcn(.5), rx: .02, ry: -.012 }, c, rim);
      if (hp && note) { g.save(); g.translate(hp[0], hp[1]); g.rotate(-.18); g.globalAlpha *= up; g.fillStyle = lit([240, 228, 200], n * .6); g.fillRect(-fh * .09, -fh * .13, fh * .12, fh * .16); g.restore(); }
    });
    pose(al(.435, .535), () => { shade(g, ix, gy, fh * .32); sitM(g, ix, gy, fh, c, tcn(.5)); });
    pose(al(.535, .672), () => sleeper(g, ix, gy, fh, c, tcn(.6), T));
    pose(al(.672, .69), () => { shade(g, ix, gy, fh * .32); sitM(g, ix, gy, fh, c, tcn(.5)); });
    pose(seg(p, .69, .694) * (1 - seg(enter, .9, 1)), () => { const y = gy - enter * fh * .17; shade(g, ix, y, fh * .26); manM(g, ix, y, fh * .97 * (1 - enter * .06), -1, { pose: enter > 0 && enter < 1 ? 1 : 0, ph: enter * 12, tc: tcn(.5), rx: .02, ry: -.012 }, c, rim); });

    // ----- the words: place names the report has, and words cut from the captions; one at a time -----
    const fs = Math.max(15, Math.min(23, fh * .12)), light = '238,238,232', on = (a, b, f = .02) => seg(p, a, a + f) * (1 - seg(p, b, b + f));
    const lab = (s, x, y, z, a, col) => S.shukr.F.label(g, s, x, y, z, a, W, col); // over its soft dark pool; shukr.js is loaded by the time a frame runs
    lab('العسكر', vx, gy - fh * 1.42, fs * 1.3, on(.445, .51));   // the label belongs to his house, not to the wide place Ishaq «did not know»
    const sa = on(.285, .375);
    if (sa > 0) { // the note, larger: his words to him, cut from the caption
      const w = fh * 1.75, hh = fh * .5, s = enTr('تقيم غداً عندنا ثمّ تنصرف'); let z = fh * .17;
      g.save(); g.globalAlpha = sa; g.translate(vx - fh * .42, gy - fh * 1.42); g.rotate(-.03); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = fh * .12; g.fillStyle = lin(g, -hh / 2, hh / 2, [[0, '#f2e6c8'], [1, '#d9c79c']]); g.fillRect(-w / 2, -hh / 2, w, hh); g.shadowColor = 'transparent';
      g.strokeStyle = 'rgba(120,92,56,.4)'; g.lineWidth = 1; g.strokeRect(-w / 2 + 4, -hh / 2 + 4, w - 8, hh - 8);
      g.direction = enDir(); g.textAlign = 'center'; g.fillStyle = '#33261a'; g.font = `${z}px ${FONT.naskh}`; z *= Math.min(1, w * .88 / g.measureText(s).width); g.font = `${z}px ${FONT.naskh}`; g.fillText(s, 0, z * .3); g.restore();
    }
    lab('يا إسحاق قم', m.hx, gy - fh * 1.3, fs * 1.2, on(.652, .692, .012));
    lab('بغداد', ix, gy - fh * 1.72, fs * 1.5, on(.782, .83, .015));
    const end = wd ? 1 : 1 - seg(p, .93, .945), ly = gy - fh * (wd ? 2.42 : 2.4); lab('عرّفت بالعسكر', vx, ly - fs * 2.2, fs * 1.35, seg(p, .885, .905) * end, light); lab('وخرجت ببغداد إلى العيد', vx, ly, fs * 1.35, seg(p, .9, .92) * end); // on a phone they make way for the gloss;
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat'); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const v = g.createRadialGradient(vx, gy - fh, Math.min(W, H) * .4, vx, gy - fh, Math.hypot(W, H) * .8); v.addColorStop(0, 'rgba(4,8,14,0)'); v.addColorStop(1, 'rgba(4,8,14,.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  },
};
})();
