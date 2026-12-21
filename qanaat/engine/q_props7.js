// Props for Type 7 (ফুচকা money-math). Needs q_core.js, q_props.js, q_scenes.js loaded first.
const EMP = { skin: SKIN.m2, age: 0.05, hair: 'black', torso: { kind: 'tshirt', col: ['#c0482f', '#6e2616'] } };
const OWN = { skin: SKIN.m1, age: 0.3, hair: 'black', beard: 'stubble', torso: { kind: 'panjabi', col: ['#cfe3f2', '#7ea3c2'] } };
const GREEN = '#2fd27a';
function bd(n) { return Number(n).toLocaleString('en-IN').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]); }
function bgStreet() { return layer('street7', W, H, (c) => { skyGrad(c, W, H, [[0, '#0b1230'], [0.4, '#3a2a55'], [0.62, '#c0663f'], [0.8, '#4a2c2a'], [1, '#150d10']]); buildings(c, W, 1060, 33, '#1b1530', 320, 760, 'rgba(255,214,130,0.9)', 0.3, 110, 230); buildings(c, W, 1120, 12, '#2a1c2e', 200, 460, 'rgba(255,200,120,0.8)', 0.25, 90, 190); bokeh(c, W, H, 14, ['255,200,110', '255,150,90', '255,235,170', '120,200,255'], 44, 0.3, 0.66, 18, 70, 0.5); c.fillStyle = '#18100f'; c.fillRect(0, 1180, W, 740); const g = c.createLinearGradient(0, 1180, 0, H); g.addColorStop(0, 'rgba(255,170,90,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 1180, W, 740); }); }
function bgBlurStall() { return layer('blurstall', W, H, (c) => { skyGrad(c, W, H, [[0, '#120c1c'], [0.5, '#3a2438'], [1, '#150c0e']]); bokeh(c, W, H, 21, ['255,200,110', '255,160,90', '255,235,170'], 50, 0.1, 0.8, 30, 110, 0.45); bloom(c, 540, 700, 800, '255,190,100', 0.25); }); }
// ---- fuchka cart: (x,y) ground center, s scale. ~560 wide, ~560 tall ----
function fuchkaCart(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sg = ctx.createRadialGradient(0, 6, 10, 0, 6, 330); sg.addColorStop(0, 'rgba(0,0,0,0.55)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(0, 8, 330, 30, 0, 0, 7); ctx.fill();
  wheel(ctx, -190, -70, 70, 0.3); wheel(ctx, 190, -70, 70, 0.3);
  // wooden body
  const wg = ctx.createLinearGradient(0, -330, 0, -110); wg.addColorStop(0, '#a56a3a'); wg.addColorStop(1, '#5a3418'); ctx.fillStyle = wg; ctx.beginPath(); ctx.roundRect(-270, -330, 540, 230, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-270, -330 + i * 46); ctx.lineTo(270, -330 + i * 46); ctx.stroke(); }
  ctx.fillStyle = '#1f8a5a'; ctx.fillRect(-270, -268, 540, 34); ctx.fillStyle = '#f1c445'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(-240 + i * 44, -251, 9, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#c23a2e'; ctx.fillRect(-270, -334, 540, 12); // counter edge
  // glass case
  ctx.fillStyle = 'rgba(190,225,240,0.14)'; ctx.beginPath(); ctx.roundRect(-250, -520, 330, 190, 8); ctx.fill(); ctx.strokeStyle = '#2a2a2f'; ctx.lineWidth = 8; ctx.stroke();
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) { const px = -215 + i * 52 + r * 26, py = -362 - r * 44; ctx.fillStyle = sphere(ctx, px, py, 24, '#f6d27a', '#b9772a'); ctx.beginPath(); ctx.arc(px, py, 24, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.moveTo(-250, -520); ctx.lineTo(-170, -520); ctx.lineTo(-250, -420); ctx.fill();
  // tamarind water pot (matka)
  const pg = ctx.createLinearGradient(110, -480, 250, -330); pg.addColorStop(0, '#b0552d'); pg.addColorStop(1, '#5e2810'); ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(130, -482); ctx.quadraticCurveTo(95, -420, 140, -334); ctx.lineTo(230, -334); ctx.quadraticCurveTo(275, -420, 240, -482); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#7a3a1c'; ctx.beginPath(); ctx.ellipse(185, -482, 56, 14, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3a1a0c'; ctx.beginPath(); ctx.ellipse(185, -482, 46, 9, 0, 0, 7); ctx.fill();
  // sign + bulbs
  ctx.strokeStyle = '#1b1b1f'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-250, -520); ctx.lineTo(-250, -640); ctx.moveTo(250, -482); ctx.lineTo(250, -640); ctx.stroke();
  ctx.fillStyle = '#b3261e'; ctx.beginPath(); ctx.roundRect(-250, -690, 500, 100, 14); ctx.fill(); ctx.strokeStyle = '#f1c445'; ctx.lineWidth = 6; ctx.stroke(); bnText(ctx, 'ফুচকা', 0, -638, 80, '#ffe9a8', null, 0);
  for (let i = 0; i < 9; i++) { const bx = -240 + i * 60, by = -700 + Math.sin(i * 0.9) * 8 + 18; const fl = 0.8 + Math.sin(t * 5 + i) * 0.1; ctx.fillStyle = '#fff2b8'; bloom(ctx, bx, by, 38, '255,220,130', 0.7 * fl); ctx.beginPath(); ctx.arc(bx, by, 7, 0, 7); ctx.fill(); }
  if (o.price) { ctx.fillStyle = '#f8f0dc'; ctx.beginPath(); ctx.roundRect(-250, -318, 140, 56, 8); ctx.fill(); bnText(ctx, '৪০ টাকা', -180, -290, 32, '#7a1f16', null, 0); }
  ctx.restore();
}
function plate(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); bloom(ctx, 0, 0, 380, '255,200,110', 0.3);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.ellipse(10, 70, 250, 50, 0, 0, 7); ctx.fill();
  const g = ctx.createLinearGradient(0, -40, 0, 80); g.addColorStop(0, '#fbfbfb'); g.addColorStop(1, '#bfc3c8'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 30, 250, 78, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#8c9096'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, 28, 200, 56, 0, 0, 7); ctx.stroke();
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3, px = Math.cos(a) * 110, py = 20 + Math.sin(a) * 28 - 14 * (i % 2); ctx.fillStyle = sphere(ctx, px, py, 42, '#f8d87c', '#b4701f'); ctx.beginPath(); ctx.arc(px, py, 42, 0, 7); ctx.fill(); ctx.fillStyle = '#4a2a10'; ctx.beginPath(); ctx.ellipse(px + 4, py - 30, 15, 6, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#9aa0a8'; ctx.beginPath(); ctx.ellipse(210, 10, 62, 20, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#6a3014'; ctx.beginPath(); ctx.ellipse(210, 6, 52, 13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4fae56'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(-210 + i * 24, 40 + i * 6, 6, 22, 0.8 + i * 0.4, 0, 7); ctx.fill(); }
  ctx.restore();
}
// ---- icons (centered at x,y, size ~120) ----
function icoPotato(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy, r] of [[-30, 10, 1], [34, -6, 0.85]]) { ctx.fillStyle = sphere(ctx, dx, dy, 48 * r, '#e0b977', '#8e6228'); ctx.beginPath(); ctx.ellipse(dx, dy, 56 * r, 42 * r, 0.3, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(80,50,20,0.5)'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(dx - 16 * r + i * 12 * r, dy + (i % 2) * 12 * r - 8, 3, 0, 7); ctx.fill(); } } ctx.restore(); }
function icoChick(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const R = rngQ(4); for (let i = 0; i < 16; i++) { const px = (R() - 0.5) * 120, py = (R() - 0.5) * 70; ctx.fillStyle = sphere(ctx, px, py, 16, '#f3cf72', '#a67a28'); ctx.beginPath(); ctx.arc(px, py, 16, 0, 7); ctx.fill(); } ctx.restore(); }
function icoTamarind(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(-0.6 + i * 0.6); ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.roundRect(-14, -58, 28, 116, 14); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let k = 0; k < 4; k++) ctx.fillRect(-14, -40 + k * 26, 28, 3); ctx.restore(); } ctx.restore(); }
function icoFlame(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); bloom(ctx, 0, 0, 120, '255,150,60', 0.4); const f = 1 + Math.sin(t * 9) * 0.06; ctx.fillStyle = '#ff7b24'; ctx.beginPath(); ctx.moveTo(0, -70 * f); ctx.quadraticCurveTo(52, -10, 30, 40); ctx.quadraticCurveTo(0, 62, -30, 40); ctx.quadraticCurveTo(-50, -10, 0, -70 * f); ctx.fill(); ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(26, 10, 14, 36); ctx.quadraticCurveTo(0, 48, -14, 36); ctx.quadraticCurveTo(-24, 10, 0, -30); ctx.fill(); ctx.restore(); }
// ---- ledger board ----
// rows: {l: label, v: value string, k: 'row'|'minus'|'total'|'plus'|'sub', at: reveal time}
function ledger(ctx, x, y, w, title, rows, t) {
  const rh = 128, hh = 110; const shown = rows.filter(r => t >= r.at); const h = hh + rows.length * rh + 30;
  ctx.save(); ctx.translate(x, y); const k = pop(clamp((t - (rows[0].at - 0.3)) / 0.35)); if (k <= 0) { ctx.restore(); return; } ctx.scale(k, k);
  ctx.fillStyle = 'rgba(8,12,22,0.86)'; ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, h, 34); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0f5a3a'; ctx.beginPath(); ctx.roundRect(-w / 2 + 10, 10, w - 20, hh - 20, 24); ctx.fill(); bnText(ctx, title, 0, hh / 2, 58, '#f6dc8a', null, 0);
  rows.forEach((r, i) => { const a = clamp((t - r.at) / 0.28); if (a <= 0) return; const ry = hh + 10 + i * rh; ctx.save(); ctx.globalAlpha = a; ctx.translate((1 - ez(a)) * 60, 0);
    if (r.k === 'total') { ctx.fillStyle = 'rgba(47,210,122,0.16)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 16, ry + 6, w - 32, rh - 12, 22); ctx.fill(); ctx.strokeStyle = GREEN; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.textBaseline = 'middle'; ctx.font = `800 ${r.k === 'total' ? 54 : 48}px "Noto Sans Bengali"`; ctx.textAlign = 'left'; ctx.fillStyle = r.k === 'total' ? '#fff' : '#e8ecf4'; ctx.fillText(r.l, -w / 2 + 44, ry + rh / 2 - 2);
    ctx.textAlign = 'right'; const vs = r.k === 'total' ? 1 + 0.06 * Math.max(0, 1 - (t - r.at) * 2.5) * Math.sin((t - r.at) * 18) : 1; ctx.save(); ctx.translate(w / 2 - 44, ry + rh / 2 - 2); ctx.scale(vs, vs); ctx.font = `900 ${r.k === 'total' ? 66 : 56}px "Noto Sans Bengali"`; ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.strokeText(r.v, 0, 0); ctx.fillStyle = r.k === 'minus' ? '#ff7a6b' : (r.k === 'total' ? GREEN : YEL); ctx.fillText(r.v, 0, 0); ctx.restore();
    ctx.restore(); });
  ctx.restore();
}
function bigNum(ctx, str, x, y, size, t0, t, col = YEL, lbl, lblSize = 54) { const k = pop(clamp((t - t0) / 0.35)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); if (lbl) bnText(ctx, lbl, 0, -size * 0.85, lblSize, '#fff', '#000', 14); bnText(ctx, str, 0, 0, size, col, '#000', 20); ctx.restore(); }
