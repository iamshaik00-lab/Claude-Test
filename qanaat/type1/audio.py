import numpy as np, json, sys, subprocess
from scipy.io import wavfile
SR=44100
v=sys.argv[1]; T=json.load(open(f'/home/claude/qanaat/build/timing_{v}.json')); D=T['dur']+1.0
n=int(D*SR); t=np.arange(n)/SR; rng=np.random.default_rng(7)
def nf(f): return 440*2**((f-69)/12)
# piano-ish arpeggio
chords_min=[[57,60,64],[53,57,60],[50,53,57],[52,56,59]]   # Am F Dm E
chords_maj=[[48,52,55],[55,59,62],[53,57,60],[48,52,55]]   # C G F C
major_from=T['lines'][8][0]
mus=np.zeros(n); step=0.6; k=0
while k*step<D:
    ts=k*step; maj=ts>=major_from; bar=int(ts//2.4)%4; ch=(chords_maj if maj else chords_min)[bar]
    for j,m in enumerate([ch[0]-12, ch[1], ch[2], ch[1]+12][k%4:k%4+1]+([ch[0]-12] if k%4==0 else [])):
        f=nf(m); i0=int(ts*SR); L=int(2.2*SR); tt=np.arange(L)/SR
        w=(np.sin(2*np.pi*f*tt)+0.35*np.sin(4*np.pi*f*tt)*np.exp(-tt*3)+0.15*np.sin(6*np.pi*f*tt)*np.exp(-tt*5))*np.exp(-tt*1.6)*(1-np.exp(-tt*60))
        e=min(n,i0+L); mus[i0:e]+=w[:e-i0]*0.22
    k+=1
# soft pad
pad=np.zeros(n)
for i,m in enumerate([0]):
    pass
bar_len=2.4
for b in range(int(D//bar_len)+1):
    ts=b*bar_len; maj=ts>=major_from; ch=(chords_maj if maj else chords_min)[b%4]; i0=int(ts*SR); L=int(min(bar_len+0.8,D-ts)*SR)
    if L<=0: break
    tt=np.arange(L)/SR; env=np.minimum(1,tt/0.6)*np.minimum(1,(L/SR-tt)/0.8)
    for m in ch:
        f=nf(m-12); pad[i0:i0+L]+=np.sin(2*np.pi*f*tt+0.4*np.sin(2*np.pi*0.25*tt))*env*0.05
mus=mus+pad
# rain (soft, lowpassed), only in rain lines
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros_like(x); s=0
    for i in range(0,len(x)): pass
    return x
from scipy.signal import butter, lfilter
def bp(x,lo,hi): b,a=butter(2,[lo/(SR/2),hi/(SR/2)],'band'); return lfilter(b,a,x)
rain=bp(rng.standard_normal(n),300,1800)*0.05
rg=np.zeros(n)
for li in (3,4,6,7):
    a,b=T['lines'][li][0]-0.6,(T['lines'][li+1][0] if li+1<len(T['lines']) else D)+0.6
    i0,i1=int(max(0,a)*SR),int(min(D,b)*SR); r=np.zeros(n); r[i0:i1]=1
    rg+=np.convolve(r,np.ones(int(0.5*SR))/int(0.5*SR),'same')
rain*=np.clip(rg,0,1)
# thunder at flash times
def thunder(at,amp=0.5):
    i0=int(at*SR); L=int(2.6*SR)
    if i0>=n: return np.zeros(n)
    tt=np.arange(L)/SR; x=bp(rng.standard_normal(L),30,140)*np.exp(-tt*1.5)*(1-np.exp(-tt*8))*amp*14
    o=np.zeros(n); e=min(n,i0+L); o[i0:e]=x[:e-i0]; return o
th=np.zeros(n)
for li,seed in ((3,1.0),(7,2.3)):
    a=T['lines'][li][0]; b=T['lines'][li+1][0]
    for kk in range(0,40):
        ft=(kk-seed)/0.37
        if a<=ft<b: th+=thunder(ft+0.55)
# car door + engine settle at line 8
cd=np.zeros(n); i0=int((T['lines'][8][0]+0.1*(T['lines'][9][0]-T['lines'][8][0])+3.2)*SR)
eng=bp(rng.standard_normal(n),60,300)*0.02; env=np.zeros(n); a=int(T['lines'][8][0]*SR); b=int((T['lines'][8][0]+3.2)*SR); env[a:b]=np.sin(np.linspace(0,np.pi,b-a)); eng*=env
tt=np.arange(int(0.25*SR))/SR; door=(np.sin(2*np.pi*140*tt)+0.5*bp(rng.standard_normal(len(tt)),500,3000))*np.exp(-tt*22)*0.25
cd[i0:i0+len(door)]+=door
mix=mus*0.55+rain+th+eng+cd
fade=np.clip((D-t)/1.0,0,1)*np.clip(t/0.4,0,1); mix*=fade
mix=mix/np.max(np.abs(mix))*0.5
wavfile.write(f'/home/claude/qanaat/build/bed_{v}.wav',SR,(mix*32767).astype(np.int16))
print('bed',v,D)
