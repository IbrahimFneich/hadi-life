(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  const TAU = Math.PI * 2;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (k) => (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const rng = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
  const holy = (g, o) => (window.Holy ? window.Holy.draw(g, o) : null);
  const UI = '"IBM Plex Sans Arabic", "Geeza Pro", sans-serif', NASKH = 'Amiri, "Geeza Pro", serif';
  const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  // size a canvas to its box; never paint at 0×0 (thumbnail capture, hidden frames)
  function fit(cv) {
    const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 2 || h < 2) return null;
    if (cv.width !== Math.round(w * DPR) || cv.height !== Math.round(h * DPR)) { cv.width = Math.round(w * DPR); cv.height = Math.round(h * DPR); }
    const g = cv.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, w, h);
    return { g, w, h };
  }
  function progress(sec) { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp(-r.top / span) : 1; }
  function visible(el) { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
  function glow(g, x, y, r, c, a) {
    if (r <= 0 || a <= 0) return;
    const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // a faceless standing silhouette; lean shifts the head (a bow)
  function person(g, x, y, hh, col, lean = 0) {
    const r = hh * .07;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .16, y);
    g.quadraticCurveTo(x - hh * .14, y - hh * .55, x - r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x - r * 1.35 + lean, y - hh + r * .1, x + lean, y - hh);
    g.quadraticCurveTo(x + r * 1.35 + lean, y - hh + r * .1, x + r * 1.7 + lean, y - hh + r * 3.3);
    g.quadraticCurveTo(x + hh * .14, y - hh * .55, x + hh * .16, y);
    g.closePath(); g.fill();
  }
  // a faceless seated silhouette, cross-legged; hh is the standing height
  function sitter(g, x, y, hh, col) {
    const r = hh * .072, top = y - hh * .58;
    g.fillStyle = col; g.beginPath(); g.moveTo(x - hh * .25, y);
    g.quadraticCurveTo(x - hh * .27, y - hh * .13, x - hh * .14, y - hh * .19);
    g.quadraticCurveTo(x - hh * .16, top + r * 3.2, x - r * 1.6, top + r * 2.5);
    g.quadraticCurveTo(x, top + r * 1.8, x + r * 1.6, top + r * 2.5);
    g.quadraticCurveTo(x + hh * .16, top + r * 3.2, x + hh * .14, y - hh * .19);
    g.quadraticCurveTo(x + hh * .27, y - hh * .13, x + hh * .25, y);
    g.closePath(); g.fill();
    g.beginPath(); g.ellipse(x, top + r * .9, r * 1.35, r * 1.12, 0, 0, TAU); g.fill();
  }
  // a pale turban on a silhouette's head: the one mark that tells the old man from his companions (art)
  function turban(g, x, y, r) { g.fillStyle = 'rgba(226,220,208,.9)'; g.beginPath(); g.ellipse(x, y, r * 1.35, r * .85, 0, 0, TAU); g.fill(); }
  function stars(g, list, w, hh, t, k = 1) {
    if (k <= 0) return;
    for (const s of list) {
      const a = s.a * Math.min(1, k) * (.65 + .35 * Math.sin(t * s.sp + s.ph));
      g.fillStyle = `rgba(232,236,226,${a})`; g.fillRect(s.x * w, s.y * hh, s.r, s.r);
    }
  }
  // a side-on mule; faces +x, dir -1 mirrors; s = height at the withers
  function beast(g, x, y, s, col, dir = 1) {
    g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    const legH = s * .52, by = -legH - s * .17;
    [-.32, -.2, .2, .32].forEach((lx) => {
      g.lineWidth = s * .075; g.beginPath(); g.moveTo(lx * s, by + s * .06); g.lineTo(lx * s, -legH * .45); g.stroke();
      g.lineWidth = s * .05; g.beginPath(); g.moveTo(lx * s, -legH * .45); g.lineTo(lx * s, -s * .02); g.stroke();
    });
    g.beginPath(); g.ellipse(0, by, s * .46, s * .2, 0, 0, TAU); g.fill();
    const nx = s * .34, ny = by - s * .06, hx = s * .6, hy = by - s * .4;
    g.lineWidth = s * .2; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .46, by - s * .2, hx, hy); g.stroke();
    g.beginPath(); g.ellipse(hx + s * .1, hy + s * .07, s * .17, s * .075, .55, 0, TAU); g.fill();
    g.lineWidth = s * .035; [[-.02, .16], [.03, .14]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .04); g.lineTo(hx + ex * s - s * .03, hy - s * (el + .04)); g.stroke(); });
    g.lineWidth = s * .04; g.beginPath(); g.moveTo(-s * .44, by - s * .05); g.quadraticCurveTo(-s * .56, by + s * .1, -s * .5, by + s * .3); g.stroke();
    g.restore();
  }
  function label(g, txt, x, y, size, a, col = '243,217,143', font = NASKH, align = 'center') {
    if (a <= 0) return;
    g.font = `${size}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = 'rtl';
    g.shadowColor = 'rgba(4,7,12,.88)'; g.shadowBlur = size * .55;
    g.fillStyle = `rgba(${col},${a})`; g.fillText(txt, x, y); g.shadowBlur = 0;
  }
  function man(g, x, y, hh, col, lean = 0, tb = 'rgba(214,208,196,.9)') { person(g, x, y, hh, col, lean); g.fillStyle = tb; g.beginPath(); g.ellipse(x + lean, y - hh + hh * .045, hh * .095, hh * .06, 0, 0, TAU); g.fill(); }
  // a side-on gazelle; faces +x, dir -1 mirrors; s = height at the shoulder; graze lowers the head
  function gazelle(g, x, y, s, col, dir = 1, graze = 0) {
    g.save(); g.translate(x, y); g.scale(dir, 1); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    const by = -s * .62;
    g.lineWidth = s * .045; [[-.26, -.02], [-.18, .02], [.16, -.01], [.24, .03]].forEach(([lx, o]) => { g.beginPath(); g.moveTo(lx * s, by + s * .05); g.lineTo((lx + o) * s, 0); g.stroke(); });
    g.beginPath(); g.ellipse(0, by, s * .34, s * .14, -.05, 0, TAU); g.fill();
    const nx = s * .26, ny = by - s * .05, hx = s * (.42 + graze * .12), hy = by - s * (.42 - graze * .8);
    g.lineWidth = s * .09; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(s * .36, by - s * .16 + graze * s * .3, hx, hy); g.stroke();
    g.beginPath(); g.ellipse(hx + s * .06, hy + s * .02, s * .09, s * .045, .35, 0, TAU); g.fill();
    g.lineWidth = s * .022; [[-.01, .3], [.035, .27]].forEach(([ex, el]) => { g.beginPath(); g.moveTo(hx + ex * s, hy - s * .03); g.quadraticCurveTo(hx + (ex - .07) * s, hy - s * el * .6, hx + (ex - .02) * s, hy - s * el); g.stroke(); });
    g.beginPath(); g.ellipse(-s * .35, by - s * .05, s * .05, s * .03, 0, 0, TAU); g.fill();
    g.restore();
  }
  // a tied purse with a wax seal on its neck
  function purse(g, x, y, r, a = 1, seal = true) {
    if (a <= 0) return; g.save(); g.globalAlpha *= a;
    g.fillStyle = '#8c6a2c'; g.beginPath(); g.ellipse(x, y - r * .8, r, r * .82, 0, 0, TAU); g.fill();
    g.fillStyle = '#6f5220'; g.beginPath(); g.moveTo(x - r * .34, y - r * 1.5); g.lineTo(x + r * .34, y - r * 1.5); g.lineTo(x + r * .5, y - r * 1.95); g.lineTo(x - r * .5, y - r * 1.95); g.closePath(); g.fill();
    if (seal) { g.fillStyle = '#b4432e'; g.beginPath(); g.arc(x, y - r * 1.5, r * .26, 0, TAU); g.fill(); }
    g.restore();
  }

  // ---------- hero: the inn of the paupers (al-Kafi 1:498): «حيث كنّا فهذا لنا عتيد» ----------
  const R0 = rng(498);
  const BAYS = Array.from({ length: 11 }, () => ({ sag: R0() * .03, who: R0(), tall: .88 + R0() * .16 }));
  const FAR = Array.from({ length: 26 }, (_, i) => ({ u: (i + R0() * .8) / 26, k: R0() > .6 ? 'cyp' : R0() > .35 ? 'palm' : 'tree', s: .5 + R0() * .6 }));
  const BIRDS = Array.from({ length: 8 }, () => ({ u: R0(), v: .08 + R0() * .34, sp: .015 + R0() * .02, ph: R0() * TAU, s: .7 + R0() * .7 }));
  const PEARLS = Array.from({ length: 24 }, () => ({ u: R0(), v: R0(), ph: R0() * TAU, r: .6 + R0() }));
  const CYC = 38;   // seconds: Salih comes in → «أرادوا إطفاء نورك» → «هاهنا أنت يا ابن سعيد» → «انظر» → the gardens → «لسنا في خان الصعاليك»
  function tree(g, x, y, hh, kind, col, col2) {
    g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    if (kind === 'cyp') { g.beginPath(); g.ellipse(x, y - hh * .52, hh * .1, hh * .52, 0, 0, TAU); g.fill(); return; }
    g.lineWidth = Math.max(1, hh * .05); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + hh * .04, y - hh * .5, x, y - hh * .86); g.stroke();
    if (kind === 'palm') { g.lineWidth = Math.max(1, hh * .035); for (let i = 0; i < 7; i++) { const an = -Math.PI * (.08 + i * .14); g.beginPath(); g.moveTo(x, y - hh * .86); g.quadraticCurveTo(x + Math.cos(an) * hh * .22, y - hh * .86 + Math.sin(an) * hh * .3, x + Math.cos(an) * hh * .36, y - hh * .86 + Math.sin(an) * hh * .12 + hh * .1); g.stroke(); } return; }
    g.fillStyle = col2 || col; [[0, -.82, .3], [-.2, -.68, .24], [.2, -.7, .25], [0, -.6, .26]].forEach(([dx, dy, r]) => { g.beginPath(); g.ellipse(x + dx * hh, y + dy * hh, r * hh, r * hh * .8, 0, 0, TAU); g.fill(); });
  }
  function drawHero(g, w, h, t) {
    const wide = w >= 820, H = Math.min(h, innerHeight - (wide ? 70 : 0));
    const U = wide ? Math.min(w * .42, H * .78) : Math.min(w * .95, Math.min(h * .36, innerHeight * .4) / 1.34);
    const vx = wide ? w * .27 : w * .52, gy = wide ? H * .84 : h * .955;
    const s = RM ? .82 : (window.__hdS ?? (t % CYC) / CYC), T = RM ? 0 : t;   // __hdS: a dev hook to freeze the cycle for stills
    const K = RM ? 1 : ease(seg(s, .42, .58)) * (1 - ease(seg(s, .93, .985)));   // 0 = the inn they lodged him in, 1 = what he showed Salih
    const wallTop = gy - U * .54, yh = gy - U * .36, fh = U * .3;
    // the sky: a dusty dusk over the inn (art), then the light of the gardens
    let q = g.createLinearGradient(0, 0, 0, lerp(wallTop, yh, K));
    q.addColorStop(0, rgb(mixc([10, 12, 18], [8, 30, 52], K))); q.addColorStop(.55, rgb(mixc([40, 38, 44], [34, 104, 146], K))); q.addColorStop(1, rgb(mixc([132, 98, 70], [190, 228, 238], K)));
    g.fillStyle = q; g.fillRect(0, 0, w, gy);
    if (K > 0) {
      g.save(); g.globalAlpha = K;
      glow(g, vx, yh, U * 1.1, '206,238,246', .4);
      for (const b of BIRDS) { const bx = ((b.u + T * b.sp) % 1.1) * w * 1.05 - w * .02, by = gy - U * (.62 + b.v * 1.1), fl = Math.sin(T * 7 + b.ph) * .5, z = U * .016 * b.s; g.strokeStyle = 'rgba(16,40,56,.85)'; g.lineWidth = Math.max(1, z * .28); g.beginPath(); g.moveTo(bx - z, by - z * fl); g.quadraticCurveTo(bx - z * .4, by - z * .5, bx, by); g.quadraticCurveTo(bx + z * .4, by - z * .5, bx + z, by - z * fl); g.stroke(); }
      FAR.forEach((f, i) => { if (i % 2 === 0) tree(g, f.u * w, yh + 1, U * .13 * f.s, f.k, '#3f8f93', '#4a9c98'); });
      FAR.forEach((f, i) => { if (i % 2) tree(g, f.u * w + U * .03, yh + U * .018, U * .26 * f.s, f.k, '#134345', '#1a5a4c'); });
      q = g.createLinearGradient(0, yh, 0, h); q.addColorStop(0, '#3f8f72'); q.addColorStop(.5, '#1e5c4c'); q.addColorStop(1, '#08181c');
      g.fillStyle = q; g.fillRect(0, yh, w, h - yh);
      glow(g, vx, yh + U * .02, U * 1.2, '214,240,226', .18);
      for (const pl of PEARLS) for (let j = 0; j < 4; j++) { const fx2 = ((pl.u * 7.3 + j * .27 + pl.v) % 1) * w, fy2 = yh + U * .02 + ((pl.v * 5.1 + j * .31) % 1) * (gy - yh + U * .1); g.fillStyle = j % 2 ? 'rgba(250,236,170,.55)' : 'rgba(240,250,244,.5)'; g.fillRect(fx2, fy2, Math.max(1, U * .004), Math.max(1, U * .004)); }
      // «أنهارٌ تفور»: two streams coming down the meadow, and a spring that boils up
      const river = (x0, x1, wd) => {
        const y1 = Math.max(h, gy + U * .2); g.beginPath(); g.moveTo(x0 - wd * .1, yh + 1);
        g.bezierCurveTo(x0 + U * .16, yh + (gy - yh) * .5, x1 - U * .22, yh + (gy - yh) * .9, x1 - wd, y1); g.lineTo(x1 + wd, y1);
        g.bezierCurveTo(x1 - U * .22 + wd * 1.4, yh + (gy - yh) * .9, x0 + U * .16 + wd * .5, yh + (gy - yh) * .5, x0 + wd * .1, yh + 1); g.closePath();
        const rq = g.createLinearGradient(0, yh, 0, y1); rq.addColorStop(0, '#d2eefa'); rq.addColorStop(.5, '#6fb9e6'); rq.addColorStop(1, '#2f7fb3'); g.fillStyle = rq; g.fill();
      };
      river(vx - U * .62, vx - U * 1.05, U * .07); river(vx + U * .66, vx + U * 1.0, U * .06);
      const sx = vx + U * .52, sy = yh + (gy - yh) * .38;
      for (let i = 0; i < 9; i++) { const k = RM ? .5 : (T * .7 + i / 9) % 1, an = -Math.PI / 2 + (i - 4) * .22; g.fillStyle = `rgba(222,244,252,${.9 * (1 - k)})`; g.beginPath(); g.arc(sx + Math.cos(an) * U * .09 * k, sy + Math.sin(an) * U * .12 * k + U * .1 * k * k, Math.max(1, U * .007), 0, TAU); g.fill(); }
      glow(g, sx, sy, U * .12, '206,238,250', .5);
      tree(g, vx - U * 1.02, gy + U * .02, U * .62, 'tree', '#0f3a34', '#176047'); tree(g, vx + U * 1.05, gy + U * .03, U * .7, 'palm', '#0f3a34'); tree(g, vx - U * .72, yh + U * .1, U * .34, 'cyp', '#12423c');
      gazelle(g, vx - U * .46, yh + U * .13, U * .12, '#3b2a1c', 1, 0); gazelle(g, vx - U * .3, yh + U * .16, U * .11, '#46321f', -1, RM ? 1 : .5 + .5 * Math.sin(T * .6));
      gazelle(g, vx + U * .9, gy - U * .02, U * .16, '#33241a', -1, 0);
      // «كأنّهنّ اللؤلؤ المكنون»: drawn as pearls of light, never as figures
      for (const pl of PEARLS) { const px = pl.u * w, py = yh + U * .04 + pl.v * (gy - yh) * .8 + Math.sin(T * .8 + pl.ph) * U * .012; glow(g, px, py, U * .03 * pl.r, '244,248,252', .5); g.fillStyle = 'rgba(250,252,255,.95)'; g.beginPath(); g.arc(px, py, Math.max(1, U * .005 * pl.r), 0, TAU); g.fill(); }
      g.restore();
    }
    if (K < 1) {
      g.save(); g.globalAlpha = 1 - K;
      // the inn: a mud wall of stalls round a yard, a low fire, sleepers and beasts (all art: the report gives only its name)
      g.fillStyle = '#1d1712'; g.fillRect(0, wallTop, w, gy - wallTop);
      g.fillStyle = '#14100c'; g.fillRect(0, wallTop - U * .012, w, U * .024);
      const bw = U * .36, first = vx - U * .1 - bw / 2 - Math.ceil((vx + bw) / bw) * bw, n = Math.ceil((w - first) / bw) + 1;
      for (let i = 0; i < n; i++) {
        const B = BAYS[((i % BAYS.length) + BAYS.length) % BAYS.length], x0 = first + i * bw + bw * .1, x1 = x0 + bw * .8, top = gy - U * .4 * B.tall;
        g.fillStyle = '#070605'; g.beginPath(); g.moveTo(x0, gy); g.lineTo(x0, top + U * B.sag); g.quadraticCurveTo((x0 + x1) / 2, top - U * .03, x1, top); g.lineTo(x1, gy); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(90,70,50,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0 - bw * .04, top - U * .02); g.lineTo(x1 + bw * .05, top - U * .035 + U * B.sag); g.stroke();
        const mid = (x0 + x1) / 2; if (Math.abs(mid - (vx - U * .1)) < bw * .6) continue;
        if (B.who > .55) sitter(g, mid + bw * .1, gy - 2, fh * .8, '#120e0b'); else if (B.who > .3) { g.fillStyle = '#120e0b'; g.beginPath(); g.ellipse(mid, gy - fh * .07, fh * .42, fh * .09, 0, 0, TAU); g.fill(); }
      }
      const fx = vx + U * .78, fl = RM ? 1 : .8 + .2 * Math.sin(T * 9) * Math.sin(T * 5.3);
      glow(g, fx, gy - U * .03, U * .3, '255,150,70', .28 * fl); g.fillStyle = `rgba(255,186,110,${.9 * fl})`; g.beginPath(); g.ellipse(fx, gy - U * .02, U * .018, U * .028, 0, 0, TAU); g.fill();
      sitter(g, fx + U * .12, gy + 3, fh * .82, '#0d0a08'); sitter(g, fx - U * .13, gy + 4, fh * .78, '#0d0a08');
      beast(g, vx - U * .82, gy + 2, U * .17, '#0f0c0a', 1); beast(g, vx - U * 1.08, gy + 4, U * .15, '#0f0c0a', -1);
      q = g.createLinearGradient(0, gy, 0, h); q.addColorStop(0, '#231c16'); q.addColorStop(1, '#060a10'); g.fillStyle = q; g.fillRect(0, gy, w, h - gy);
      g.restore();
    }
    // where he sits: a mat in a stall of the inn; and Salih b. Sa'id before him
    const seatX = vx - U * .1, salX = vx + U * .24;
    g.fillStyle = rgb(mixc([58, 46, 30], [120, 100, 62], K)); g.beginPath(); g.ellipse(seatX, gy + 1, fh * .52, fh * .06, 0, 0, TAU); g.fill();
    const sweep = RM ? 0 : seg(s, .4, .5) * (1 - seg(s, .52, .58));
    if (sweep > 0) { g.strokeStyle = `rgba(243,217,143,${.7 * sweep})`; g.lineWidth = 1.4; g.beginPath(); g.arc(seatX, gy - fh * .5, fh * (.6 + 1.8 * seg(s, .4, .56)), -Math.PI * .92, -Math.PI * .08); g.stroke(); }
    holy(g, { who: 'hadi', pose: 'sit', x: seatX, y: gy, h: fh, t: T, amb: lerp(.38, .8, K), glow: .55 });
    const inn = ease(seg(s, .03, .12)), sx2 = RM ? salX : lerp(vx + U * 1.0, salX, inn), sa = RM ? 1 : seg(s, .03, .06);
    if (sa > 0) { g.save(); g.globalAlpha = sa; man(g, sx2, gy, fh * .98, rgb(mixc([58, 46, 36], [16, 32, 40], K)), -fh * .03 * (inn >= 1 ? 1 : 0)); g.restore(); }

    const fs = clamp(U * .042, 12.5, 20), big = clamp(U * .075, 20, 38), hold = RM ? 1 : 1 - seg(s, .915, .945), cl = (x) => clamp(x, fs * 7.5, w - fs * 7.5);
    label(g, 'أرادوا إطفاء نورك والتقصير بك', cl(salX + fh * .1), gy - fh * 1.52, fs, RM ? 0 : seg(s, .13, .16) * (1 - seg(s, .27, .3)), '235,233,228');
    label(g, 'حتّى أنزلوك هذا الخان الأشنع', cl(salX + fh * .1), gy - fh * 1.22, fs, RM ? 0 : seg(s, .19, .22) * (1 - seg(s, .27, .3)), '235,233,228');
    label(g, 'هاهنا أنت يا ابن سعيد', cl(seatX - fh * .1), gy - fh * 1.22, fs * 1.08, RM ? 0 : seg(s, .31, .34) * (1 - seg(s, .39, .42)));
    label(g, 'انظر', seatX, gy - fh * 1.22, fs * 1.5, RM ? 0 : seg(s, .42, .45) * (1 - seg(s, .5, .54)));
    label(g, 'فحار بصري وحسرت عيني', cl(salX + fh * .1), gy - fh * 1.22, fs, RM ? 0 : seg(s, .6, .64) * (1 - seg(s, .71, .74)), '235,243,246');
    const say = RM ? 1 : seg(s, .75, .8);
    if (say > 0) {
      const zx = cl(vx + U * .04), zy = gy - U * .98;
      glow(g, zx, zy - big * .3, U * .45, '6,16,26', .5 * say * hold);
      label(g, 'لسنا في خان الصعاليك', zx, zy, big, say * hold);
      label(g, 'حيث كنّا فهذا لنا عتيد', zx, zy - big * 1.25, fs * 1.1, say * hold * .95, '240,246,248');
    }
    const fade = RM ? 0 : 1 - Math.min(seg(s, 0, .035), 1 - seg(s, .975, 1));
    if (fade > 0) { g.fillStyle = `rgba(6,10,16,${fade * .92})`; g.fillRect(0, 0, w, h); }
  }

  // ---------- scene 1: the candle (al-Kafi 1:499–500): the vow, the night raid, the seal ----------
  const R1 = rng(499);
  const STARS1 = Array.from({ length: 130 }, () => ({ x: R1(), y: Math.pow(R1(), 1.3), r: .4 + R1(), a: .2 + R1() * .5, sp: .5 + R1(), ph: R1() * TAU }));
  function drawShama(g, w, h, t, p, stage) {
    const ph = p < 1 / 3 ? 'a' : p < 2 / 3 ? 'b' : 'c'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), S = wide ? Math.min(M, w * .58) : M, T = RM ? 1.3 : t;
    const a = seg(p, 0, 1 / 3), b = seg(p, 1 / 3, 2 / 3), c = seg(p, 2 / 3, 1);
    const cx0 = wide ? w * .3 : w * .5, py = wide ? h * .84 : h * .9;
    const zk = ph === 'a' ? 0 : ph === 'b' ? ease(seg(b, 0, .12)) : 1, Z = lerp(.5, 1, zk), hx = lerp(cx0 + S * .25, cx0, zk);
    let q = g.createLinearGradient(0, 0, 0, py); q.addColorStop(0, '#04070c'); q.addColorStop(1, '#0f1c2c'); g.fillStyle = q; g.fillRect(0, 0, w, py);
    stars(g, STARS1, w, py * .8, T, 1);
    q = g.createLinearGradient(0, py, 0, h); q.addColorStop(0, '#111a26'); q.addColorStop(1, '#060a10'); g.fillStyle = q; g.fillRect(0, py, w, h - py);
    const fn = clamp(S * .024, 10.5, 13), fq = clamp(S * .038, 13, 20);
    // (a) far off: the caliph's house and his, and what went between them
    const pa = 1 - zk, palX = cx0 - S * .27;
    if (pa > 0) {
      g.save(); g.globalAlpha = pa;
      const pw = S * .2, phh = S * .3, ill = ph === 'a' ? 1 - seg(a, .66, .78) : 0, pulse = RM ? 1 : .6 + .4 * Math.sin(T * 3.2);
      g.fillStyle = '#0a0f17'; g.fillRect(palX - pw, py - phh, pw * 2, phh); g.beginPath(); g.arc(palX, py - phh, pw * .46, Math.PI, 0); g.fill();
      g.fillRect(palX - pw * 1.25, py - phh * .62, pw * .3, phh * .62); g.fillRect(palX + pw * .95, py - phh * .62, pw * .3, phh * .62);
      for (let i = 0; i < 5; i++) { const wx = palX - pw * .72 + i * pw * .36, wy = py - phh * .62, col = ill > 0 ? `rgba(${Math.round(lerp(255, 255, ill))},${Math.round(lerp(206, 120, ill * pulse))},${Math.round(lerp(140, 80, ill * pulse))},.9)` : 'rgba(255,206,140,.9)'; g.fillStyle = col; g.beginPath(); g.moveTo(wx - pw * .07, wy + phh * .2); g.lineTo(wx - pw * .07, wy); g.arc(wx, wy, pw * .07, Math.PI, 0); g.lineTo(wx + pw * .07, wy + phh * .2); g.closePath(); g.fill(); }
      glow(g, palX, py - phh * .5, S * .34, ill > 0 ? '255,130,90' : '255,200,130', .14 + .08 * ill * pulse);
      label(g, 'دار المتوكّل', palX, py + fn * 1.8, fn, .75, '160,172,186', UI);
      label(g, 'داره (ع)', hx, py + fn * 1.8, fn, .75, '160,172,186', UI);
      const hL = hx - S * .2, pR = palX + pw * 1.25, my = py - S * .012;
      const go = seg(a, .26, .42), back = seg(a, .46, .6), gift = seg(a, .8, .96);
      if (go > 0 && back < 1) { const mx = back > 0 ? lerp(hL, pR, ease(back)) : lerp(pR, hL, ease(go)); person(g, mx, my, S * .075, '#1b2636', 0); }
      if (gift > 0) { const gx = lerp(pR, hL, ease(gift)); person(g, gx + S * .02, my, S * .075, '#1b2636', 0); purse(g, gx - S * .012, my - S * .02, S * .014, 1); glow(g, gx - S * .012, my - S * .03, S * .05, '243,200,110', .3); }
      label(g, 'خراجٌ خرج به', palX, py - phh - pw * .46 - fq * .9, fq, RM ? 0 : seg(a, .05, .1) * (1 - seg(a, .22, .27)), '235,233,228');
      label(g, 'كسب الشاة، فيُداف بماء ورد', clamp(hx, fq * 7, w - fq * 7), py - S * .3, fq, RM ? 0 : seg(a, .42, .47) * (1 - seg(a, .6, .65)));
      label(g, 'أقبلوا يهزءون من قوله', palX, py - phh - pw * .46 - fq * .9, fq * .92, RM ? 0 : seg(a, .56, .6) * (1 - seg(a, .66, .7)), '204,198,196');
      label(g, 'فغلبه النوم وسكن', palX, py - phh - pw * .46 - fq * .9, fq, RM ? 0 : seg(a, .7, .74) * (1 - seg(a, .8, .84)), '235,233,228');
      label(g, 'عشرة آلاف دينارٍ تحت خاتمها', clamp((palX + hx) / 2, fq * 7, w - fq * 7), py - S * .2, fq, RM ? 1 : seg(a, .84, .9));
      g.restore();
    }
    // the house, cut open: the ladder, the roof, the stair down into the dark, two rooms, his place on the mat
    const hw = S * .4 * Z, hh = S * .34 * Z, L = hx - hw, R = hx + hw, roof = py - hh, fh = hh * .6;
    const inside = zk;                                   // the cut opens as the camera closes
    g.fillStyle = '#090e16'; for (let i = 0; i < 16; i++) { const rx = (i / 16) * w * 1.1 - w * .03, rh = S * (.035 + ((i * 37) % 11) / 11 * .06); g.fillRect(rx, py - rh, w * .058, rh); if (i % 5 === 2) { g.beginPath(); g.arc(rx + w * .029, py - rh, w * .016, Math.PI, 0); g.fill(); } }
    g.fillStyle = '#0c121b'; g.fillRect(L - hw * .03, roof - hh * .05, hw * 2.06, hh * 1.05);
    if (inside < 1) { g.save(); g.globalAlpha = 1 - inside; g.fillStyle = '#05080d'; g.beginPath(); g.moveTo(hx - hw * .14, py); g.lineTo(hx - hw * .14, py - hh * .42); g.arc(hx, py - hh * .42, hw * .14, Math.PI, 0); g.lineTo(hx + hw * .14, py); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,206,140,.75)'; g.fillRect(hx + hw * .5, py - hh * .62, hw * .09, hh * .16); glow(g, hx + hw * .54, py - hh * .54, hw * .5, '255,196,120', .12); g.restore(); }
    if (inside > 0) {
      g.save(); g.globalAlpha = inside;
      g.fillStyle = '#3b3126'; g.fillRect(L, roof, hw * 2, hh);
      g.fillStyle = '#4b3d2c'; g.fillRect(L, py - hh * .04, hw * 2, hh * .04);
      const lit = (k) => rgb(mixc([14, 11, 8], [112, 88, 56], k));
      const d1 = ph === 'c' ? seg(c, .04, .08) * (1 - seg(c, .14, .18)) : 0, d2 = ph === 'c' ? seg(c, .16, .2) * (1 - seg(c, .26, .3)) : 0;
      [[hx - hw * .2, d1], [hx + hw * .08, d2]].forEach(([dx, k]) => { g.fillStyle = lit(k); g.beginPath(); g.moveTo(dx - hw * .08, py - hh * .04); g.lineTo(dx - hw * .08, py - hh * .5); g.arc(dx, py - hh * .5, hw * .08, Math.PI, 0); g.lineTo(dx + hw * .08, py - hh * .04); g.closePath(); g.fill(); });
      g.fillStyle = '#2a231b'; for (let i = 0; i < 8; i++) { const x0 = L + hw * (.12 + i * .065), top = roof + hh * (i + 1) / 8 * .96; g.fillRect(x0, top, hw * .066, py - top); g.fillStyle = i % 2 ? '#2a231b' : '#2f271e'; }
      g.fillStyle = '#2f2a24'; g.fillRect(hx + hw * .3, py - hh * .9, hw * .02, hh * .9);
      g.fillStyle = '#6f5e3e'; g.fillRect(hx + hw * .4, py - hh * .055, hw * .5, hh * .02);               // the mat («حصير»)
      g.restore();
    }
    const lx0 = L - hw * .24, lx1 = L + hw * .02;
    g.save(); g.globalAlpha = inside; g.strokeStyle = '#5a4630'; g.lineWidth = Math.max(1.2, hw * .012);
    for (const o of [-.02, .02]) { g.beginPath(); g.moveTo(lx0 + o * hw, py); g.lineTo(lx1 + o * hw, roof - hh * .06); g.stroke(); }
    for (let i = 1; i < 8; i++) { const k = i / 8; g.beginPath(); g.moveTo(lerp(lx0, lx1, k) - hw * .02, lerp(py, roof - hh * .06, k)); g.lineTo(lerp(lx0, lx1, k) + hw * .02, lerp(py, roof - hh * .06, k)); g.stroke(); }
    g.restore();
    // Sa'id the chamberlain: up the ladder, over the roof, a few steps down, and there he stops
    const PT = [[L - hw * .6, py], [lx0, py], [lx1 + hw * .02, roof], [L + hw * .14, roof], [L + hw * .3, roof + hh * .36], [L + hw * .64, py - hh * .04], [hx + hw * .26, py - hh * .04]];
    const along = (k) => { const n = PT.length - 1, i = Math.min(n - 1, Math.floor(k * n)), f = k * n - i; return [lerp(PT[i][0], PT[i + 1][0], f), lerp(PT[i][1], PT[i + 1][1], f)]; };
    let sk = 0, sp = null, sAlpha = 1, lean = 0;
    const seatX = hx + hw * .62, floor = py - hh * .04, rugX = hx + hw * .8;
    if (ph === 'a') sAlpha = 0;
    else if (ph === 'b') { sk = RM ? 1 : (seg(b, .12, .2) * 1 + seg(b, .2, .34) * 1 + seg(b, .34, .4) * 1 + seg(b, .4, .48) * 1 + seg(b, .72, .8) * 1 + seg(b, .8, .88) * 1) / 6; sp = along(sk); sAlpha = RM ? 1 : seg(b, .1, .14); }
    else {
      const stops = [[hx + hw * .26, 0], [hx - hw * .2, .06], [hx - hw * .2, .14], [hx + hw * .08, .18], [hx + hw * .08, .26], [hx + hw * .36, .32], [hx + hw * .36, .5], [L + hw * .64, .56]];
      let X = stops[0][0]; for (let i = 0; i < stops.length - 1; i++) if (c >= stops[i][1]) X = lerp(stops[i][0], stops[i + 1][0], ease(seg(c, stops[i][1], stops[i + 1][1])));
      sp = [X, floor];
      if (c > .56 && c < .78) { const k = c < .66 ? seg(c, .56, .64) : 1 - seg(c, .7, .78); sp = along(lerp(5 / 6, 2.5 / 6, k)); sAlpha = c < .66 ? 1 - seg(c, .6, .65) : seg(c, .7, .74); }
      if (c >= .78) { sp = [lerp(L + hw * .64, hx + hw * .3, ease(seg(c, .78, .88))), floor]; lean = fh * .14 * seg(c, .9, .96); }
      if (RM) { sp = [hx + hw * .3, floor]; sAlpha = 1; lean = fh * .14; }
    }
    // the candle: brought to him on the stair, then it goes where he goes, then it stays in the house
    let cand = null;
    if (ph === 'b' && (b >= .56 || RM)) { const k = RM ? 1 : ease(seg(b, .56, .7)); cand = b < .72 && !RM ? [lerp(hx + hw * .34, L + hw * .42, k), lerp(floor, roof + hh * .52, k) - fh * .5] : [sp[0] + fh * .2, sp[1] - fh * .55]; }
    if (ph === 'c') cand = c < .5 && !RM ? [sp[0] + fh * .2, sp[1] - fh * .55] : [hx + hw * .36, floor - fh * .34];
    const lightR = ph === 'b' ? hw * lerp(.25, 1.25, RM ? 1 : ease(seg(b, .56, .9))) : hw * 1.35;
    // what he found: the purse under her seal and a sealed bag in his room; the sword under the prayer rug
    if (inside > 0 && (ph === 'c' || RM)) {
      const found = RM ? 1 : seg(c, .3, .36), gone = RM ? 0 : seg(c, .52, .58) * (1 - seg(c, .84, .9)), two = RM ? 1 : seg(c, .84, .9), lift = RM ? 1 : seg(c, .4, .46) * (1 - seg(c, .52, .58)) + seg(c, .86, .9) * 0;
      purse(g, hx + hw * .44, floor, hw * .028, found * (1 - gone)); purse(g, hx + hw * .5, floor, hw * .018, found * (1 - gone), true); purse(g, hx + hw * .385, floor, hw * .028, two);
      g.save(); g.translate(rugX - hw * .09, floor); g.rotate(-lift * .5); g.fillStyle = '#7a2f2a'; g.fillRect(0, -hh * .018, hw * .18, hh * .018); g.fillStyle = 'rgba(201,165,78,.8)'; g.fillRect(hw * .01, -hh * .018, hw * .16, 1.2); g.restore();
      const sw = RM ? 1 : seg(c, .42, .46) * (1 - gone) ; if (sw > 0) { g.strokeStyle = `rgba(150,160,170,${sw})`; g.lineWidth = Math.max(1.4, hw * .009); g.beginPath(); g.moveTo(rugX - hw * .08, floor + hh * .012); g.lineTo(rugX + hw * .09, floor + hh * .012); g.stroke(); g.strokeStyle = `rgba(201,165,78,${sw})`; g.beginPath(); g.moveTo(rugX - hw * .08, floor + hh * .012); g.lineTo(rugX - hw * .05, floor + hh * .012); g.stroke(); }
    } else if (inside > 0) { g.fillStyle = '#7a2f2a'; g.fillRect(rugX - hw * .09, floor - hh * .018, hw * .18, hh * .018); }
    // the dark of the house, and the pool of the candle in it
    if (inside > 0) {
      if (cand) { q = g.createRadialGradient(cand[0], cand[1], 0, cand[0], cand[1], lightR); q.addColorStop(0, 'rgba(4,6,10,0)'); q.addColorStop(.5, `rgba(4,6,10,${.32 * inside})`); q.addColorStop(1, `rgba(4,6,10,${.95 * inside})`); g.fillStyle = q; }
      else g.fillStyle = `rgba(4,6,10,${.95 * inside})`;
      g.fillRect(L, roof, hw * 2, hh);
    }
    g.fillStyle = '#0c121b'; g.fillRect(L - hw * .03, roof - hh * .05, hw * 2.06, hh * .05); g.fillRect(L - hw * .03, roof, hw * .03, hh); g.fillRect(R, roof, hw * .03, hh);
    const near = cand ? clamp(1 - Math.hypot(cand[0] - seatX, cand[1] - floor) / (lightR * 1.1)) : 0;
    holy(g, { who: 'hadisuf', pose: 'sit', x: seatX, y: floor, h: fh, t: T, amb: lerp(.16, .6, near), glow: .35 + .3 * near, alpha: lerp(.0, 1, clamp(inside * 1.4)) });
    if (ph === 'b' && b >= .56 && b < .72 && !RM) person(g, cand[0] - fh * .18, cand[1] + fh * .42, fh * .78, '#141b26', 0);
    if (sp && sAlpha > 0) { g.save(); g.globalAlpha = sAlpha; man(g, sp[0], sp[1], fh * .96, '#1a2330', lean, 'rgba(150,160,176,.9)'); g.restore(); }
    if (cand) { const fl = RM ? 1 : .88 + .12 * Math.sin(T * 11) * Math.sin(T * 6.1); glow(g, cand[0], cand[1], hw * .22, '255,196,120', .5 * fl); g.fillStyle = '#e9e2d0'; g.fillRect(cand[0] - 1.2, cand[1], 2.4, fh * .1); g.fillStyle = `rgba(255,226,160,${fl})`; g.beginPath(); g.ellipse(cand[0], cand[1] - fh * .03, Math.max(1.6, fh * .022), Math.max(2.6, fh * .05), 0, 0, TAU); g.fill(); }
    const lc = (x) => clamp(x, fq * 7.5, w - fq * 7.5);
    if (ph === 'b') {
      label(g, 'اهجم عليه بالليل', lc(L - hw * .2), roof - hh * .42, fq, RM ? 0 : seg(b, .12, .16) * (1 - seg(b, .3, .34)), '204,198,196');
      label(g, 'يا سعيد، مكانك حتّى يأتوك بشمعة', lc(hx + hw * .2), roof - hh * .2, fq * 1.1, RM ? 0 : seg(b, .46, .5) * (1 - seg(b, .7, .74)));
      label(g, 'عليه جبّة صوفٍ وقلنسوةٌ منها، وسجّادةٌ على حصير', lc(hx + hw * .2), roof - hh * .2, fq, RM ? 1 : seg(b, .88, .93), '235,233,228');
    }
    if (ph === 'c') {
      const top = roof - hh * .2;
      label(g, 'دونك البيوت', lc(hx + hw * .2), top, fq * 1.1, RM ? 0 : seg(c, .0, .03) * (1 - seg(c, .1, .13)));
      label(g, 'فلم أجد فيها شيئاً', lc(hx - hw * .06), top, fq, RM ? 0 : seg(c, .14, .18) * (1 - seg(c, .28, .31)), '235,233,228');
      label(g, 'مختومةً بخاتم أمّ المتوكّل', lc(hx + hw * .2), top, fq, RM ? 0 : seg(c, .32, .36) * (1 - seg(c, .39, .41)), '235,233,228');
      label(g, 'دونك المصلّى', lc(hx + hw * .2), top, fq * 1.1, RM ? 0 : seg(c, .41, .44) * (1 - seg(c, .5, .53)));
      label(g, 'وهذا خاتمي على الكيس', lc(L + hw * .1), top, fq, RM ? 0 : seg(c, .62, .66) * (1 - seg(c, .76, .8)), '235,233,228');
      label(g, 'يا سيّدي، عزّ عليّ', lc(hx + hw * .2), top, fq * 1.1, RM ? 1 : seg(c, .9, .95), '235,233,228');
    }
  }

  // ---------- scene 2: the day his son Muhammad died (al-Kafi 1:326–327): «أحدِث لله شكراً» ----------
  const R2 = rng(326);
  const CROWD = [];
  for (let r = 0; r < 5; r++) { const n = 10 + r * 2; for (let i = 0; i < n; i++) CROWD.push({ r, u: (i + .5) / n + (R2() - .5) * .025, s: .92 + R2() * .14, d: R2() }); }
  function drawShukr(g, w, h, t, p, stage) {
    const ph = p < .5 ? 'a' : 'b'; if (stage.dataset.cur !== ph) stage.dataset.cur = ph;
    const wide = w >= 820, M = Math.min(w, h), S = wide ? Math.min(M, w * .58) : M, T = RM ? 1.3 : t;
    const a = seg(p, 0, .5), b = seg(p, .5, 1);
    const cx0 = wide ? w * .3 : w * .5, hour = ease(seg(p, .5, .72));      // «بعد ساعة»
    const by = wide ? h * .6 : h * .68, wy = by - S * .2, fh = S * (wide ? .2 : .19), dy = (h - by - S * .035) / 4;
    let q = g.createLinearGradient(0, 0, 0, by); q.addColorStop(0, rgb(mixc([14, 24, 38], [16, 20, 34], hour))); q.addColorStop(1, rgb(mixc([96, 120, 138], [150, 118, 96], hour)));
    g.fillStyle = q; g.fillRect(0, 0, w, by);
    const sunx = lerp(cx0 - S * .5, cx0 - S * .2, hour); glow(g, sunx, wy - S * .02, S * .5, '236,214,180', .2 + .1 * hour);
    // the house wall behind the yard, its door (art)
    g.fillStyle = rgb(mixc([30, 36, 44], [36, 32, 36], hour)); g.fillRect(0, wy, w, by - wy);
    g.fillStyle = '#080b10'; const dx = cx0 + S * .34; g.beginPath(); g.moveTo(dx - S * .05, by); g.lineTo(dx - S * .05, by - S * .11); g.arc(dx, by - S * .11, S * .05, Math.PI, 0); g.lineTo(dx + S * .05, by); g.closePath(); g.fill();
    q = g.createLinearGradient(0, by, 0, h); q.addColorStop(0, rgb(mixc([82, 84, 80], [92, 76, 62], hour))); q.addColorStop(1, '#0a0d12'); g.fillStyle = q; g.fillRect(0, by, w, h - by);
    // the shadow of the wall moves over the yard as the hour passes
    g.fillStyle = 'rgba(6,10,16,.28)'; g.beginPath(); g.moveTo(0, by); g.lineTo(w, by); g.lineTo(w, by + S * lerp(.02, .09, hour)); g.lineTo(0, by + S * lerp(.05, .16, hour)); g.closePath(); g.fill();
    // what was spread for him in the yard, and the people seated round him (their number on screen is art; the report says 150)
    const iy = by + S * .035 + dy * 1.42;
    g.fillStyle = '#5a2c30'; g.beginPath(); g.ellipse(cx0, iy + 2, S * .2, S * .035, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(201,165,78,.5)'; g.lineWidth = 1; g.stroke();
    const row = (r) => by + S * .035 + r * dy, show = RM ? 1 : seg(a, .02, .3);
    const drawRow = (r) => { for (const m of CROWD) { if (m.r !== r) continue; const y = row(r), half = S * (.5 + r * .07), x = cx0 - half + m.u * half * 2; if (r < 3 && Math.abs(x - cx0) < S * ((wide ? .27 : .2) - r * .02)) continue; const k = clamp(show * 1.6 - m.d * .6); if (k <= 0) continue; g.save(); g.globalAlpha = k; sitter(g, x, y, fh * (.66 + r * .1) * m.s, rgb(mixc([30, 36, 44], [8, 10, 14], r / 4))); g.restore(); } };
    drawRow(0); drawRow(1);
    holy(g, { who: 'hadi', pose: 'sit', x: cx0, y: iy, h: fh, t: T, amb: .62, glow: .45 });
    // al-Hasan comes with his collar torn and stands at his right; nobody there knows him yet
    const come = RM ? 1 : ease(seg(a, .42, .8)), yx = lerp(Math.min(-S * .1, cx0 - S * .75), cx0 - S * .19, come), walking = come > 0 && come < 1;
    if (come > 0) {
      holy(g, { who: 'askari', pose: walking ? 'walk' : 'stand', x: yx, y: iy + S * .008, h: fh * .96, t: T, phase: (T * .8) % 1, amb: .6, glow: .4 });
      const cy = iy - fh * .66; g.strokeStyle = 'rgba(40,10,20,.8)'; g.lineWidth = Math.max(1, fh * .007); g.beginPath(); g.moveTo(yx - fh * .012, cy - fh * .035); g.lineTo(yx + fh * .004, cy); g.lineTo(yx - fh * .008, cy + fh * .03); g.stroke();
    }
    drawRow(2); drawRow(3); drawRow(4);
    if (wide) { q = g.createLinearGradient(w, 0, w * .42, 0); q.addColorStop(0, 'rgba(6,10,16,.82)'); q.addColorStop(1, 'rgba(6,10,16,0)'); g.fillStyle = q; g.fillRect(w * .42, 0, w * .58, h); }
    const fn = clamp(S * .026, 11, 14), fq = clamp(S * .04, 13.5, 21), lc = (x) => clamp(x, fq * 7, w - fq * 7);
    label(g, 'مائة وخمسون رجلاً، سوى مواليه وسائر الناس', lc(cx0), wy - fq * .8, fq * .9, ph === 'a' ? seg(a, .12, .2) * (1 - seg(a, .38, .44)) : 0, '226,230,234');
    label(g, 'مشقوق الجيب', lc(yx), iy - fh * 1.12, fq * .9, ph === 'a' ? seg(a, .6, .68) * (1 - seg(a, .82, .86)) : 0, '226,230,234');
    label(g, 'ونحن لا نعرفه', lc(yx), iy - fh * 1.12, fq * .9, ph === 'a' ? (RM ? 0 : seg(a, .88, .94)) : 1 - seg(b, 0, .12), '204,208,214');
    const say = ph === 'b' ? (RM ? 1 : seg(b, .3, .38)) : 0;
    if (say > 0) { const zy = wy - fq * 1.5; glow(g, cx0, zy, S * .4, '6,10,16', .5 * say); label(g, 'يا بنيّ، أحدِث لله شكراً', lc(cx0), zy, fq * 1.25, say); label(g, 'فقد أحدث فيك أمراً', lc(cx0), zy + fq * 1.7, fq * 1.25, RM ? 1 : seg(b, .4, .48)); }
    label(g, 'هذا الحسن ابنه', lc(yx), iy - fh * 1.12, fq, ph === 'b' ? (RM ? 1 : seg(b, .74, .82)) : 0);
  }

  // ---------- figure studio: five poses, right to left to match the captions ----------
  function drawStudio(g, w, h, t) {
    const poses = ['stand', 'sit', 'ride', 'ruku', 'sujud'], col = w / 5, fh = Math.min(h * .62, col * .95), y = h * .88;
    g.strokeStyle = 'rgba(201,165,78,.22)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y + .5); g.lineTo(w, y + .5); g.stroke();
    poses.forEach((pose, i) => {
      const x = w - (i + .5) * col + (pose === 'sujud' ? fh * .32 : pose === 'ruku' ? fh * .1 : pose === 'ride' ? -fh * .1 : 0);
      holy(g, { who: pose === 'sit' ? 'hadisuf' : 'hadi', pose, mount: 'mule', x, y, h: pose === 'ride' ? fh * .8 : fh, t, phase: t * .9, amb: .45, flip: pose === 'sujud' || pose === 'ruku' });
    });
  }

  const shama = document.getElementById('shama'), shukr = document.getElementById('shukr');
  const scenes = [
    { cv: document.getElementById('cv-hero'), draw: drawHero },
    { cv: document.getElementById('cv-shama'), sec: shama, draw: (g, w, h, t, p) => drawShama(g, w, h, t, p, shama.querySelector('.stage')) },
    { cv: document.getElementById('cv-shukr'), sec: shukr, draw: (g, w, h, t, p) => drawShukr(g, w, h, t, p, shukr.querySelector('.stage')) },
    { cv: document.getElementById('cv-studio'), draw: drawStudio },
  ];
  const t0 = performance.now();
  function paint(now) {
    const t = RM ? 0 : (now - t0) / 1000;
    for (const s of scenes) {
      if (!visible(s.cv)) continue;
      const f = fit(s.cv); if (!f) continue;
      s.draw(f.g, f.w, f.h, t, RM ? 1 : (s.sec ? progress(s.sec) : 0));
    }
  }
  function loop(now) { paint(now); requestAnimationFrame(loop); }
  const start = () => { if (RM) { paint(0); addEventListener('resize', () => paint(0)); addEventListener('scroll', () => paint(0), { passive: true }); } else requestAnimationFrame(loop); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start, start);
})();
