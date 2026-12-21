import numpy as np, json
from scipy.io import wavfile
from scipy.signal import butter, lfilter
SR=44100; T=json.load(open('/home/claude/qanaat/build7/timing.json')); E=T['ev']; D=T['dur']+1.0; n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(11)
bpm=104; beat=60/bpm; nf=lambda m:440*2**((m-69)/12)
mus=np.zeros(n)
def add(sig,at,g=1.0):
    i=int(at*SR)
    if i>=n: return
    e=min(n,i+len(sig)); mus[i:e]+=sig[:e-i]*g
def pluck(f,dur=0.5):
    tt=np.arange(int(dur*SR))/SR; return (np.sin(2*np.pi*f*tt)+0.4*np.sin(4*np.pi*f*tt)*np.exp(-tt*8)+0.2*np.sin(6*np.pi*f*tt)*np.exp(-tt*12))*np.exp(-tt*7)*(1-np.exp(-tt*300))
def kick():
    tt=np.arange(int(0.25*SR))/SR; f=110*np.exp(-tt*22)+45; ph=2*np.pi*np.cumsum(f)/SR; return np.sin(ph)*np.exp(-tt*14)
def click():
    tt=np.arange(int(0.05*SR))/SR; b,a=butter(2,[1500/(SR/2),4000/(SR/2)],'band'); return lfilter(b,a,rng.standard_normal(len(tt)))*np.exp(-tt*70)
prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]; root=[45,41,36,43]
nb=int(D/beat)+1
for b in range(nb):
    at=b*beat; bar=(b//4)%4; ch=prog[bar]
    if b%4 in (0,2): add(kick(),at,0.55)
    if b%4 in (1,3): add(click(),at,0.10)
    add(pluck(nf(root[bar]),0.45),at,0.30) if b%2==0 else None
    for h in range(2):
        m=ch[(b*2+h)%3]+12; add(pluck(nf(m),0.35),at+h*beat/2,0.15)
# SFX
def bell(at,g=0.35):
    tt=np.arange(int(1.2*SR))/SR; s=(np.sin(2*np.pi*2093*tt)+0.6*np.sin(2*np.pi*2637*tt)+0.3*np.sin(2*np.pi*3136*tt))*np.exp(-tt*5)*(1-np.exp(-tt*500)); add(s,at,g)
def tick(at,g=0.18):
    tt=np.arange(int(0.12*SR))/SR; add(np.sin(2*np.pi*1320*tt)*np.exp(-tt*40),at,g)
def popfx(at,g=0.2):
    tt=np.arange(int(0.18*SR))/SR; f=300+500*np.exp(-tt*30); add(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*18),at,g)
for k in ['forty','sixty','twofour','tw2','misc','profit','m2080','tw7','tl7','left7','c1','c2','c3','x3']: tick(E[k]-0.3)
for at in [E['misc']-0.7,E['misc']+0.7,E['profit']-1.0,E['profit']-0.5]: tick(at)
for at in [E['three'],E['three']+0.8,E['three']+1.6]: popfx(at)
for k in ['profit','m2080','tot8','left7']: bell(E[k]-0.05)
fade=np.clip((D-t)/1.0,0,1)*np.clip(t/0.4,0,1); mus*=fade; mus=mus/np.max(np.abs(mus))*0.5
wavfile.write('/home/claude/qanaat/build7/bed7.wav',SR,(mus*32767).astype(np.int16)); print('bed ok',D)
