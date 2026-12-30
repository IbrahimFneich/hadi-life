(() => {
// قبرٌ محفور (al-Khisal 2:395–396: Muhammad b. Musa b. al-Mutawakkil ← 'Ali b. Ibrahim ← 'Abdallah b. Ahmad al-Mawsili ←
// al-Saqr b. Abi Dulaf). Two rooms through one pinhole camera (metres: x across, y up, z away).
//   0–.36    the chamberlain's room: al-Saqr comes in (0–.07); the people are sent out (.1–.165); al-Saqr is told to sit (.095);
//            the postmaster comes out of the passage, «من عنده», and leaves (.235–.29); al-Saqr rises, the page takes al-Saqr by the hand to the dark passage (.29–.36)
//   .35–.4   into the dark, and out of it in the bare room
//   .4–.965  he sits at the head of a mat, the dug grave beside him; al-Saqr comes in (.4–.45), greets, sits (.475); the
//            pull (.525–.62); the seven days, written words only (.655–.9); al-Saqr rises and goes (.915–.96)
//   .965–1   the room as it was, under the gloss. Reduced motion (data-rest .575): the two, and the grave between them.
// The grave is EMPTY: nothing is ever drawn in it or over it, and nobody's path crosses it. Weeping is in the caption only.
// al-Mutawakkil is not drawn. al-Hadi only by Holy.draw. No figure and no light stands for any of the days.
// Invented (art): both rooms, their doors, lamps and hour; the number of people and their clothes; the grave's side, size and
// heap of earth; where al-Saqr sits; the days set out as a list on the wall.
const EYE = 3.2, ZB = 7.6, MAN = 1.7;
const A = { out: [-2.75, -1.45, 2.7], cur: [-.45, .65, 2.4], pas: [1.75, 2.75, 2.3] }, DOOR = [1.75, 2.6, 2.05]; // doorways in the back wall: x0, x1, height
const PIT = { x0: -.15, x1: 1.75, z0: 4.95, z1: 5.85, d: 1.5 }, LAMP = [-2.35, 1.2, 6.7];
// words cut from the captions
const DAYS = [
  ['السبت', 'اسم رسول الله صلى الله عليه وآله', .655], ['الأحد', 'كنايةٌ عن أمير المؤمنين عليه السلام', .675], ['الإثنين', 'الحسن والحسين', .695],
  ['الثلاثاء', 'عليّ بن الحسين ومحمّد بن عليّ وجعفر بن محمّد', .715], ['الأربعاء', 'موسى بن جعفر وعليّ بن موسى ومحمّد بن عليّ وأنا', .738],
  ['الخميس', 'ابني الحسن بن عليّ', .81], ['الجمعة', 'ابن ابني', .835],
];
// walks: [p, x, z, facing] stops; feet follow the ground covered, so they run backwards with the scroll
const SAQR_A = [[-.02, -2.1, 8.9, 1], [.02, -2.1, 7.5, 1], [.07, -.45, 5.5, 1], [.305, -.45, 5.5, 1], [.335, 2.3, 5.2, 1], [.358, 2.2, 7.6, 1], [.376, 2.25, 8.9, 1]];
const PAGE = [[.275, 2.55, 6.7, -1], [.3, .15, 5.35, -1], [.305, .15, 5.35, 1], [.33, 2.55, 5.3, 1], [.35, 2.25, 7.6, 1], [.364, 2.25, 8.9, 1]];
const POST = [[.232, 2.25, 8.9, -1], [.246, 2.25, 7.3, -1], [.285, -2.1, 7.4, -1], [.297, -2.1, 9.2, -1]];
const CROWD = [[-1.5, 6.2, .1], [-2.35, 5.9, .106], [-1.95, 6.75, .096], [-.75, 6.7, .104], [.35, 6.9, .11], [-2.6, 5.2, .114]].map(([x, z, s], i) => [[s, x, z, x < 0 ? 1 : -1], [s + .004, x, z, -1], [s + .035, -2.1, 7.5, -1], [s + .05, -2.1 - (i % 2) * .2, 9.2, -1]]);
const CLOTH = [['#4a3a34', '#b9a988'], ['#38424a', '#8f7f64'], ['#564630', '#d3c8ae'], ['#3d3a4a', '#a08a68'], ['#4c4238', '#c3b595'], ['#2f3b3a', '#cdbf9f']];
const SAQR_B = [[.4, 2.17, 8.9, -1], [.42, 2.17, 7.5, -1], [.45, 2.42, 5.9, -1], [.915, 2.42, 5.9, -1], [.922, 2.42, 5.9, 1], [.945, 2.17, 7.5, 1], [.96, 2.17, 8.9, 1]];
function on(P, p) {
  let d = 0, i = 1;
  for (; i < P.length - 1 && p > P[i][0]; i++) d += Math.hypot(P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]);
  const a = P[i - 1], b = P[i], k = seg(p, a[0], b[0]), l = Math.hypot(b[1] - a[1], b[2] - a[2]);
  return { x: mix(a[1], b[1], k), z: mix(a[2], b[2], k), dir: k > 0 ? b[3] : a[3], walk: k > 0 && k < 1 && l > .05, ph: (d + l * k) * 4.6 };
}
function cam(W, H) {
  const wide = W >= 1280, f = wide ? Math.min(W * .51, H * .82) : Math.min(W * .98, H * .5), vx = wide ? W * .29 : W / 2 - f * .08, vy = H * (wide ? .79 : .84) - f * EYE / 5.8;
  return { wide, W, H, f, vx, ceil: wide ? 4.4 : 5.4, P: (x, y, z) => [vx + f * x / z, vy - f * (y - EYE) / z] };
}
const poly = (g, C, pts) => { g.beginPath(); pts.forEach((q, i) => { const [x, y] = C.P(...q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); };
const face = (g, C, pts, col) => { poly(g, C, pts); g.fillStyle = col; g.fill(); };
const lin = (g, y0, y1, a, b, m) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); if (m) q.addColorStop(.5, m); q.addColorStop(1, b); return q; };
const shade = (g, C, x, y, r, s) => { const q = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([k, c]) => q.addColorStop(k, `rgba(6,5,4,${c})`)); g.fillStyle = q; g.fillRect(0, 0, C.W, C.H); };
function arch(g, C, [x0, x1, h], m = 0) { // a doorway in the back wall, m metres wider all round
  const [a, y] = C.P(x0 - m, 0, ZB), [b, t] = C.P(x1 + m, h + m, ZB), r = (b - a) / 2;
  g.beginPath(); g.moveTo(a, y); g.lineTo(a, t + r); g.quadraticCurveTo(a + r * .08, t + r * .3, a + r, t); g.quadraticCurveTo(b - r * .08, t + r * .3, b, t + r); g.lineTo(b, y); g.closePath();
}
const sheet = (W, H, d) => { const cv = document.createElement('canvas'); cv.width = Math.round(W * d); cv.height = Math.round(H * d); const g = cv.getContext('2d'); g.scale(d, d); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const grain = (g, C, a) => { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = a; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, C.W, C.H); g.restore(); };
// the shell both rooms share: ceiling with palm beams, three walls with their stains, the floor
function shell(g, C, col, R) {
  const { W, H, ceil: c } = C, X = 3.15, N = 2.2, back = C.P(0, c, ZB)[1], foot = C.P(0, 0, ZB)[1];
  g.fillStyle = col.dark; g.fillRect(0, 0, W, H);
  face(g, C, [[-X, c, N], [X, c, N], [X, c, ZB], [-X, c, ZB]], col.ceil);
  for (let z = 3; z < ZB; z += .62) { face(g, C, [[-X, c, z], [X, c, z], [X, c, z + .2], [-X, c, z + .2]], col.beam); face(g, C, [[-X, c, z], [X, c, z], [X, c - .13, z], [-X, c - .13, z]], col.beam2); }
  for (const s of [-X, X]) face(g, C, [[s, 0, N], [s, c, N], [s, c, ZB], [s, 0, ZB]], col.side);
  face(g, C, [[-X, 0, ZB], [X, 0, ZB], [X, c, ZB], [-X, c, ZB]], lin(g, back, foot, ...col.wall));
  face(g, C, [[-X, 0, N], [X, 0, N], [X, 0, ZB], [-X, 0, ZB]], lin(g, foot, H, ...col.floor));
  for (let i = 0; i < 170; i++) {
    const [x, y] = C.P(mix(-X, X, R()), c * R(), ZB), r = C.f * (.04 + R() * .14) / ZB; g.fillStyle = R() > .5 ? 'rgba(0,0,0,.035)' : 'rgba(230,190,140,.022)'; g.beginPath(); g.ellipse(x, y, r * 2.6, r, R() * .6 - .3, 0, TAU); g.fill();
  }
}

