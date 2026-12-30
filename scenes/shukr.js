(() => {
// مشقوق الجيب (al-Kafi 1:326–327 h8, Muhammad b. Yahya and others ← Sa'd b. 'Abdallah ← a group of Banu Hashim): the day
// his son Muhammad died; a carpet spread for him in the yard of his house, the people seated round him, reckoned at 150
// men besides his mawali and the rest; al-Hasan came with his collar torn and stood at his right, and they did not know
// him; after an hour he looked at him and spoke; the young man wept and answered; they asked, and were told who he is.
// Ported from the draft (proto/preview/_script.js, drawShukr). Both Imams only by Holy.draw ('hadi', 'askari').
//   0–.45    caption 1. The people are seated from the start; «مائة وخمسون…» over the yard (.04–.16); al-Hasan comes in
//            from the left along the aisle (.17–.35) and stands at his right (the viewer's left); «مشقوق الجيب»
//            (.25–.35), «ونحن لا نعرفه» (.37–.5)
//   .38–.6   the hour: the wall's shadow and the men's shadows travel, the light warms; no caption .45–.53
//   .53–.835 caption 2. The words over them (.58–.72), the answer (.73–.79), «هذا الحسن ابنه» (from .8, held)
//   .84–1    the gloss alone; reduced motion (data-rest .96) shows this still
// Invented (art): the yard, its wall, arches, door and palm; the light and its course; how many men are drawn, their places
// and clothes; the carpet's look; the side he comes from; the tear's shape. Weeping and the look are left to the caption.
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
// a seated man, cross-legged (S.shayba.F's SIT, Jawad Life, cut in three so the turban and head part from the robe);
// units: 1 = his standing height, y up is negative. The head is a plain dark shape: no face, no skin colour.
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
const BODY = new Path2D(), HEAD = new Path2D(), TURB = new Path2D(), FOLD = new Path2D();
blob(BODY, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
HEAD.arc(0, -.54, .066, 0, TAU);
TURB.ellipse(0, -.585, .09, .048, 0, 0, TAU); TURB.moveTo(.06, -.62); TURB.ellipse(0, -.62, .06, .032, 0, 0, TAU);
FOLD.moveTo(-.22, -.07); FOLD.quadraticCurveTo(0, -.15, .2, -.05); FOLD.moveTo(-.06, -.46); FOLD.quadraticCurveTo(-.02, -.3, -.08, -.14);
const CLOTH = [[60, 56, 56], [84, 70, 58], [54, 66, 74], [98, 86, 70], [72, 56, 52], [66, 72, 64]].map((c) => [c, mixc(c, [20, 22, 28], .55)]);
const TC = [[214, 206, 188], [188, 176, 154], [140, 126, 106], [226, 220, 206]].map((c) => rgb(c));
function sit(g, m, d, oy) {
  const s = m.h * d; g.setTransform(s * m.flip, 0, 0, s, m.x * d, (m.y + oy) * d);
  g.fillStyle = m.edge; g.translate(0, -.014); g.fill(BODY); g.translate(0, .014);
  g.fillStyle = m.col; g.fill(BODY); g.stroke(FOLD);
  g.fillStyle = m.head; g.fill(HEAD); g.fillStyle = m.tc; g.fill(TURB);
}
// the people in rows round the carpet, the rows bending about it, the far ones smaller; placed once per canvas size
function seat(cx, iy, fh, W, H) {
  const R = rng(326), out = [], mid = cx - fh * .3; // between the two Imams
  // [row's y from the carpet, height, clear half-width about the two Imams, bend], in units of fh
  const rows = [[-.5, .68, .8, .012], [-.24, .78, 1.02, .02], [.1, .88, 1.3, .015], [.72, .98, 0, -.02]];
  for (let y = 1.2; iy + (y - .7) * fh < H; y += .5) rows.push([y, 1 + y * .08, 0, -.02]);
  rows.forEach(([ry, s, gap, bend], r) => {
    const step = fh * s * .62, n = Math.ceil(W / step) + 2;
    for (let i = 0; i < n; i++) {
      const x = (i - .5 + (r % 2) * .5 + (R() - .5) * .22) * step, u = (x - mid) / fh, c = CLOTH[R() * CLOTH.length | 0], k = R(), tc = TC[R() * TC.length | 0], sz = .94 + R() * .12, flip = R() > .5 ? 1 : -1, dy = R() * .05;
      if (Math.abs(u) < gap || (ry === .1 && u < 0)) continue; // the left of that row is al-Hasan's aisle: nobody sits before him
      const near = seg(ry, -.5, 1.8), base = mixc(mixc(c[0], [120, 116, 108], .22 * (1 - near)), c[1], near * .75 + k * .12);
      out.push({ x, y: iy + (ry + dy + bend * Math.min(9, u * u)) * fh, h: fh * s * sz, flip, tc, col: rgb(base), edge: rgb(mixc(base, [236, 214, 176], .42)), head: rgb(mixc(base, [16, 18, 24], .6)) });
    }
  });
  return out.sort((a, b) => a.y - b.y);
}
// words cut from the captions, over a soft dark pool so they read on the lit wall
function label(g, txt, x, y, size, a, W, col = '243,217,143') {
  if (a <= .01) return;
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), hw = g.measureText(s).width / 2, tx = enFit(g, s, Math.max(hw + 12, Math.min(W - hw - 12, x)));
  g.save(); g.translate(tx, y - size * .3); g.scale(hw + size * 1.6, size * 1.5);
  const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(10,14,20,${.62 * a})`); q.addColorStop(.6, `rgba(10,14,20,${.4 * a})`); q.addColorStop(1, 'rgba(10,14,20,0)');
  g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  g.fillStyle = `rgba(0,0,0,${.6 * a})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${a})`; g.fillText(s, tx, y);
}
const F = { mixc, rgb, blob, sit, seat, label };

S.shukr = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the yard keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, hour = smooth(seg(p, .38, .6)); // «بعد ساعة»
    const fh = wide ? Math.min(H * .23, W * .15) : Math.min(W * .33, H * .155);
    const cx = wide ? W * .34 : W * .6, iy = H * (wide ? .7 : .8), by = iy - fh * .78, wy = by - fh * (wide ? 1.35 : 1.05);
    const key = `${W}x${H}`; if (st.key !== key) { st.key = key; st.men = seat(cx, iy, fh, W, H); }

    // the sky of the day, the palm beyond the wall
    let q = g.createLinearGradient(0, 0, 0, oy + wy);
    q.addColorStop(0, rgb(mixc([58, 84, 108], [70, 82, 104], hour))); q.addColorStop(1, rgb(mixc([166, 186, 194], [206, 188, 160], hour)));
    g.fillStyle = q; g.fillRect(0, 0, W, oy + by);
    g.translate(0, oy);
    const px = wide ? cx - fh * 2.1 : W * .2, pt = wy - fh * .75;
    g.strokeStyle = g.fillStyle = rgb(mixc([62, 78, 76], [74, 74, 64], hour)); g.lineWidth = fh * .07; g.beginPath(); g.moveTo(px + fh * .06, wy); g.quadraticCurveTo(px + fh * .05, wy - fh * .4, px, pt); g.stroke();
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105) + Math.sin(T * .6 + i) * .012, r = fh * .62, ex = px + Math.cos(a) * r, ey = pt + Math.sin(a) * r * .55 + fh * .2; g.beginPath(); g.moveTo(px, pt); g.quadraticCurveTo(px + Math.cos(a) * r * .6, pt + Math.sin(a) * r * .8 - fh * .06, ex, ey); g.quadraticCurveTo(px + Math.cos(a) * r * .5, pt + Math.sin(a) * r * .5, px, pt); g.fill(); }
    // the house wall: plaster, a coping, blind arches, one door
    q = g.createLinearGradient(0, wy, 0, by); q.addColorStop(0, rgb(mixc([164, 154, 136], [178, 152, 120], hour))); q.addColorStop(1, rgb(mixc([126, 120, 110], [140, 116, 94], hour)));
    g.fillStyle = q; g.fillRect(0, wy, W, by - wy);
    g.fillStyle = 'rgba(240,226,196,.4)'; g.fillRect(0, wy, W, Math.max(2, fh * .035)); g.fillStyle = 'rgba(40,34,32,.3)'; g.fillRect(0, wy + fh * .035, W, fh * .04);
    const bay = fh * 1.05, aw = bay * .3, x0 = cx - fh * .3 + bay / 2, n0 = -Math.ceil(x0 / bay), door = wide ? 2 : 1;
    const arch = (x, top) => { g.moveTo(x - aw, by); g.lineTo(x - aw, top + aw); g.quadraticCurveTo(x - aw * .9, top + aw * .2, x, top - aw * .15); g.quadraticCurveTo(x + aw * .9, top + aw * .2, x + aw, top + aw); g.lineTo(x + aw, by); g.closePath(); };
    g.fillStyle = 'rgba(58,50,48,.3)'; g.beginPath(); for (let i = n0; i * bay + x0 < W + bay; i++) if (i !== door) arch(x0 + i * bay, wy + fh * .24); g.fill();
    g.fillStyle = '#2a2524'; g.beginPath(); arch(x0 + door * bay, wy + fh * .24); g.fill();
    // the ground, and the wall's shadow travelling over it as the hour passes
    q = g.createLinearGradient(0, by, 0, H); q.addColorStop(0, rgb(mixc([188, 174, 148], [200, 164, 122], hour))); q.addColorStop(1, rgb(mixc([104, 94, 82], [104, 80, 62], hour)));
    g.fillStyle = q; g.fillRect(0, by, W, H - by + 2);
    g.fillStyle = 'rgba(38,40,54,.34)'; g.beginPath(); g.moveTo(0, by); g.lineTo(W, by); g.lineTo(W, by + fh * mix(.1, .62, hour)); g.lineTo(0, by + fh * mix(.22, 1.05, hour)); g.closePath(); g.fill();
    // «بُسط له»: the carpet, drawn wide enough for him alone
    const rug = (k, c) => { const w = fh * .72 * k, h = fh * .17 * k; g.fillStyle = c; g.beginPath(); g.moveTo(cx - w * .86, iy - h); g.lineTo(cx + w * .86, iy - h); g.lineTo(cx + w, iy + h * .8); g.lineTo(cx - w, iy + h * .8); g.closePath(); g.fill(); };
    rug(1, '#4e2529'); rug(.93, '#a5834a'); rug(.88, '#6b2f33'); rug(.68, '#55262b');
    // the men's shadows on the ground, one path; they swing and lengthen with the hour
    const sx = mix(.12, .42, hour);
    g.fillStyle = 'rgba(30,30,42,.32)'; g.beginPath();
    for (const m of st.men) { const x = m.x + m.h * sx, y = m.y + m.h * .02; g.moveTo(x + m.h * .34, y); g.ellipse(x, y, m.h * .34, m.h * .07, 0, 0, TAU); }
    g.moveTo(cx + fh * (sx + .34), iy); g.ellipse(cx + fh * sx, iy, fh * .34, fh * .06, 0, 0, TAU); g.fill();

    // the people and the two Imams, far to near: he on the carpet, al-Hasan at his right (the viewer's left)
    const come = reduced ? 1 : smooth(seg(p, .17, .35)), hx = mix(-fh * .6, cx - fh * .74, come), walking = come > 0 && come < 1;
    let done = false;
    const imams = () => {
      done = true; g.setTransform(d, 0, 0, d, 0, oy * d);
      Holy.draw(g, { who: 'hadi', pose: 'sit', x: cx, y: iy, h: fh, t: T, amb: 1, glow: .12 });
      if (come <= 0) return;
      const hh = fh * .97, hy = iy + fh * .02;
      g.fillStyle = 'rgba(30,30,42,.32)'; g.beginPath(); g.ellipse(hx + fh * sx * .7, hy, fh * .32, fh * .045, 0, 0, TAU); g.fill();
      const o = { who: 'askari', pose: walking ? 'walk' : 'stand', x: hx, y: hy, h: hh, t: T, phase: (T * .7) % 1, amb: 1, glow: .12 };
      const hd = Holy.draw(g, o) || { x: hx, y: hy - hh * .91, r: hh * .072 }, r = hd.r, ty = hd.y + r * 3.62; // «مشقوق الجيب»: a small tear under the veil's hem
      g.fillStyle = '#d8cfba'; g.strokeStyle = '#2a0d18'; g.lineWidth = Math.max(.8, r * .13);
      g.beginPath(); g.moveTo(hd.x - r * .42, ty); g.lineTo(hd.x - r * .16, ty + r * .75); g.lineTo(hd.x - r * .22, ty + r * .95); g.lineTo(hd.x + r * .04, ty + r * 1.7); g.lineTo(hd.x + r * .1, ty + r * .8); g.lineTo(hd.x + r * .36, ty); g.fill(); g.stroke();
    };
    g.strokeStyle = 'rgba(12,12,18,.35)';
    for (const m of st.men) {
      if (!done && m.y > iy + fh * .03) { imams(); g.strokeStyle = 'rgba(12,12,18,.35)'; }
      g.lineWidth = .014; sit(g, m, d, oy);
    }
    if (!done) imams();
    g.setTransform(d, 0, 0, d, 0, oy * d);
    // the near edge falls into shade
    q = g.createLinearGradient(0, iy + fh * .3, 0, H); q.addColorStop(0, 'rgba(8,13,19,0)'); q.addColorStop(1, 'rgba(8,13,19,.6)'); g.fillStyle = q; g.fillRect(0, iy + fh * .3, W, H - iy);

    // ----- the words, cut from the captions; one at a time -----
    const fs = Math.max(15, Math.min(22, fh * .13)), ly = iy - fh * 1.3, mx = cx - fh * .37, light = '238,236,230';
    const on = (a, b, c, e) => (reduced ? 0 : seg(p, a, b) * (1 - seg(p, c, e)));
    label(g, 'مائة وخمسون رجلاً سوى مواليه وسائر الناس', mx, ly, fs, on(.04, .07, .13, .16), W, light);
    label(g, 'مشقوق الجيب', hx, ly, fs, on(.25, .28, .33, .355), W, light);
    label(g, 'ونحن لا نعرفه', hx, ly, fs, on(.37, .4, .48, .51), W, light);
    label(g, 'يا بنيّ، أحدث لله عزّ وجلّ شكراً', mx, ly - fs * 1.75, fs * 1.2, on(.58, .61, .7, .725), W);
    label(g, 'فقد أحدث فيك أمراً', mx, ly, fs * 1.2, on(.63, .66, .7, .725), W);
    label(g, 'الحمد لله ربّ العالمين', hx, ly, fs, on(.73, .755, .78, .8), W, light);
    label(g, 'هذا الحسن ابنه', hx, ly, fs * 1.1, reduced ? 1 : seg(p, .805, .83), W);
  },
};
})();
