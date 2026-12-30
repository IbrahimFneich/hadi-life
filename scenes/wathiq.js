(() => {
// ما خبر الواثق عندك (scene wathiq, in the chapter of the same name): al-Kafi 1:498 h1, al-Husayn b. Muhammad ← Mu'alla ←
// al-Washsha' ← Khayran al-Asbati (weak; every caption carries the host's dashed chip). A map, a room, the map again.
//   -.05–.32  the map: Khayran rides to Medina, ten days counted on the road (day = 10 · seg(p, .04, .3)). As the sixth
//             day closes, far behind him, one lamp goes out in the place he left and another is lit. Nobody passes him.
//   .335      through the dark into the room (dip, no cross-dissolve)
//   .345–.385 he comes in and sits; .35–.745 the three questions, each bringing up one name
//   .755–.795 «ثمّ سكت»: the daylight sinks, nothing moves; .805–.87 the news: one name fades, one brightens, one fades
//   .885      through the dark to the map: the days count again to the sixth (.895–.93), the lamp changes, the day is marked
//   .955–1    the gloss. Reduced motion (data-rest .985): the whole road, the sixth day marked.
// al-Hadi only by Holy.draw ('hadi'), in the room only, never on the map. al-Wathiq, Ja'far and Ibn al-Zayyat are names
// cut from the captions, never figures. The report names no town at the far end of the road, so none is written.
// Invented (art): the land, the road's course, the ten equal days, the two lamps and their house, the mount; the room,
// its window, light, mat and niches; the side he comes in from. The land painter is jawad-life/scenes/sham.js's, copied.
const COSL = Math.cos(28 * Math.PI / 180);
const TX = { lon0: 30, lon1: 56, lat0: 16, lat1: 42 }; // the relief's extent; it fades out toward its edges
// ---------- the land (all of it art; the painter is masir's): value noise, seas, ranges, deserts, lava, green ----------
const hash = (x, y) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const f5 = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), u = f5(x - xi), v = f5(y - yi), a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const fbm = (x, y, n = 3) => { let s = 0, a = .5, X = x, Y = y; for (let o = 0; o < n; o++) { s += a * vn(X, Y); const nx = X * 1.6 - Y * 1.2 + 3.1; Y = X * 1.2 + Y * 1.6 + 1.7; X = nx; a *= .5; } return s / (1 - a * 2); };
const ridge = (n) => { const r = 1 - Math.abs(2 * n - 1); return r * r; };
const blobK = (lon, lat, cx, cy, rx, ry) => Math.exp(-(((lon - cx) / rx) ** 2 + ((lat - cy) / ry) ** 2));
const segDist = (P, x, y) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = (bx - ax) * COSL, dy = by - ay, l = dx * dx + dy * dy, t = Math.max(0, Math.min(1, (((x - ax) * COSL) * dx + (y - ay) * dy) / l)), ex = (x - ax) * COSL - dx * t, ey = y - ay - dy * t; m = Math.min(m, ex * ex + ey * ey); } return Math.sqrt(m); };
const bbox = (P, m) => [Math.min(...P.map((q) => q[0])) - m, Math.min(...P.map((q) => q[1])) - m, Math.max(...P.map((q) => q[0])) + m, Math.max(...P.map((q) => q[1])) + m];
const SEAS = [ // even-odd: Cyprus inside the sea is land again
  [[29.0, 30.9], [30.3, 31.45], [31.4, 31.55], [32.3, 31.3], [33.0, 31.1], [34.3, 31.3], [34.6, 31.9], [35.0, 33.0], [35.6, 34.6], [35.9, 35.6], [35.85, 36.3], [36.15, 36.65], [35.5, 36.6], [34.6, 36.8], [33.6, 36.2], [32.6, 36.1], [31.5, 36.7], [30.6, 36.85], [29.0, 36.6]], // the Mediterranean's eastern end
  [[32.3, 35.05], [32.9, 34.65], [33.6, 34.75], [34.05, 34.95], [34.6, 35.7], [33.9, 35.45], [33.0, 35.4]], // Cyprus
  [[35.0, 29.6], [36.4, 28.2], [37.0, 27.4], [37.6, 26.6], [38.05, 24.1], [38.6, 23.3], [39.1, 22.3], [39.17, 21.5], [39.6, 20.6], [40.1, 19.9], [40.6, 19.0], [41.4, 17.6], [42.3, 16.4], [42.6, 15.5], [39.6, 15.5], [38.6, 17.4], [37.4, 18.8], [37.2, 19.6], [37.1, 21.0], [36.9, 22.0], [35.7, 23.9], [34.6, 25.6], [33.9, 27.0], [34.4, 28.6]], // the Red Sea
  [[48.5, 29.95], [48.0, 29.4], [48.4, 28.4], [49.3, 27.4], [50.1, 26.5], [50.5, 25.6], [50.8, 24.8], [51.2, 26.1], [51.6, 25.3], [51.6, 24.5], [52.6, 24.2], [54.4, 24.3], [55.3, 25.3], [56.1, 26.1], [56.35, 26.4], [56.4, 25.0], [56.6, 24.3], [57.8, 23.7], [58.6, 23.6], [59.8, 22.5], [58.8, 20.9], [57.8, 19.6], [56.8, 17.5], [69, 17.5], [69, 23.8], [66.6, 25.4], [64.0, 25.3], [61.6, 25.2], [60.6, 25.3], [58.9, 25.6], [57.8, 25.7], [57.2, 26.8], [56.3, 27.15], [55.0, 26.6], [53.6, 26.8], [52.5, 27.4], [51.4, 27.9], [50.8, 28.9], [50.3, 29.8], [49.5, 30.05], [48.9, 30.35]], // the Gulf
  [[35.38, 31.1], [35.55, 31.08], [35.6, 31.5], [35.58, 31.78], [35.47, 31.72], [35.42, 31.4]], // the Dead Sea
];
const EDGES = SEAS.flatMap((P) => P.map((a, i) => [a, P[(i + 1) % P.length]]));
const crossings = (lat) => { const xs = []; for (const [a, b] of EDGES) if ((a[1] > lat) !== (b[1] > lat)) xs.push(a[0] + (lat - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); return xs.sort((u, v) => u - v); };
const RANGES = [ // [line, half-width in degrees, height, the grain's direction in degrees (null: none), stretch]
  [[[36.3, 29.2], [37.4, 27.8], [38.5, 26.0], [39.2, 24.3], [39.9, 22.6], [40.5, 21.0], [41.2, 18.5], [42.4, 16.0]], .55, .55, null, 1], // the Hejaz scarp
  [[[32.0, 37.2], [34.0, 37.0], [35.8, 37.3], [38.2, 38.1], [40.8, 38.6], [43.2, 38.3], [44.4, 37.6]], .8, .7, null, 1], // Anatolia
  [[[44.3, 37.4], [45.8, 35.6], [47.4, 33.9], [49.3, 32.1], [51.3, 30.2], [53.4, 28.7], [55.8, 27.7]], 1.0, .75, -42, 3.2], // the Zagros
  [[[35.15, 33.05], [35.6, 33.7], [36.1, 34.3], [36.45, 34.75]], .28, .55, null, 1], // Lebanon
  [[[35.75, 33.3], [36.2, 33.75], [36.75, 34.2]], .25, .4, null, 1], // the Anti-Lebanon
  [[[40.9, 27.6], [41.7, 27.4], [42.5, 27.2]], .35, .3, null, 1], // the hills south of the Nafud
].map(([P, w, h, ang, st]) => [P, w, h, ang == null ? null : [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180), st], bbox(P, w * 2.7)]);
const EUPH = [[38.0, 36.9], [38.6, 36.1], [39.6, 35.9], [40.2, 35.25], [40.9, 34.45], [41.2, 34.45], [42.2, 34.1], [42.6, 33.75], [43.5, 33.2], [44.05, 32.75], [44.33, 32.25], [44.5, 31.7], [45.1, 31.25], [45.9, 30.95], [46.7, 30.8], [47.3, 30.85], [47.45, 31.0]];
const TIGR = [[42.0, 37.4], [42.6, 36.9], [43.15, 36.35], [43.25, 35.4], [43.7, 34.6], [44.3, 33.4], [44.5, 33.1], [45.4, 32.5], [45.9, 32.2], [46.6, 31.6], [47.2, 31.1], [47.45, 31.0]];
const SHATT = [[47.45, 31.0], [47.8, 30.5], [48.1, 30.3], [48.5, 29.97]];
const RIVERS = [[EUPH, 1], [TIGR, .8], [SHATT, 1]].map(([P, w]) => [P, w, bbox(P, .7)]);
const meander = (P, amp) => { const out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], n = Math.max(2, Math.ceil(Math.hypot((bx - ax) * COSL, by - ay) / .07)), l = Math.hypot((bx - ax) * COSL, by - ay) || 1, nx = -(by - ay) / l, ny = (bx - ax) * COSL / l; for (let k = 1; k <= n; k++) { const u = k / n, x = mix(ax, bx, u), y = mix(ay, by, u), w = (i === P.length - 2 && k === n) ? 0 : (vn(x * 4.3, y * 4.3) - .5) * 2 * amp + (vn(x * 11, y * 11 + 9) - .5) * amp * .6; out.push([x + nx * w / COSL, y + ny * w]); } } return out; };
const RIVER_LINES = RIVERS.map(([P, w]) => [meander(P, .07), w]);
// one sample of the land on the coarse grid: [height, sand, lava, gravel, green, marsh]
function landAt(lon, lat) {
  const n = fbm(lon * 2.2, lat * 2.2), X = lon * COSL;
  let h = .05 + .1 * n + .24 * blobK(lon, lat, 41.0, 39.8, 4.8, 1.7) + .1 * blobK(lon, lat, 43.2, 25.6, 3.6, 2.6) + .08 * blobK(lon, lat, 38.2, 31.0, 2.5, 2.0)
    + .26 * blobK(lon, lat, 53.0, 33.5, 4.0, 3.0) - .09 * blobK(lon, lat, 45.6, 32.2, 3.0, 1.3);
  for (const [P, w, H, gr, b] of RANGES) {
    if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
    const dd = segDist(P, lon, lat) / w; if (dd > 2.7) continue;
    let tex;
    if (gr) { const u = X * gr[0] + lat * gr[1], v = -X * gr[1] + lat * gr[0]; tex = .7 * ridge(fbm(u * 1.1 + 5, v * 1.1 * gr[2])) + .3 * ridge(fbm(u * 2.6, v * 2.6 * gr[2] + 2)); }
    else tex = .7 * ridge(fbm(lon * 2.6 + 7, lat * 2.6)) + .3 * ridge(fbm(lon * 5.3, lat * 5.3 + 4));
    h += H * Math.exp(-dd * dd) * (.3 + .7 * tex);
  }
  let rd = 9;
  for (const [P, , b] of RIVERS) if (lon > b[0] && lon < b[2] && lat > b[1] && lat < b[3]) rd = Math.min(rd, segDist(P, lon, lat));
  const green = Math.min(1, .8 * Math.exp(-((rd / .17) ** 2)) + .45 * blobK(lon, lat, 44.9, 32.5, 1.2, .7) + .6 * blobK(lon, lat, 36.4, 33.5, .3, .22) + .4 * blobK(lon, lat, 39.6, 24.47, .2, .16) + .3 * blobK(lon, lat, 35.6, 32.4, .5, .9) + .4 * blobK(lon, lat, 36.4, 35.3, .4, .8));
  const sand = Math.min(1, blobK(lon, lat, 41.1, 28.35, 1.7, .55) + .8 * blobK(lon, lat, 45.6, 26.2, .45, 1.6) + .9 * blobK(lon, lat, 50.5, 20.5, 3.8, 1.4) + .5 * blobK(lon, lat, 33.6, 29.6, 1.1, .9) + .6 * blobK(lon, lat, 31.0, 27.0, 1.8, 3.0)) * (.75 + .5 * n);
  const lava = Math.min(1, (blobK(lon, lat, 40.1, 25.6, .7, 1.1) + .9 * blobK(lon, lat, 40.0, 22.9, .5, .8) + .9 * blobK(lon, lat, 37.0, 32.6, .9, .6) + .6 * blobK(lon, lat, 38.8, 27.3, .6, .5)) * (.6 + .6 * n)); // the harras
  const gravel = Math.min(1, blobK(lon, lat, 40.3, 32.4, 2.6, 1.8) + .5 * blobK(lon, lat, 46.0, 29.5, 1.5, 1.0));
  const marsh = Math.min(1, blobK(lon, lat, 46.9, 31.15, .8, .33) + .5 * blobK(lon, lat, 47.7, 31.4, .3, .3));
  return [h, sand, lava, gravel, green, marsh];
}
// relief(ppd): a job that paints the texture (ppd pixels per degree of latitude); step(ms) works for about ms and returns
// true when done; init() runs it in the background and the first frame finishes it if it is not done (masir's).
const cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
function relief(ppd) {
  const w = Math.round((TX.lon1 - TX.lon0) * COSL * ppd), h = Math.round((TX.lat1 - TX.lat0) * ppd);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), px = img.data;
  const CS = 3, CW = Math.ceil(w / CS) + 2, CH = Math.ceil(h / CS) + 2, CG = new Float32Array(CW * CH * 6), HT = new Float32Array(w * h), SEA = new Uint8Array(w * h);
  const lonOf = (i) => TX.lon0 + (i + .5) / ppd / COSL, latOf = (j) => TX.lat1 - (j + .5) / ppd;
  const bil = (i, j, ch) => { const x = i / CS, y = j / CS, x0 = Math.min(CW - 2, x | 0), y0 = Math.min(CH - 2, y | 0), fx = x - x0, fy = y - y0, o = (y0 * CW + x0) * 6 + ch, a = CG[o], b = CG[o + 6], e = CG[o + CW * 6], f = CG[o + CW * 6 + 6]; return a + (b - a) * fx + (e - a) * fy + (a - b - e + f) * fx * fy; };
  const H0 = (x, y) => CG[(Math.min(CH - 1, Math.max(0, y)) * CW + Math.min(CW - 1, Math.max(0, x))) * 6];
  const bic = (i, j) => { const x = i / CS, y = j / CS, x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, r = []; for (let k = -1; k < 3; k++) r.push(cr(H0(x0 - 1, y0 + k), H0(x0, y0 + k), H0(x0 + 1, y0 + k), H0(x0 + 2, y0 + k), fx)); return cr(r[0], r[1], r[2], r[3], fy); };
  const rowC = (j) => { const lat = latOf(j * CS); for (let i = 0; i < CW; i++) CG.set(landAt(lonOf(i * CS), lat), (j * CW + i) * 6); };
  const rowF = (j) => {
    const lat = latOf(j), xs = crossings(lat);
    for (let i = 0; i < w; i++) {
      const lon = lonOf(i), k = j * w + i, lt = lon + (vn(lon * 3, lat * 3) - .5) * .3 + (vn(lon * 9 + 5, lat * 9) - .5) * .09;
      let q = 0; while (q < xs.length && xs[q] < lt) q++;
      if (q & 1) { SEA[k] = 1; continue; }
      const hb = bic(i, j), sd = bil(i, j, 1);
      HT[k] = hb + (vn(lon * 10, lat * 10) - .5) * .022 * (.3 + hb)
        + (sd > .05 ? sd * .011 * Math.sin((lon * COSL * .7 - lat * .7) * 52 + vn(lon * 2, lat * 2) * 14) * (.4 + vn(lon * 6, lat * 6)) : 0);
    }
  };
  const rowS = (j) => {
    for (let i = 0; i < w; i++) {
      const k = j * w + i, o = k * 4, al = 255 * smooth(Math.min(1, i / ppd / 1.6)) * smooth(Math.min(1, (w - 1 - i) / ppd / 2.4)) * smooth(Math.min(1, j / ppd / 1.6)) * smooth(Math.min(1, (h - 1 - j) / ppd / 1.6));
      const near = (i > 1 ? SEA[k - 2] : 1) + (i < w - 2 ? SEA[k + 2] : 1) + (j > 1 ? SEA[k - 2 * w] : 1) + (j < h - 2 ? SEA[k + 2 * w] : 1);
      const tone = .86 + .28 * vn(i / ppd * .8, j / ppd * .8);
      if (SEA[k]) {
        const n = vn(i * .04, j * .04), sh = near < 4 ? 1 : 0;
        px[o] = (11 + n * 6 + sh * 12) * tone; px[o + 1] = (22 + n * 8 + sh * 18) * tone; px[o + 2] = (28 + n * 9 + sh * 16) * tone; px[o + 3] = al; continue;
      }
      const hc = HT[k], hl = i > 0 ? HT[k - 1] : hc, hr = i < w - 1 ? HT[k + 1] : hc, hu = j > 0 ? HT[k - w] : hc, hd = j < h - 1 ? HT[k + w] : hc;
      const sh = Math.max(.5, Math.min(1.45, 1 + ((hr - hl) + (hd - hu)) * ppd * .2));
      const sd = bil(i, j, 1), lv = bil(i, j, 2), gv = bil(i, j, 3), gr = bil(i, j, 4), ms = bil(i, j, 5);
      const up = smooth(c01((hc - .12) / .25)), mt = smooth(c01((hc - .45) / .55));
      let r = 54 + 10 * up + 34 * mt, gg = 40 + 10 * up + 30 * mt, b = 29 + 9 * up + 27 * mt;
      r += (78 - r) * gv * .6; gg += (64 - gg) * gv * .6; b += (48 - b) * gv * .6;
      r += (96 - r) * sd; gg += (58 - gg) * sd; b += (34 - b) * sd;
      r += (30 - r) * lv * .8; gg += (27 - gg) * lv * .8; b += (26 - b) * lv * .8; // the black lava fields
      r += (34 - r) * gr; gg += (45 - gg) * gr; b += (28 - b) * gr;
      r += (24 - r) * ms; gg += (38 - gg) * ms; b += (36 - b) * ms;
      if (near) { r += 18; gg += 14; b += 8; }
      const gn = (.93 + .14 * vn(i * .6, j * .6)) * tone;
      px[o] = r * sh * gn; px[o + 1] = gg * sh * gn; px[o + 2] = b * sh * gn; px[o + 3] = al;
    }
  };
  let jc = 0, jf = 0, js = 0, done = false;
  return {
    c,
    step(ms) {
      if (done) return true;
      const t0 = performance.now();
      while (performance.now() - t0 < ms) {
        if (jc < CH) rowC(jc++);
        else if (jf < h) rowF(jf++);
        else if (js < h) rowS(js++);
        else { g.putImageData(img, 0, 0); done = true; return true; }
      }
      return false;
    },
  };
}
const mk = (P) => { const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot((P[i][0] - P[i - 1][0]) * COSL, P[i][1] - P[i - 1][1])); return { P, cum, len: cum[cum.length - 1] }; };
const at = (L, f) => { const d = f * L.len; let i = 1; while (i < L.P.length - 1 && L.cum[i] < d) i++; const s = Math.min(1, Math.max(0, (d - L.cum[i - 1]) / ((L.cum[i] - L.cum[i - 1]) || 1))); return [mix(L.P[i - 1][0], L.P[i][0], s), mix(L.P[i - 1][1], L.P[i][1], s), i]; };
const part = (L, f) => { if (f >= 1) return L.P; if (f <= 0) return []; const [x, y, i] = at(L, f); return [...L.P.slice(0, i), [x, y]]; };
const curve = (P, n = 6) => { const out = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 1; k <= n; k++) { const t = k / n; out.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); } } return out; };
// ---------- the road and its days ----------
const FROM = [43.9, 34.2], TO = [39.6, 24.5];
const ROAD = mk(curve([FROM, [43.75, 33.3], [44.1, 32.3], [43.88, 30.92], [43.72, 30.22], [43.35, 29.35], [42.95, 28.75], [42.55, 27.95], [41.25, 25.15], TO]));
const DAYS = Array.from({ length: 10 }, (_, i) => at(ROAD, (i + 1) / 10));
const BOX = [38.2, 23.5, 45.6, 35.3]; // both ends stay in the frame the whole way, so the lamp's change is always on screen
const GOLD = '243,217,143', SAFF = '236,150,70';
const dip = (p, m, w) => c01(1.35 * (1 - Math.abs(p - m) / w));