// the chamberlain's room at dusk (all art): the way out, a curtained door, a dark passage, a carpet, his seat, two lamps
const HANG = [[-1.05, 3, 6.4], [1.2, 3, 6.4]];
function paintMajlis(C, d) {
  const [cv, g] = sheet(C.W, C.H, d), R = rng(395);
  shell(g, C, { dark: '#0b0807', ceil: '#2a1d14', beam: '#3a281a', beam2: '#1b120c', side: '#4a3524', wall: ['#5d4530', '#8b6a48', '#7a5a3c'], floor: ['#6a5138', '#2a1e15'] }, R);
  const band = (y, h, c) => face(g, C, [[-3.15, y, ZB], [3.15, y, ZB], [3.15, y + h, ZB], [-3.15, y + h, ZB]], c);
  band(3.02, .3, '#274552'); band(3.02, .04, '#c9a260'); band(3.3, .04, '#c9a260');
  for (let x = -3; x < 3.1; x += .3) face(g, C, [[x - .1, 3.18, ZB], [x, 3.08, ZB], [x + .1, 3.18, ZB], [x, 3.28, ZB]], '#4f8292');
  for (const o of [A.out, A.cur, A.pas]) { arch(g, C, o, .13); g.fillStyle = '#b08a5c'; g.fill(); arch(g, C, o, .06); g.fillStyle = '#5a4129'; g.fill(); }
  // outside: the last light, a wall and a palm
  g.save(); arch(g, C, A.out); g.clip(); const [ax, ay] = C.P(-2.1, 0, ZB), u = C.f / ZB;
  g.fillStyle = lin(g, ay - 2.7 * u, ay, '#26364f', '#d58d58', '#7b6676'); g.fillRect(ax - u, ay - 3 * u, u * 2, u * 3);
  g.fillStyle = '#2b2430'; g.fillRect(ax - u, ay - .95 * u, u * 2, u); g.strokeStyle = '#2b2430'; g.lineWidth = u * .06; g.beginPath(); g.moveTo(ax + .3 * u, ay - .8 * u); g.lineTo(ax + .34 * u, ay - 1.75 * u); g.stroke();
  for (let i = 0; i < 8; i++) { const a = Math.PI * (1.04 + i * .13), c = Math.cos(a), s = Math.sin(a); g.lineWidth = u * .035; g.beginPath(); g.moveTo(ax + .34 * u, ay - 1.75 * u); g.quadraticCurveTo(ax + (.34 + c * .25) * u, ay - (1.75 - s * .3) * u, ax + (.34 + c * .48) * u, ay - (1.62 - s * .16) * u); g.stroke(); }
  g.fillStyle = '#6b5340'; g.fillRect(ax - u, ay - .16 * u, u * 2, u * .2); g.restore();
  arch(g, C, A.cur); g.fillStyle = '#120c0a'; g.fill();
  arch(g, C, A.pas); g.fillStyle = lin(g, ay - 2.3 * u, ay, '#050404', '#15100c'); g.fill();
  // the carpet, and his seat on it
  const rug = (m, c) => face(g, C, [[-1.3 + m, 0, 4.6 + m], [2.5 - m, 0, 4.6 + m], [2.5 - m, 0, 6.9 - m], [-1.3 + m, 0, 6.9 - m]], c);
  rug(0, '#4e2024'); rug(.1, '#b28a4c'); rug(.15, '#6c2a2e'); rug(.5, '#33434d'); rug(.56, '#5b2428');
  for (let i = 0; i < 11; i++) for (const z of [4.92, 6.58]) { const x = -.95 + i * .31; face(g, C, [[x - .08, 0, z], [x, 0, z - .08], [x + .08, 0, z], [x, 0, z + .08]], '#c39a58'); }
  const box = (x0, x1, y, z0, z1, top, front) => { face(g, C, [[x0, 0, z0], [x1, 0, z0], [x1, y, z0], [x0, y, z0]], front); face(g, C, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], top); };
  box(.8, 1.9, .62, 6.6, 6.75, '#2c4a55', '#355a66'); box(.75, 1.95, .2, 5.95, 6.6, '#8a3b34', '#4a1f1c'); // a long cushion, a low seat
  for (const [x, y, z] of HANG) { const [a, b] = C.P(x, y, z), [, t] = C.P(x, C.ceil, z), s = C.f / z; g.strokeStyle = '#241910'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(a, t); g.lineTo(a, b); g.stroke(); g.fillStyle = '#c89a4e'; g.beginPath(); g.ellipse(a, b, s * .13, s * .07, 0, 0, Math.PI); g.fill(); }
  shade(g, C, ...C.P(.1, 1.6, 6.4), C.f * .95, [[0, 0], [.4, .12], [1, .86]]);
  grain(g, C, .16); return cv;
}

