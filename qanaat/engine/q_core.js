// Qanaat core: helpers, faces, bodies, lighting for Cinematic 3D (code-drawn)
const W = 1080, H = 1920;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ez = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const pop = (x) => { x = clamp(x); return 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); };
function rngQ(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const cache = {};
function layer(key, w, h, fn) { if (!cache[key]) { const o = new OffscreenCanvas(w, h); fn(o.getContext('2d'), w, h); cache[key] = o; } return cache[key]; }

function sphere(ctx, x, y, r, c0, c1, ox = -0.3, oy = -0.35) {
  const g = ctx.createRadialGradient(x + r * ox, y + r * oy, r * 0.08, x, y, r * 1.1); g.addColorStop(0, c0); g.addColorStop(1, c1); return g;
}
function mix(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = ((pa >> 16) * (1 - k) + (pb >> 16) * k) | 0, g = (((pa >> 8) & 255) * (1 - k) + ((pb >> 8) & 255) * k) | 0, bl = ((pa & 255) * (1 - k) + (pb & 255) * k) | 0; return `rgb(${r},${g},${bl})`; }
function hex(a, b, k) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = ((pa >> 16) * (1 - k) + (pb >> 16) * k) | 0, g = (((pa >> 8) & 255) * (1 - k) + ((pb >> 8) & 255) * k) | 0, bl = ((pa & 255) * (1 - k) + (pb & 255) * k) | 0; return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1); }

