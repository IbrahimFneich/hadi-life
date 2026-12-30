(() => {
// الشمعة (al-Kafi 1:499–500 h4; 'Ali b. Muhammad ← Ibrahim b. Muhammad al-Tahiri; the raid in Sa'id al-Hajib's own words).
// One camera on one street at night: far off, al-Mutawakkil's palace and al-Hadi's house; close, the house cut open.
//   0–.25   (a) far: one red window burns in the palace (a .04–.68, his illness); the messenger goes (.24–.4) and comes back
//           (.44–.6) with the remedy; the mockery (.58–.68); the cure, every window lights (.7–.8); the purse goes (.8–.96)
//   .25–.5  (b) the camera closes in (b 0–.12); the ladder (.12–.28), the roof, some steps down the dark stair (.35–.45);
//           the voice (.46–.66); the candle is brought (.53–.63) and handed to him (.7–.74); its light finds him (.76–.88)
//   .5–.84  (c) two empty rooms (c .03–.22); the purse and the bag (.27–.36); the sword under the rug (.37–.46); far again
//           (.49–.56): Sa'id to the palace, his mother comes out (.6–.65), the second purse (.69–.73), back (.73–.8);
//           close (.78–.85): all is put back, he bows (.89–.93)
//   .84–1   (d) the last picture holds under the verse, then (p .905) the gloss. Reduced motion (data-rest .492): he is found in wool on the mat.
// al-Mutawakkil is never drawn. al-Hadi only by Holy.draw, and only as far as the candle reaches him.
const PA = .25, PB = .5, PC = .84;

// ----- the figure kit, copied from jawad-life/scenes/shayba.js (a man = 1 = his height; y up is negative; facing +x) -----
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
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
const turbanOf = (g) => { g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); };
// a faceless man: o.walk, o.ph (his step), o.hand (an arm held out), o.bow 0..1, o.tc (turban), rim (a light edge under him).
// dir -1..1 (a turn narrows him, never to a line). Returns the held-out hand in px.
function manM(g, x, y, h, dir, o, col, rim) {
  if (Math.abs(dir) < .45) dir = dir < 0 ? -.45 : .45;
  const s = o.walk ? Math.sin(o.ph) : 0, bow = (o.bow || 0) * .9;
  const paint = (fill) => {
    g.fillStyle = fill; g.beginPath();
    if (o.walk) { limb(g, [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(g, [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
    g.fill(); g.beginPath(); blob(g, [[-.13 - s * .02, o.walk ? -.2 : 0], [-.15, -.35], [-.14, -.5], [.14, -.5], [.14, -.32], [.13 + s * .02, o.walk ? -.2 : 0]]); g.fill();
    g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48);
    g.beginPath(); blob(g, [[-.15, -.46], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.46]]); g.fill();
    g.beginPath(); g.arc(.02, -.92, .068, 0, TAU); g.fill();
    g.beginPath(); blob(g, [[-.02, -.98], [-.1, -.9], [-.1, -.78], [-.04, -.82], [0, -.89]]); g.fill();
    if (o.hand) { g.beginPath(); limb(g, [[.06, -.8], [.2, -.7], [.29, -.62]], [.04, .035, .03]); g.fill(); }
    g.beginPath(); blob(g, SHOULDERS); g.fill(); turbanOf(g); g.restore();
  };
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  if (rim) { g.save(); g.translate(.014, -.01); paint(rim); g.restore(); }
  paint(col);
  g.translate(0, -.48); g.rotate(bow); g.translate(0, .48);
  g.fillStyle = o.tc || '#8f97a3'; turbanOf(g);
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152, -.535, .3, .05);
  g.restore();
  const c = Math.cos(bow), n = Math.sin(bow), ly = -.16; // the hand, (.3, -.64), about the hips
  return [x + (.3 * c - ly * n) * h * dir, y + (.3 * n + ly * c - .48) * h];
}
// his mother: a veiled silhouette, no disc, no face
function veiled(g, x, y, h, col) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x - h * .17, y); g.bezierCurveTo(x - h * .16, y - h * .5, x - h * .13, y - h * .72, x - h * .1, y - h * .82);
  g.bezierCurveTo(x - h * .1, y - h * 1.04, x + h * .1, y - h * 1.04, x + h * .1, y - h * .82); g.bezierCurveTo(x + h * .13, y - h * .72, x + h * .16, y - h * .5, x + h * .17, y); g.closePath(); g.fill();
}
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => {
  if (r <= 0 || a <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.restore();
};
// a canvas label, kept inside the frame (W css px wide) in either language
function label(g, W, txt, x, y, size, a, col = '243,217,143', font = FONT.naskh) {
  if (a <= .01) return;
  const s = enTr(txt); g.font = `${size.toFixed(1)}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  let w = g.measureText(s).width; if (w > W - 20) { g.font = `${(size * (W - 20) / w).toFixed(1)}px ${font}`; w = W - 20; }
  x = Math.max(w / 2 + 10, Math.min(W - w / 2 - 10, x));
  g.fillStyle = `rgba(0,0,0,${(.7 * a).toFixed(3)})`; g.fillText(s, x + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${a.toFixed(3)})`; g.fillText(s, x, y);
}
// a tied purse with a wax seal on its neck
function purse(g, x, y, r, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a;
  g.fillStyle = '#a67e36'; g.beginPath(); g.ellipse(x, y - r * .8, r, r * .82, 0, 0, TAU); g.fill();
  g.fillStyle = '#7b5c26'; g.beginPath(); g.moveTo(x - r * .34, y - r * 1.5); g.lineTo(x + r * .34, y - r * 1.5); g.lineTo(x + r * .5, y - r * 1.95); g.lineTo(x - r * .5, y - r * 1.95); g.closePath(); g.fill();
  g.fillStyle = '#d0492f'; g.beginPath(); g.arc(x, y - r * 1.42, r * .32, 0, TAU); g.fill();
  g.restore();
}
const arch = (g, x, y, hw, h) => { g.beginPath(); g.moveTo(x - hw, y); g.lineTo(x - hw, y - h + hw); g.arc(x, y - h + hw, hw, Math.PI, 0); g.lineTo(x + hw, y); g.closePath(); };
const F = { blob, limb, manM, veiled, glow, label, purse, arch };

const R0 = rng(499);
const STARS = Array.from({ length: 90 }, () => ({ x: R0(), y: R0() ** 1.3, r: .7 + R0() * 1.2, a: .25 + R0() * .6, sp: .5 + R0() * 1.6, ph: R0() * TAU }));
const CITY = Array.from({ length: 22 }, (_, i) => ({ u: i / 21, h: .03 + R0() * .055, k: R0() }));

// the palace from afar; s = half its width, ill 0..1 (one red window), lit 0..1 (all its windows)
function palace(g, x, y, s, T, ill, lit) {
  const stone = '#111b2a', back = '#0c1420', fl = .85 + .15 * Math.sin(T * 3.1);
  const win = (wx, wy, w, k) => { arch(g, wx, wy, w, w * 3.6); g.fillStyle = '#070c14'; g.fill(); if (k > 0) { g.fillStyle = `rgba(255,203,132,${(.88 * k).toFixed(3)})`; g.fill(); } };
  const wall = (x0, x1, h, col) => { // a wall with stepped battlements
    g.fillStyle = col; g.fillRect(x0, y - h, x1 - x0, h);
    const n = Math.max(3, Math.round((x1 - x0) / (s * .1))), w = (x1 - x0) / n; for (let i = 0; i < n; i++) g.fillRect(x0 + (i + .2) * w, y - h - s * .045, w * .6, s * .05);
  };
  glow(g, x, y - s * .6, s * 1.7, '255,190,120', .1 + .16 * lit);
  wall(x - s * .62, x + s * .62, s * 1.02, back); // the hall behind, and its dome
  g.beginPath(); g.moveTo(x - s * .34, y - s * 1.02); g.bezierCurveTo(x - s * .42, y - s * 1.36, x - s * .1, y - s * 1.46, x, y - s * 1.62); g.bezierCurveTo(x + s * .1, y - s * 1.46, x + s * .42, y - s * 1.36, x + s * .34, y - s * 1.02); g.closePath(); g.fillStyle = back; g.fill();
  g.strokeStyle = 'rgba(120,150,185,.3)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - s * 1.62); g.bezierCurveTo(x + s * .1, y - s * 1.46, x + s * .42, y - s * 1.36, x + s * .34, y - s * 1.02); g.stroke();
  for (const u of [-.46, -.23, .23, .46]) win(x + u * s, y - s * .74, s * .045, lit);
  win(x, y - s * .74, s * .06, lit * (1 - ill)); // his window
  if (ill > 0) { const k = ill * (.65 + .35 * Math.sin(T * 2.6)); arch(g, x, y - s * .74, s * .06, s * .216); g.fillStyle = `rgba(255,112,72,${(.95 * k).toFixed(3)})`; g.fill(); glow(g, x, y - s * .84, s * .5, '255,96,60', .6 * k); }
  wall(x - s, x + s, s * .56, stone);
  for (const sd of [-1, 1]) { g.fillStyle = '#152233'; g.fillRect(x + sd * s - s * .1, y - s * .72, s * .2, s * .72); g.beginPath(); g.arc(x + sd * s, y - s * .72, s * .1, Math.PI, 0); g.fill(); }
  for (const u of [-.76, -.56, -.36, .36, .56, .76]) win(x + u * s, y - s * .16, s * .055, lit * .85);
  g.fillStyle = '#1a293c'; g.fillRect(x - s * .24, y - s * .66, s * .48, s * .66); // the gate
  arch(g, x, y, s * .15, s * .5); g.fillStyle = '#070c14'; g.fill(); g.fillStyle = `rgba(255,190,115,${(.12 + .45 * lit).toFixed(3)})`; g.fill();
  for (const sd of [-1, 1]) { glow(g, x + sd * s * .2, y - s * .36, s * .2, '255,170,90', .5 * fl); g.fillStyle = '#ffd9a0'; g.fillRect(x + sd * s * .2 - 1, y - s * .38, 2, s * .035); }
}

const SX0 = -.84, SX1 = -.3, SN = 9; // the stair: from u SX0 at the roof to SX1 on the floor
const stairAt = (k) => { const i = Math.min(SN - 1, Math.floor(k * SN)), f = k * SN - i; return [mix(SX0, SX1, k), 1 - (i + (k >= 1 ? 1 : smooth(Math.min(1, f * 2)))) / SN]; };
const path = (v, P) => { // P = [[at, u], …]: an eased walk between stops
  for (let i = 1; i < P.length; i++) if (v < P[i][0]) return mix(P[i - 1][1], P[i][1], smooth(seg(v, P[i - 1][0], P[i][0])));
  return P[P.length - 1][1];
};
const show = (v, a, b, c = 9, d = 10) => seg(v, a, b) * (1 - seg(v, c, d));

S.shama = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); el.querySelectorAll('.shm-t').forEach((e, i) => e.classList.toggle('shm-long', i === 1 || i === 2)); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    el.classList.toggle('en-b', !!window.EN?.on && (p < .5 ? p >= .375 : p >= .7)); // English on a phone: the two long captions show their Arabic, then their English (shama.css)
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W >= 1280, T = reduced && t === 0 ? 1.3 : t;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#04070c'; g.fillRect(0, 0, W, Hc);
    const H = Math.min(Hc, innerHeight); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    const a = seg(p, 0, PA), b = seg(p, PA, PB), c = seg(p, PB, PC), inA = p < PA, inC = p >= PB, inB = !inA && !inC;

    // ----- the camera: zk 0 far (both houses), 1 close (his house, cut open) -----
    const zk = inA ? 0 : inB ? ease.io(seg(b, 0, .12)) : 1 - ease.io(seg(c, .49, .56)) + ease.io(seg(c, .78, .85));
    const base = wide ? Math.min(H, W * .58) : W, HW = base * .385, HH = wide ? base * .36 : Math.min(H * .26, W * .56, Math.max(H * .17, (H * .88 - 430) / 1.15)), ZF = .36;
    const Z = mix(ZF, 1, zk), hw = HW * Z, hh = HH * Z, fh = hh * (wide ? .56 : .48), py = H * (wide ? .84 : .88);
    const hxF = wide ? W * .3 + base * .3 : W * .83, palF = wide ? W * .3 - base * .19 : W * .25, ps = base * (wide ? .17 : .2) * Z / ZF;
    const hx = mix(hxF, wide ? W * .32 : W * .56, zk), pal = hx - (hxF - palF) * Z / ZF;
    const X = (u) => hx + u * hw, Y = (v) => py - v * hh, roof = Y(1), inside = seg(zk, .3, .85), far = 1 - inside;
    const fn = Math.max(10.5, Math.min(13, base * .024)), fq = Math.max(14, Math.min(21, base * .038)), pale = '226,230,234';
    const say = (s, x, y, k, col, sz = fq, font) => label(g, W, s, x, y, sz, k, col, font);

    // ----- the night, the town -----
    let q = g.createLinearGradient(0, 0, 0, py); q.addColorStop(0, '#04070c'); q.addColorStop(.6, '#0a1422'); q.addColorStop(1, '#1a2c42'); g.fillStyle = q; g.fillRect(0, 0, W, py);
    for (const s of STARS) { g.fillStyle = `rgba(224,232,240,${(s.a * (.65 + .35 * Math.sin(T * s.sp + s.ph))).toFixed(3)})`; g.fillRect(s.x * W, s.y * py * .86, s.r, s.r); }
    g.fillStyle = '#0c1522'; const cs = base * (1 + .35 * zk);
    for (const m of CITY) {
      const x = W * .5 + (m.u - .5) * W * (1.15 + .2 * zk), h = m.h * cs, w = W * .034 + 3;
      g.fillRect(x - w, py - h, w * 2, h);
      if (m.k > .72) { g.beginPath(); g.arc(x, py - h, w * .55, Math.PI, 0); g.fill(); }
      else if (m.k < .25) { const th = h + cs * .05; g.fillRect(x - 1, py - th, 2, th); for (let i = 0; i < 7; i++) { const an = Math.PI * (1.08 + i * .14); g.beginPath(); g.ellipse(x + Math.cos(an) * cs * .016, py - th + Math.sin(an) * cs * .009, cs * .018, cs * .0035, an, 0, TAU); g.fill(); } }
    }
    q = g.createLinearGradient(0, py, 0, H); q.addColorStop(0, '#141f2e'); q.addColorStop(1, '#05080d'); g.fillStyle = q; g.fillRect(0, py, W, H - py + 2);

    // ----- far off: the caliph's palace, his house shut, and what goes between them -----
    if (far > 0) {
      g.save(); g.globalAlpha = far;
      const ill = inA ? seg(a, 0, .06) * (1 - seg(a, .68, .76)) : 0, lit = inA ? mix(.3, 1, seg(a, .7, .8)) : 1;
      palace(g, pal, py, ps, T, ill, lit);
      g.fillStyle = '#182434'; g.fillRect(X(-1.03), Y(1.07), hw * 2.06, hh * 1.07);
      g.fillStyle = '#22324a'; g.fillRect(X(-1.03), Y(1.07), hw * 2.06, Math.max(1, hh * .02));
      arch(g, X(-.45), py, hw * .15, hh * .66); g.fillStyle = '#070c14'; g.fill();
      for (const u of [.2, .6]) { arch(g, X(u), Y(.5), hw * .06, hh * .24); g.fillStyle = '#070c14'; g.fill(); }
      say('دار المتوكّل', pal, py + fn * 1.9, .8, '170,184,200', fn, FONT.ui); say('داره (ع)', hx, py + fn * 1.9, .8, '170,184,200', fn, FONT.ui);
      const x0 = pal + ps * 1.22, x1 = X(-1.2), my = py + hh * .05, mh = fh * 1.05, sil = '#0a111b', rim = 'rgba(150,180,212,.55)', top = py - ps * 1.62 - fq * .8;
      const walker = (x, dir, walk, load) => {
        const [mx, mz] = manM(g, x, my, mh, dir, { walk, ph: T * 7, hand: load > 0 }, sil, rim);
        for (let i = 0; i < load; i++) { glow(g, mx + i * mh * .24 * dir, mz, mh * .6, '243,200,110', .45); purse(g, mx + i * mh * .24 * dir, mz + mh * .06, mh * .12, Math.min(1, load - i)); }
      };
      if (inA) {
        const go = seg(a, .24, .4), back = seg(a, .44, .6), gift = seg(a, .8, .95);
        if (go > 0 && back < 1) { g.globalAlpha = far * Math.min(1, go * 8, (1 - back) * 8); walker(mix(x0, x1, ease.io(go) - ease.io(back)), 1 - 2 * seg(a, .41, .43), (go < 1) || back > 0, 0); }
        if (gift > 0) { g.globalAlpha = far * Math.min(1, gift * 8, 1 - seg(a, .96, 1)); walker(mix(x0, x1, ease.io(gift)), 1, gift < 1, 1); }
        g.globalAlpha = far;
        say('خراجٌ خرج به', pal, top, show(a, .06, .11, .2, .25), pale);
        say('كسب الشاة، فيُداف بماء ورد', hx, Y(1.07) - fq * 1.1, show(a, .39, .43, .54, .58));
        say('أقبلوا يهزءون من قوله', pal, top, show(a, .58, .61, .66, .69), '204,204,208');
        say('فغلبه النوم وسكن', pal, top, show(a, .7, .74, .79, .82), pale);
        say('عشرة آلاف دينارٍ تحت خاتمها', (pal + hx) / 2, top, show(a, .83, .88, .96, 1));
      } else if (inC) {
        const go = seg(c, .53, .61), back = seg(c, .73, .8), her = ease.io(seg(c, .6, .65)) - ease.io(seg(c, .74, .79)), second = seg(c, .69, .73);
        if (her > 0) { g.globalAlpha = far * Math.min(1, her * 4); const vx = mix(pal, pal + ps * .74, her); veiled(g, vx + 1.2, my - 1, mh * .94, rim); veiled(g, vx, my, mh * .94, '#1c1626'); }
        g.globalAlpha = far; walker(mix(x1, x0 + mh * .2, ease.io(go) - ease.io(back)), -1 + 2 * seg(c, .725, .74), (go > 0 && go < 1) || (back > 0 && back < 1), 1 + second);
        say('وهذا خاتمي على الكيس', pal, top, show(c, .64, .67, .71, .74), pale);
        say('بدرةً أخرى', pal, top, show(c, .74, .755, .78, .8));
      }
      g.restore();
    }

    // ----- close: his house cut open -----
    if (inside > 0) {
      g.save(); g.globalAlpha = inside;
      const fy = Y(-.09), inL = X(-1), inW = hw * 2, slab = Y(.94), wall = '#1b2634';
      q = g.createLinearGradient(0, roof, 0, py); q.addColorStop(0, '#6a5338'); q.addColorStop(1, '#8a6c48'); g.fillStyle = q; g.fillRect(inL, roof, inW, hh);
      g.strokeStyle = 'rgba(50,34,18,.28)'; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < 9; i++) { g.moveTo(inL, Y(i / 9)); g.lineTo(X(1), Y(i / 9)); } g.stroke(); // courses of brick
      q = g.createLinearGradient(0, Y(.05), 0, fy); q.addColorStop(0, '#6d563a'); q.addColorStop(1, '#8f7450'); g.fillStyle = q; g.fillRect(inL, Y(.05), inW, fy - Y(.05));
      // two rooms, bare; the one he searches is lit by the candle in his hand
      const look = [[-.17, inC ? show(c, .07, .09, .115, .135) : 0], [.1, inC ? show(c, .155, .175, .205, .23) : 0]];
      for (const [u, k] of look) {
        arch(g, X(u), Y(.05), hw * .095, hh * .66); g.fillStyle = '#5a452e'; g.fill();
        arch(g, X(u), Y(.05), hw * .08, hh * .62); g.fillStyle = '#0b0906'; g.fill();
        if (k > 0) { g.save(); g.clip(); g.globalAlpha = inside * k; g.fillStyle = '#9a7748'; g.fillRect(X(u - .1), Y(.7), hw * .2, hh * .7); g.fillStyle = '#6d5231'; g.fillRect(X(u - .1), Y(.14), hw * .2, hh * .14); g.strokeStyle = 'rgba(50,34,18,.6)'; g.beginPath(); g.moveTo(X(u - .045), Y(.14)); g.lineTo(X(u - .045), Y(.7)); g.stroke(); g.restore(); }
      }
      arch(g, X(.66), Y(.42), hw * .06, hh * .3); g.fillStyle = '#4b3925'; g.fill(); // a bare niche over his place
      // the stair
      for (let i = 0; i < SN; i++) { const x0 = X(mix(SX0, SX1, i / SN)), y0 = Y(1 - (i + 1) / SN), w = hw * (SX1 - SX0) / SN; g.fillStyle = '#4c3a26'; g.fillRect(x0, y0, w + .6, Y(-.02) - y0); g.fillStyle = '#a5845a'; g.fillRect(x0, y0, w + .6, Math.max(1.2, hh * .012)); }
      g.fillStyle = '#4c3a26'; g.fillRect(inL, roof, hw * (1 + SX0) + 1, Y(-.02) - roof);
      // the arch before his place
      g.fillStyle = '#5a452e'; g.fillRect(X(.235), slab, hw * .035, hh * .24);
      // the mat («حصير»), and on it, before him, the prayer rug
      const quad = (u0, u1, v0, v1, k, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(X(u0 + k), Y(v0)); g.lineTo(X(u1 - k), Y(v0)); g.lineTo(X(u1), Y(v1)); g.lineTo(X(u0), Y(v1)); g.closePath(); g.fill(); };
      quad(.36, .97, .035, -.08, .02, '#b0925a');
      g.strokeStyle = 'rgba(90,66,32,.5)'; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < 14; i++) { const u = mix(.37, .96, i / 14); g.moveTo(X(u), Y(.03)); g.lineTo(X(u + (u - .665) * .06), Y(-.078)); } g.stroke();

      // Sa'id and the candle, before anything the light falls on
      let su = -1.55, sv = 0, dir = 1, walk = false, bow = 0, sA = 1;
      if (inB) {
        if (b < .16) { su = mix(-1.55, -1.24, seg(b, .06, .15)); walk = b > .06 && b < .15; }
        else if (b < .29) { const k = seg(b, .16, .28); su = mix(-1.24, -1, k); sv = k * 1.06; walk = k < 1; }
        else if (b < .35) { const k = seg(b, .29, .35); su = mix(-1, SX0, k); sv = mix(1.06, 1, k); walk = true; }
        else if (b < .7) { const k = mix(5.6 / SN * seg(b, .35, .45), 1, seg(b, .63, .7)); [su, sv] = stairAt(k); walk = b < .45 || b > .63; }
        else { su = mix(SX1, .22, ease.io(seg(b, .76, .87))); walk = b > .76 && b < .87; }
      } else if (inC) {
        su = path(c, [[.03, .22], [.075, -.24], [.125, -.24], [.16, .03], [.215, .03], [.26, .22], [.48, .22], [.55, SX1], [.8, SX1], [.87, .13]]);
        walk = [[.03, .075], [.125, .16], [.215, .26], [.48, .55], [.8, .87]].some(([x, y]) => c > x && c < y);
        dir = 1 - 2 * seg(c, .025, .035) + 2 * seg(c, .07, .08) - 2 * seg(c, .475, .49) + 2 * seg(c, .6, .7);
        bow = .45 * show(c, .38, .4, .44, .46) + .5 * seg(c, .89, .93);
      }
      const hand = (u, v, dr) => [X(u) + .3 * fh * dr, Y(v) - .64 * fh];
      const bring = inB ? ease.io(seg(b, .55, .63)) : 0, bu = mix(.1, -.04, bring) + .14 * ease.io(seg(b, .76, .82)), bA = inB ? show(b, .53, .545, .79, .83) : 0;
      let cand = null;
      if (inB && b > .53) { const k = smooth(seg(b, .7, .74)), h0 = hand(bu, 0, -1), h1 = hand(su, sv, 1); cand = [mix(h0[0], h1[0], k), mix(h0[1], h1[1], k)]; }
      if (inC) { const k = smooth(seg(c, .34, .37)), h1 = hand(su, 0, dir); cand = [mix(h1[0], X(.4), k), mix(h1[1], Y(.27), k)]; } // then it stands on the floor by the mat
      const on = inB ? seg(b, .53, .57) : 1, fl = .93 + .07 * Math.sin(T * 11) * Math.sin(T * 6.1);
      const LR = hw * (inB ? mix(.62, 1.35, ease.io(seg(b, .76, .88))) : 1.35);
      const near = cand ? on * (1 - seg(Math.hypot(cand[0] - X(.66), cand[1] - Y(.2)) / LR, .15, .8)) : 0;

      if (near > 0 && window.Holy) Holy.draw(g, { who: 'hadisuf', pose: 'sit', x: X(.66), y: Y(-.005), h: fh, t: T, amb: .3 + .5 * near, glow: .55 * near, alpha: inside * Math.min(1, near * 5) });

      // what was in his room: the purse under her seal, the sealed bag; and the sword under the rug, in a plain sheath
      const lift = inC ? ease.io(seg(c, .38, .41)) * (1 - ease.io(seg(c, .47, .49))) : 0, taken = inC ? show(c, .47, .49, .87, .89) : 0, put = inC ? seg(c, .87, .89) : 0;
      const rx = mix(.83, .55, lift), sw = inC ? Math.max(lift > .02 ? 1 - taken : 0, put) : 0;
      if (sw > 0) {
        const sx = put > 0 ? .2 : .6, sy = Y(put > 0 ? -.062 : -.045), l = hw * .26; g.save(); g.globalAlpha = inside * sw;
        g.strokeStyle = '#241a12'; g.lineWidth = Math.max(2.6, hh * .02); g.beginPath(); g.moveTo(X(sx) + l * .2, sy); g.quadraticCurveTo(X(sx) + l * .7, sy - 1, X(sx) + l, sy + hh * .006); g.stroke();
        g.strokeStyle = '#a9adb0'; g.lineWidth = Math.max(1.6, hh * .012); g.beginPath(); g.moveTo(X(sx), sy); g.lineTo(X(sx) + l * .18, sy); g.moveTo(X(sx) + l * .19, sy - hh * .02); g.lineTo(X(sx) + l * .19, sy + hh * .02); g.stroke(); g.restore();
      }
      quad(.49, rx, -.012, -.072, .012, '#7c2f33'); g.strokeStyle = 'rgba(222,186,110,.75)'; g.lineWidth = Math.max(.8, hh * .005); g.strokeRect(X(.51), Y(-.022), Math.max(1, hw * (rx - .53)), hh * .038);
      if (lift > .02) { g.fillStyle = '#5a2024'; g.beginPath(); g.ellipse(X(rx), Y(-.044), hw * .02 * lift + 1, hh * .042, 0, 0, TAU); g.fill(); }
      if (inC) { const k = Math.min(seg(c, .24, .27), 1 - taken); purse(g, X(.37), Y(-.045), hw * .042, k); purse(g, X(.448), Y(-.055), hw * .03, k); purse(g, X(.28), Y(-.045), hw * .042, put); }

      // the dark of the house, and the pool of the candle in it
      const dark = (k) => `rgba(3,5,9,${k.toFixed(3)})`;
      g.save(); g.beginPath(); g.rect(inL, roof, inW, fy - roof); g.clip();
      if (cand) { q = g.createRadialGradient(cand[0], cand[1], 0, cand[0], cand[1], LR); q.addColorStop(0, dark(.93 * (1 - on))); q.addColorStop(.45, dark(mix(.93, .3, on))); q.addColorStop(1, dark(.93)); g.fillStyle = q; } else g.fillStyle = dark(.93);
      g.fillRect(inL, roof, inW, fy - roof);
      if (cand) glow(g, cand[0], cand[1], LR * .8, '255,176,92', .42 * on * fl);
      g.restore();

      // the cut: roof, parapet, walls, the ladder outside
      g.fillStyle = wall; g.fillRect(X(-1.04), Y(1.08), hw * .04, fy - Y(1.08) + hh * .03); g.fillRect(X(1), Y(1.08), hw * .04, fy - Y(1.08) + hh * .03); g.fillRect(X(-1.04), fy, hw * 2.08, hh * .03);
      g.fillRect(X(-.44), roof, hw * 1.46, hh * .06); g.fillRect(X(-1), roof, hw * (1 + SX0), hh * .06);
      g.fillStyle = 'rgba(150,180,212,.35)'; g.fillRect(X(-.44), roof, hw * 1.44, 1.2); g.fillRect(X(-1.04), Y(1.08), hw * .04, 1.2); g.fillRect(X(1), Y(1.08), hw * .04, 1.2);
      if (c < .6) { // it stands there until the camera is far again
        const k = inC ? 1 : seg(b, .1, .15), lx = (v) => mix(-1.24, -1.03, v / 1.18); g.save(); g.globalAlpha = inside * k; g.strokeStyle = '#7d6547'; g.lineWidth = Math.max(1.4, hw * .011); g.beginPath();
        for (const o of [-.03, .03]) { g.moveTo(X(lx(0) + o), py); g.lineTo(X(lx(1.18) + o), Y(1.18)); } for (let i = 1; i < 10; i++) { const v = i * .118; g.moveTo(X(lx(v) - .03), Y(v)); g.lineTo(X(lx(v) + .03), Y(v)); } g.stroke(); g.restore();
      }
      // the men: silhouettes with the night on their edge, the candle's warmth when it is near
      const edge = cand && on > 0 ? 'rgba(255,190,115,.75)' : 'rgba(150,180,212,.5)', cloth = '#0d141e';
      if (bA > 0) { g.save(); g.globalAlpha = inside * bA; manM(g, X(bu), py, fh * .94, -1, { walk: (b < .63 || b > .76), ph: T * 6, hand: b < .75, tc: '#a08a68' }, cloth, edge); g.restore(); }
      if (sA > 0 && !inA) manM(g, X(su), Y(sv), fh, dir, { walk, ph: T * 7, bow, hand: (inB && b > .69) || (inC && c < .37) || (inB && b > .16 && b < .28), tc: cand ? '#c2ab84' : '#7e8a99' }, cloth, edge);
      if (cand) {
        const ch = fh * .13; if (inC && c > .36) { g.fillStyle = '#5b4526'; g.fillRect(cand[0] - 1.5, cand[1] + ch * .7, 3, Y(.045) - cand[1] - ch * .7); g.fillRect(cand[0] - fh * .05, Y(.045), fh * .1, 2.5); }
        glow(g, cand[0], cand[1], hw * .2, '255,196,120', .75 * on * fl);
        g.globalAlpha = inside * on; g.fillStyle = '#efe6cf'; g.fillRect(cand[0] - Math.max(1.2, fh * .012), cand[1], Math.max(2.4, fh * .024), ch);
        g.fillStyle = '#fff0c4'; g.beginPath(); g.ellipse(cand[0], cand[1] - fh * .035 * fl, Math.max(1.6, fh * .018), Math.max(3.2, fh * .045 * fl), 0, 0, TAU); g.fill(); g.globalAlpha = inside;
      }
      // the words, over the roof
      const ty = Y(1.08) - fq * .9, big = fq * 1.12;
      if (inB) {
        say('اهجم عليه بالليل', X(.1), ty, show(b, .13, .17, .32, .37), '204,204,208');
        say('يا سعيد، مكانك حتّى يأتوك بشمعة', X(.2), ty, show(b, .46, .49, .64, .68), undefined, big);
        say('عليه جبّة صوفٍ وقلنسوةٌ منها', X(.3), ty, show(b, .85, .88), pale);
      } else if (inC) {
        say('عليه جبّة صوفٍ وقلنسوةٌ منها', X(.3), ty, 1 - seg(c, 0, .012), pale);
        say('دونك البيوت', X(0), ty, show(c, .015, .03, .08, .095), undefined, big);
        say('فلم أجد فيها شيئاً', X(0), ty, show(c, .1, .12, .225, .245), pale);
        say('مختومةً بخاتم أمّ المتوكّل', X(.35), ty, show(c, .265, .285, .345, .36), pale);
        say('دونك المصلّى', X(.5), ty, show(c, .37, .385, .47, .485), undefined, big);
        say('يا سيّدي، عزّ عليّ', X(.2), ty, show(c, .9, .94), pale, big);
      }
      g.restore();
    }
  },
};
})();