// the bare room (all art but the mat and the grave): one lamp on a stand, a door, the mat, the pit, its heap of earth
function paintCell(C, d) {
  const [cv, g] = sheet(C.W, C.H, d), R = rng(396), P = C.P;
  shell(g, C, { dark: '#080706', ceil: '#1e1814', beam: '#292019', beam2: '#120e0b', side: '#40352a', wall: ['#4b3f33', '#7c6850', '#6b583f'], floor: ['#7a644a', '#4a3a2a'] }, R);
  g.strokeStyle = 'rgba(30,20,12,.2)'; g.lineWidth = 1; // mud-brick courses showing through
  for (let i = 1; i < C.ceil / .28; i++) for (let x = -3.1 + (i % 2) * .25; x < 3; x += .5) if (R() < .42) { const [a, b] = P(x, i * .28, ZB), [c, e] = P(Math.min(3.15, x + .5), i * .28 + .28, ZB); g.strokeRect(a, e, c - a, b - e); }
  for (let i = 0; i < 420; i++) { const z = mix(3.2, ZB, R()), [x, y] = P(mix(-3.1, 3.1, R()), 0, z), r = C.f * .012 / z * (1 + R() * 3); g.fillStyle = R() > .5 ? 'rgba(20,12,8,.22)' : 'rgba(214,180,134,.16)'; g.beginPath(); g.ellipse(x, y, r * 1.8, r * .8, 0, 0, TAU); g.fill(); } // trodden earth
  arch(g, C, DOOR, .1); g.fillStyle = '#3a2c1f'; g.fill(); arch(g, C, DOOR); g.fillStyle = '#060505'; g.fill();
  // the mat («حصير»), long towards us: he sits at its head
  const [m0, m1, n0, n1] = [-2.05, -.45, 4.85, 6.6], strip = (x0, x1, z0, z1, c) => face(g, C, [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], c), w = (n1 - n0) / 52;
  strip(m0, m1, n0, n1, '#a98d58'); for (let i = 0; i < 26; i++) strip(m0, m1, n0 + i * 2 * w, n0 + (i * 2 + 1) * w, 'rgba(70,48,22,.34)');
  strip(m0 + .1, m0 + .14, n0, n1, '#6d4a26'); strip(m1 - .14, m1 - .1, n0, n1, '#6d4a26');
  // the dug earth, heaped behind the pit
  const heap = (k, dy, col) => { g.beginPath(); for (let i = 0; i <= 40; i++) { const v = i / 40, h = (Math.sin(v * Math.PI) ** .8) * (.42 + .07 * Math.sin(v * 11) + .03 * Math.sin(v * 31)) * k + dy, [x, y] = P(.02 + v * 1.55, Math.max(0, h), 6.45); i ? g.lineTo(x, y) : g.moveTo(x, y); } const [a, b] = P(1.6, 0, 6.2), [c] = P(0, 0, 6.2); g.lineTo(a, b); g.quadraticCurveTo((a + c) / 2, b + C.f * .03, c, b); g.closePath(); g.fillStyle = col; g.fill(); };
  heap(1, .02, '#a07a50'); heap(.93, -.02, '#6b4e33');
  for (let i = 0; i < 130; i++) { const v = R(), h = Math.sin(v * Math.PI) * .36 * R(), [x, y] = P(.05 + v * 1.5, h, 6.4 - R() * .15), r = C.f / 6.4 * (.008 + R() * .022); g.fillStyle = R() > .5 ? '#8a673f' : '#46311f'; g.beginPath(); g.ellipse(x, y, r * 1.3, r, 0, 0, TAU); g.fill(); }
  // the one lamp's light, falling off into the corners
  shade(g, C, ...P(LAMP[0] + .5, LAMP[1], LAMP[2]), C.f * 1.12, [[0, 0], [.3, .1], [.62, .42], [1, .88]]);
  // the grave: a pit cut in the floor, empty; its far and right sides catch the lamp and go down into the dark
  const { x0, x1, z0, z1, d: dp } = PIT, yT = P(0, 0, z1)[1], sp = P(0, 0, z0)[1] - yT;
  const rim = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].flatMap(([x, z], i, a) => { const [X, Z] = a[(i + 1) % 4]; return Array.from({ length: 14 }, (_, k) => [mix(x, X, k / 14) + (R() - .5) * .04, 0, mix(z, Z, k / 14) + (R() - .5) * .035]); });
  for (let i = 0; i < 520; i++) { // loose soil about the lip, never past it
    const [x, , z] = rim[R() * rim.length | 0], o = .04 + R() ** 2 * .3, a = Math.atan2(z - (z0 + z1) / 2, (x - (x0 + x1) / 2) * .5) + (R() - .5), [X, Y] = P(x + Math.cos(a) * o, 0, z + Math.sin(a) * o), r = C.f / z * (.008 + R() * .024);
    g.fillStyle = `rgba(${['150,112,72', '96,68,43', '176,136,90'][R() * 3 | 0]},${(.75 - o * 1.6).toFixed(2)})`; g.beginPath(); g.ellipse(X, Y, r * 1.7, r * .8, 0, 0, TAU); g.fill();
  }
  g.save(); poly(g, C, rim); g.clip(); g.fillStyle = '#040303'; g.fillRect(0, 0, C.W, C.H);
  face(g, C, [[x0, 0, z1], [x1, 0, z1], [x1, -dp, z1], [x0, -dp, z1]], lin(g, yT, yT + sp * .95, '#7d5b3a', '#050403', '#2e2015'));
  const side = (x, ...c) => face(g, C, [[x, 0, z0], [x, 0, z1], [x, -dp, z1], [x, -dp, z0]], lin(g, yT, yT + sp, ...c));
  side(x1, '#8c6641', '#0a0705', '#3a291b'); side(x0, '#33241a', '#040303', '#150e0a');
  for (let i = 0; i < 46; i++) { const y = -R() * .5, [x, yy] = P(mix(x0, x1, R()), y, z1), r = C.f * .02 / z1; g.fillStyle = `rgba(${R() > .5 ? '10,6,4' : '180,136,90'},${(.28 * (1 + y * 1.7)).toFixed(2)})`; g.fillRect(x, yy, r * (1 + R() * 2), r * .6); } // the spade's marks
  g.restore();
  const edge = (a, b, c) => { g.strokeStyle = c; g.beginPath(); rim.slice(a, b).forEach((q, i) => { const [x, y] = P(...q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); };
  g.lineWidth = Math.max(1.2, C.f * .004); edge(0, 15, 'rgba(206,162,110,.7)'); edge(28, 43, 'rgba(20,12,8,.5)');
  // the lamp's stand
  const [sx, sy] = P(LAMP[0], 0, LAMP[2]), [, st] = P(LAMP[0], LAMP[1] - .08, LAMP[2]), s = C.f / LAMP[2];
  g.strokeStyle = '#2a1d12'; g.lineWidth = s * .045; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx, st); g.moveTo(sx - s * .16, sy + s * .03); g.lineTo(sx, sy - s * .12); g.lineTo(sx + s * .16, sy + s * .03); g.stroke();
  g.fillStyle = '#a8794a'; g.beginPath(); g.ellipse(sx, st, s * .13, s * .055, 0, 0, TAU); g.fill();
  grain(g, C, .18); return cv;
}

