import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=72.6;m=Mix(D,1707);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.3):
    L=int(1.0*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.2 for h in(1,2,3))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
# storm: dark low drone + pulse
m.pad(0,13.15,[73.4,87.3,110],.05,.3,.8,trem=.3)
m.pulse(2.45,10.2,55,96,.05,rise=True)
# explanation: curious, light ticking-clock music (D major), clock-like plucks on the beat
m.pad(13.15,33.9,[146.8,185,220],.035,.8,.8)
k=0;tt=13.3
while tt<33.6:
    f=[587.3,440,493.9,440,659.3,440,554.4,440][k%8];pluck(tt,f,.022,.12);k+=1;tt+=60/132
# rolling clock failing: detuned wobble
m.pad(30.75,33.9,[146.8*0.98,185*1.02],.03,.2,.5,trem=1.2)
# prize & astronomers: noble
m.pad(33.9,39.2,[130.8,164.8,196,261.6],.045,.4,.6)
for i,f in enumerate([261.6,329.6,392,523.3]):pluck(34.1+i*.45,f,.035,.5)
# Harrison: warm rising theme
m.pad(39.2,52.6,[110,138.6,164.8,220],.04,.6,.8)
for i in range(22):pluck(39.4+i*.6,[440,554.4,659.3,554.4,493.9,587.3][i%6],.026,.4)
m.riser(48.3,50.1,.08)
# the fight: tense minor
m.pad(52.6,59.3,[110,130.8,164.8],.045,.3,.6,trem=.4)
m.pulse(52.6,55.3,55,80,.04)
# death: sparse
m.pad(59.3,61.2,[220,261.6],.025,.3,.5)
# ending: hopeful major
m.pad(61.2,72.6,[146.8,185,220,293.7],.045,.8,3.0)
for i,f in enumerate([293.7,370,440,587.3]):pluck(61.4+i*.5,f,.035,.6)
# ---- SFX ----
cuts=[2.45,6.05,10.3,13.15,15.35,17.15,20.95,23.95,27.3,30.75,33.9,37.1,39.2,43.5,46.7,50.05,52.6,55.35,59.3,61.2,64.85]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.8,.3);m.ding(2.0,587,.12);m.ding(2.0,880,.05)
# storm: wind, rain, waves, thunder
m.sfx+=m.flt(nz,300,2400)*m.env(0.5,10.3,.8,.6)*(1+.4*np.sin(t*1.3))*.035
m.sfx+=m.flt(nz,2000,8000)*m.env(2.45,10.3,.3,.4)*.02
m.sfx+=m.flt(nz,60,300)*m.env(2.45,10.3,.3,.6)*(1+.6*np.sin(t*1.1))*.05
for x in(2.85,5.95,9.05):m.boom(x,.35,1.4,45)
m.thud(5.4,.6);m.boom(5.5,.4,1.0,70)
m.counter(6.6,9.5,38,.12)
# cabin creak + lantern
for i in range(3):L=int(.8*sr);n=np.arange(L)/sr;m.put(m.sfx,10.5+i*.9,np.sin(2*np.pi*(140+50*np.sin(n*5))*n)*np.hanning(L)*.025)
# deck: gulls, gentle waves
m.sfx+=m.flt(nz,80,500)*(m.env(13.15,15.35,.3,.3)+m.env(23.95,27.3,.3,.3)+m.env(46.7,50.05,.3,.3)+m.env(61.2,64.85,.3,.5))*.03
for x in(13.6,24.4,47.3,61.9):L=int(.35*sr);n=np.arange(L)/sr;m.put(m.sfx,x,np.sin(2*np.pi*(1800-600*n/.35)*n)*np.hanning(L)*.02)
# globe lines: soft shimmer
for i in range(7):m.ding(15.4+i*.22,1047+i*80,.015,.6)
for i in range(6):m.ding(17.3+i*.2,880+i*60,.015,.6)
m.ding(19.0,1319,.04,1.2)
# 15 degrees: tick
for i in range(10):m.tick(21.1+i*.28,.07)
m.ding(21.4,988,.03,1.0)
# clocks: London hand moves
for i in range(18):m.tick(25.35+i*.067,.05)
m.ding(26.15,1568,.04,1.2)
m.whoosh(27.7,1.5,.08)
# rolling ship: creaks, pendulum ticks, clock stops (clunk)
for i in range(8):m.tick(30.85+i*.16,.08)
m.thud(32.75,.35);m.click(32.75,.2)
for i in range(2):L=int(1.2*sr);n=np.arange(L)/sr;m.put(m.sfx,31.0+i*1.4,np.sin(2*np.pi*(120+40*np.sin(n*4))*n)*np.hanning(L)*.03)
# prize: scroll unroll + counter + coins
L=int(.6*sr);n=np.arange(L)/sr;m.put(m.sfx,34.1,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),1200,6000)[:L]*np.hanning(L)*.08)
m.counter(35.8,36.9,30,.12);m.ding(36.95,2093,.04,.8)
# night crickets
for i in range(10):L=int(.06*sr);n=np.arange(L)/sr;m.put(m.sfx,37.2+i*.2,np.sin(2*np.pi*4200*n)*np.hanning(L)*.01)
# plinth shimmer, workshop ticking
for f in(784,1175):m.ding(39.4,f,.03,1.5)
for i in range(int(3.1/.2)):m.tick(43.6+i*.2,.06)
for f in(1319,1760):m.ding(45.4,f,.035,1.2)
# five seconds: ticks + counter
for i in range(5):m.click(50.4+i*.22,.2)
m.ding(51.5,1568,.05,1.4)
# board: murmur no
m.sfx+=m.flt(nz,250,1300)*m.env(52.6,55.35,.3,.3)*.015
# paid: coins
for i in range(6):m.ding(56.4+i*.1,2400+i*90,.03,.25)
m.thud(56.9,.25)
# empty: clock ticking slow
for i in range(5):m.tick(59.4+i*.4,.08)
for x in(13.3,39.36,52.75):m.thud(x,.7)
for x in(2.5,34.0,39.4,46.8,55.5,59.4):m.tick(x,.15)
m.ding(65.1,440,.06,2);m.ding(70.45,660,.06,2);m.ding(70.45,990,.03,2)
m.save('/home/claude/w/longitude/music.wav','/home/claude/w/longitude/sfx.wav')
print('ok')
