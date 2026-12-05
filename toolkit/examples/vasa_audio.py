import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.5;m=Mix(D,1628);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a,shape='han'):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L]
    w=np.hanning(L) if shape=='han' else np.minimum(1,np.arange(L)/(.05*sr))*np.exp(-np.arange(L)/(d*sr*.4))
    m.put(buf,tt,s*w*a)
def horn(tt,f,d,a=.03):
    L=int(d*sr);n=np.arange(L)/sr;e=np.minimum(1,n/.25)*np.minimum(1,(d-n)/.4)
    sig=sum(np.sin(2*np.pi*f*h*n+.3*np.sin(2*np.pi*5*n))*(.7**h) for h in(1,2,3,4));m.put(m.mus,tt,sig*e*a)
def pluck(tt,f,a=.03,dec=.35):
    L=int(1.2*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.8**h)/h for h in(1,2,3,4))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.03,dec=1.8):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.25))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def timp(tt,f=55,a=.08):
    L=int(1.2*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*(1+.15*np.exp(-n*20)))*n)*np.exp(-n/.35);m.put(m.mus,tt,sig*a)
def creak(tt,d=.8,a=.03,f=180):
    L=int(d*sr);n=np.arange(L)/sr;fr=f*(1+.3*np.sin(2*np.pi*1.3*n/d));saw=((np.cumsum(fr)/sr)%1)*2-1
    m.put(m.sfx,tt,saw*np.hanning(L)*a*(1+.5*np.sin(2*np.pi*23*n)))
def foot(t0,t1,rate=12,a=.05):
    tt=t0
    while tt<t1:
        L=int(.05*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,(np.sin(2*np.pi*90*n)*np.exp(-n/.02)+m.rng.standard_normal(L)*np.exp(-n/.006)*.3)*a);tt+=1/rate*(.7+.6*m.rng.random())
Am=[110,130.8,164.8];Dm=[146.8,174.6,220];F=[174.6,220,261.6];E=[164.8,207.7,246.9];C=[130.8,164.8,196]
# ---------- MUSIC ----------
# hook: grand fanfare-ish then darkness
m.pad(0,8.6,[55,110,164.8],.03,.5,.6)
for i,(x,f) in enumerate([(2.4,440),(2.9,523.3),(3.4,659.3),(4.6,587.3),(5.1,523.3),(5.6,659.3),(6.8,880)]):horn(x,f,.8,.012)
for x in(2.35,4.55,6.75):timp(x,55,.07)
m.pad(8.6,12.45,[41.2,61.7,82.4],.045,.3,.6,trem=2)
bell(10.4,220,.03,3)
# rewind
L=int(1*sr);n=np.arange(L)/sr;m.put(m.mus,12.45,np.sin(2*np.pi*np.cumsum(900-600*n)/sr)*(1-n)*.04)
# the ship + gravity: steady build
m.pad(13.45,27.95,[55,82.4,110,130.8],.03,.6,.5)
m.pulse(13.5,27.9,55,96,.05,rise=True)
mel=[0,2,1,0,2,4,3,2];notes=[220,246.9,261.6,293.7,329.6,349.2]
for i in range(int((27.6-13.6)/.625)):pluck(13.6+i*.625,notes[mel[i%8]%6],.014,.5)
m.riser(25.9,27.95,.05)
# the test: ticking tension
m.pad(27.95,40.25,[49,73.4,98,116.5],.035,.4,.6)
for i in range(int((40.1-28.0)/.5)):pluck(28.0+i*.5,[196,207.7][i%2],.016,.18)
m.pulse(30.8,38.4,49,140,.05,rise=True)
# launch: brief proud lift
m.pad(40.25,44.5,[65.4,98,130.8,164.8],.03,.3,.4)
for i,(x,f) in enumerate([(40.4,523.3),(40.9,659.3),(41.4,784),(42.4,659.3),(42.9,784),(43.4,1046.5)]):horn(x,f,.7,.01)
m.riser(43.4,44.6,.06)
# disaster
m.pad(44.5,51.65,[41.2,55,61.7,82.4],.05,.2,1.0,trem=3)
for x in(44.55,46.8,49.65):timp(x,41.2,.1)
# twist: mysterious, curious
m.pad(51.65,69.1,[55,82.4,110,164.8],.03,.6,.6)
for i in range(int((68.8-53.4)/.4)):pluck(53.4+i*.4,[440,523.3,659.3,587.3,523.3,440,392,440][i%8],.012,.3)
for i in range(int((68.8-53.4)/1.6)):pluck(53.4+i*1.6,110,.025,.8)
# archive
m.pad(69.1,77.5,[55,82.4,110,164.8],.035,1.0,3.0)
for i,f in enumerate([659.3,523.3,440,329.6,440]):bell(69.3+i*1.3,f,.016,2.2)
# ---------- SFX ----------
cuts=[2.3,5.3,8.6,10.3,12.45,13.45,16.9,20.85,27.95,30.75,34.05,38.4,40.25,44.5,46.75,49.6,51.65,53.35,56.95,61.15,66.65,69.1]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.6,.35);m.ding(1.45,784,.1);m.ding(1.45,1175,.05)
# waves/harbour ambience
for a,b in((2.3,10.3),(27.95,38.4),(40.25,51.65),(53.35,56.95)):m.sfx+=m.flt(nz,150,900)*m.env(a,b,.4,.4)*(1+.5*np.sin(t*.9))*.016
# crowd cheering
crowd=m.flt(nz,400,2400)*(1+.6*np.sin(t*7)*np.sin(t*2.3))
m.sfx+=crowd*m.env(2.3,8.4,.4,.8)*.03
for x in(3.2,5.6,7.0):nb(m.sfx,x,1.0,500,2000,.06)
# cannon salute (distant)
for x in(3.0,3.7,40.5,41.1):m.boom(x,.16,.9,50)
# sinking: creak + bubbles; underwater muffled
creak(8.9,1.2,.03,140);creak(9.6,1.0,.03,120)
for i in range(30):
    tt=10.3+i*.07+m.rng.random()*.05;L=int(.06*sr);n=np.arange(L)/sr;f=500+900*m.rng.random();m.put(m.sfx,tt,np.sin(2*np.pi*f*(1+n*8)*n)*np.exp(-n/.02)*.02)