// words kept inside w; they shrink rather than run off a phone
function words(g, txt, x, y, size, w, a, col, align = 'right') {
  if (a <= .01) return;
  const s = enTr(txt); g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const m = g.measureText(s).width; if (m > w) g.font = `${(size * w / m).toFixed(1)}px ${FONT.naskh}`;
  g.fillStyle = `rgba(0,0,0,${.75 * a})`; g.fillText(s, x + 1, y + 1.5); g.fillStyle = `rgba(${col},${a})`; g.fillText(s, x, y);
}
// English in the table of the days: too long for its line, it breaks in two at one smaller size for all
function two(g, s, x, y, size, rh, w, a) {
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; if (g.measureText(s).width <= w) return words(g, s, x, y, size, w, a, '238,232,218', 'left');
  const q = s.split(' '), z = Math.min(size * .8, rh * .43); let n = 1; while (n < q.length - 1 && q.slice(0, n).join(' ').length < s.length / 2) n++;
  words(g, q.slice(0, n).join(' '), x, y - z * .55, z, w, a, '238,232,218', 'left'); words(g, q.slice(n).join(' '), x, y + z * .55, z, w, a, '238,232,218', 'left');
}
const show = (p, a, b, c, d) => seg(p, a, b) * (1 - seg(p, c, d));
const SAQR = ['#2c3a48', '#cdbf9f'], RIM = 'rgba(255,196,124,.62)';

