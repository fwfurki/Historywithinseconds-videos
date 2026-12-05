import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=73.0;m=Mix(D,1671);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def harp(tt,f,a=.025,dec=.6):
    L=int(1.6*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.6**h) for h in(1,2,3,4,5))*np.exp(-n/dec)*(1-np.exp(-n/.003));m.put(m.mus,tt,sig*a)
def pizz(tt,f,a=.03):
    L=int(.5*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.4*np.sin(2*np.pi*2*f*n))*np.exp(-n/.09)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.03,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.25))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def steps(t0,t1,rate=2.2,a=.05):
    tt=t0
    while tt<t1:
        L=int(.08*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,(np.sin(2*np.pi*120*n)*np.exp(-n/.025)+m.rng.standard_normal(L)*np.exp(-n/.008)*.4)*a);tt+=1/rate
def clang(tt,a=.05,f=900):
    L=int(1.0*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*r*n)*np.exp(-n/(.4/r)) for r in(1,1.5,2.3,3.1));m.put(m.sfx,tt,sig*a)
# ---------- MUSIC: a sly baroque heist (harpsichord-like plucks + pizzicato) ----------
Dm=[293.7,349.2,440];sc=[293.7,329.6,349.2,392,440,466.2,523.3,587.3]
m.pad(0,9.5,[73.4,110,146.8],.03,.4,.6)
for i,(x,f) in enumerate([(1.9,587.3),(2.2,523.3),(2.5,466.2),(2.8,440),(4.3,440),(4.6,466.2),(4.9,523.3),(5.2,587.3),(5.8,698.5)]):harp(x,f,.02)
bell(7.1,440,.03,2.5);bell(8.4,659.3,.03,2.5)
# the plan: sneaky walking bass
m.pad(9.5,27.35,[73.4,110,146.8],.022,.6,.5)
bass=[146.8,174.6,196,174.6,146.8,130.8,146.8,174.6]
for i in range(int((27.2-9.6)/.4)):pizz(9.6+i*.4,bass[i%8],.04)
mel=[4,3,2,3,4,6,5,4,2,1,0,1,2,4,3,2]
for i in range(int((27.2-11.7)/.8)):harp(11.7+i*.8,sc[mel[i%16]]*1,.013,.5)
# the heist: driving
m.pad(27.35,44.4,[61.7,92.5,123.5],.03,.3,.4)
m.pulse(27.4,44.3,61.7,132,.05,rise=True)
for i in range(int((44.2-27.4)/.227)):pizz(27.4+i*.227,[246.9,277.2,293.7,277.2][i%4]*(2 if i%8>5 else 1),.022)
m.riser(42.6,44.4,.05)
# alarm
m.pad(44.4,53.5,[55,82.4,110,116.5],.045,.2,.4,trem=6)
for i in range(int((53.3-44.5)/.3)):pizz(44.5+i*.3,[220,233.1][i%2],.03)
# captured + pardon: stately, ironic
m.pad(53.5,64.9,[73.4,110,146.8,185],.03,.5,.8)
for i,(x,f) in enumerate([(57.4,587.3),(57.9,740),(58.4,880),(59.4,740),(59.9,880),(60.4,1174.7),(61.6,880),(62.1,740)]):harp(x,f,.016,.8)
bell(63.3,293.7,.035,3)
m.pad(64.9,73.0,[73.4,110,146.8,220],.035,1,3)
for i,f in enumerate([587.3,440,523.3,440,293.7]):bell(65.1+i*1.3,f,.016,2)
# ---------- SFX ----------
cuts=[1.85,4.25,7.0,9.5,11.65,15.25,18.15,19.85,21.4,23.3,27.35,31.15,32.85,35.35,38.05,41.35,44.4,47.75,51.5,53.5,57.2,59.8,62.9,64.9]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.5,.35);m.ding(1.3,784,.1);m.ding(1.3,1175,.05)
# outdoor ambience (birds, breeze)
for a,b in((1.85,7.0),(27.35,31.15),(44.4,47.75),(51.5,53.5)):
    m.sfx+=m.flt(nz,300,1800)*m.env(a,b,.3,.3)*.008
    for i in range(int((b-a)/.9)):
        L=int(.1*sr);n=np.arange(L)/sr;m.put(m.sfx,a+.3+i*.9+m.rng.random()*.3,np.sin(2*np.pi*(3000+800*np.sin(n*70))*n)*np.hanning(L)*.01)
