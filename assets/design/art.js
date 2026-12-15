// The home page's two moving pictures. Both are canvases drawn in the site's dot / bar style,
// pause off screen and in a hidden tab, and show one still frame with reduced motion.
//   canvas.tw-board  "From real cases": a dot-matrix board, one real case at a time, largest amount first
//   canvas.tw-knot   "Agents on SavingRabbit": a trefoil knot that turns once every 24 s, drawn as white / grey bars
// __ITEMS__ is filled in by build_cases.py: [verb, amount, agent, topic] per case, upper case.
(() => {
const KNOT = (() => {
  const DK = '#FFFFFF', LT = '#9AA0A8', TAU = Math.PI * 2, CELL = 7, SUB = 3, PERIOD = 24, TILT = 0.25, SCALE = 0.7, R = 0.5 / 3;
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const L = norm([-0.5, 0.55, 0.68]);
  const K = (t) => [(Math.sin(t) + 2 * Math.sin(2 * t)) / 3, (Math.cos(t) - 2 * Math.cos(2 * t)) / 3, -Math.sin(3 * t) / 3];
  const NU = 1200, NV = 72, P = new Float32Array(NU * NV * 3), N = new Float32Array(NU * NV * 3), I = new Float32Array(NU * NV);
  for (let i = 0, k = 0; i < NU; i++) {
    const t = (i + 0.5) / NU * TAU, p = K(t), q = K(t + 1e-3), d = norm([q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
    const n = norm([-d[1], d[0], 1e-4]), b = [d[1] * n[2] - d[2] * n[1], d[2] * n[0] - d[0] * n[2], d[0] * n[1] - d[1] * n[0]];
    const ring = ((i / NU) * 60) % 1 < 0.18 ? 0.35 : 0; // faint rings along the tube
    for (let j = 0; j < NV; j++, k++) {
      const a = (j + 0.5) / NV * TAU, ca = Math.cos(a), sa = Math.sin(a);
      for (let c = 0; c < 3; c++) { const nv = n[c] * ca + b[c] * sa; N[k * 3 + c] = nv; P[k * 3 + c] = p[c] + R * nv; }
      I[k] = ring;
    }
  }
  function draw(canvas, sec) {
    const Wc = canvas.clientWidth, Hc = canvas.clientHeight; if (!Wc || !Hc) return;
    const dpr = canvas.width / Wc || 1, cols = Math.floor(Wc / CELL), rows = Math.floor(Hc / CELL), gw = cols * SUB, gh = rows * SUB;
    const Z = new Float32Array(gw * gh).fill(-1e9), D = new Float32Array(gw * gh), C = new Uint8Array(gw * gh);
    const an = sec / PERIOD * TAU, ca = Math.cos(an), sa = Math.sin(an), ct = Math.cos(TILT), st = Math.sin(TILT);
    const unit = Math.min(gw, gh * 0.8) * 0.5 * SCALE;
    for (let k = 0, o3 = 0; k < I.length; k++, o3 += 3) {
      let x = P[o3], y = P[o3 + 1], z = P[o3 + 2], nx = N[o3], ny = N[o3 + 1], nz = N[o3 + 2];
      let w = x * ca + z * sa; z = -x * sa + z * ca; x = w; w = nx * ca + nz * sa; nz = -nx * sa + nz * ca; nx = w;
      w = y * ct - z * st; z = y * st + z * ct; y = w; w = ny * ct - nz * st; nz = ny * st + nz * ct; ny = w;
      if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const ink = Math.min(1, 1 - (0.12 + 0.88 * Math.max(0, nx * L[0] + ny * L[1] + nz * L[2])) + I[k]);
      const f = 1 / (1 - z * 0.12), ix0 = Math.round(gw / 2 + x * unit * f - 1), iy0 = Math.round(gh / 2 - y * unit * f - 1);
      for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
        const ix = ix0 + dx, iy = iy0 + dy; if (ix < 0 || iy < 0 || ix >= gw || iy >= gh) continue;
        const o = iy * gw + ix; if (z > Z[o]) { Z[o] = z; D[o] = ink; C[o] = 1; }
      }
    }
    const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Wc, Hc);
    const ox = (Wc - cols * CELL) / 2, oy = (Hc - rows * CELL) / 2, bh = 3.5;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let n = 0, ink = 0;
      for (let dy = 0; dy < SUB; dy++) for (let dx = 0; dx < SUB; dx++) { const o = (r * SUB + dy) * gw + c * SUB + dx; if (C[o]) { n++; ink += D[o]; } }
      const cov = n / (SUB * SUB); if (cov < 0.3) continue; ink /= n;
      const x = ox + c * CELL, y = oy + r * CELL + (CELL - bh) / 2;
      if (ink >= 0.66 && cov > 0.6) { g.fillStyle = DK; g.fillRect(x, y, CELL, bh); }
      else { g.fillStyle = ink >= 0.4 ? DK : LT; g.fillRect(x + 1.75, y, cov > 0.6 ? 3.5 : 2, bh); }
    }
  }
  function size(canvas) { const d = Math.min(2, devicePixelRatio || 1); canvas.width = Math.round(canvas.clientWidth * d); canvas.height = Math.round(canvas.clientHeight * d); }
  function play(canvas) {
    let t = 0, last = 0, on = true;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const redo = () => { size(canvas); draw(canvas, t); };
    new ResizeObserver(redo).observe(canvas);
    new IntersectionObserver((e) => { on = e[0].isIntersecting; }).observe(canvas);
    redo();
    (function tick(now) {
      if (last && on && !still.matches && !document.hidden) { t += Math.min(0.1, (now - last) / 1000); draw(canvas, t); }
      last = now; requestAnimationFrame(tick);
    })(0);
  }
  return { draw, size, play };
})();
const BOARD = (() => {
  const F = {"0":[14,17,17,17,17,17,14],"1":[4,12,4,4,4,4,14],"2":[14,17,1,2,4,8,31],"3":[31,2,4,2,1,17,14],"4":[2,6,10,18,31,2,2],"5":[31,16,30,1,1,17,14],"6":[6,8,16,30,17,17,14],"7":[31,1,2,4,8,8,8],"8":[14,17,17,14,17,17,14],"9":[14,17,17,15,1,2,12],"$":[4,15,20,14,5,30,4],",":[0,0,0,0,6,4,8],".":[0,0,0,0,0,12,12],"/":[0,1,2,4,8,16,0],"€":[7,8,30,8,30,8,7],"£":[6,9,8,28,8,8,31],"(":[2,4,8,8,8,4,2],")":[8,4,2,2,2,4,8]," ":[0,0,0,0,0,0,0],"·":[0,0,0,4,0,0,0],"&":[12,18,20,8,21,18,13],"-":[0,0,0,31,0,0,0],"A":[14,17,17,31,17,17,17],"B":[30,17,17,30,17,17,30],"C":[14,17,16,16,16,17,14],"D":[30,17,17,17,17,17,30],"E":[31,16,16,30,16,16,31],"F":[31,16,16,30,16,16,16],"G":[14,17,16,23,17,17,15],"H":[17,17,17,31,17,17,17],"I":[14,4,4,4,4,4,14],"J":[7,2,2,2,2,18,12],"K":[17,18,20,24,20,18,17],"L":[16,16,16,16,16,16,31],"M":[17,27,21,21,17,17,17],"N":[17,25,21,19,17,17,17],"O":[14,17,17,17,17,17,14],"P":[30,17,17,30,16,16,16],"Q":[14,17,17,17,21,18,13],"R":[30,17,17,30,20,18,17],"S":[15,16,16,14,1,1,30],"T":[31,4,4,4,4,4,4],"U":[17,17,17,17,17,17,14],"V":[17,17,17,17,17,10,4],"W":[17,17,17,21,21,21,10],"X":[17,17,10,4,10,17,17],"Y":[17,17,10,4,4,4,4],"Z":[31,1,2,4,8,16,31]};
  const ITEMS = __ITEMS__;
  const BG = '#1c1c1c', UNLIT = 'rgb(36,36,40)', VIOLET = 'rgb(122,108,255)', VERB = 'rgb(128,128,134)', TAG = 'rgb(98,98,104)',
    DIMV = 'rgb(62,55,128)', PIP = 'rgb(60,60,66)', HOLD = 2.5, ROLL = 1 / 3, COUNT = 0.6, STEP = HOLD + ROLL, N = ITEMS.length;
  function counted(a, t) {  // the amount part way through its count-up, in its own format
    const m = /^([$€£])([\d,]+(?:\.\d+)?)(.*)$/.exec(a); if (!m || t >= 1) return a;
    const dec = m[2].includes('.') ? m[2].split('.')[1].length : 0, v = parseFloat(m[2].replace(/,/g, '')) * (1 - (1 - t) ** 3);
    return m[1] + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + m[3];
  }
  function text(lit, col, row, s, colr, k = 1) {
    for (let i = 0; i < s.length; i++) {
      const g = F[s[i]]; if (!g) continue;
      for (let gr = 0; gr < 7; gr++) for (let gc = 0; gc < 5; gc++) if (g[gr] >> (4 - gc) & 1)
        for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) lit.push(col + (i * 6 + gc) * k + a, row + gr * k + b, colr);
    }
  }
  const width = (s, k = 1) => (s.length * 6 - 1) * k;
  function wrap(s, n) {  // words into lines of at most n characters
    const out = []; let line = '';
    for (const w of s.split(' ')) { if (line && (line + ' ' + w).length > n) { out.push(line); line = w; } else line = line ? line + ' ' + w : w; }
    if (line) out.push(line); return out;
  }
  // an amount in double-size dots; one too long for the board goes in single size, on two lines if it has to
  function money(part, col, row, s, full, room, one) {  // full: the final amount, so the size doesn't change while it counts up
    if (width(full, 2) <= room) return text(part, col, row, s, VIOLET, 2);
    const n = Math.floor((room + 1) / 6);
    if (full.length <= n) return text(part, col, row + one, s, VIOLET);
    wrap(s, n).forEach((line, i) => text(part, col, row + i * 9, line, VIOLET));
  }
  // geometry: a wide board (>= 700 px) has 6 px dots and grows sideways; a phone board is always 119 x 63 dots
  function geo(w, h) {
    const wide = w >= 700, p = wide ? 6 : w / 119, cols = Math.floor(w / p), rows = Math.floor(h / p);
    return { wide, p, cols, rows, ox: (w - cols * p) / 2, oy: (h - rows * p) / 2, L: wide ? 10 : 4 };
  }
  function layout(G, i, t, sh, tin) {  // the lit dots: [col, row, colour, ...]; t, tin: how far each amount has counted
    const lit = [], { wide, cols, rows, L } = G, cut = wide ? 31 : 54;
    for (const [j, off] of [[i, 0], [(i + 1) % N, rows]]) {
      if (off && !sh) continue;
      const [verb, a, agent, topic] = ITEMS[j], y = (wide ? 5 : 3) - sh + off, part = [], amount = counted(a, j === i ? t : tin);
      if (wide) {
        text(part, L, y + 7, verb, VERB);
        const at = L + verb.length * 6 + 6; money(part, at, y, amount, a, cols - L - at, 7);
        const who = agent + ' · ' + topic; text(part, L, y + 19, topic && width(who) <= cols - 2 * L ? who : agent, TAG);  // no half topic
      } else {
        text(part, L, y, verb, VERB);
        money(part, L, y + 9, amount, a, cols - 2 * L, 4);
        [agent, ...(topic ? wrap(topic, Math.floor((cols - 2 * L + 1) / 6)) : [])].forEach((s, n) => text(part, L, y + 26 + n * 9, s, TAG));
      }
      for (let k = 0; k < part.length; k += 3) if (part[k + 1] >= 0 && part[k + 1] < cut) lit.push(part[k], part[k + 1], part[k + 2]);
    }
    const n = String(i + 1).padStart(2, '0') + '/' + N, nx = cols - L - width(n), pr = wide ? 35 : 57;
    const sp = L + 3 * (N - 1) < nx - 6 ? 3 : 2;
    for (let k = 0; k < N; k++) lit.push(L + k * sp, pr, k === i ? VIOLET : k < i ? DIMV : PIP);
    text(lit, nx, pr - 3, n, TAG);
    return lit;
  }
  const state = new WeakMap();
  function size(canvas) {  // the backing store and the unlit board, redrawn when the size changes
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return null;
    const d = Math.min(2, devicePixelRatio || 1), G = geo(w, h);
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
    const base = document.createElement('canvas'); base.width = canvas.width; base.height = canvas.height;
    const g = base.getContext('2d'); g.scale(d, d); g.fillStyle = BG; g.fillRect(0, 0, w, h); g.fillStyle = UNLIT; g.beginPath();
    for (let r = 0; r < G.rows; r++) for (let c = 0; c < G.cols; c++) if (ok(G, w, c, r)) {
      const x = G.ox + (c + .5) * G.p, y = G.oy + (r + .5) * G.p; g.moveTo(x + G.p * .26, y); g.arc(x, y, G.p * .26, 0, 7);
    }
    g.fill();
    const s = { w, h, d, G, base, key: '' }; state.set(canvas, s); return s;
  }
  function ok(G, w, c, r) {  // no half dots in the wide board's cut corner (top right, 340 x 26)
    const x = G.ox + (c + .5) * G.p, y = G.oy + (r + .5) * G.p;
    return !(G.wide && x + G.p * .36 > w - 340 && y - G.p * .36 < 27);
  }
  function draw(canvas, sec) {  // the board at a given second of its loop
    const s = state.get(canvas) || size(canvas); if (!s) return;
    const { G, w, d } = s, t = ((sec % (N * STEP)) + N * STEP) % (N * STEP), i = Math.floor(t / STEP), f = t - i * STEP;
    // the next amount starts counting as it rolls in (the very first one counts from 0 once it is in place)
    const roll = f >= HOLD, sh = roll ? Math.min(G.rows, Math.round((f - HOLD) / ROLL * G.rows)) : 0;
    const up = roll ? 1 : Math.min(1, (f + (sec >= STEP ? ROLL : 0)) / COUNT), tin = roll ? (f - HOLD) / COUNT : 0;
    const key = i + ':' + sh + ':' + counted(ITEMS[i][1], up) + ':' + (roll ? counted(ITEMS[(i + 1) % N][1], tin) : '');
    if (key === s.key) return; s.key = key;
    const g = canvas.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(s.base, 0, 0); g.setTransform(d, 0, 0, d, 0, 0);
    const lit = layout(G, i, up, sh, tin), byColour = {};
    for (let k = 0; k < lit.length; k += 3) (byColour[lit[k + 2]] = byColour[lit[k + 2]] || []).push(lit[k], lit[k + 1]);
    for (const colr in byColour) {
      const a = byColour[colr]; g.fillStyle = colr; g.beginPath();
      for (let k = 0; k < a.length; k += 2) {
        const c = a[k], r = a[k + 1]; if (c < 0 || r < 0 || c >= G.cols || r >= G.rows || !ok(G, w, c, r)) continue;
        const x = G.ox + (c + .5) * G.p, y = G.oy + (r + .5) * G.p; g.moveTo(x + G.p * .36, y); g.arc(x, y, G.p * .36, 0, 7);
      }
      g.fill();
    }
  }
  function play(canvas) {
    let t = -1, last = 0, on = false;  // until it is first seen, and with reduced motion, it shows case 1 with its amount in full
    const still = matchMedia('(prefers-reduced-motion: reduce)'), at = () => (still.matches || t < 0 ? COUNT : t);
    const redo = () => { state.delete(canvas); draw(canvas, at()); };
    new ResizeObserver(redo).observe(canvas);
    new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on && t < 0 && !still.matches) t = 0; }).observe(canvas);
    still.addEventListener && still.addEventListener('change', () => draw(canvas, at()));
    redo();
    (function tick(now) {
      if (last && on && t >= 0 && !still.matches && !document.hidden) { t += Math.min(0.1, (now - last) / 1000); draw(canvas, t); }
      last = now; requestAnimationFrame(tick);
    })(0);
  }
  return { draw, play, N, STEP };
})();
const b = document.querySelector('canvas.tw-board'); if (b) { if (BOARD.N) BOARD.play(b); else b.remove(); }  // no case with an amount: no board
const k = document.querySelector('canvas.tw-knot'); if (k) KNOT.play(k);
})();