// Khayran on his mount (art), going dir; (x, y) the ground under him, h = a man's standing height
function rider(g, F, x, y, h, dir, T, walk) {
  const s = h * .82, back = y - s * .84;
  g.fillStyle = 'rgba(0,0,0,.42)'; g.beginPath(); g.ellipse(x, y, h * .6, h * .1, 0, 0, TAU); g.fill();
  F.beast(g, x, y - 1, s, 'rgba(255,214,150,.6)', dir, T, walk); F.beast(g, x, y, s, '#8d6f50', dir, T, walk);
  g.save(); g.beginPath(); g.rect(x - h, back - h, h * 2, h); g.clip();
  F.manM(g, x, back + h * .47, h, dir, { tc: '#e4d9c0' }, '#1e2a30', 'rgba(255,214,150,.7)'); g.restore();
  g.fillStyle = '#1e2a30'; g.beginPath(); F.limb(g, [[x - dir * h * .03, back - h * .03], [x + dir * h * .1, back + h * .16], [x + dir * h * .06, back + h * .36]], [h * .1, h * .065, h * .04]); g.fill();
}

function drawMap(g, p, T, W, H, wide, capW, F, st) {
  const { glow } = F, end = p > .6;
  const ax0 = wide ? 24 : 10, ax1 = wide ? W - capW - 24 : W - 10, ay0 = H * (wide ? .13 : .48), ay1 = H * (wide ? .9 : .88);
  const cx = (ax0 + ax1) / 2, cy = (ay0 + ay1) / 2, near = end ? 1 : 1 + .05 * smooth(seg(p, 0, .3));
  const sc = Math.min((ax1 - ax0) / ((BOX[2] - BOX[0]) * COSL), (ay1 - ay0) / (BOX[3] - BOX[1])) * near;
  const P = ([lon, lat]) => [cx + (lon - (BOX[0] + BOX[2]) / 2) * COSL * sc, cy - (lat - (BOX[1] + BOX[3]) / 2) * sc];
  const stroke = (A, lw, col, dash) => { if (A.length < 2) return; g.beginPath(); A.forEach((q, i) => { const [x, y] = P(q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.setLineDash(dash || []); g.lineWidth = lw; g.strokeStyle = col; g.stroke(); g.setLineDash([]); };
  const fs = wide ? Math.max(16, Math.min(21, W * .012 + 3)) : 15, hh = wide ? Math.max(30, Math.min(40, H * .044)) : 27;
  const tag = (txt, x, y, size, align, a, col = `rgb(${GOLD})`) => {
    if (a <= .01) return;
    g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.direction = enDir();
    const s = enTr(txt), w = g.measureText(s).width, lx = Math.max(8, Math.min(W - 8 - w, x - (align === 'center' ? w / 2 : align === 'right' ? w : 0))); // never cut by an edge
    g.globalAlpha = Math.min(1, a); g.lineWidth = size * .24; g.strokeStyle = 'rgba(8,8,12,.85)'; g.strokeText(s, lx, y); g.fillStyle = col; g.fillText(s, lx, y); g.globalAlpha = 1;
  };
  const gone = end ? 10 : 10 * seg(p, .04, .3);              // how far he has ridden, in days
  const day = end ? 6.6 * seg(p, .895, .93) : gone;         // the count the lamp follows: on the last map it runs to the sixth again
  // ----- the land, a night for each day of the count -----
  const night = end ? .75 : .5 + .5 * Math.cos(TAU * gone);
  g.fillStyle = '#0b0a0c'; g.fillRect(0, 0, W, H);
  const [x0, y0] = P([TX.lon0, TX.lat1]), [x1, y1] = P([TX.lon1, TX.lat0]);
  g.imageSmoothingQuality = 'high'; g.drawImage(st.tex, x0, y0, x1 - x0, y1 - y0);
  st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, 0, W, H); g.restore();
  g.fillStyle = `rgba(8,14,36,${(.06 + .3 * night).toFixed(3)})`; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'lighter';
  glow(g, ax0, ay0, Math.max(W, H) * .7, '110,130,190', .12 * night); glow(g, cx + sc, cy, Math.max(ax1 - ax0, H * .6), '214,150,84', .2 * (1 - night)); // moonlight, then sun
  g.globalCompositeOperation = 'source-over';
  for (const c of CLOUDS) { // their shadows drift east (ambient)
    const [x, y] = P([TX.lon0 + ((c.lon + T * .03 * c.sp) % 26), c.lat]), rx = c.r * COSL * sc;
    g.save(); g.translate(x, y); g.scale(1, c.ry);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, 'rgba(6,6,10,.22)'); q.addColorStop(1, 'rgba(6,6,10,0)');
    g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, TAU); g.fill(); g.restore();
  }
  for (const [A, w] of RIVER_LINES) { stroke(A, 4 * w, 'rgba(110,150,170,.12)'); stroke(A, 1.4 * w, `rgba(136,178,196,${(.28 + .24 * w).toFixed(2)})`); }
  // ----- the road: what is ahead dotted, what he has ridden drawn -----
  stroke(ROAD.P, 1.5, `rgba(${GOLD},.38)`, [1, 7]);
  const A = part(ROAD, gone / 10); stroke(A, 9, `rgba(${SAFF},.16)`); stroke(A, 2.6, `rgba(${SAFF},${end ? .7 : .95})`);
  const mark6 = end ? smooth(seg(day, 5.8, 6.4)) : 0;
  DAYS.forEach((q, i) => {
    const n = i + 1, on = c01((day - n + .12) / .12) * (end && n > 6 ? 0 : 1), a = Math.max(on, end ? .7 : 0); if (a <= .01) return;
    const [x, y] = P(q), six = n === 6 ? mark6 : 0, r = (wide ? 3.6 : 3) + six * 2.5;
    if (n < 10) { g.globalAlpha = a; g.fillStyle = six > 0 ? '#ffe9b0' : `rgb(${GOLD})`; g.strokeStyle = 'rgba(10,8,8,.9)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.fill(); g.globalAlpha = 1; }
    if (six > 0) { g.strokeStyle = `rgba(${GOLD},${.85 * six})`; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, r + 6, 0, TAU); g.stroke(); }
    tag(enNum(n), x + (n === 10 ? hh * .75 : 13 + six * 6), y + (n === 10 ? hh * .42 : 1), fs * (.82 + six * .4), 'left', a);
  });
  { const [x, y] = P(DAYS[5]); tag('بعد خروجك بستّة أيّام', x - (wide ? 20 : 16), y, fs, 'right', mark6, '#ffe9b0'); }
  // ----- the place he left: a house with two lamps (art). The first goes out as the sixth day closes, the other is lit -----
  const [fx, fy] = P(FROM), l1 = 1 - smooth(seg(day, 5.55, 5.9)), l2 = smooth(seg(day, 6.05, 6.45)), u = hh * .62, fl = 1 + .06 * Math.sin(T * 7) * Math.sin(T * 3.1);
  g.fillStyle = '#15131a'; g.strokeStyle = `rgba(${GOLD},.75)`; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(fx - u, fy); g.lineTo(fx - u, fy - u * 1.15);
  for (let i = 0; i < 5; i++) { const a = fx - u + i * u * .4; g.lineTo(a, fy - u * 1.35); g.lineTo(a + u * .22, fy - u * 1.35); g.lineTo(a + u * .22, fy - u * 1.15); if (i < 4) g.lineTo(a + u * .4, fy - u * 1.15); }
  g.lineTo(fx + u, fy - u * 1.15); g.lineTo(fx + u, fy); g.closePath(); g.fill(); g.stroke();
  for (const [dx, l, c] of [[u * .45, l1, '255,196,110'], [-u * .45, l2, '255,150,96']]) {
    const wx = fx + dx, wy = fy - u * .55;
    g.fillStyle = l > .02 ? F.rgb(F.mixc([44, 40, 48], c.split(',').map(Number), l)) : 'rgb(44,40,48)';
    g.beginPath(); g.moveTo(wx - u * .2, wy + u * .34); g.lineTo(wx - u * .2, wy - u * .1); g.arc(wx, wy - u * .1, u * .2, Math.PI, 0); g.lineTo(wx + u * .2, wy + u * .34); g.closePath(); g.fill();
    g.globalCompositeOperation = 'lighter'; glow(g, wx, wy, hh * 2.3 * fl, c, .75 * l); g.globalCompositeOperation = 'source-over';
  }
  tag('حيث خلّف الواثق', fx, fy - u * 1.35 - fs * .85, fs, 'center', 1);
  // ----- Medina: a walled town, plain -----
  const [mx, my] = P(TO), m = hh * .5;
  g.fillStyle = '#1b1613'; g.strokeStyle = `rgba(${GOLD},.9)`; g.lineWidth = 1.3;
  g.beginPath(); g.rect(mx - m, my - m * .55, m * 2, m * 1.1); g.fill(); g.stroke();
  g.lineWidth = 1; g.beginPath(); for (const [a, b, c] of [[-.75, .1, .4], [-.25, -.25, .5], [.35, .05, .45]]) g.rect(mx + a * m, my + b * m, c * m, m * .35); g.stroke();
  tag('المدينة', mx, my + m * .55 + fs * .9, fs * 1.1, 'center', 1);
  // ----- Khayran on the road -----
  if (!end) { const [x, y] = P(at(ROAD, Math.max(.7, gone) / 10)); g.globalCompositeOperation = 'lighter'; glow(g, x, y - hh * .6, hh * 1.7, '255,206,140', .3); g.globalCompositeOperation = 'source-over'; rider(g, F, x, y + 2, hh * 1.25, -1, T, gone > 0 && gone < 10 && !reduced ? 1 : 0); }
}
const RC = rng(498), CLOUDS = Array.from({ length: 9 }, () => ({ lon: RC() * 26, lat: 18 + RC() * 22, r: 1.1 + RC() * 1.6, sp: .5 + RC() * .7, ry: .45 + RC() * .25 }));