m.sfx+=m.flt(nz,40,250)*(m.env(10.3,12.45,.3,.3)+m.env(51.65,53.35,.3,.3))*.05
nb(m.sfx,12.45,1.0,800,5000,.05)
# seals
for x in(13.5,28.0,51.7):m.thud(x,.7)
m.ding(14.0,523.3,.05,1.5)
# cannons appearing + counter
for i in range(12):m.thud(17.3+i*.08,.05);m.thud(18.7+i*.08,.05)
m.counter(17.3,20.1,38,.14)
# gravity: guns drop, tip creak, wind
for x in(22.25,22.55,23.05,23.35):m.thud(x,.25)
m.ding(22.4,880,.03,.6);creak(26.0,1.8,.035,110);m.whoosh(26.1,1.6,.18)
# the test: running feet + rolling creaks + run ticks
foot(30.8,38.3,14,.06)
for x in(31.5,33.2,34.9,36.6,38.0):creak(x,.9,.03,100+m.rng.random()*40)
for x in(34.05,35.3,36.55):m.tick(x,.2)
m.ding(37.0,392,.04,.8)
# silence: candle room, slow clock
for i in range(4):m.tick(38.6+i*.45,.05)
# launch: counter
m.counter(40.55,44.25,30,.12)
# gust: wind
nb(m.sfx,44.4,2.6,300,3000,.16);m.whoosh(44.5,1.4,.25)
creak(45.7,1.2,.045,90)
# water rushing in
m.sfx+=m.flt(nz,200,3500)*m.env(46.75,49.6,.15,.3)*.07
nb(m.sfx,46.8,.8,200,2000,.08)
bell(49.9,110,.04,3)
# raise: winch clanks + water drip
for i in range(10):m.ding(53.5+i*.35,1800+(i%3)*200,.015,.15);m.thud(53.5+i*.35,.05)
for i in range(18):
    tt=54+i*.16+m.rng.random()*.08;L=int(.08*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,np.sin(2*np.pi*(1200+1600*np.exp(-n*50))*n)*np.exp(-n/.03)*.02)
# Baltic map: worm wriggle + no-entry thunk
for i in range(6):creak(58.3+i*.2,.15,.01,600)
m.thud(59.9,.2)
# rulers: wood knocks
m.thud(61.4,.18);m.thud(63.0,.18);m.ding(65.0,660,.03,.7)
creak(66.9,1.2,.03,120);m.ding(67.4,988,.03,1)
for x in(2.35,13.5,40.3,53.35,61.2):m.tick(x,.15)
m.ding(69.4,440,.06,2);m.ding(75.65,660,.06,2);m.ding(75.65,990,.03,2)
m.save('/home/claude/w/vasa/music.wav','/home/claude/w/vasa/sfx.wav')
print('ok')
