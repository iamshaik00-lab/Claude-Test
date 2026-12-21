import { chromium } from 'playwright-core'; import fs from 'fs';
const v=process.argv[2]||'subhajit'; const ts=process.argv.slice(3).map(Number);
const T=JSON.parse(fs.readFileSync(`../build/timing_${v}.json`));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
await p.goto('file://'+process.cwd()+'/q_player.html');await p.waitForFunction('window.done');await p.evaluate(t=>setT(t),T);
fs.mkdirSync('../build/stills',{recursive:true});
for(const t of ts){const d=await p.evaluate(t=>frame(t,0.85),t);fs.writeFileSync(`../build/stills/${v}_${t.toFixed(1)}.jpg`,Buffer.from(d.split(',')[1],'base64'));}
await b.close();console.log('ok');
