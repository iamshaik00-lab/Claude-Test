import { chromium } from 'playwright-core'; import { spawn } from 'child_process'; import fs from 'fs';
const v=process.argv[2]; const T=JSON.parse(fs.readFileSync(`../build/timing_${v}.json`)); const dur=T.dur+0.4; const N=Math.round(dur*30);
fs.mkdirSync('../out',{recursive:true}); const out=`../out/qanaat_type1_${v}.mp4`;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/q_player.html');await p.waitForFunction('window.done');await p.evaluate(t=>setT(t),T);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i',`../audio/${v}2.mp3`,'-i',`../build/bed_${v}.wav`,
 '-filter_complex','[1:a]apad[v];[2:a]volume=0.5[m];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]','-map','0:v','-map','[a]','-t',String(dur),
 '-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r','30','-c:a','aac','-b:a','160k','-movflags','+faststart',out],{stdio:['pipe','ignore','inherit']});
for(let f=0;f<N;f++){const d=await p.evaluate(t=>frame(t,0.9),f/30);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if(f%300===0)console.log(v,f,N);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('DONE',out);
