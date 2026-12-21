// Qanaat Type 1 sample - Cinematic 3D scenes. drawFrame(ctx,t,T)
const YEL = '#ffd633';
function lineInfo(t, T) { let li = 0; for (let i = 0; i < T.lines.length; i++) if (t >= T.lines[i][0] - 0.05) li = i; const s = T.lines[li][0] - (li === 0 ? 0 : 0.0); const e = li + 1 < T.lines.length ? T.lines[li + 1][0] : T.dur + 0.4; return { li, lt: clamp((t - s) / (e - s), 0, 1), s, e, ts: t - s }; }
function shotOf(ts, len = 4.2) { return Math.floor(ts / len); }
function flash(ctx, t, seed = 3) { const ph = (t * 0.37 + seed) % 1; const f = ph < 0.035 ? 1 - ph / 0.035 : (ph > 0.07 && ph < 0.095 ? 0.6 * (1 - (ph - 0.07) / 0.025) : 0); if (f > 0) { ctx.save(); ctx.fillStyle = `rgba(200,220,255,${0.35 * f})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }

// ---- cached backgrounds ----
function bgNight(key, tint) { return layer(key, W, H, (c) => { skyGrad(c, W, H, [[0, '#050813'], [0.45, tint || '#0d1630'], [0.7, '#1a1f35'], [1, '#07080d']]); buildings(c, W, 1000, 11, '#090c18', 380, 820, 'rgba(255,214,130,0.9)', 0.22, 120, 240); buildings(c, W, 1050, 5, '#0d1222', 260, 560, 'rgba(255,230,170,0.8)', 0.18, 90, 190); bokeh(c, W, H, 4, ['255,190,90', '255,120,80', '140,190,255', '255,230,160'], 38, 0.35, 0.62, 18, 60, 0.5); c.filter = 'blur(2px)'; }); }
function bgDawn() { return layer('dawn', W, H, (c) => { skyGrad(c, W, H, [[0, '#2a3a6a'], [0.3, '#b5607a'], [0.5, '#f3a15f'], [0.62, '#ffd59a'], [1, '#6b5e5a']]); bloom(c, 700, 880, 520, '255,226,170', 0.9); buildings(c, W, 1060, 21, '#3a3550', 300, 700, 'rgba(255,230,160,0.7)', 0.1, 110, 230); buildings(c, W, 1120, 8, '#2a2540', 200, 420, 'rgba(255,230,160,0.7)', 0.1, 90, 180); bokeh(c, W, H, 9, ['255,220,160', '255,180,120'], 20, 0.42, 0.58, 20, 70, 0.3); }); }
function bgRoom() { return layer('room', W, H, (c) => { skyGrad(c, W, H, [[0, '#1a1210'], [0.6, '#2a1b14'], [1, '#0d0907']]); c.fillStyle = '#3a2a1f'; c.fillRect(0, 1180, W, 740); bloom(c, 860, 520, 600, '255,190,100', 0.55); c.fillStyle = '#15100c'; c.fillRect(80, 360, 300, 420); c.fillStyle = '#2a3a52'; c.fillRect(100, 380, 260, 380); c.fillStyle = 'rgba(180,200,255,0.35)'; c.fillRect(100, 380, 260, 380); c.strokeStyle = '#15100c'; c.lineWidth = 10; c.beginPath(); c.moveTo(230, 380); c.lineTo(230, 760); c.moveTo(100, 570); c.lineTo(360, 570); c.stroke(); }); }
function bgWarm(seed) { return layer('warm' + seed, W, H, (c) => { skyGrad(c, W, H, [[0, '#f6b866'], [0.4, '#f08f4f'], [0.7, '#9b5a45'], [1, '#2a1a1a']]); bloom(c, 540, 560, 780, '255,236,180', 0.9); buildings(c, W, 1180, seed, '#5b3a38', 300, 640, 'rgba(255,230,160,0.5)', 0.1, 120, 240); bokeh(c, W, H, seed + 3, ['255,230,170', '255,200,120'], 36, 0.2, 0.7, 20, 80, 0.35); }); }
function rays(ctx, t, x, y, col = '255,230,170', a = 0.16) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const ang = -Math.PI / 2 + (i - 4) * 0.2 + Math.sin(t * 0.4 + i) * 0.02; const g = ctx.createLinearGradient(x, y, x + Math.cos(ang) * 1700, y + Math.sin(ang) * 1700); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang - 0.05) * 1900, y + Math.sin(ang - 0.05) * 1900); ctx.lineTo(x + Math.cos(ang + 0.05) * 1900, y + Math.sin(ang + 0.05) * 1900); ctx.fill(); } ctx.restore(); }
function roadAt(ctx, y0, night) { wetRoad(ctx, y0, night ? '#10131c' : '#4a4a52', night ? '#050608' : '#2a2a30', night ? [[200, '255,190,100', 340], [800, '255,170,90', 380], [540, '140,180,255', 300]] : [[540, '255,220,160', 500]]); ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = night ? '#ffb86b' : '#fff0c8'; for (let i = 0; i < 5; i++) ctx.fillRect(((i * 280 + 40) % W), y0 + 90 + i * 30, 160, 5); ctx.restore(); }
function rider(ctx, x, y, s, rot, pre, expr) { // head+torso on saddle, local rickshaw coords
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); person(ctx, pre, { x: 110, y: -352, R: 40, expr, bottom: -240, seed: 4 }); ctx.restore(); }
function titleCard(ctx, str, y, size, t0, t, col = '#fff') { const k = pop(clamp((t - t0) / 0.35)); ctx.save(); ctx.translate(W / 2, y); ctx.scale(k, k); bnText(ctx, str, 0, 0, size, col, '#000', 16); ctx.restore(); }
function num(ctx, str, x, y, size, t0, t) { const k = pop(clamp((t - t0) / 0.3)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.04); bnText(ctx, str, 0, 0, size, YEL, '#000', 18); ctx.restore(); }

// ---- scenes ----
const SC = [];
// 0 hook
SC[0] = (ctx, ts, lt, t) => {
  const sh = ts < 3.2 ? 0 : (ts < 5.2 ? 1 : 2);
  if (sh === 0) { ctx.drawImage(bgNight('n0'), 0, 0); const k = 1.05 + lt * 0.25; camera(ctx, 540, 1000, k, 0, 0, () => { person(ctx, RAHIM, { x: 540, y: 880, R: 250, expr: { brow: 0.2, mouth: 0, eye: blink(ts) }, light: { x: 540, y: 1250, col: '255,200,110', a: 0.5 } }); bag(ctx, 540, 1230, 700, ts, 1, 1); }); }
  else if (sh === 1) { ctx.drawImage(bgNight('n0'), 0, 0); ctx.save(); ctx.filter = 'blur(2px)'; ctx.restore(); const z = 1.05 + (ts - 3.2) * 0.06; camera(ctx, 540, 1000, z, 0, 0, () => { person(ctx, MAN1, { x: 280, y: 900, R: 200, expr: { brow: 0.5, mouth: 1, open: 0.7 + Math.sin(ts * 14) * 0.2, eye: 0.5 }, seed: 5 }); person(ctx, MAN2, { x: 800, y: 940, R: 190, expr: { brow: 0.5, mouth: 1, open: 0.7 + Math.sin(ts * 12 + 1) * 0.2, eye: 0.5 }, seed: 6 }); }); }
  else { ctx.drawImage(bgNight('n0'), 0, 0); camera(ctx, 540, 900, 1.2 + (ts - 5.2) * 0.05, 0, 0, () => { person(ctx, RAHIM, { x: 540, y: 900, R: 270, expr: { brow: -0.2, mouth: -0.1, eye: blink(ts) }, light: { x: 540, y: 1250, col: '255,200,110', a: 0.35 } }); }); }
  bloom(ctx, 540, 1300, 700, '255,190,90', 0.12); vignette(ctx, 0.7); if (ts < 3.0) { const a = 1 - clamp((ts - 2.4) / 0.5); ctx.save(); ctx.globalAlpha = a; titleCard(ctx, 'ব্যাগভর্তি টাকা', 330, 112, 0.0, ts, YEL); titleCard(ctx, 'ফেরত দিল!', 470, 120, 0.15, ts, '#fff'); ctx.restore(); }
};
// 1 dawn street + disclaimer
SC[1] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgDawn(), 0, 0); roadAt(ctx, 1200, false); const x = lerp(-380, 1500, lt), z = 1; camera(ctx, 540, 1100, 1 + lt * 0.12, 0, 0, () => { rickshaw(ctx, x, 1380, 1.35, x * 0.03, {}); rider(ctx, x, 1380, 1.35, 0, RAHIM, { mouth: 0 }); });
  ctx.save(); const a = clamp(ts / 0.4) * (1 - clamp((ts - 3.8) / 0.6)); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.roundRect(240, 250, 600, 110, 40); ctx.fill(); bnText(ctx, 'গল্পটি কাল্পনিক', 540, 305, 64, YEL, null, 0); ctx.restore(); vignette(ctx, 0.5);
};
// 2 portrait + sick wife
SC[2] = (ctx, ts, lt, t) => {
  if (lt < 0.46) { ctx.drawImage(bgDawn(), 0, 0); ctx.fillStyle = 'rgba(10,8,20,0.35)'; ctx.fillRect(0, 0, W, H); camera(ctx, 540, 950, 1.1 + lt * 0.3, 0, 0, () => { person(ctx, RAHIM, { x: 540, y: 900, R: 270, expr: { brow: 0.35, mouth: -0.2, eye: blink(ts), tear: 0 }, light: { x: 300, y: 600, col: '255,200,140', a: 0.4 } }); }); num(ctx, 'বয়স ৬০', 300, 330, 110, 1.0, ts); num(ctx, '৩০ বছর', 780, 520, 110, 3.0, ts); }
  else { ctx.drawImage(bgRoom(), 0, 0); const k = 1.0 + (lt - 0.46) * 0.35; camera(ctx, 540, 1050, k, 0, 0, () => { ctx.fillStyle = '#6d5a4a'; ctx.beginPath(); ctx.roundRect(60, 1180, 960, 260, 30); ctx.fill(); ctx.fillStyle = '#e8e2d2'; ctx.beginPath(); ctx.roundRect(120, 1100, 360, 120, 50); ctx.fill(); person(ctx, WIFE, { x: 300, y: 1060, R: 140, tilt: -0.12, expr: { brow: 0.5, mouth: -0.3, eye: 0.55 }, bottom: 1440, seed: 8 }); ctx.fillStyle = '#4d7a8a'; ctx.beginPath(); ctx.roundRect(60, 1250, 960, 230, 28); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(60, 1250, 960, 40); person(ctx, RAHIM, { x: 760, y: 780, R: 200, expr: { brow: 0.5, mouth: -0.3, eye: blink(ts, 1), tear: 0.4 }, light: { x: 860, y: 500, col: '255,190,110', a: 0.35 } }); }); num(ctx, 'ওষুধের টাকা নেই', 540, 330, 90, 0.2, ts); }
  vignette(ctx, 0.6);
};
// 3 storm night, bag on seat
SC[3] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgNight('n3', '#0a1226'), 0, 0); roadAt(ctx, 1230, true); const k = 1 + lt * 0.35; camera(ctx, 600, 1150, k, 0, 0, () => { rickshaw(ctx, 560, 1400, 1.45, 0, {}); rider(ctx, 560, 1400, 1.45, 0, RAHIM, { mouth: -0.1, brow: 0.2 }); const lx = lerp(500, -150, ez(clamp(lt * 1.6))); ctx.save(); ctx.translate(lx, 1240); person(ctx, PASS, { x: 0, y: -90, R: 52, bottom: 160, expr: {}, seed: 2 }); ctx.restore(); umbrella(ctx, lx, 1130, 0.9, ['#222a3f', '#0b0f1c'], -0.1); if (lt > 0.4) { const b = clamp((lt - 0.4) / 0.2); ctx.save(); ctx.globalAlpha = b; closedBag(ctx, 560 - 120 * 1.45 + 60, 1395 - 215 * 1.45 - 90, 150, 0); ctx.restore(); } });
  rainQ(ctx, t, { n: 160, len: 60, color: 'rgba(200,220,255,0.35)', speed: 1900 }); rainQ(ctx, t, { n: 60, len: 90, color: 'rgba(220,235,255,0.18)', speed: 2400, width: 4, seed: 22, blur: 2 }); flash(ctx, t, 1); vignette(ctx, 0.7);
};
// 4 hands + cash
SC[4] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgNight('n4', '#0c1224'), 0, 0); const sh = lt < 0.55 ? 0 : 1; const j = Math.sin(t * 40) * 3, j2 = Math.cos(t * 37) * 3;
  if (sh === 0) { camera(ctx, 540, 1000, 1 + lt * 0.2, 0, 0, () => { person(ctx, RAHIM, { x: 540, y: 620, R: 230, expr: { brow: 0.6, mouth: 0.1, open: 0.2, eye: 1.2, looky: 0.8, tear: 0.2 }, light: { x: 540, y: 1300, col: '255,200,100', a: 0.7 } }); bag(ctx, 540, 1180, 760, ts, 1.3, 1); drawHand(ctx, 250 + j, 1160 + j2, 2.2, 0.5, SKIN.rahim, 0.3); drawHand(ctx, 830 + j2, 1160 + j, 2.2, -0.5, SKIN.rahim, 0.3); }); }
  else { camera(ctx, 540, 1100, 1.35 + (lt - 0.55) * 0.5, 0, 0, () => { bag(ctx, 540, 1120, 900, ts, 1.8, 1); drawHand(ctx, 220 + j, 1120 + j2, 2.8, 0.6, SKIN.rahim, 0.5); drawHand(ctx, 860 + j2, 1120 + j, 2.8, -0.6, SKIN.rahim, 0.5); }); num(ctx, 'ভেতরে শুধু টাকা', 540, 380, 100, 0, ts); }
  bloom(ctx, 540, 1250, 800, '255,200,90', 0.25); vignette(ctx, 0.6);
};
// 5 CTA
SC[5] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgNight('n5', '#10162b'), 0, 0); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 0, W, H); camera(ctx, 540, 900, 1.15, 0, 0, () => { person(ctx, RAHIM, { x: 540, y: 800, R: 240, expr: { brow: 0.3, mouth: -0.1, eye: blink(ts) } }); bag(ctx, 540, 1270, 640, ts, 1, 1); });
  const k = pop(clamp(ts / 0.4)); ctx.save(); ctx.translate(540, 480); ctx.scale(k, k); const g = ctx.createLinearGradient(-380, -100, 380, 100); g.addColorStop(0, '#0f5a3a'); g.addColorStop(1, '#0a3a28'); ctx.fillStyle = g; ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-380, -110, 760, 220, 36); ctx.fill(); ctx.stroke(); bnText(ctx, 'কানাআত', 0, -34, 92, '#f1cf6a', null, 0); bnText(ctx, 'পেজটা ফলো করো বস', 0, 56, 62, '#fff', null, 0); ctx.restore(); vignette(ctx, 0.5);
};
// 6 tea stall mocking
SC[6] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgNight('n6', '#17203a'), 0, 0); ctx.fillStyle = '#1a1612'; ctx.fillRect(0, 1250, W, 670); const late = lt > 0.52;
  camera(ctx, 540, late ? 1050 : 900, late ? 1.5 + (lt - 0.52) * 0.4 : 1.0 + lt * 0.15, 0, 0, () => { teaStall(ctx, 40, 360, 1000, 820, true, t); person(ctx, MAN1, { x: 220, y: 1070, R: 170, expr: { brow: 0.5, mouth: 1, open: late ? 0.15 : 0.7 + Math.sin(ts * 14) * 0.25, eye: 0.5 }, seed: 5 }); person(ctx, MAN2, { x: 860, y: 1090, R: 160, expr: { brow: 0.5, mouth: 1, open: late ? 0.15 : 0.7 + Math.sin(ts * 12 + 1) * 0.25, eye: 0.5 }, seed: 6 }); person(ctx, RAHIM, { x: 540, y: 1140, R: late ? 200 : 180, expr: { brow: late ? -0.5 : 0.3, mouth: late ? -0.3 : -0.1, eye: blink(ts), lookx: late ? 0 : -0.3 }, tilt: late ? 0 : 0.0, seed: 7 }); });
  if (late) num(ctx, 'এ আমার হক না', 540, 350, 118, 0.0 + (lt - 0.52) * 0, ts - (lt - 0.52) * (1) * 0 - 0); rainQ(ctx, t, { n: 70, len: 50, color: 'rgba(200,215,255,0.25)', speed: 1700, seed: 31 }); vignette(ctx, 0.6);
};
// 7 night search
SC[7] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgNight('n7', '#080e20'), 0, 0); roadAt(ctx, 1230, true); const sh = lt < 0.6 ? 0 : 1;
  if (sh === 0) { const off = (t * 220) % W; ctx.save(); ctx.globalAlpha = 0.5; bokeh(ctx, W, H, 12, ['255,190,90', '255,150,100'], 14, 0.4, 0.6, 20, 60, 0.4); ctx.restore(); camera(ctx, 560, 1150, 1.05 + lt * 0.2, 0, 0, () => { rickshaw(ctx, 540, 1400, 1.45, t * 3, { glow: true }); rider(ctx, 540, 1400, 1.45, 0, RAHIM, { mouth: -0.2, brow: 0.4, eye: 1 }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(540 + 340 * 1.45, 1100, 1300, 1100); g.addColorStop(0, 'rgba(255,230,160,0.4)'); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(1030, 1070); ctx.lineTo(1500, 960); ctx.lineTo(1500, 1240); ctx.lineTo(1030, 1110); ctx.fill(); ctx.restore(); }); }
  else { camera(ctx, 540, 900, 1.3 + (lt - 0.6) * 0.4, 0, 0, () => { person(ctx, RAHIM, { x: 540, y: 900, R: 260, expr: { brow: 0.6, mouth: -0.4, eye: 0.7, tear: 0.8, looky: 0.2 }, light: { x: 540, y: 400, col: '150,190,255', a: 0.25 } }); }); }
  rainQ(ctx, t, { n: 170, len: 60, color: 'rgba(200,220,255,0.4)', speed: 2000, seed: 41 }); flash(ctx, t, 2.3); vignette(ctx, 0.7); if (sh === 0) num(ctx, 'সারারাত', 540, 360, 130, 0.2, ts);
};
// 8 car + handclasp
SC[8] = (ctx, ts, lt, t) => {
  if (lt < 0.45) { ctx.drawImage(bgDawn(), 0, 0); ctx.fillStyle = 'rgba(20,20,40,0.35)'; ctx.fillRect(0, 0, W, H); roadAt(ctx, 1220, false); const x = lerp(1700, 800, ez(clamp(lt / 0.3))); camera(ctx, 540, 1200, 1.0, 0, 0, () => { car(ctx, x, 1470, 1.05, x * 0.04); }); if (lt > 0.3) { ctx.save(); ctx.globalAlpha = clamp((lt - 0.3) / 0.1); person(ctx, PASS, { x: 190, y: 1150, R: 105, bottom: 1560, expr: { brow: 0.3, mouth: 0 }, seed: 2 }); ctx.restore(); } }
  else { const z = (lt - 0.45) / 0.55; ctx.drawImage(bgWarm(8), 0, 0); camera(ctx, 540, 1000, 1.0 + z * 0.6, 0, 0, () => { person(ctx, PASS, { x: 250, y: 760, R: 200, expr: { brow: 0.4, mouth: 0.2, eye: blink(ts), tear: 0.3 }, seed: 2 }); person(ctx, RAHIM, { x: 830, y: 780, R: 200, expr: { brow: 0.3, mouth: 0.1, eye: blink(ts, 1), tear: 0.4 }, seed: 7 }); drawHand(ctx, 440, 1260, 2.3, 1.35, SKIN.pass, 0.5); drawHand(ctx, 640, 1260, 2.3, -1.35, SKIN.rahim, 0.5); bloom(ctx, 540, 1250, 360, '255,230,160', 0.55); }); num(ctx, 'সবার বেতন', 540, 330, 120, 0.3, ts - 0.3 * 0 + 0); rays(ctx, t, 540, 1250, '255,230,170', 0.12); }
  vignette(ctx, 0.55);
};
// 9 golden resolution
SC[9] = (ctx, ts, lt, t) => {
  ctx.drawImage(bgWarm(9), 0, 0); rays(ctx, t, 540, 300, '255,236,180', 0.14); const sh = lt < 0.65 ? 0 : 1;
  if (sh === 0) camera(ctx, 540, 1000, 1.0 + lt * 0.2, 0, 0, () => { person(ctx, PASS, { x: 220, y: 900, R: 150, bottom: 1700, expr: { brow: 0.2, mouth: 0.4 }, seed: 2 }); person(ctx, WIFE, { x: 860, y: 920, R: 150, bottom: 1700, expr: { brow: 0.1, mouth: 0.6, eye: blink(ts, 2) }, seed: 8 }); person(ctx, RAHIM2, { x: 540, y: 960, R: 230, expr: { brow: 0, mouth: 0.6, eye: blink(ts), tear: 0.2 }, seed: 7 }); });
  else camera(ctx, 540, 1000, 1.2, 0, 0, () => { person(ctx, MAN1, { x: 300, y: 1000, R: 170, bottom: 1800, expr: { brow: -0.4, mouth: -0.4, eye: 0.6, looky: 0.8 }, tilt: 0.08, seed: 5 }); person(ctx, MAN2, { x: 780, y: 1020, R: 160, bottom: 1800, expr: { brow: -0.4, mouth: -0.4, eye: 0.6, looky: 0.8 }, tilt: -0.08, seed: 6 }); });
  vignette(ctx, 0.45);
};
// 10 lesson + end card
SC[10] = (ctx, ts, lt, t) => {
  if (lt < 0.48) { ctx.drawImage(bgWarm(10), 0, 0); rays(ctx, t, 540, 400, '255,236,180', 0.18); camera(ctx, 540, 1000, 1.05 + lt * 0.2, 0, 0, () => { person(ctx, RAHIM2, { x: 540, y: 1000, R: 270, expr: { brow: 0.1, mouth: 0.7, eye: blink(ts), looky: -0.3 }, light: { x: 540, y: 300, col: '255,230,170', a: 0.4 } }); }); titleCard(ctx, 'ভালো কাজ কখনো', 330, 100, 0, ts, '#fff'); titleCard(ctx, 'বৃথা যায় না', 460, 130, 0.25, ts, YEL); vignette(ctx, 0.45); }
  else { const e = clamp((lt - 0.48) / 0.08); ctx.fillStyle = '#073b27'; ctx.fillRect(0, 0, W, H); const rg = ctx.createRadialGradient(540, 760, 50, 540, 760, 1100); rg.addColorStop(0, 'rgba(30,140,90,0.55)'); rg.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 8; ctx.strokeRect(60, 60, W - 120, H - 120); ctx.lineWidth = 3; ctx.strokeRect(84, 84, W - 168, H - 168); [[84, 84], [W - 84, 84], [84, H - 84], [W - 84, H - 84]].forEach(([x, y]) => { ctx.fillStyle = '#e1b84c'; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); }); ctx.save(); ctx.globalAlpha = e; ctx.translate(540, 600); const k = pop(e); ctx.scale(k, k); ctx.fillStyle = '#0a2f21'; ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 210, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 186, 0, 7); ctx.lineWidth = 3; ctx.stroke(); bnText(ctx, 'কানাআত', 0, 0, 100, '#f1cf6a', null, 0); ctx.restore(); ctx.save(); ctx.globalAlpha = clamp((lt - 0.55) / 0.08); bnText(ctx, 'ভালো কাজ কখনো বৃথা যায় না', 540, 950, 66, '#fff', null, 0); bnText(ctx, 'এমন একজনকে পাঠাও,', 540, 1060, 62, YEL, null, 0); bnText(ctx, 'যে সৎ থাকতে ক্লান্ত', 540, 1150, 62, YEL, null, 0); bnText(ctx, 'শেয়ার করো  •  আল্লাহ হাফেজ', 540, 1290, 54, '#e1b84c', null, 0); ctx.restore(); }
};

// ---- captions ----
function captions(ctx, t, T, hideEnd) {
  const c = T.chunks.find(c => t >= c.s - 0.02 && t < c.e + 0.02); if (!c) return; const k = pop(clamp((t - c.s) / 0.14)) * 0.12 + 0.88;
  let size = 84; ctx.save(); ctx.font = `900 ${size}px "Noto Sans Bengali"`; const gap = 26; let tw = c.w.reduce((a, w) => a + ctx.measureText(w.t).width, 0) + gap * (c.w.length - 1); if (tw > 980) { size = Math.floor(size * 980 / tw); ctx.font = `900 ${size}px "Noto Sans Bengali"`; tw = c.w.reduce((a, w) => a + ctx.measureText(w.t).width, 0) + gap * (c.w.length - 1); }
  ctx.translate(540, 1560); ctx.scale(k, k); ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; let x = -tw / 2; c.w.forEach(w => { const wd = ctx.measureText(w.t).width; ctx.lineWidth = 20; ctx.strokeStyle = '#000'; ctx.strokeText(w.t, x, 0); ctx.fillStyle = w.k ? YEL : '#fff'; ctx.fillText(w.t, x, 0); x += wd + gap; }); ctx.restore();
}
function drawFrame(ctx, t, T) {
  ctx.clearRect(0, 0, W, H); const { li, lt, ts } = lineInfo(t, T); const shn = Math.floor(ts / 4.0), sl = (ts % 4.0) / 4.0, zz = 1 + 0.07 * (shn % 3) + 0.03 * sl; ctx.save(); ctx.translate(540, 900); ctx.scale(zz, zz); ctx.translate(-540, -900); SC[li](ctx, ts, lt, t); ctx.restore(); const endcard = li === 10 && lt > 0.48; captions(ctx, t, T);
  const fo = clamp((T.dur + 0.4 - t) / 0.5); if (fo < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - fo})`; ctx.fillRect(0, 0, W, H); } grain(ctx, t, 0.05);
}
