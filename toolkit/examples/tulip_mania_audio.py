import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=76.5;m=Mix(D,1637);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.22):
    L=int(.8*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.1 for h in(1,2,3,4))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
# hook: low drone + slow plucks (A minor)
m.pad(0,6.2,[110,164.8,220],.04,.4,.8)
for i,f in enumerate([220,261.6,329.6,440,329.6,261.6,246.9,220]):pluck(.3+i*.7,f,.035)
# mania: bouncy baroque arpeggios, getting faster
m.pad(6.2,37.6,[146.8,174.6,220],.035,.8,1.0)
prog=[[293.7,349.2,440],[261.6,329.6,392],[233.1,293.7,349.2],[220,277.2,329.6]]
tt=6.25;k=0
while tt<37.4:
    bar=int((tt-6.25)/2.4)%4;ch=prog[bar];f=ch[k%3]*(2 if k%6>=3 else 1);pluck(tt,f,.03+.012*(tt-6)/31,.16)
    k+=1;tt+=60/(150+ (tt-6.25)*1.6)/1
m.pulse(21.85,37.5,73.4,120,.035,rise=True)
m.riser(35.2,37.6,.09)
# auction: tense pad
m.pad(37.6,43.7,[110,130.8,155.6],.045,.3,.3,trem=.4)
# nobody bid: near silence (only a thin high tone)
m.pad(43.7,46.3,[880],.006,.2,.3)
# panic
m.pad(46.3,52.2,[98,116.5,138.6],.05,.2,.8,trem=.5)
m.pulse(46.3,52.0,65.4,150,.05,rise=True)
# mystery / science
m.pad(52.2,65.3,[130.8,155.6,196,233.1],.035,1.0,1.0)
for i in range(16):pluck(52.6+i*.8,[523.3,622.3,784,698.5][i%4],.022,.35)
# ending
m.pad(65.3,76.5,[110,130.8,164.8,220],.04,1.0,3.0)
for i,f in enumerate([440,392,349.2,329.6]):pluck(65.5+i*.9,f,.03,.5)
# ---- SFX ----
cuts=[1.9,6.05,9.35,13.15,15.75,19.35,21.85,26.75,30.05,35.1,37.5,40.9,43.65,46.3,48.75,52.15,54.9,57.85,61.9,65.3,68.6]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.6,.3);m.ding(1.5,784,.12);m.ding(1.5,1175,.05)
# coin stacks appear
for i in range(10):tt=1.9+.4+i*.32;m.ding(tt,2400+i*60,.03,.25);m.click(tt,.12)
m.ding(2.2,1568,.05,1.4)
# street ambience, water
m.sfx+=m.flt(nz,200,1500)*(m.env(6.05,13.15,.3,.3)+m.env(21.85,26.75,.3,.3)+m.env(48.75,52.15,.3,.3))*.012
m.sfx+=m.flt(nz,80,400)*(m.env(6.05,9.35,.3,.3)+m.env(48.75,52.15,.3,.3))*.03
for i in range(int((13.0-9.5)/.45)):m.click(9.5+i*.45,.05);m.thud(9.5+i*.45,.05)
# winter wind
m.sfx+=m.flt(nz,300,1200)*m.env(13.15,15.75,.4,.4)*(1+.5*np.sin(t*1.7))*.03
# tavern murmur
m.sfx+=m.flt(nz,250,1300)*(m.env(15.75,19.35,.3,.3)+m.env(26.75,30.05,.3,.3)+m.env(37.5,43.65,.3,.2))*.016
L=int(.35*sr);n=np.arange(L)/sr;rust=lambda tt,a:m.put(m.sfx,tt,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),1500,6000)[:L]*np.hanning(L)*a)
rust(16.9,.12);rust(17.6,.1);m.ding(17.3,2600,.025,.3);m.click(17.4,.1)
# wind trade gust + windmill creak
m.sfx+=m.flt(nz,200,1800)*m.env(19.35,21.9,.4,.6)*.06
for i in range(4):L2=int(.6*sr);n2=np.arange(L2)/sr;m.put(m.sfx,19.6+i*.6,np.sin(2*np.pi*(150+40*np.sin(n2*7))*n2)*np.hanning(L2)*.02)
for i in range(6):rust(19.5+i*.35,.06)
# chain: each hand-off, coins clink louder
for i in range(5):tt=21.85+i*.95;rust(tt,.08);m.ding(tt+.3,2200+i*150,.03+i*.008,.3);m.click(tt+.3,.1)
# ten sales: fast clock + counter
for i in range(int(3.2/.12)):m.tick(26.85+i*.12,.05)
m.counter(26.95,29.9,10,.18)
# flamed tulip reveal
for f in(1047,1319,1568):m.ding(30.2,f,.03,1.6)
# grower: field birds
for i in range(5):L3=int(.12*sr);n3=np.arange(L3)/sr;m.put(m.sfx,35.3+i*.4,np.sin(2*np.pi*(3200+800*np.sin(n3*60))*n3)*np.hanning(L3)*.012)
# auction: knock on table, murmur
m.thud(38.1,.35);m.thud(38.35,.3);m.click(38.1,.2)
# silence: clock ticks
for i in range(6):m.tick(43.8+i*.45,.08)
m.counter(44.1,44.5,1,.1)
# panic ripples
for x in(46.5,47.3,48.1):m.boom(x,.12,.6,60)
# contracts thrown + splash
m.whoosh(48.9,.8,.15);for_=[rust(49.0+i*.15,.07) for i in range(6)]
m.sfx+=m.flt(nz,400,3000)*m.env(50.9,51.8,.05,.6)*.03
# lab: microscope click, soft hum
m.click(53.0,.15);m.click(55.2,.15);m.sfx+=np.sin(2*np.pi*100*t)*m.env(52.15,57.85,.3,.3)*.003
# aphids: tiny ticks; stripe shimmer
for i in range(14):m.click(58.0+i*.15,.03)
for f in(1319,1760,2093):m.ding(59.95,f,.025,1.2)
# dying: descending tone
L4=int(3*sr);n4=np.arange(L4)/sr;m.put(m.sfx,62.2,np.sin(2*np.pi*np.cumsum(420-200*n4/3)/sr)*np.hanning(L4)*.025)
m.ding(65.6,2400,.03,.5);m.click(65.6,.1)
for x in(6.2,37.62,52.25):m.thud(x,.7)
for x in(2.0,13.2,37.6,52.2):m.tick(x,.15)
m.ding(68.9,440,.06,2);m.ding(74.25,660,.06,2);m.ding(74.25,990,.03,2)
m.save('/home/claude/w/tulip/music.wav','/home/claude/w/tulip/sfx.wav')
print('ok')
