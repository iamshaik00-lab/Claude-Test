// Type 7 scenes. Overrides drawFrame. T.ev = event times.
const S7 = [];
const tired = { brow: 0.5, mouth: -0.35, eye: 0.6 }, happy = { brow: 0, mouth: 0.7 };
function check(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-6, 22); ctx.lineTo(26, -20); ctx.stroke(); ctx.restore(); }
function steamOn(ctx, x, y, t) { ctx.save(); ctx.globalAlpha = 0.25; ctx.filter = 'blur(12px)'; ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const ph = (t * 0.5 + i * 0.2) % 1; ctx.beginPath(); ctx.arc(x + Math.sin(ph * 6 + i) * 20, y - ph * 200, 18 + ph * 28, 0, 7); ctx.fill(); } ctx.restore(); }
// 0 hook: employee vs owner
S7[0] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgStreet(), 0, 0);
  person(ctx, EMP, { x: 160, y: 930, R: 125, expr: Object.assign({ eye: blink(ts) }, tired), bottom: 1450, seed: 3 });
  person(ctx, OWN, { x: 920, y: 910, R: 125, expr: Object.assign({ eye: blink(ts, 1) }, happy), bottom: 1450, seed: 4 });
  fuchkaCart(ctx, 540, 1450, 1.05, t, { price: true });
  bigNum(ctx, '১২,০০০', 175, 620, 92, E.twelve, t, '#ff8a7a', 'কর্মচারী (মাসে)', 46);
  bigNum(ctx, '২০,৮০০', 905, 620, 92, E.twenty, t, GREEN, 'মালিক (মাসে)', 46);
  if (ts < 3.0) { const a = 1 - clamp((ts - 2.4) / 0.5); ctx.save(); ctx.globalAlpha = a; titleCard(ctx, 'একই ফুচকার গাড়ি', 250, 104, 0, ts, '#fff'); titleCard(ctx, '১২,০০০ বনাম ২০,৮০০', 380, 96, 0.15, ts, YEL); ctx.restore(); }
  steamOn(ctx, 540, 1000, t); vignette(ctx, 0.6);
};
// 1 disclaimer + meet the cart
S7[1] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgStreet(), 0, 0); person(ctx, OWN, { x: 860, y: 900, R: 150, expr: Object.assign({ eye: blink(ts) }, happy), bottom: 1500, seed: 4 }); fuchkaCart(ctx, 410, 1500, 1.35, t, {}); steamOn(ctx, 330, 1000, t);
  const a = clamp(ts / 0.4); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.beginPath(); ctx.roundRect(150, 220, 780, 130, 44); ctx.fill(); ctx.strokeStyle = YEL; ctx.lineWidth = 5; ctx.stroke(); bnText(ctx, 'ধরে নেওয়া হিসাব', 540, 288, 76, YEL, null, 0); ctx.restore(); vignette(ctx, 0.55);
};
// 2 sales
S7[2] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgBlurStall(), 0, 0); plate(ctx, 540, 520, 1.15, t);
  ledger(ctx, 540, 800, 960, 'বিক্রির হিসাব (দিনে)', [{ l: 'এক প্লেট ফুচকা', v: '৪০ টাকা', at: E.forty - 0.3 }, { l: 'দিনে বিক্রি', v: '৬০ প্লেট', at: E.sixty - 0.3 }, { l: '৪০ × ৬০ = মোট', v: '২,৪০০', k: 'total', at: E.twofour - 0.1 }], t); vignette(ctx, 0.5);
};
// 3 costs
S7[3] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgBlurStall(), 0, 0); const ic = (f, x, d) => { const k = pop(clamp((ts - d) / 0.4)); if (k <= 0) return; ctx.save(); ctx.translate(x, 450); ctx.scale(k, k); ctx.translate(-x, -450); f(); ctx.restore(); };
  ic(() => icoPotato(ctx, 190, 450, 1.6), 190, 0.3); ic(() => icoChick(ctx, 430, 450, 1.7), 430, 0.7); ic(() => icoTamarind(ctx, 660, 450, 1.5), 660, 1.1); ic(() => icoFlame(ctx, 880, 450, 1.7, t), 880, 4.9);
  ledger(ctx, 540, 640, 960, 'খরচের হিসাব (দিনে)', [{ l: 'উপকরণ ২২ × ৬০', v: '১,৩২০', k: 'minus', at: E.tw2 - 0.2 }, { l: 'গ্যাস ও খুচরা', v: '২৮০', k: 'minus', at: E.misc - 0.7 }, { l: 'মোট খরচ', v: '১,৬০০', k: 'total', at: E.misc + 0.7 }], t); vignette(ctx, 0.5);
};
// 4 profit
S7[4] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgBlurStall(), 0, 0);
  ledger(ctx, 540, 330, 960, 'দিনের লাভ', [{ l: 'বিক্রি', v: '২,৪০০', at: E.profit - 1.0 }, { l: 'খরচ', v: '১,৬০০', k: 'minus', at: E.profit - 0.5 }, { l: 'দিনে লাভ', v: '৮০০', k: 'total', at: E.profit - 0.05 }], t);
  ledger(ctx, 540, 960, 960, 'মাসে (২৬ দিন)', [{ l: '৮০০ × ২৬ দিন', v: '২০,৮০০', k: 'total', at: E.m2080 - 0.1 }], t);
  if (t > E.m2080) { rays(ctx, t, 540, 1100, '120,255,180', 0.1); bloom(ctx, 540, 1100, 520, '47,210,122', 0.18 * clamp((t - E.m2080) / 0.5)); } vignette(ctx, 0.5);
};
// 5 CTA
S7[5] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgStreet(), 0, 0); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(0, 0, W, H); fuchkaCart(ctx, 540, 1480, 1.25, t, {}); person(ctx, OWN, { x: 880, y: 960, R: 130, expr: happy, bottom: 1480, seed: 4 });
  const k = pop(clamp(ts / 0.4)); ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); const g = ctx.createLinearGradient(-380, -100, 380, 100); g.addColorStop(0, '#0f5a3a'); g.addColorStop(1, '#0a3a28'); ctx.fillStyle = g; ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-380, -110, 760, 220, 36); ctx.fill(); ctx.stroke(); bnText(ctx, 'কানাআত', 0, -34, 92, '#f1cf6a', null, 0); bnText(ctx, 'পেজটা ফলো করো বস', 0, 56, 62, '#fff', null, 0); ctx.restore(); vignette(ctx, 0.5);
};
// 6 employee fixed wage
S7[6] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgBlurStall(), 0, 0); camera(ctx, 540, 1000, 1.0 + lt * 0.12, 0, 0, () => person(ctx, EMP, { x: 540, y: 1000, R: 250, expr: Object.assign({ eye: blink(ts) }, tired), bottom: 1900, seed: 3, light: { x: 540, y: 400, col: '255,200,140', a: 0.3 } }));
  bigNum(ctx, '১২,০০০', 540, 460, 130, E.wage - 0.1, t, '#ff8a7a', 'কর্মচারীর বেতন (মাসে)', 52);
  if (t > E.wage + 2.0) { const k = pop(clamp((t - E.wage - 2.0) / 0.4)); ctx.save(); ctx.translate(540, 1280); ctx.scale(k, k); ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.beginPath(); ctx.roundRect(-440, -60, 880, 120, 36); ctx.fill(); bnText(ctx, 'বিক্রি বাড়লেও বেতন একই', 0, 0, 58, '#fff', null, 0); ctx.restore(); } vignette(ctx, 0.6);
};
// 7 one cart + one employee
S7[7] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgBlurStall(), 0, 0); person(ctx, OWN, { x: 540, y: 520, R: 140, expr: Object.assign({ eye: blink(ts) }, happy), bottom: 900, seed: 4 });
  ledger(ctx, 540, 740, 960, '১ গাড়ি + ১ কর্মচারী', [{ l: 'গাড়ির লাভ', v: '২০,৮০০', at: E.tw7 - 0.4 }, { l: 'কর্মচারীর বেতন', v: '১২,০০০', k: 'minus', at: E.tl7 - 0.3 }, { l: 'মালিকের থাকে', v: '৮,৮০০', k: 'total', at: E.left7 - 0.1 }], t); vignette(ctx, 0.5);
};
// 8 scale 1 -> 3
S7[8] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgStreet(), 0, 0); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
  const xs = [190, 540, 890], d = [E.three, E.three + 0.8, E.three + 1.6], W3 = [EMP, EMP, EMP];
  xs.forEach((x, i) => { const k = pop(clamp((t - d[i]) / 0.4)); if (k <= 0) return; ctx.save(); ctx.translate(x, 1300); ctx.scale(k, k); ctx.translate(-x, -1300); person(ctx, Object.assign({}, EMP, { skin: [SKIN.m2, SKIN.m1, SKIN.rahim][i], torso: { kind: 'tshirt', col: [['#c0482f', '#6e2616'], ['#3a7f9e', '#1c4358'], ['#8a5fb0', '#46286a']][i] } }), { x, y: 745, R: 85, expr: { mouth: 0.5, eye: blink(t, i) }, bottom: 1300, seed: 3 + i }); fuchkaCart(ctx, x, 1300, 0.62, t, {}); bigNum(ctx, '৮,৮০০', x, 610, 64, 0, ts + 100, YEL); ctx.restore(); });
  if (t > E.x3) { const k = pop(clamp((t - E.x3) / 0.4)); ctx.save(); ctx.translate(540, 330); ctx.scale(k, k); ctx.fillStyle = 'rgba(8,12,22,0.8)'; ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-450, -80, 900, 160, 36); ctx.fill(); ctx.stroke(); bnText(ctx, '৮,৮০০ × ৩', 0, 0, 90, '#fff', null, 0); ctx.restore(); }
  if (t > E.tot8 - 0.1) { const k = pop(clamp((t - E.tot8 + 0.1) / 0.4)); ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.fillStyle = 'rgba(47,210,122,0.2)'; ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-450, -70, 900, 140, 36); ctx.fill(); ctx.stroke(); bnText(ctx, '= ২৬,৪০০ টাকা', 0, 0, 90, GREEN, '#000', 14); ctx.restore(); } vignette(ctx, 0.5);
};
// 9 honest caveat
S7[9] = (ctx, ts, lt, t, E) => {
  ctx.drawImage(bgBlurStall(), 0, 0); const k = pop(clamp(ts / 0.4)); ctx.save(); ctx.translate(540, 360); ctx.scale(k, k); ctx.fillStyle = 'rgba(8,12,22,0.88)'; ctx.strokeStyle = YEL; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-480, 0, 960, 840, 40); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a5a10'; ctx.beginPath(); ctx.roundRect(-460, 16, 920, 130, 28); ctx.fill(); bnText(ctx, 'এই হিসাব তখনই মিলবে', 0, 82, 62, '#fff6c8', null, 0); ctx.restore();
  [['রোজ ৬০ প্লেট বিক্রি', E.c1 - 0.5], ['কর্মচারী বিশ্বস্ত', E.c2 - 0.5], ['গাড়ি ও জায়গার খরচ আলাদা', E.c3 - 0.7]].forEach(([s, at], i) => { const a = pop(clamp((t - at) / 0.35)); if (a <= 0) return; const y = 590 + i * 200; ctx.save(); ctx.translate(540, y); ctx.scale(a, a); ctx.fillStyle = 'rgba(47,210,122,0.14)'; ctx.beginPath(); ctx.roundRect(-440, -70, 880, 140, 28); ctx.fill(); check(ctx, -370, 0, 1.3, GREEN); bnText(ctx, s, 40, 0, 56, '#fff', null, 0); ctx.restore(); }); vignette(ctx, 0.5);
};
// 10 mindset + end card
S7[10] = (ctx, ts, lt, t, E) => {
  if (lt < 0.67) { ctx.drawImage(bgStreet(), 0, 0); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H); camera(ctx, 540, 1000, 1.0 + lt * 0.15, 0, 0, () => { person(ctx, OWN, { x: 540, y: 1050, R: 250, expr: Object.assign({ eye: blink(ts) }, happy), bottom: 1900, seed: 4, light: { x: 540, y: 300, col: '255,220,160', a: 0.3 } }); });
    titleCard(ctx, 'কর্মচারী না,', 250, 100, E.own - 0.4 - 66.28 + 66.28, t, '#fff'); titleCard(ctx, 'মালিক হও।', 380, 126, E.own - 0.4, t, YEL); if (t > E.sys - 0.3) { titleCard(ctx, 'ছোট কাজ না,', 560, 90, E.sys - 0.3, t, '#fff'); titleCard(ctx, 'system বানাও।', 680, 110, E.sys - 0.1, t, GREEN); } vignette(ctx, 0.5); }
  else { const e = clamp((lt - 0.67) / 0.08); ctx.fillStyle = '#073b27'; ctx.fillRect(0, 0, W, H); const rg = ctx.createRadialGradient(540, 760, 50, 540, 760, 1100); rg.addColorStop(0, 'rgba(30,140,90,0.55)'); rg.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 8; ctx.strokeRect(60, 60, W - 120, H - 120); ctx.lineWidth = 3; ctx.strokeRect(84, 84, W - 168, H - 168); [[84, 84], [W - 84, 84], [84, H - 84], [W - 84, H - 84]].forEach(([x, y]) => { ctx.fillStyle = '#e1b84c'; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); });
    ctx.save(); ctx.globalAlpha = e; ctx.translate(540, 500); const k = pop(e); ctx.scale(k, k); ctx.fillStyle = '#0a2f21'; ctx.strokeStyle = '#e1b84c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 210, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 186, 0, 7); ctx.lineWidth = 3; ctx.stroke(); bnText(ctx, 'কানাআত', 0, 0, 100, '#f1cf6a', null, 0); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp((lt - 0.74) / 0.08); bnText(ctx, 'কর্মচারী না, মালিক হও', 540, 850, 66, '#fff', null, 0); bnText(ctx, 'এমন একজনকে পাঠাও,', 540, 960, 62, YEL, null, 0); bnText(ctx, 'যে নিজের কিছু শুরু করতে চায়', 540, 1050, 62, YEL, null, 0); bnText(ctx, 'শেয়ার করো  •  আল্লাহ হাফেজ', 540, 1180, 54, '#e1b84c', null, 0);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '700 32px "Noto Sans Bengali"'; ctx.textAlign = 'center'; ctx.fillText('ধরে নেওয়া হিসাব। তুলনা: খবরে কিছু রাস্তার বিক্রেতার', 540, 1300); ctx.fillText('দৈনিক লাভ ৫০০–৮০০ টাকা (Prothom Alo, Jagonews)', 540, 1346); ctx.restore(); }
};
function drawFrame(ctx, t, T) {
  ctx.clearRect(0, 0, W, H); const { li, lt, ts } = lineInfo(t, T); const shn = Math.floor(ts / 4.0), sl = (ts % 4.0) / 4.0, zz = [0, 1, 5, 6, 8, 10].includes(li) ? 1 + 0.035 * (shn % 3) + 0.02 * sl : 1 + 0.015 * sl; ctx.save(); ctx.translate(540, 900); ctx.scale(zz, zz); ctx.translate(-540, -900); S7[li](ctx, ts, lt, t, T.ev); ctx.restore(); captions(ctx, t, T);
  const fo = clamp((T.dur + 0.4 - t) / 0.5); if (fo < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - fo})`; ctx.fillRect(0, 0, W, H); } grain(ctx, t, 0.05);
}
