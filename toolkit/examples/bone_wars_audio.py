import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.0;m=Mix(D,1868);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def pluck(tt,f,a=.02,dec=.45):
    L=int(1.6*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.6**h) for h in(1,2,3,4,5))*np.exp(-n/dec)*(1-np.exp(-n/.003));m.put(m.mus,tt,sig*a)
def cello(tt,f,d,a=.012):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.004*np.sin(2*np.pi*5.2*n);ph=2*np.pi*f*np.cumsum(vib)/sr
    sig=sum(np.sin(ph*h)*(.75**h) for h in range(1,7));e=np.minimum(1,n/.12)*np.minimum(1,(d-n)/.25).clip(0,1);m.put(m.mus,tt,sig*e*a)
def drum(tt,a=.05,f=62):
    L=int(.7*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*np.exp(-n*5)+f*.6)*n)*np.exp(-n/.18);m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.02,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def piano(tt,f,a=.02,dec=1.3):
    L=int(3.5*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n*(1+.0004*h*h))*(.5**h)*np.exp(-n*h*.4) for h in range(1,7))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
# ---------- MUSIC: D minor "fossil hunt" — plucked strings + cello; war section drums; twist turns to F major ----------
Dm=[146.8,174.6,220,293.7];Bb=[116.5,146.8,174.6,233.1];C=[130.8,164.8,196,261.6];A=[110,138.6,164.8,220];F=[174.6,220,261.6,349.2]
B=60/96.
m.pad(0,1.7,[73.4,110,146.8],.02,.4,.6);bell(.15,587.3,.02);bell(.55,880,.014)
def plucks(a,b,prog,amp=.012,step=2):
    i=0;x=a
    while x<b-.05:
        ch=prog[(i//8)%len(prog)];pluck(x,ch[[0,2,1,3,2,1,3,2][i%8]]*step/2,amp);i+=1;x+=B/2
# I: curiosity (1.7-23.2)
plucks(1.7,23.2,[Dm,Bb,C,A],.011)
for x,f in[(1.7,73.4),(5.7,58.3),(9.7,65.4),(13.7,55),(17.7,73.4),(20.2,58.3)]:cello(x,f,4.2 if x<20 else 3.0,.011)
m.pad(1.7,23.2,[73.4,110,146.8],.012,1.2,1.5)
# II: the war (23.2-35.7): driving drums + low cello ostinato
for i in range(int((35.7-23.2)/(B/2))):
    x=23.2+i*B/2
    if i%4==0:drum(x,.06)
    if i%4==2:drum(x,.035,80)
    pluck(x,[73.4,73.4,87.3,73.4,65.4,73.4,58.3,65.4][i%8],.016,.25)
for x,f in[(23.2,73.4),(27.2,58.3),(31.2,65.4)]:cello(x,f,4.0,.013)
m.pad(23.2,35.7,[73.4,110,146.8,174.6],.012,.6,.8,trem=6)
# III: twist (35.7-49.9): brighter F major, bells rising
plucks(35.7,49.9,[F,C,Bb,C],.011)
m.pad(35.7,49.9,[87.3,130.8,174.6,220],.014,.5,1.2)
for i,f in enumerate([523.3,587.3,659.3,698.5,784,880,1046.5]):bell(43.7+i*.45,f,.013,1.4)
for x,f in[(35.7,87.3),(39.7,65.4),(43.7,58.3),(47.7,65.4)]:cello(x,f,3.9,.011)
# IV: the price (49.9-68.7): sparse piano + low cello
for x,f in[(50.0,293.7),(51.2,349.2),(52.4,440),(53.6,392),(54.3,293.7),(56.0,233.1),(57.6,220),(59.2,174.6),(61.2,146.8),(62.8,174.6),(64.6,220),(66.2,293.7)]:piano(x,f,.016)
for x,f,d in[(49.9,73.4,4.2),(54.2,58.3,6.8),(61.1,55,7.6)]:cello(x,f,d,.011)
m.pad(49.9,68.7,[73.4,110,146.8],.012,1,1.5)
# V: archive close (68.7-77): warm D major resolve
m.pad(68.7,77,[73.4,110,146.8,185],.05,1.0,2.5)
for i,f in enumerate([293.7,370,440,587.3]):bell(68.9+i*.35,f,.03,2.0)
for i,f in enumerate([587.3,740,880,1174.7]):bell(74.5+i*.28,f,.025,2.0)
# ---------- SFX ----------
cuts=[1.7,5.65,8.1,10.9,14.0,16.5,20.25,23.2,25.45,29.95,32.2,35.7,38.8,43.6,47.05,49.9,54.2,55.9,61.1,64.55,68.7]
for x in cuts:m.whoosh(x-.15,.5,.035)
m.whoosh(0,1.4,.25);m.ding(1.2,784,.06);m.ding(1.2,1175,.03)
# build: bone clinks as vertebrae go on
for i in range(10):m.click(2.0+i*.36,.12);m.ding(2.0+i*.36,1900+120*np.sin(i),.008,.15)
# hall ambience (indoor room tone)
for a,b in((1.7,23.2),):m.sfx+=m.flt(nz,120,600)*m.env(a,b,.4,.4)*.003
# seals
for x in(5.7,23.25,35.75,54.25):m.thud(x,.6);m.tick(x,.12)
# skull reveal sting
m.ding(6.0,440,.04,1.2);m.ding(6.05,466.2,.03,1.2)
# plinths
m.ding(8.3,523.3,.035,1.4);m.ding(14.2,493.9,.035,1.4)
# Marsh footsteps + skull flight
for i in range(4):m.thud(10.95+i*.26,.08)
m.whoosh(12.2,1.6,.12);m.click(13.85,.2);m.ding(13.9,880,.03,.8)
# journals: thumps + paper
for i in range(9):m.thud(16.8+i*.38,.1);nb(m.sfx,16.85+i*.38,.15,2000,7000,.012)
# apart: footsteps both ways
for i in range(6):m.thud(21.2+i*.32,.07);m.thud(21.36+i*.32,.06)
# wind in the west
for a,b in((23.2,35.7),(54.2,55.9)):m.sfx+=m.flt(nz,200,1200)*m.env(a,b,.5,.5)*.006
# pick strikes
for i in range(9):m.click(25.8+i*.5,.18);m.thud(25.8+i*.5,.07)
# spy: brass spyglass extend; thief sneaking crate creak
tone(m.sfx,30.1,.3,600,900,.008,(1,.5));nb(m.sfx,31.0,.4,300,1500,.015)
# smash hits: when (T*1.4)%1 == .8
n0=int(np.ceil(32.2*1.4-.8));x=(n0+.8)/1.4
while x<35.7:
    m.thud(x,.35);m.click(x,.25);nb(m.sfx,x,.25,800,5000,.03);x+=1/1.4
# train: chug + whistle
for i in range(int(3.1/.28)):nb(m.sfx,35.8+i*.28,.12,200,1500,.02)
tone(m.sfx,36.6,1.0,740,740,.02,(1,.6,.3,.15))
# counters
m.counter(39.5,42.2,18,.1);m.ding(42.3,880,.03,.8)
m.counter(43.8,46.4,38,.08);m.ding(46.5,1046.5,.035,1.0)
for i in range(9):m.thud(43.8+i*.27,.06)
# dinos: distant low call (soft)
tone(m.sfx,47.3,.9,120,90,.02,(1,.5,.25));tone(m.sfx,48.7,.8,150,110,.018,(1,.5,.25))
# newspaper spin + press clacks
m.whoosh(49.9,1.3,.15);nb(m.sfx,51.2,.2,1500,6000,.03)
for i in range(8):m.click(50.0+i*.45,.08)
# broke: coins + counter to 186
for i in range(3):m.ding(56.2+i*.12,2400+200*i,.012,.15)
m.counter(56.7,59.3,38,.08);m.ding(59.4,523.3,.03,1.0)
# quill scratch
for i in range(10):nb(m.sfx,61.6+i*.24,.12,3000,9000,.012)
# skull reveal (soft)
m.ding(64.8,659.3,.03,1.8);m.ding(65.0,987.8,.015,1.8)
m.ding(68.9,440,.04,2);m.ding(74.45,660,.04,2);m.ding(74.45,990,.02,2)
m.save('/home/claude/w/bone/music.wav','/home/claude/w/bone/sfx.wav')
print('ok')