S.qabr = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), F = S.khan.F, T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.C = cam(W, H); st.A = paintMajlis(st.C, d); st.B = paintCell(st.C, d); }
    const C = st.C, { P, f, wide } = C, fl = .93 + .07 * Math.sin(T * 9.7) * Math.sin(T * 5.3);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#070605'; g.fillRect(0, 0, W, Hc); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    const light = (x, y, z, r, a) => { const [X, Y] = P(x, y, z); g.save(); g.globalCompositeOperation = 'lighter'; F.glow(g, X, Y, f * r / z, '255,176,92', a); g.restore(); };
    const flame = (x, y, z) => { const [X, Y] = P(x, y, z), s = f / z; g.fillStyle = '#fff0c4'; g.beginPath(); g.ellipse(X, Y - s * .05, s * .022, s * .06 * fl, 0, 0, TAU); g.fill(); };
    const zoom = (k, x, y) => { g.translate(x, y); g.scale(k, k); g.translate(-x, -y); };
    const shadow = (x, y, h, w, lit) => { g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x - lit * h * .08, y, h * w, h * .048, 0, 0, TAU); g.fill(); };
    // a faceless man on the floor; lit: the side the light is on (-1 | 1). Past the back wall he is seen only through its doorway
    const person = (m, col, tc, o, lit, door) => {
      const [x, y] = P(m.x, 0, m.z), h = f * MAN / m.z, seen = 1 - seg(m.z, 7.9, 8.9);
      if (seen <= 0) return null;
      g.save(); if (m.z > ZB) { arch(g, C, door); g.clip(); } if (door !== A.pas) g.globalAlpha *= seen;
      shadow(x, y, h, .26, lit);
      const hp = F.manM(g, x, y, h, m.dir, { pose: m.walk ? 1 : 0, ph: m.ph, tc, rx: lit * m.dir * .016, ry: -.008, ...o }, col, RIM);
      if (door === A.pas && m.z > ZB) { g.fillStyle = `rgba(7,5,4,${1 - seen})`; g.fillRect(x - h, y - h * 1.3, h * 2, h * 1.5); } // the passage's dark closes over him
      g.restore(); return hp;
    };
    const seated = (x3, y3, z3, col, tc, lit) => {
      const [x, y] = P(x3, y3, z3), h = f * MAN / z3; shadow(x, y, h, .36, lit);
      F.sit(g, x + lit * h * .014, y - h * .007, h, RIM); F.sitM(g, x, y, h, col, tc);
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = h * .01; g.beginPath(); g.moveTo(x - h * .2, y - h * .07); g.quadraticCurveTo(x, y - h * .15, x + h * .2, y - h * .05); g.moveTo(x - h * .05, y - h * .45); g.quadraticCurveTo(x - h * .02, y - h * .3, x - h * .08, y - h * .15); g.stroke();
    };
    const fs = wide ? Math.max(16, Math.min(21, f * .029)) : Math.max(14, Math.min(20, W * .042));

    if (p < .38) { // ----- the chamberlain's room -----
      g.save(); zoom(1 + 1.9 * smooth(seg(p, .345, .38)), ...P(2.25, 1.2, ZB)); g.drawImage(st.A, 0, 0, W, H);
      for (const q of HANG) { light(...q, 1.5, .5 * fl); flame(...q); }
      { // the curtain, closed (art)
        const [a0, y0] = P(A.cur[0], 0, ZB), [a1, y1] = P(A.cur[1], A.cur[2], ZB), w = a1 - a0, n = 9;
        g.save(); arch(g, C, A.cur); g.clip();
        for (let i = 0; i < n; i++) { const a = a1 - w + w * i / n, b = a + w / n + 1; g.fillStyle = i % 2 ? '#1f4350' : '#2f6272'; g.beginPath(); g.moveTo(a, y1); g.lineTo(b, y1); g.quadraticCurveTo(b + Math.sin(T * .8 + i) * 1.2, (y0 + y1) / 2, b, y0); g.lineTo(a, y0); g.closePath(); g.fill(); }
        g.restore();
      }
      const L = [], add = (z, fn) => L.push([z, fn]), post = on(POST, p), sq = on(SAQR_A, p), pg = on(PAGE, p), led = p > .304 && p < .332; // hand in hand until they turn into the passage
      CROWD.forEach((c, i) => { const m = on(c, p); add(m.z, () => person(m, ...CLOTH[i], {}, i % 2 ? 1 : -1, A.out)); });
      if (p > .232 && p < .297) add(post.z, () => {
        person(post, '#5a3b26', '#d8ccb0', {}, 1, post.x < 0 ? A.out : A.pas); if (post.z > ZB) return;
        const [x, y] = P(post.x, 0, post.z), h = f * MAN / post.z; g.fillStyle = '#8a6238'; g.fillRect(x + h * .06, y - h * .5, h * .15, h * .13); // his bag
        g.strokeStyle = '#3c2716'; g.lineWidth = h * .018; g.beginPath(); g.moveTo(x + h * .13, y - h * .5); g.lineTo(x - h * .1, y - h * .84); g.stroke();
      });
      add(6.2, () => seated(1.35, .2, 6.2, '#1d1a1f', '#c9c0ab', -1));
      let hp = null;
      add(sq.z, () => { if (p > .095 && p < .29) return seated(sq.x, 0, sq.z, ...SAQR, 1); hp = person(sq, ...SAQR, { lamp: led, bow: p < .2 ? .8 * seg(p, .085, .095) : .8 * (1 - seg(p, .29, .299)) }, 1, sq.x < 0 ? A.out : A.pas); });
      add(pg.z, () => person(pg, '#6b4a2c', '#b7a27a', { lamp: p > .29 && p < .3 }, -1, A.pas));
      L.sort((a, b) => b[0] - a[0]).forEach((q) => q[1]());
      if (led && hp) { // «خذ بيد الصقر»: the page's arm, back to al-Saqr's
        const [x, y] = P(pg.x, 0, pg.z), h = f * MAN / pg.z; g.fillStyle = '#7c5836'; g.beginPath(); F.limb(g, [[x - h * .1, y - h * .77], [(x - h * .14 + hp[0]) / 2, y - h * .66], hp], [h * .045, h * .036, h * .028]); g.fill();
      }
      if (!reduced) words(g, 'مولاك هو الحقّ', P(1.35, 1.75, 6.2)[0], P(1.35, 1.75, 6.2)[1] - (window.EN?.on ? fs * 1.4 : 0), fs * 1.15, W * (window.EN?.on ? .44 : .3), show(p, .165, .175, .205, .215), '243,217,143', 'center');
      g.restore();
      g.fillStyle = `rgba(4,3,3,${seg(p, .36, .378)})`; g.fillRect(0, 0, W, H);
    } else { // ----- the bare room -----
      const near = smooth(seg(p, .5, .56)) - smooth(seg(p, .62, .65)), days = show(p, .64, .655, .895, .91);
      g.save(); zoom(1 + .07 * near + .1 * (1 - smooth(seg(p, .38, .42))), ...P(.4, .3, 5.8)); g.drawImage(st.B, 0, 0, W, H);
      light(...LAMP, 1.9, .42 * fl); light(...LAMP, .5, .8 * fl); flame(...LAMP);
      // the door's leaf swings into the passage and shuts again behind him
      const ajar = Math.max(show(p, .385, .4, .425, .44), show(p, .925, .938, .952, .964)), an = ajar * 1.45, w = DOOR[1] - DOOR[0], ex = DOOR[1] - w * Math.cos(an), ez = ZB + w * Math.sin(an) + .01;
      const leaf = (y0, y1, c) => face(g, C, [[DOOR[1], y0, ZB], [ex, y0, ez], [ex, y1, ez], [DOOR[1], y1, ZB]], c);
      g.save(); arch(g, C, DOOR); g.clip(); leaf(0, 2.1, F.rgb(F.mixc([64, 46, 30], [22, 16, 12], ajar))); leaf(.45, .55, '#1c1511'); leaf(1.45, 1.55, '#1c1511');
      g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 1; for (const v of [.2, .4, .6, .8]) { const x = mix(DOOR[1], ex, v), z = mix(ZB, ez, v); g.beginPath(); g.moveTo(...P(x, 0, z)); g.lineTo(...P(x, 2.1, z)); g.stroke(); }
      g.restore();
      // he, at the head of the mat, beside the grave; al-Saqr on its far side, near the door
      const [hx, hy] = P(-1.25, 0, 6.15), hh = f * MAN / 6.15, m = on(SAQR_B, p);
      const him = () => { shadow(hx, hy, hh, .36, -1); if (window.Holy) Holy.draw(g, { who: 'hadi', pose: 'sit', x: hx, y: hy, h: hh, t: T, amb: .72, glow: .22 }); };
      const saqr = () => {
        if (p > .474 && p < .914) return seated(m.x, 0, m.z, ...SAQR, -1);
        if (p > .4 && p < .96) person(m, ...SAQR, { bow: p < .474 ? Math.max(.35 * show(p, .45, .456, .46, .466), .8 * seg(p, .467, .474)) : .8 * (1 - seg(p, .914, .921)) }, -1, DOOR);
      };
      if (m.z > 6.15) { saqr(); him(); } else { him(); saqr(); }
      g.restore();
      // the seven days: written words only, all alike, on the bare wall
      if (days > 0) {
        const top = wide ? P(0, C.ceil, ZB)[1] + fs * 1.6 : H * (window.EN?.on ? .505 : .47), end = hy - hh * .9, rh = Math.min(fs * 2.05, (end - top) / 6), sz = Math.min(fs, rh * .72), xr = wide ? P(1.6, 0, ZB)[0] : W - 22, dw = sz * 3.6, xl = wide ? P(-3, 0, ZB)[0] : 14;
        g.fillStyle = `rgba(7,6,5,${.34 * days})`; g.fillRect(0, 0, W, H);
        DAYS.forEach(([a, b, at], i) => { const k = days * smooth(seg(p, at, at + .014)), y = top + i * rh; if (window.EN?.on) { const ew = sz * 5.6; words(g, a, xl, y, sz * 1.08, ew - 8, k, '243,217,143', 'left'); two(g, enTr(b), xl + ew, y, sz, rh, xr - xl - ew, k); return; } // English: the day on the left, its words after it
          words(g, a, xr, y, sz * 1.08, dw, k, '243,217,143'); words(g, b, xr - dw, y, sz, xr - dw - xl, k, '238,232,218'); });
      }
      g.fillStyle = `rgba(4,3,3,${1 - seg(p, .382, .405)})`; g.fillRect(0, 0, W, H);
    }
  },
};
})();
