// Props + backgrounds for Qanaat story sample (Cinematic 3D, code-drawn)
const SKIN = {
  rahim: ['#c1915f', '#8f5d3a', '#4c2d1a'],
  pass: ['#cf9d72', '#a2704a', '#5a3722'],
  m1: ['#bf8a5c', '#8a5a39', '#4a2b19'],
  m2: ['#c99870', '#9a6842', '#573522'],
  wife: ['#c8956b', '#9a6a45', '#563521'],
};
function blink(t, off = 0) { const b = (t + off) % 3.4; return b < 0.13 ? 1 - Math.sin(b / 0.13 * Math.PI) * 0.94 : 1; }
function kf(t, keys) { // keys: [[t,v],...] smooth interpolate
  if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [a, va] = keys[i], [b, vb] = keys[i + 1]; if (t <= b) return lerp(va, vb, ez((t - a) / (b - a))); } return keys[keys.length - 1][1];
}
function person(ctx, p, o) { // p preset, o overrides
  const q = Object.assign({}, p, o); drawTorso(ctx, { x: q.x, y: q.y + q.R * 1.18, R: q.R, kind: q.torso.kind, col: q.torso.col, gamcha: q.torso.gamcha, worn: q.worn, seed: q.seed || 3, bottom: q.bottom }); drawHead(ctx, q);
}
const RAHIM = { skin: SKIN.rahim, age: 1, beard: 'gray', hair: 'cap', worn: true, torso: { kind: 'shirt', col: ['#a5a9ad', '#62676e'], gamcha: true } };
const RAHIM2 = { skin: SKIN.rahim, age: 0.8, beard: 'gray', hair: 'cap', worn: false, torso: { kind: 'panjabi', col: ['#f4f1e8', '#b9b5a6'], gamcha: false } };
const PASS = { skin: SKIN.pass, age: 0.15, stache: 'black', hair: 'parted', torso: { kind: 'shirt', col: ['#a9c3df', '#5f7fa3'] } };
const MAN1 = { skin: SKIN.m1, age: 0.3, beard: 'black', hair: 'black', torso: { kind: 'shirt', col: ['#8c6a43', '#503a24'] } };
const MAN2 = { skin: SKIN.m2, age: 0.1, stache: 'black', hair: 'black', torso: { kind: 'tshirt', col: ['#4a8068', '#27483c'] } };
const WIFE = { skin: SKIN.wife, age: 0.6, hair: 'veil', veilCol: ['#3b8a64', '#173f2c'], torso: { kind: 'tshirt', col: ['#3b8a64', '#173f2c'] } };