// ---------- backgrounds ----------
function bokeh(ctx, w, h, seed, cols, n, y0, y1, rmin, rmax, a = 0.55) {
  const R = rngQ(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const x = R() * w, y = (y0 + R() * (y1 - y0)) * h, r = rmin + R() * (rmax - rmin); const c = cols[(R() * cols.length) | 0]; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(0.7, `rgba(${c},${a * 0.5})`); g.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.restore();
}
function skyGrad(ctx, w, h, stops) { const g = ctx.createLinearGradient(0, 0, 0, h); stops.forEach(([p, c]) => g.addColorStop(p, c)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
function buildings(ctx, w, base, seed, col, hmin, hmax, winCol, winP, wmin = 90, wmax = 220) {
  const R = rngQ(seed); let x = -40;
  while (x < w + 40) {
    const bw = wmin + R() * (wmax - wmin), bh = hmin + R() * (hmax - hmin);
    ctx.fillStyle = col; ctx.fillRect(x, base - bh, bw, bh + 800);
    for (let yy = base - bh + 26; yy < base - 20; yy += 46) for (let xx = x + 14; xx < x + bw - 22; xx += 34) if (R() < winP) { ctx.fillStyle = winCol[(R() * winCol.length) | 0]; ctx.fillRect(xx, yy, 16, 22); }
    x += bw + 4 + R() * 8;
  }
}
function vignette(ctx, a = 0.65, r0 = 0.35) { const v = ctx.createRadialGradient(W / 2, H / 2, H * r0, W / 2, H / 2, H * 0.82); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
function grain(ctx, t, a = 0.07) {
  const tile = layer('grain', 256, 256, (c) => { const R = rngQ(5); const d = c.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = R() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } c.putImageData(d, 0, 0); });
  ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'overlay'; const ox = ((t * 60) % 256) | 0, oy = ((t * 37) % 256) | 0;
  for (let y = -256; y < H; y += 256) for (let x = -256; x < W; x += 256) ctx.drawImage(tile, x + ox, y + oy); ctx.restore();
}
function rainQ(ctx, t, { n = 90, len = 40, slant = -0.18, speed = 1400, color = 'rgba(200,215,255,0.35)', width = 2, seed = 7, blur = 0 } = {}) {
  const R = rngQ(seed); ctx.save(); if (blur) ctx.filter = `blur(${blur}px)`; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i < n; i++) { const x0 = R() * (W + 300), ph = R(), y = ((ph * (H + 200) + t * speed * (0.8 + R() * 0.4)) % (H + 200)) - 100; const x = x0 - 100 + y * -slant * -0.0; ctx.moveTo(x + y * slant * -1 * 0, y); ctx.lineTo(x + len * slant, y + len); }
  ctx.stroke(); ctx.restore();
}

// ---------- head / face ----------
function headPath(ctx, x, y, R) {
  ctx.beginPath();
  ctx.moveTo(x, y - R);
  ctx.bezierCurveTo(x + R * 0.62, y - R, x + R * 0.9, y - R * 0.55, x + R * 0.88, y - R * 0.05);
  ctx.bezierCurveTo(x + R * 0.86, y + R * 0.45, x + R * 0.55, y + R * 0.92, x, y + R * 1.02);
  ctx.bezierCurveTo(x - R * 0.55, y + R * 0.92, x - R * 0.86, y + R * 0.45, x - R * 0.88, y - R * 0.05);
  ctx.bezierCurveTo(x - R * 0.9, y - R * 0.55, x - R * 0.62, y - R, x, y - R);
  ctx.closePath();
}
// o: {x,y,R, skin:[hi,mid,lo], age:0..1, expr:{brow,mouth,open,eye,tear,lookx,looky}, beard:'gray'|'black'|'stubble'|null, stache:'gray'|'black'|null, hair:'cap'|'black'|'parted'|'bald'|'cap2', light:{x,y,col,a}, under:{col,a}, tilt}
function drawHead(ctx, o) {
  const { x, y, R } = o, e = Object.assign({ brow: 0, mouth: 0, open: 0, eye: 1, tear: 0, lookx: 0, looky: 0 }, o.expr || {});
  const sk = o.skin; ctx.save(); ctx.translate(x, y); if (o.tilt) ctx.rotate(o.tilt); ctx.translate(-x, -y);
  // neck
  ctx.fillStyle = hex(sk[1], sk[2], 0.45); ctx.beginPath(); ctx.moveTo(x - R * 0.42, y + R * 0.6); ctx.lineTo(x - R * 0.46, y + R * 1.7); ctx.lineTo(x + R * 0.46, y + R * 1.7); ctx.lineTo(x + R * 0.42, y + R * 0.6); ctx.fill();
  const ng = ctx.createLinearGradient(0, y + R * 0.9, 0, y + R * 1.2); ng.addColorStop(0, 'rgba(0,0,0,0.38)'); ng.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = ng; ctx.fillRect(x - R * 0.5, y + R * 0.9, R, R * 0.4);
  // ears
  [-1, 1].forEach(s => { ctx.fillStyle = sphere(ctx, x + s * R * 0.88, y + R * 0.05, R * 0.2, sk[0], sk[2]); ctx.beginPath(); ctx.ellipse(x + s * R * 0.88, y + R * 0.05, R * 0.13, R * 0.24, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(60,20,10,0.35)'; ctx.beginPath(); ctx.ellipse(x + s * R * 0.89, y + R * 0.07, R * 0.05, R * 0.13, 0, 0, 7); ctx.fill(); });
  // head
  headPath(ctx, x, y, R); const hg = ctx.createRadialGradient(x - R * 0.28, y - R * 0.38, R * 0.1, x, y, R * 1.15); hg.addColorStop(0, sk[0]); hg.addColorStop(0.55, sk[1]); hg.addColorStop(1, sk[2]); ctx.fillStyle = hg; ctx.fill();
  ctx.save(); headPath(ctx, x, y, R); ctx.clip();
  // cheek / jaw shading
  const sh = ctx.createLinearGradient(x - R, 0, x + R, 0); sh.addColorStop(0, 'rgba(0,0,0,0.30)'); sh.addColorStop(0.28, 'rgba(0,0,0,0)'); sh.addColorStop(0.72, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.38)'); ctx.fillStyle = sh; ctx.fillRect(x - R, y - R, 2 * R, 2.2 * R);
  const cg = ctx.createRadialGradient(x, y + R * 0.2, R * 0.2, x, y + R * 0.2, R * 1.1); cg.addColorStop(0, 'rgba(0,0,0,0)'); cg.addColorStop(1, 'rgba(40,10,0,0.22)'); ctx.fillStyle = cg; ctx.fillRect(x - R, y - R, 2 * R, 2.2 * R);
  // beard
  if (o.beard) {
    const bc = o.beard === 'gray' ? [225, 225, 220] : o.beard === 'black' ? [18, 14, 12] : [90, 80, 72]; const ba = o.beard === 'stubble' ? 0.32 : (o.beard === 'gray' ? 0.62 : 0.9);
    ctx.fillStyle = `rgba(${bc},${ba})`; ctx.beginPath(); ctx.moveTo(x - R * 0.9, y + R * 0.05); ctx.bezierCurveTo(x - R * 0.7, y + R * 0.38, x - R * 0.45, y + R * 0.38, x - R * 0.3, y + R * 0.4); ctx.lineTo(x + R * 0.3, y + R * 0.4); ctx.bezierCurveTo(x + R * 0.45, y + R * 0.38, x + R * 0.7, y + R * 0.38, x + R * 0.9, y + R * 0.05); ctx.lineTo(x + R * 0.95, y + R * 1.2); ctx.lineTo(x - R * 0.95, y + R * 1.2); ctx.closePath(); ctx.fill();
    // hole for mouth area (lip zone stays skin)
    ctx.fillStyle = `rgba(${sk[1] === undefined ? '120,70,50' : '110,60,45'},0.0)`;
    const R2 = rngQ(11); ctx.strokeStyle = `rgba(${bc},${ba * 0.5})`; ctx.lineWidth = Math.max(1, R * 0.008); for (let i = 0; i < 90; i++) { const a = R2() * 7, rr = R2() * 0.35 + 0.55; const px = x + Math.cos(a) * R * 0.8 * rr, py = y + R * 0.55 + Math.sin(a) * R * 0.45 * rr; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + R * 0.02, py + R * 0.05); ctx.stroke(); }
  }
  // forehead lines / age
  if (o.age) { ctx.strokeStyle = `rgba(50,20,10,${0.28 * o.age})`; ctx.lineWidth = R * 0.018; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const yy = y - R * (0.62 - i * 0.1); ctx.beginPath(); ctx.moveTo(x - R * 0.4, yy); ctx.quadraticCurveTo(x, yy - R * 0.05 - e.brow * R * 0.03, x + R * 0.4, yy); ctx.stroke(); }
    [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(x + s * R * 0.2, y + R * 0.28); ctx.quadraticCurveTo(x + s * R * 0.42, y + R * 0.4, x + s * R * 0.46, y + R * 0.58); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + s * R * 0.62, y - R * 0.08); ctx.lineTo(x + s * R * 0.8, y - R * 0.12); ctx.moveTo(x + s * R * 0.62, y - R * 0.02); ctx.lineTo(x + s * R * 0.8, y + R * 0.02); ctx.stroke(); }); }
  ctx.restore();
  // nose
  ctx.save(); const ng2 = ctx.createLinearGradient(x - R * 0.1, 0, x + R * 0.2, 0); ng2.addColorStop(0, 'rgba(255,230,200,0.16)'); ng2.addColorStop(1, 'rgba(40,10,0,0.28)'); ctx.fillStyle = ng2; ctx.beginPath(); ctx.moveTo(x - R * 0.05, y - R * 0.2); ctx.quadraticCurveTo(x + R * 0.14, y + R * 0.05, x + R * 0.18, y + R * 0.24); ctx.quadraticCurveTo(x, y + R * 0.3, x - R * 0.18, y + R * 0.24); ctx.quadraticCurveTo(x - R * 0.12, y + R * 0.05, x - R * 0.05, y - R * 0.2); ctx.fill();
  ctx.fillStyle = 'rgba(30,8,0,0.55)'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse(x + s * R * 0.09, y + R * 0.25, R * 0.045, R * 0.03, s * 0.3, 0, 7); ctx.fill(); }); ctx.restore();
  // eyes
  const ey = y - R * 0.1, ex = R * 0.36, ew = R * 0.17, eh = R * 0.095 * clamp(e.eye, 0.05, 1.3);
  [-1, 1].forEach(s => {
    const cx = x + s * ex; ctx.save();
    ctx.fillStyle = 'rgba(40,10,0,0.18)'; ctx.beginPath(); ctx.ellipse(cx, ey + eh * 0.2, ew * 1.25, eh * 1.9 + 2, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx, ey, ew, eh, 0, 0, 7); ctx.fillStyle = '#efe8dc'; ctx.fill(); ctx.clip();
    const ix = cx + e.lookx * ew * 0.5, iy = ey + e.looky * eh * 0.5; const ig = ctx.createRadialGradient(ix, iy, 1, ix, iy, R * 0.085); ig.addColorStop(0, '#4a2a14'); ig.addColorStop(0.7, '#1c0e06'); ig.addColorStop(1, '#0a0503'); ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(ix, iy, R * 0.082, 0, 7); ctx.fill();
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(ix, iy, R * 0.038, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(ix - R * 0.028, iy - R * 0.03, R * 0.02, 0, 7); ctx.fill();
    const sg = ctx.createLinearGradient(0, ey - eh, 0, ey); sg.addColorStop(0, 'rgba(0,0,0,0.45)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.fillRect(cx - ew, ey - eh, ew * 2, eh);
    ctx.restore();
    ctx.strokeStyle = 'rgba(20,6,2,0.9)'; ctx.lineWidth = R * 0.024; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(cx, ey, ew, eh, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,12,4,0.45)'; ctx.lineWidth = R * 0.014; ctx.beginPath(); ctx.ellipse(cx, ey, ew, eh, 0, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke();
    if (o.age) { ctx.strokeStyle = `rgba(40,15,8,${0.35 * o.age})`; ctx.beginPath(); ctx.ellipse(cx, ey + eh * 1.3, ew * 0.9, eh * 0.8, 0, 0.15, Math.PI - 0.15); ctx.stroke(); }
    // brow
    const bx0 = x + s * R * 0.14, bx1 = x + s * R * 0.62; const inner = y - R * (0.34 + 0.11 * e.brow), outer = y - R * (0.33 - 0.07 * e.brow);
    ctx.strokeStyle = o.browCol || (o.age > 0.5 ? 'rgba(200,200,195,0.9)' : 'rgba(18,10,6,0.92)'); ctx.lineWidth = R * 0.055; ctx.beginPath(); ctx.moveTo(bx0, inner); ctx.quadraticCurveTo((bx0 + bx1) / 2, Math.min(inner, outer) - R * 0.045, bx1, outer); ctx.stroke();
    // tears
    if (e.tear) { const tp = e.tear; ctx.fillStyle = 'rgba(190,225,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx + s * R * 0.02, ey + eh + R * 0.12 + tp * R * 0.15, R * 0.02, R * 0.04, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(190,225,255,0.45)'; ctx.lineWidth = R * 0.016; ctx.beginPath(); ctx.moveTo(cx + s * R * 0.02, ey + eh); ctx.lineTo(cx + s * R * 0.02, ey + eh + R * 0.1 + tp * R * 0.15); ctx.stroke(); ctx.fillStyle = 'rgba(190,225,255,0.5)'; ctx.beginPath(); ctx.ellipse(cx, ey + eh * 0.9, ew * 0.9, eh * 0.35, 0, 0, 7); ctx.fill(); }
  });
  // mouth
  const my = y + R * 0.58, mw = R * 0.3; const m = e.mouth, op = e.open;
  if (o.stache) { ctx.fillStyle = o.stache === 'gray' ? 'rgba(225,225,220,0.8)' : 'rgba(14,10,8,0.95)'; ctx.beginPath(); ctx.moveTo(x, my - R * 0.17); ctx.bezierCurveTo(x + R * 0.2, my - R * 0.24, x + R * 0.42, my - R * 0.12, x + R * 0.38, my - R * 0.02); ctx.bezierCurveTo(x + R * 0.25, my - R * 0.08, x + R * 0.1, my - R * 0.08, x, my - R * 0.08); ctx.bezierCurveTo(x - R * 0.1, my - R * 0.08, x - R * 0.25, my - R * 0.08, x - R * 0.38, my - R * 0.02); ctx.bezierCurveTo(x - R * 0.42, my - R * 0.12, x - R * 0.2, my - R * 0.24, x, my - R * 0.17); ctx.fill(); }
  ctx.save();
  if (op > 0.05) {
    const oh = R * (0.06 + 0.26 * op), up = R * 0.04 * m; ctx.beginPath(); ctx.moveTo(x - mw, my - up); ctx.quadraticCurveTo(x, my - up * 2 - R * 0.02, x + mw, my - up); ctx.quadraticCurveTo(x + mw * 0.9, my + oh * 1.1, x, my + oh * 1.15); ctx.quadraticCurveTo(x - mw * 0.9, my + oh * 1.1, x - mw, my - up); ctx.closePath(); ctx.fillStyle = '#2a0a0a'; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#f2eee6'; ctx.fillRect(x - mw, my - up, mw * 2, oh * 0.38); const tg = ctx.createLinearGradient(0, my, 0, my + oh); tg.addColorStop(0, 'rgba(0,0,0,0)'); tg.addColorStop(1, 'rgba(150,40,50,0.9)'); ctx.fillStyle = tg; ctx.fillRect(x - mw, my + oh * 0.4, mw * 2, oh); ctx.restore(); ctx.save();
    ctx.strokeStyle = 'rgba(70,15,15,0.9)'; ctx.lineWidth = R * 0.022; ctx.beginPath(); ctx.moveTo(x - mw, my - up); ctx.quadraticCurveTo(x, my - up * 2 - R * 0.02, x + mw, my - up); ctx.stroke();
  } else {
    const cy2 = my - m * R * 0.1, mid = my + m * R * 0.07 + R * 0.01; ctx.strokeStyle = 'rgba(80,25,20,0.95)'; ctx.lineWidth = R * 0.034; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - mw, cy2 + (m < 0 ? R * 0.04 : 0)); ctx.quadraticCurveTo(x, mid + (m < 0 ? -R * 0.07 * -m : R * 0.02), x + mw, cy2 + (m < 0 ? R * 0.04 : 0)); ctx.stroke();
    ctx.strokeStyle = 'rgba(190,100,80,0.35)'; ctx.lineWidth = R * 0.03; ctx.beginPath(); ctx.moveTo(x - mw * 0.7, mid + R * 0.045); ctx.quadraticCurveTo(x, mid + R * 0.085 + m * R * 0.02, x + mw * 0.7, mid + R * 0.045); ctx.stroke();
  }
  ctx.restore();
  // hair / cap
  const hairs = o.hair;
  if (hairs === 'cap') { // white knitted tupi
    const cg2 = ctx.createRadialGradient(x - R * 0.2, y - R * 0.95, R * 0.1, x, y - R * 0.6, R * 1.0); cg2.addColorStop(0, '#fbf8ee'); cg2.addColorStop(0.7, '#d8d2c0'); cg2.addColorStop(1, '#a9a290'); ctx.fillStyle = cg2; ctx.beginPath(); ctx.moveTo(x - R * 0.9, y - R * 0.36); ctx.bezierCurveTo(x - R * 0.95, y - R * 1.15, x + R * 0.95, y - R * 1.15, x + R * 0.9, y - R * 0.36); ctx.bezierCurveTo(x + R * 0.5, y - R * 0.5, x - R * 0.5, y - R * 0.5, x - R * 0.9, y - R * 0.36); ctx.fill();
    ctx.strokeStyle = 'rgba(120,112,95,0.45)'; ctx.lineWidth = R * 0.012; for (let i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(x + i * R * 0.1, y - R * 0.45); ctx.lineTo(x + i * R * 0.07, y - R * 1.0); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(100,92,76,0.6)'; ctx.lineWidth = R * 0.03; ctx.beginPath(); ctx.moveTo(x - R * 0.9, y - R * 0.36); ctx.bezierCurveTo(x - R * 0.5, y - R * 0.5, x + R * 0.5, y - R * 0.5, x + R * 0.9, y - R * 0.36); ctx.stroke();
  } else if (hairs === 'black' || hairs === 'parted') {
    const hg2 = ctx.createLinearGradient(x - R, y - R, x + R, y - R * 0.3); hg2.addColorStop(0, '#090605'); hg2.addColorStop(0.5, '#1f1613'); hg2.addColorStop(1, '#0a0706'); ctx.fillStyle = hg2; ctx.beginPath(); ctx.moveTo(x - R * 0.9, y - R * 0.12); ctx.bezierCurveTo(x - R * 1.0, y - R * 1.2, x + R * 1.0, y - R * 1.2, x + R * 0.9, y - R * 0.12); ctx.bezierCurveTo(x + R * 0.82, y - R * 0.5, x + R * 0.5, y - R * 0.7, x + R * 0.2, y - R * 0.74); ctx.bezierCurveTo(x - R * 0.2, y - R * 0.72, x - R * 0.6, y - R * 0.6, x - R * 0.9, y - R * 0.12); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = R * 0.02; ctx.beginPath(); ctx.moveTo(x - R * 0.1, y - R * 1.0); ctx.quadraticCurveTo(x + R * 0.2, y - R * 0.9, x + R * 0.5, y - R * 0.75); ctx.stroke();
  } else if (hairs === 'cap2') { // dark skull cap (checked)
    const g3 = ctx.createRadialGradient(x - R * 0.2, y - R * 0.9, R * 0.1, x, y - R * 0.6, R); g3.addColorStop(0, '#5f7f58'); g3.addColorStop(1, '#27402a'); ctx.fillStyle = g3; ctx.beginPath(); ctx.moveTo(x - R * 0.88, y - R * 0.3); ctx.bezierCurveTo(x - R * 0.95, y - R * 1.15, x + R * 0.95, y - R * 1.15, x + R * 0.88, y - R * 0.3); ctx.bezierCurveTo(x + R * 0.5, y - R * 0.45, x - R * 0.5, y - R * 0.45, x - R * 0.88, y - R * 0.3); ctx.fill();
  }
  if (hairs === 'veil') { const vc = o.veilCol || ['#2f7d5a', '#14442f']; const vg = ctx.createLinearGradient(x - R, y - R, x + R, y + R * 1.5); vg.addColorStop(0, vc[0]); vg.addColorStop(1, vc[1]); ctx.fillStyle = vg; ctx.beginPath(); ctx.moveTo(x - R * 1.12, y + R * 1.5); ctx.bezierCurveTo(x - R * 1.25, y - R * 0.2, x - R * 1.0, y - R * 1.28, x, y - R * 1.28); ctx.bezierCurveTo(x + R * 1.0, y - R * 1.28, x + R * 1.25, y - R * 0.2, x + R * 1.12, y + R * 1.5); ctx.lineTo(x + R * 0.86, y + R * 1.3); ctx.bezierCurveTo(x + R * 0.95, y + R * 0.3, x + R * 0.82, y - R * 0.62, x, y - R * 0.74); ctx.bezierCurveTo(x - R * 0.82, y - R * 0.62, x - R * 0.95, y + R * 0.3, x - R * 0.86, y + R * 1.3); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,235,170,0.55)'; ctx.lineWidth = R * 0.03; ctx.beginPath(); ctx.moveTo(x - R * 0.86, y + R * 1.3); ctx.bezierCurveTo(x - R * 0.95, y + R * 0.3, x - R * 0.82, y - R * 0.62, x, y - R * 0.74); ctx.bezierCurveTo(x + R * 0.82, y - R * 0.62, x + R * 0.95, y + R * 0.3, x + R * 0.86, y + R * 1.3); ctx.stroke(); }
  // lighting overlay (clip to head)
  ctx.save(); headPath(ctx, x, y, R); ctx.clip();
  if (o.light) { const L = o.light; const lg = ctx.createRadialGradient(x + L.x * R, y + L.y * R, R * 0.05, x + L.x * R, y + L.y * R, R * 1.6); lg.addColorStop(0, `rgba(${L.col},${L.a})`); lg.addColorStop(1, `rgba(${L.col},0)`); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lg; ctx.fillRect(x - 2 * R, y - 2 * R, 4 * R, 4 * R); ctx.globalCompositeOperation = 'source-over'; }
  if (o.under) { const U = o.under; const ug = ctx.createLinearGradient(0, y + R, 0, y - R * 0.3); ug.addColorStop(0, `rgba(${U.col},${U.a})`); ug.addColorStop(1, `rgba(${U.col},0)`); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = ug; ctx.fillRect(x - 2 * R, y - 2 * R, 4 * R, 4 * R); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore();
  if (o.rim) { ctx.save(); headPath(ctx, x, y, R); ctx.clip(); ctx.strokeStyle = `rgba(${o.rim.col},${o.rim.a})`; ctx.lineWidth = R * 0.07; ctx.filter = `blur(${R * 0.02}px)`; ctx.translate(o.rim.dx * R * 0.06, 0); headPath(ctx, x, y, R); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// shoulders/torso: o {x (neck center), y (neck base y), s (width unit = head R), kind, col:[hi,lo], gamcha:true, cut (bottom y)}
function drawTorso(ctx, o) {
  const { x, y, R } = o; const w = R * 2.05; const bottom = o.bottom || H + 100; ctx.save();
  const g = ctx.createLinearGradient(x - w, y, x + w, y + R * 3); g.addColorStop(0, o.col[0]); g.addColorStop(1, o.col[1]);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - R * 0.5, y - R * 0.05); ctx.bezierCurveTo(x - R * 1.4, y + R * 0.1, x - w * 1.02, y + R * 0.35, x - w * 1.08, y + R * 1.2); ctx.lineTo(x - w * 1.12, bottom); ctx.lineTo(x + w * 1.12, bottom); ctx.lineTo(x + w * 1.08, y + R * 1.2); ctx.bezierCurveTo(x + w * 1.02, y + R * 0.35, x + R * 1.4, y + R * 0.1, x + R * 0.5, y - R * 0.05); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip(); const sh = ctx.createLinearGradient(x - w, 0, x + w, 0); sh.addColorStop(0, 'rgba(0,0,0,0.32)'); sh.addColorStop(0.35, 'rgba(0,0,0,0)'); sh.addColorStop(0.65, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.4)'); ctx.fillStyle = sh; ctx.fillRect(x - w * 1.2, y - R, w * 2.4, bottom);
  const R2 = rngQ(o.seed || 3); ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = R * 0.03; for (let i = 0; i < 5; i++) { const fx = x + (R2() - 0.5) * w * 1.6, fy = y + R * (0.8 + R2() * 1.6); ctx.beginPath(); ctx.moveTo(fx, fy); ctx.quadraticCurveTo(fx + (R2() - 0.5) * R, fy + R * 0.5, fx + (R2() - 0.5) * R * 1.4, fy + R * 1.2); ctx.stroke(); }
  if (o.worn) { ctx.fillStyle = 'rgba(70,60,40,0.16)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(x + (R2() - 0.5) * w * 1.6, y + R * (0.6 + R2() * 2), R * (0.1 + R2() * 0.25), R * (0.06 + R2() * 0.14), 0, 0, 7); ctx.fill(); } }
  ctx.restore();
  // collar / neckline
  if (o.kind === 'shirt') { ctx.fillStyle = hex(o.col[0], '#ffffff', 0.18); [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(x, y + R * 0.15); ctx.lineTo(x + s * R * 0.5, y - R * 0.02); ctx.lineTo(x + s * R * 0.62, y + R * 0.42); ctx.closePath(); ctx.fill(); }); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = R * 0.02; ctx.beginPath(); ctx.moveTo(x, y + R * 0.15); ctx.lineTo(x, bottom); ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(240,240,235,0.8)'; ctx.beginPath(); ctx.arc(x + R * 0.04, y + R * (0.6 + i * 0.55), R * 0.045, 0, 7); ctx.fill(); } }
  else if (o.kind === 'panjabi') { ctx.fillStyle = hex(o.col[0], '#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(x, y + R * 0.05, R * 0.6, R * 0.3, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = R * 0.025; ctx.beginPath(); ctx.moveTo(x, y + R * 0.3); ctx.lineTo(x, y + R * 1.5); ctx.stroke(); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#d9c27a'; ctx.beginPath(); ctx.arc(x, y + R * (0.55 + i * 0.4), R * 0.04, 0, 7); ctx.fill(); } }
  else { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x, y + R * 0.02, R * 0.55, R * 0.3, 0, 0, Math.PI); ctx.fill(); }
  if (o.gamcha) { // checkered towel over shoulder
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - R * 0.35, y + R * 0.0); ctx.lineTo(x - w * 0.95, y + R * 0.38); ctx.lineTo(x - w * 0.82, y + R * 1.6); ctx.lineTo(x - R * 0.05, y + R * 0.9); ctx.closePath(); ctx.clip(); ctx.fillStyle = '#c23a3a'; ctx.fillRect(x - w, y - R * 0.2, w, R * 2); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = R * 0.07; for (let i = -6; i < 12; i++) { ctx.beginPath(); ctx.moveTo(x - w + i * R * 0.22, y - R * 0.2); ctx.lineTo(x - w + i * R * 0.22, y + R * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - w, y + i * R * 0.22); ctx.lineTo(x, y + i * R * 0.22 + R * 0.4); ctx.stroke(); } const gg = ctx.createLinearGradient(x - w, 0, x, 0); gg.addColorStop(0, 'rgba(0,0,0,0.35)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.fillRect(x - w, y - R, w, R * 4); ctx.restore(); }
  ctx.restore();
}
// stylized hand (right hand, fingers pointing up) - size s
function drawHand(ctx, x, y, s, rot, skin, grip = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const g = ctx.createLinearGradient(-40, -60, 40, 60); g.addColorStop(0, skin[0]); g.addColorStop(1, skin[2]); ctx.fillStyle = g; ctx.strokeStyle = 'rgba(30,10,0,0.35)'; ctx.lineWidth = 2;
  // palm
  ctx.beginPath(); ctx.roundRect(-38, -12, 76, 70, 22); ctx.fill(); ctx.stroke();
  // fingers
  const fl = [44, 54, 50, 40]; for (let i = 0; i < 4; i++) { const fx = -29 + i * 19.5, len = fl[i] * (1 - grip * 0.45); ctx.beginPath(); ctx.roundRect(fx - 9, -12 - len, 18, len + 18, 9); ctx.fillStyle = g; ctx.fill(); ctx.stroke(); }
  // thumb
  ctx.beginPath(); ctx.save(); ctx.translate(-38, 22); ctx.rotate(-0.9 + grip * 0.5); ctx.roundRect(-9, -42, 18, 52, 9); ctx.fillStyle = g; ctx.fill(); ctx.stroke(); ctx.restore();
  ctx.restore();
}
function glowRect(ctx, x, y, w, h, col, blur) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.restore(); }
function bloom(ctx, x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
// camera: wrap fn drawing at focus (fx,fy) with scale k
function camera(ctx, fx, fy, k, dx, dy, fn) { ctx.save(); ctx.translate(W / 2 + dx, H / 2 + dy); ctx.scale(k, k); ctx.translate(-fx, -fy); fn(); ctx.restore(); }
