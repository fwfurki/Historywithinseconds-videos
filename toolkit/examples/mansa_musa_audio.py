import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.2;m=Mix(D,41);t=m.t;nz=m.noise()
# music: warm desert modal pads (D Phrygian colour), hand-drum pulse; builds at the gifts, uneasy at the crash, calm wonder at the end
m.pad(0,15.4,[73.4,110,146.8,155.6],.05,1.2,.8,trem=.15)
m.pulse(3.3,15.3,73.4,84,.035)
m.pad(15.4,26.35,[73.4,110,146.8,174.6],.055,.6,.6,trem=.2)
m.pulse(15.4,26.3,73.4,92,.04)
for k in range(int((26.3-15.4)/(60/92))):m.put(m.mus,15.4+k*(60/92)+(60/92)/2,m.flt(m.rng.standard_normal(int(.06*sr)),800,4000)[:int(.06*sr)]*np.exp(-np.arange(int(.06*sr))/sr/.015)*.04)
m.pad(26.35,34.75,[65.4,98,130.8,155.6],.06,.5,.5,trem=.25)
m.riser(32.5,34.75,.12)
m.pad(34.75,42.0,[73.4,110,146.8,185],.06,.4,.5,trem=.3)
m.pulse(34.75,41.9,73.4,104,.05,rise=True)
m.pad(42.0,59.2,[61.7,92.5,123.5,130.8],.06,.4,.6,trem=.2)
m.pulse(46.4,54.6,61.7,76,.04)
m.pad(59.2,69.1,[73.4,110,146.8,220],.05,.8,1.0,trem=.12)
m.pad(69.1,77.2,[73.4,110,146.8,293.7],.045,.8,2.5)
cuts=[3.3,5.8,10.95,15.4,21.25,26.35,30.5,31.6,34.75,38.3,39.7,42.0,46.4,50.5,54.6,59.2,61.8,65.35,69.1]
for tt in cuts:m.whoosh(tt-.15,.5,.07)
m.whoosh(0,2.2,.3);m.ding(2.2,784,.14);m.ding(2.2,1175,.05)
# hook: coins bouncing on stone
r=np.random.default_rng(5)
for k in range(14):m.ding(3.5+r.random()*2.2,2600+r.random()*1400,.025,.15)
# city murmur
m.sfx+=m.flt(nz,180,1200)*(m.env(3.3,5.8,.3,.3)+m.env(34.75,42.0,.3,.3))*.016
# plinth: shimmer
m.ding(6.0,1568,.04,1.5);m.ding(6.3,2093,.03,1.5)
# river water
m.sfx+=m.flt(nz,600,5000)*m.env(10.95,15.4,.4,.4)*(1+.4*np.sin(2*np.pi*.7*t))*.012
for k in range(5):m.ding(11.5+k*.8,3200+k*200,.02,.2)
# map route line + pins
m.sfx+=m.flt(nz,2000,7000)*m.env(16.0,20.8,.3,.3)*.006
m.ding(19.2,660,.06,.8);m.ding(20.6,880,.06,.8)
# desert wind + camel bells
m.sfx+=m.flt(nz,200,1500)*(1+.5*np.sin(2*np.pi*.2*t))*(m.env(21.25,26.35,.6,.6)+m.env(65.35,69.1,.6,.8))*.03
for k in range(8):m.ding(21.6+k*.6,1400+(k%3)*120,.03,.25)
# court: hush + refuse / bow chord
m.thud(30.7,.35);m.ding(32.0,523,.06,2);m.ding(32.0,784,.05,2);m.ding(32.0,1047,.03,2)
# gifts: coin cascades
for k in range(30):m.ding(35.2+k*.22,2400+r.random()*1600,.02,.12)
for k in range(30):m.ding(39.8+k*.07,2200+r.random()*1800,.018,.1)
# the catch: nuggets piling, a low falling tone
for k in range(20):m.click(43.0+k*.15,.1)
L=int(1.6*sr);n=np.arange(L)/sr;m.put(m.sfx,44.8,np.sin(2*np.pi*np.cumsum(220*np.exp(-n*.8))/sr)*np.exp(-n/.9)*.05)
# scale: coins stacking, then 3 coins slide away
for k in range(25):m.click(47.6+k*.14,.12)
m.counter(47.6,51.1,25,.16)
for k in range(3):m.ding(52.6+k*.15,1900,.04,.2)
m.counter(52.7,53.3,3,.18)
# historian: quill scratch
m.sfx+=m.flt(nz,3000,8000)*m.env(55.2,58.8,.2,.2)*(np.sin(2*np.pi*3*t)>0)*.008
# atlas unroll
m.whoosh(59.3,1.2,.12,up=False);m.ding(62.0,1047,.05,1.5)
for tt in(5.85,15.45,34.8,42.05):m.thud(tt,.7)
for tt in(3.4,54.7,59.3):m.tick(tt,.15)
m.ding(69.4,440,.06,2);m.ding(74.85,660,.06,2);m.ding(74.85,990,.03,2)
m.save('/home/claude/w/musa/music.wav','/home/claude/w/musa/sfx.wav')
print('ok')
