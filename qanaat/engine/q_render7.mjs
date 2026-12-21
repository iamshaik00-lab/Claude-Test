import { chromium } from 'playwright-core'; import { spawn } from 'child_process'; import fs from 'fs';
const [a,b,out]=[+process.argv[2],+process.argv[3],process.argv[4]]; const T=JSON.parse(fs.readFileSync('../build7/timing.json'));
const br=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await br.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/q_player7.html');await p.waitForFunction('window.done');await p.evaluate(t=>setT(t),T);
const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r','30',out],{stdio:['pipe','ignore','ignore']});
for(let f=a;f<b;f++){const d=await p.evaluate(t=>frame(t,0.9),f/30);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if((f-a)%300===0)console.log(f,b);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.log('DONE',out);