// ---------- the room in Medina (all of it art), painted once per size ----------
function geom(W, H, wide, capW) {
  const cx = wide ? (W - capW) / 2 : W / 2, fh = wide ? Math.min(H * .34, (W - capW) * .33) : Math.min(W * .4, H * .2), iy = H * (wide ? .8 : .83);
  return { cx, fh, iy, by: iy - fh * .3, wx: cx - fh * (wide ? .95 : .72), wy: iy - fh * 1.78, ww: fh * .27 }; // by: the wall's foot; w*: the window
}
const archPath = (g, x, y, w, h) => { g.beginPath(); g.moveTo(x - w, y + h); g.lineTo(x - w, y); g.quadraticCurveTo(x - w * .9, y - w * .85, x, y - w * 1.25); g.quadraticCurveTo(x + w * .9, y - w * .85, x + w, y); g.lineTo(x + w, y + h); g.closePath(); };
function paintRoom(W, H, d, G, F) {
  const c = document.createElement('canvas'); c.width = Math.round(W * d); c.height = Math.round(H * d);
  const g = c.getContext('2d'), R = rng(1498), { cx, fh, iy, by, wx, wy, ww } = G; g.setTransform(d, 0, 0, d, 0, 0);
  let q = g.createLinearGradient(0, 0, 0, by); q.addColorStop(0, '#2b241f'); q.addColorStop(.45, '#6b5744'); q.addColorStop(1, '#8a7055');
  g.fillStyle = q; g.fillRect(0, 0, W, by);
  for (let i = 0; i < 90; i++) { const r = fh * (.12 + R() * .4), x = R() * W, y = R() * by; g.save(); g.translate(x, y); g.scale(1.6, 1); q = g.createRadialGradient(0, 0, 0, 0, 0, r); const v = R() > .5 ? '255,226,180' : '30,20,16'; q.addColorStop(0, `rgba(${v},.045)`); q.addColorStop(1, `rgba(${v},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); } // uneven plaster
  // palm-trunk beams overhead
  const ty = Math.max(fh * .06, wy - fh * .62); g.fillStyle = '#1a1411'; g.fillRect(0, 0, W, ty);
  for (let x = cx % (fh * .34) - fh * .34; x < W + fh; x += fh * .34) { q = g.createLinearGradient(x - fh * .07, 0, x + fh * .07, 0); q.addColorStop(0, '#1c1511'); q.addColorStop(.4, '#5a4330'); q.addColorStop(1, '#1c1511'); g.fillStyle = q; g.beginPath(); g.arc(x, ty, fh * .07, 0, TAU); g.fill(); }
  // a dado line, two niches with a jar and folded cloth
  g.fillStyle = 'rgba(40,28,22,.35)'; g.fillRect(0, by - fh * .2, W, fh * .2); g.fillStyle = 'rgba(240,214,170,.22)'; g.fillRect(0, by - fh * .2, W, Math.max(1, fh * .012));
  for (const [k, kind] of [[.42, 0], [.98, 1]]) {
    const x = cx + fh * k, y = iy - fh * 1.42, w = fh * .15, h = fh * .3;
    archPath(g, x, y, w, h); g.fillStyle = '#33271f'; g.fill(); g.strokeStyle = 'rgba(240,214,170,.28)'; g.lineWidth = Math.max(1, fh * .01); g.stroke();
    if (kind) { g.fillStyle = '#8b6a4a'; [0, .055, .11].forEach((o, i) => g.fillRect(x - w * .7, y + h - fh * (.05 + o), w * (1.4 - i * .16), fh * .042)); }
    else { g.fillStyle = '#7b5a42'; g.beginPath(); F.blob(g, [[x - w * .3, y + h], [x - w * .62, y + h * .72], [x - w * .3, y + h * .38], [x - w * .28, y + h * .2], [x + w * .28, y + h * .2], [x + w * .3, y + h * .38], [x + w * .62, y + h * .72], [x + w * .3, y + h]]); g.fill(); }
  }
  // the window: the day, a palm crown, a wooden lattice, and the thickness of the wall
  archPath(g, wx, wy, ww * 1.22, fh * .66); g.fillStyle = '#b3966f'; g.fill();
  g.save(); archPath(g, wx, wy, ww, fh * .6); g.clip();
  q = g.createLinearGradient(0, wy - ww, 0, wy + fh * .6); q.addColorStop(0, '#8fb9c9'); q.addColorStop(1, '#f1dfb8'); g.fillStyle = q; g.fillRect(wx - ww, wy - ww * 1.3, ww * 2, fh);
  F.tree(g, wx + ww * .25, wy + fh * .95, fh * .95, 'palm', R, 1, .25);
  g.strokeStyle = 'rgba(58,40,26,.8)'; g.lineWidth = Math.max(1, fh * .011); g.beginPath();
  for (let i = -8; i <= 8; i++) { const o = i * ww * .36; g.moveTo(wx + o - fh, wy + fh * .3 - fh); g.lineTo(wx + o + fh, wy + fh * .3 + fh); g.moveTo(wx + o + fh, wy + fh * .3 - fh); g.lineTo(wx + o - fh, wy + fh * .3 + fh); }
  g.stroke(); g.restore();
  archPath(g, wx, wy, ww, fh * .6); g.strokeStyle = '#4a3423'; g.lineWidth = fh * .025; g.stroke();
  // wide screens: the doorway he comes in by, with the day of the court beyond it
  if (W > 820) {
    const x = cx + fh * 2.5, w = fh * .3, y = by - fh * .6;
    archPath(g, x, y, w * 1.18, by - y); g.fillStyle = '#a58863'; g.fill();
    q = g.createLinearGradient(0, y - w, 0, by); q.addColorStop(0, '#a9c3c6'); q.addColorStop(.62, '#e8d3a6'); q.addColorStop(.63, '#b99a6e'); q.addColorStop(1, '#d3b586'); archPath(g, x, y, w, by - y); g.fillStyle = q; g.fill();
    g.save(); g.clip(); F.tree(g, x + w * .35, by - fh * .22, fh * .62, 'palm', R, -1, .35); g.restore();
    archPath(g, x, y, w, by - y); g.strokeStyle = '#4a3423'; g.lineWidth = fh * .022; g.stroke();
  }
  // the floor, beaten earth, and the mats of palm leaf
  q = g.createLinearGradient(0, by, 0, H); q.addColorStop(0, '#6f5740'); q.addColorStop(1, '#231a14'); g.fillStyle = q; g.fillRect(0, by, W, H - by);
  q = g.createLinearGradient(0, by, 0, by + fh * .12); q.addColorStop(0, 'rgba(20,12,8,.5)'); q.addColorStop(1, 'rgba(20,12,8,0)'); g.fillStyle = q; g.fillRect(0, by, W, fh * .12);
  const mat = (x, w, h, col, line) => {
    const y = iy + fh * .02, L = (v, s) => x + s * w * (1 + v * .1); g.save(); g.beginPath(); g.moveTo(L(-1, -1), y - h); g.lineTo(L(-1, 1), y - h); g.lineTo(L(1, 1), y + h); g.lineTo(L(1, -1), y + h); g.closePath(); g.fillStyle = col; g.fill(); g.clip();
    g.strokeStyle = line; g.lineWidth = Math.max(.7, fh * .006); g.beginPath(); for (let i = -30; i <= 30; i++) { const o = x + i * w * .075; g.moveTo(o - h, y - h); g.lineTo(o + h, y + h); g.moveTo(o + h, y - h); g.lineTo(o - h, y + h); } g.stroke(); g.restore();
  };
  mat(cx, fh * 1.12, fh * .2, '#a48a5c', 'rgba(74,54,30,.4)'); mat(cx - fh * .6, fh * .42, fh * .13, '#4f6f7c', 'rgba(220,226,214,.22)');
  return c;
}
function drawRoom(g, p, T, W, H, d, wide, capW, F, st) {
  const G = geom(W, H, wide, capW), { cx, fh, iy, by, wx, wy, ww } = G, key = `${W}x${H}x${d}`;
  if (st.rk !== key) { st.rk = key; st.room = paintRoom(W, H, d, G, F); }
  g.drawImage(st.room, 0, 0, W, H);
  const hush = smooth(seg(p, .745, .78)) * (1 - .45 * smooth(seg(p, .8, .83))), sun = 1 - .8 * hush; // «ثمّ سكت»: the daylight sinks
  // the light from the window, moving over the floor as they talk
  const lx = cx + fh * mix(-.35, .2, seg(p, .34, .87)), ly = iy + fh * .12;
  g.globalCompositeOperation = 'lighter';
  const sill = wy + fh * .55; let q = g.createLinearGradient(0, wy - ww, 0, ly); q.addColorStop(0, 'rgba(255,222,160,0)'); q.addColorStop((sill - wy + ww) / (ly - wy + ww), `rgba(255,222,160,${.075 * sun})`); q.addColorStop(1, `rgba(255,214,150,${.015 * sun})`);
  g.fillStyle = q; for (const k of [1, .86, .7, .52]) { const m = lx + fh * .1; g.beginPath(); g.moveTo(wx - ww * k, wy - ww); g.lineTo(wx + ww * k, wy - ww); g.lineTo(m + fh * .5 * k, ly); g.lineTo(m - fh * .5 * k, ly); g.closePath(); g.fill(); } // four sheets, so its edges are soft
  g.save(); g.translate(lx + fh * .1, ly); g.scale(1, .24); F.glow(g, 0, 0, fh * .75, '255,214,150', .5 * sun); g.restore();
  const RM = rng(77); for (let i = 0; i < 34; i++) { const k = (RM() + T * .006 * (.5 + RM())) % 1, o = RM() * 2 - 1, x = mix(wx, lx + fh * .1, k) + o * ww * 1.1, y = mix(wy, ly, k); F.glow(g, x, y, 1.6 + RM() * 2, '255,232,190', (.25 + .3 * Math.sin(T * .8 + i)) * sun); } // dust in the light
  g.globalCompositeOperation = 'source-over';
  // the two of them
  const hx = cx - fh * .6, sx = cx + fh * .62, come = smooth(seg(p, .345, .375)), down = smooth(seg(p, .374, .386));
  const shade = (x, w) => { g.fillStyle = 'rgba(20,12,8,.38)'; g.beginPath(); g.ellipse(x + fh * .08, iy + fh * .01, fh * w, fh * .055, 0, 0, TAU); g.fill(); };
  shade(hx, .36); Holy.draw(g, { who: 'hadi', pose: 'sit', x: hx, y: iy, h: fh, t: T, amb: mix(.92, .6, hush), glow: .12 + .15 * hush });
  const kx = mix(sx + fh * 1.88, sx, come), col = '#22333a', rim = 'rgba(255,220,166,.62)', TC = '#d9ccb0';
  shade(kx, mix(.2, .34, down));
  if (down <= 0) F.manM(g, kx, iy, fh * .97, -1, { pose: come < 1 ? 1 : 0, ph: come * 20, tc: TC, rx: .016, ry: -.008 }, col, rim);
  else { const s = fh * .97; g.save(); g.translate(kx, iy); g.scale(mix(.62, 1, down), mix(1.55, 1, down)); g.translate(-kx, -iy); F.sit(g, kx - fh * .012, iy - fh * .008, s, rim); F.sitM(g, kx, iy, s, col, TC); g.strokeStyle = 'rgba(190,210,206,.2)'; g.lineWidth = fh * .01; g.beginPath(); g.moveTo(kx + s * .2, iy - s * .07); g.quadraticCurveTo(kx, iy - s * .15, kx - s * .2, iy - s * .05); g.moveTo(kx + s * .05, iy - s * .45); g.quadraticCurveTo(kx + s * .01, iy - s * .3, kx + s * .07, iy - s * .15); g.stroke(); g.restore(); } // he sinks to the mat as one solid figure
  g.globalAlpha = 1;
  g.fillStyle = `rgba(8,12,22,${(.5 * hush).toFixed(3)})`; g.fillRect(0, 0, W, H);
  q = g.createLinearGradient(0, iy + fh * .2, 0, H); q.addColorStop(0, 'rgba(10,10,14,0)'); q.addColorStop(1, 'rgba(10,10,14,.75)'); g.fillStyle = q; g.fillRect(0, iy + fh * .2, W, H);
  // the three names, each from the question that asks of it; at the news one goes, one stands, one goes
  const fs = wide ? Math.min(30, fh * .11) : 19, ny = iy - fh * (wide ? .92 : .84), low = 1 - .55 * hush;
  const name = (n, k, on, gone, up) => { const a = seg(p, on, on + .02) * (up ? Math.max(low, up) : low) * (1 - .78 * gone); if (a <= .01) return;
    g.save(); g.translate(cx + k * fh * .72, ny - fs * .3); g.scale(fs * 3, fs * 1.4); q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(12,10,12,${.6 * a})`); q.addColorStop(1, 'rgba(12,10,12,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
    F.label(g, n, cx + k * fh * .72, ny, fs * (1 + .18 * (up || 0)), a, up ? '255,232,170' : '238,228,206'); };
  name('الواثق', 1, .392, smooth(seg(p, .815, .83)));
  name('جعفر', 0, .585, 0, smooth(seg(p, .828, .843)));
  name('ابن الزيّات', -1, .675, smooth(seg(p, .841, .856)));
}

S.wathiq = {
  init(el, st) {
    st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d');
    st.job = relief(innerWidth > 640 ? 60 : 44); // painted in the background, a few ms at a time
    const tick = () => { if (!st.job.step(10)) setTimeout(tick, 30); }; setTimeout(tick, 900);
  },
  frame(p, t, el, st) {
    const F = S.khan && S.khan.F; if (!F) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t; // a still page: the picture keeps one screen at the stage's foot
    const capW = wide ? Math.min(W * .45, 33 * 16 + W * .04 + 56) : 0, map = p < .335 || p >= .885;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash([]);
    g.fillStyle = '#0b0a0c'; g.fillRect(0, 0, W, Hc);
    if (map && !st.tex) { st.job.step(1e9); st.tex = st.job.c; }
    g.save(); g.translate(0, Hc - H); g.beginPath(); g.rect(0, 0, W, H); g.clip();
    if (map) drawMap(g, p, T, W, H, wide, capW, F, st); else drawRoom(g, p, T, W, H, d, wide, capW, F, st);
    const k = Math.max(dip(p, .335, .016), dip(p, .885, .014)); if (k > 0) { g.fillStyle = `rgba(8,8,11,${k})`; g.fillRect(0, 0, W, H); } // through the dark, both ways
    g.restore();
  },
};
})();