// ---------- cash + bag ----------
function cashBundle(ctx, x, y, w, h, rot, hue) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, hue[0]); g.addColorStop(1, hue[1]); ctx.fillStyle = g; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-w / 2 + 6, -h / 2 + i * h / 4); ctx.lineTo(w / 2 - 6, -h / 2 + i * h / 4); ctx.stroke(); }
  ctx.fillStyle = '#efe7cf'; ctx.fillRect(-w * 0.06, -h / 2 - 1, w * 0.12, h + 2); ctx.restore();
}
function bag(ctx, x, y, w, t, glow = 1, open = 1) { // x,y = center bottom of opening
  ctx.save(); const h = w * 0.78;
  if (glow) bloom(ctx, x, y - h * 0.25, w * 1.1, '255,200,90', 0.55 * glow);
  // body
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#0d0d0f'); g.addColorStop(0.45, '#2a2b30'); g.addColorStop(1, '#09090b'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.5, y); ctx.lineTo(x - w * 0.58, y + h); ctx.quadraticCurveTo(x, y + h * 1.12, x + w * 0.58, y + h); ctx.lineTo(x + w * 0.5, y); ctx.closePath(); ctx.fill();
  // cash
  const hues = [['#9fb48a', '#6f8662'], ['#c7a77a', '#8f7248'], ['#8da3b8', '#5b7289']];
  if (open) { for (let i = 0; i < 7; i++) { const bx = x - w * 0.36 + i * w * 0.12, by = y - 20 - (i % 3) * 18 + Math.sin(t * 6 + i) * 1.2, rot = (i - 3) * 0.1; cashBundle(ctx, bx, by, w * 0.2, w * 0.3, rot, hues[i % 3]); } }
  // front lip
  ctx.fillStyle = '#16171b'; ctx.beginPath(); ctx.moveTo(x - w * 0.52, y + 10); ctx.quadraticCurveTo(x, y + 52, x + w * 0.52, y + 10); ctx.lineTo(x + w * 0.5, y + 70); ctx.quadraticCurveTo(x, y + 110, x - w * 0.5, y + 70); ctx.closePath(); ctx.fill();
  const sg = ctx.createLinearGradient(x - w * 0.5, y, x + w * 0.5, y + 80); sg.addColorStop(0, 'rgba(255,255,255,0.0)'); sg.addColorStop(0.3, 'rgba(255,255,255,0.14)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sg; ctx.fillRect(x - w * 0.5, y, w, 100);
  ctx.restore();
}
function closedBag(ctx, x, y, w, rain = 0) {
  ctx.save(); const h = w * 0.62; const g = ctx.createLinearGradient(x - w / 2, y, x + w / 2, y + h); g.addColorStop(0, '#2d2f36'); g.addColorStop(0.5, '#0f1013'); g.addColorStop(1, '#050507'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 28); ctx.fill();
  ctx.strokeStyle = '#3a3c44'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y + 4, w * 0.2, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x - w / 2 + 6, y + 6, w - 12, h - 12, 22); ctx.stroke();
  const sh = ctx.createLinearGradient(x - w / 2, y, x + w / 2, y); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(0.2, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.35, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 28); ctx.fill();
  ctx.fillStyle = '#c9b25a'; ctx.fillRect(x - 18, y + h * 0.28, 36, 22); ctx.restore();
}
// ---------- rickshaw (side view, faces right) ----------
function wheel(ctx, x, y, r, rot) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#0c0c0e'; ctx.lineWidth = r * 0.16; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); ctx.strokeStyle = '#8c8f96'; ctx.lineWidth = r * 0.035; ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, 7); ctx.stroke();
  ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(200,205,215,0.75)'; for (let i = 0; i < 24; i++) { const a = rot + i * Math.PI / 12; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.1, Math.sin(a) * r * 0.1); ctx.lineTo(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86); ctx.stroke(); }
  ctx.fillStyle = '#b9bcc4'; ctx.beginPath(); ctx.arc(0, 0, r * 0.1, 0, 7); ctx.fill(); ctx.restore();
}
function rickshaw(ctx, x, y, s, rot, o = {}) { // (x,y)=ground contact center; unit ~ wheel r=95
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const r = 95;
  // shadow
  const sg = ctx.createRadialGradient(0, 4, 10, 0, 4, 280); sg.addColorStop(0, 'rgba(0,0,0,0.5)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(40, 6, 280, 26, 0, 0, 7); ctx.fill();
  wheel(ctx, -130, -r, r, rot); wheel(ctx, 200, -r, r, rot);
  // frame
  ctx.strokeStyle = '#1b1c20'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-130, -r); ctx.lineTo(-90, -150); ctx.lineTo(60, -150); ctx.lineTo(200, -r); ctx.moveTo(60, -150); ctx.lineTo(50, -r + 10); ctx.moveTo(190, -r - 4); ctx.lineTo(176, -250); ctx.lineTo(210, -262); ctx.stroke();
  // passenger seat box
  const bx = -165, by = -195, bw = 215, bh = 70; const cg = ctx.createLinearGradient(0, by, 0, by + bh); cg.addColorStop(0, '#d5352e'); cg.addColorStop(1, '#7c1713'); ctx.fillStyle = cg; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill();
  ctx.fillStyle = '#f4c542'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(bx + 24 + i * 42, by + 36, 11, 0, 7); ctx.fill(); ctx.fillStyle = i % 2 ? '#f4c542' : '#58b6d1'; }
  ctx.strokeStyle = '#f4c542'; ctx.lineWidth = 4; ctx.strokeRect(bx + 6, by + 6, bw - 12, bh - 12);
  // folded hood (painted)
  const hg = ctx.createLinearGradient(bx, by - 150, bx + 200, by); hg.addColorStop(0, '#2f9e6b'); hg.addColorStop(1, '#176144'); ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(bx + 4, by); ctx.quadraticCurveTo(bx - 20, by - 150, bx + 120, by - 160); ctx.quadraticCurveTo(bx + 160, by - 110, bx + 150, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#f4c542'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(bx + 4 + i * 30, by - 2); ctx.quadraticCurveTo(bx + 14 + i * 28, by - 90 - i * 6, bx + 120 + i * 6, by - 156 + i * 10); ctx.stroke(); }
  ctx.fillStyle = '#e8506b'; ctx.beginPath(); ctx.arc(bx + 40, by - 60, 16, 0, 7); ctx.fill(); ctx.fillStyle = '#f9d65c'; ctx.beginPath(); ctx.arc(bx + 40, by - 60, 7, 0, 7); ctx.fill();
  // tassels
  ctx.strokeStyle = '#f4c542'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const tx = bx + 8 + i * 18; ctx.beginPath(); ctx.moveTo(tx, by - 4); ctx.lineTo(tx + Math.sin(rot * 2 + i) * 2, by + 14); ctx.stroke(); }
  // seat cushion
  ctx.fillStyle = '#2a1a14'; ctx.beginPath(); ctx.roundRect(-150, -208, 190, 18, 8); ctx.fill();
  // saddle + handlebar + pedals
  ctx.fillStyle = '#16171a'; ctx.beginPath(); ctx.ellipse(70, -258, 34, 10, -0.1, 0, 7); ctx.fill(); ctx.strokeStyle = '#b9bcc4'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(210, -262); ctx.lineTo(236, -270); ctx.stroke();
  const pa = rot * 1.2; ctx.strokeStyle = '#26272c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(60, -120); ctx.lineTo(60 + Math.cos(pa) * 38, -120 + Math.sin(pa) * 38); ctx.stroke(); ctx.fillStyle = '#111'; ctx.fillRect(60 + Math.cos(pa) * 38 - 14, -120 + Math.sin(pa) * 38 - 5, 28, 10);
  if (o.glow) { bloom(ctx, 236, -270, 120, '255,230,170', 0.5); }
  ctx.restore();
}
// ---------- car (dark sedan, side view facing left; x,y ground center) ----------
function car(ctx, x, y, s, rot, doorOpen = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sg = ctx.createRadialGradient(0, 4, 10, 0, 4, 420); sg.addColorStop(0, 'rgba(0,0,0,0.6)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(0, 6, 420, 34, 0, 0, 7); ctx.fill();
  const bg = ctx.createLinearGradient(0, -230, 0, -30); bg.addColorStop(0, '#3c4250'); bg.addColorStop(0.45, '#161a22'); bg.addColorStop(1, '#07080b'); ctx.fillStyle = bg;
  ctx.beginPath(); ctx.moveTo(-390, -70); ctx.lineTo(-395, -120); ctx.quadraticCurveTo(-380, -150, -300, -158); ctx.lineTo(-210, -215); ctx.quadraticCurveTo(-150, -240, -40, -240); ctx.quadraticCurveTo(90, -238, 170, -190); ctx.lineTo(300, -150); ctx.quadraticCurveTo(385, -140, 395, -100); ctx.lineTo(392, -60); ctx.lineTo(-390, -60); ctx.closePath(); ctx.fill();
  // windows
  const wg = ctx.createLinearGradient(-200, -230, 160, -160); wg.addColorStop(0, '#86a2c4'); wg.addColorStop(0.5, '#2a3748'); wg.addColorStop(1, '#0d1118'); ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(-195, -165); ctx.lineTo(-150, -218); ctx.quadraticCurveTo(-90, -230, -30, -230); ctx.lineTo(-30, -165); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, -165); ctx.lineTo(-14, -230); ctx.quadraticCurveTo(70, -228, 135, -190); ctx.lineTo(160, -165); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-392, -122); ctx.quadraticCurveTo(0, -150, 390, -112); ctx.stroke();
  // door line
  ctx.strokeStyle = 'rgba(0,0,0,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-20, -165); ctx.lineTo(-24, -62); ctx.moveTo(-210, -160); ctx.lineTo(-214, -62); ctx.stroke(); ctx.fillStyle = '#9aa0ab'; ctx.fillRect(-60, -140, 26, 6);
  // lights
  ctx.fillStyle = '#ffeab0'; ctx.shadowColor = '#ffe9a8'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.ellipse(-372, -112, 20, 12, 0.1, 0, 7); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = '#b8201c'; ctx.fillRect(378, -118, 14, 22);
  wheel(ctx, -250, -58, 60, rot * 1.4); wheel(ctx, 250, -58, 60, rot * 1.4);
  ctx.restore();
}
// ---------- tea stall ----------
function teaStall(ctx, x, y, w, h, night, t) {
  ctx.save(); ctx.translate(x, y);
  // posts + tin roof
  ctx.fillStyle = night ? '#1a1410' : '#4b3524'; ctx.fillRect(0, 0, 18, h); ctx.fillRect(w - 18, 0, 18, h);
  const rg = ctx.createLinearGradient(0, -90, 0, 30); rg.addColorStop(0, night ? '#2a2a30' : '#8e9aa5'); rg.addColorStop(1, night ? '#101014' : '#4a525a'); ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-40, 20); ctx.lineTo(w + 40, 20); ctx.lineTo(w + 20, -60); ctx.lineTo(-20, -60); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(-30 + i * (w + 60) / 16, 20); ctx.lineTo(-10 + i * (w + 40) / 16, -60); ctx.stroke(); }
  // back shelves with jars
  ctx.fillStyle = night ? '#241a12' : '#6b4a30'; ctx.fillRect(18, 30, w - 36, h - 140);
  ctx.fillStyle = night ? '#150f0b' : '#4a3220'; for (let i = 0; i < 2; i++) ctx.fillRect(18, 90 + i * 110, w - 36, 10);
  const R = rngQ(5); for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const jx = 40 + i * (w - 90) / 6, jy = 40 + r * 110; ctx.fillStyle = ['#e9c46a', '#d98b5f', '#8fb8a0', '#c9d3dc'][(R() * 4) | 0]; ctx.globalAlpha = night ? 0.7 : 0.95; ctx.beginPath(); ctx.roundRect(jx, jy, 46, 54, 8); ctx.fill(); ctx.fillStyle = '#d8453a'; ctx.fillRect(jx + 6, jy - 8, 34, 10); ctx.globalAlpha = 1; }
  // counter
  const cg = ctx.createLinearGradient(0, h - 140, 0, h); cg.addColorStop(0, night ? '#3a2a1c' : '#9a6f45'); cg.addColorStop(1, night ? '#140e09' : '#4f3622'); ctx.fillStyle = cg; ctx.fillRect(-10, h - 140, w + 20, 140); ctx.fillStyle = night ? '#4a3524' : '#c08a58'; ctx.fillRect(-14, h - 150, w + 28, 16);
  // kettle + steam
  ctx.fillStyle = '#9ca3ad'; ctx.beginPath(); ctx.roundRect(w * 0.62, h - 230, 96, 80, 14); ctx.fill(); ctx.fillStyle = '#6c737d'; ctx.fillRect(w * 0.62 + 90, h - 205, 40, 12); ctx.strokeStyle = '#6c737d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(w * 0.62 + 48, h - 232, 34, Math.PI, 0); ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.28; ctx.filter = 'blur(10px)'; ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const ph = (t * 0.5 + i * 0.2) % 1; ctx.beginPath(); ctx.arc(w * 0.62 + 120 + Math.sin(ph * 6 + i) * 14, h - 230 - ph * 150, 14 + ph * 24, 0, 7); ctx.fill(); } ctx.restore();
  // cups
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#efeadd'; ctx.beginPath(); ctx.roundRect(w * 0.15 + i * 54, h - 190, 38, 40, 6); ctx.fill(); }
  // tube light
  const tg = ctx.createRadialGradient(w / 2, 6, 5, w / 2, 6, 420); tg.addColorStop(0, night ? 'rgba(255,240,200,0.55)' : 'rgba(255,245,215,0.25)'); tg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = tg; ctx.fillRect(-300, -200, w + 600, 900); ctx.restore(); ctx.fillStyle = '#fff6dc'; ctx.shadowColor = '#fff1c4'; ctx.shadowBlur = 30; ctx.fillRect(w * 0.2, 12, w * 0.6, 8); ctx.shadowBlur = 0;
  // sign
  ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.roundRect(w * 0.28, -52, w * 0.44, 56, 8); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '900 40px "Noto Sans Bengali"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('চা  বিস্কুট', w / 2, -22);
  ctx.restore();
}
// ---------- road + puddles ----------
function wetRoad(ctx, y0, col0, col1, lights) {
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, col0); g.addColorStop(1, col1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0);
  if (lights) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; lights.forEach(([x, c, r]) => { const gg = ctx.createRadialGradient(x, y0 + 70, 0, x, y0 + 70, r); gg.addColorStop(0, `rgba(${c},0.38)`); gg.addColorStop(1, `rgba(${c},0)`); ctx.save(); ctx.translate(0, 0); ctx.scale(1, 1); ctx.fillStyle = gg; ctx.beginPath(); ctx.ellipse(x, y0 + 120, r * 0.45, r * 1.2, 0, 0, 7); ctx.fill(); ctx.restore(); }); ctx.restore(); }
}
function umbrella(ctx, x, y, s, col, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const g = ctx.createLinearGradient(-150, -90, 150, 0); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(-150, -150, 0, -160); ctx.quadraticCurveTo(150, -150, 170, 0); for (let i = 0; i < 4; i++) { const x1 = 170 - i * 85; ctx.quadraticCurveTo(x1 - 42, 28, x1 - 85, 0); } ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(0, -158); ctx.quadraticCurveTo(i * 30, -90, i * 56, 0); ctx.stroke(); } ctx.strokeStyle = '#222'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -162); ctx.lineTo(0, 210); ctx.stroke(); ctx.restore();
}
function bnText(ctx, s, x, y, size, fill = '#fff', stroke = '#000', sw = 14, weight = 900, align = 'center') { ctx.save(); ctx.font = `${weight} ${size}px "Noto Sans Bengali"`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (stroke) { ctx.lineWidth = sw; ctx.strokeStyle = stroke; ctx.strokeText(s, x, y); } ctx.fillStyle = fill; ctx.fillText(s, x, y); ctx.restore(); }