steps(4.3,7.0,2.3,.05);steps(27.5,31.1,2.6,.05);steps(44.5,47.7,2.4,.05)
# coins for the reward
for i in range(5):m.ding(7.9+i*.15,2600+i*150,.025,.25)
# seals
for x in(11.7,27.4,57.25):m.thud(x,.7)
m.ding(9.9,523.3,.05,1.5)
# jewel room: torch crackle + shimmer
for a,b in((11.65,19.85),(31.15,44.4),(47.75,51.5)):
    for i in range(int((b-a)*8)):
        L=int(.01*sr);m.put(m.sfx,a+i/8+m.rng.random()*.1,m.rng.standard_normal(L)*np.exp(-np.arange(L)/sr/.002)*.012)
for j,f in enumerate((1318.5,1568,2093)):m.ding(15.4+j*.07,f,.02,1)
# faint: gasp-like breath
nb(m.sfx,18.3,.6,600,2500,.05);m.thud(19.0,.1)
# friendly cups clink, handshake
m.ding(20.4,3200,.02,.3);m.ding(20.5,2800,.02,.3)
# nephew reveal sting
m.ding(24.2,880,.04,1);m.ding(24.25,1320,.02,1)
# horses
for i in range(4):m.thud(28.0+i*.35,.06)
# tied up: scuffle, thud (non-graphic)
nb(m.sfx,31.3,1.0,200,1500,.08);m.thud(32.6,.45);nb(m.sfx,33.2,.8,800,3000,.04)
# mallet hits on crown
for x in(35.85,36.45,37.05):m.thud(x,.3);clang(x,.035,700)
# orb: cloth rustle + comic boing
nb(m.sfx,38.8,1.0,1000,4000,.05)
L=int(.5*sr);n=np.arange(L)/sr;m.put(m.sfx,39.9,np.sin(2*np.pi*np.cumsum(200+300*np.exp(-n*6))/sr)*np.exp(-n/.15)*.05)
# saw
for i in range(int((44.2-41.5)*6)):nb(m.sfx,41.5+i/6,.14,2000,7000,.035)
m.ding(43.6,1500,.03,.4)
# son arrives: door creak
L=int(1.2*sr);n=np.arange(L)/sr;saw=((np.cumsum(160*(1+.4*np.sin(2*np.pi*.8*n)))/sr)%1)*2-1;m.put(m.sfx,44.6,saw*np.hanning(L)*.025)
# TREASON: alarm bell + hit
m.boom(48.95,.2,.8,60)
for i in range(8):bell(49.3+i*.55,880,.025,.5)
# caught: scuffle + crown clatter
nb(m.sfx,51.6,.6,300,2000,.07);clang(52.0,.04,1200);clang(52.25,.03,1500)
# chains in the cell
for i in range(5):clang(53.8+i*.5+m.rng.random()*.1,.015,2200)
# pardon: wax seal + scroll
nb(m.sfx,57.6,.6,1500,5000,.04);m.thud(58.6,.15)
m.counter(60.2,61.9,30,.13)
m.ding(63.2,440,.04,1.5)
for x in(1.9,11.7,27.4,57.25):m.tick(x,.15)
m.ding(65.2,440,.06,2);m.ding(71.15,660,.06,2);m.ding(71.15,990,.03,2)
m.save('/home/claude/w/blood/music.wav','/home/claude/w/blood/sfx.wav')
print('ok')
