import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.7;m=Mix(D,1835);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.25):
    L=int(.9*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.0 for h in(1,2,3,4,5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def fife(tt,f,d=.22,a=.018):
    L=int(d*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.3*np.sin(4*np.pi*f*n)+.08*np.sin(6*np.pi*f*n))*np.minimum(1,n/.02)*np.exp(-n/(d*1.4))*(1+.03*np.sin(2*np.pi*5.5*n));m.put(m.mus,tt,sig*a)
def snare(tt,a=.05):
    L=int(.12*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),1200,7000)[:L]*np.exp(-np.arange(L)/sr/.035);m.put(m.mus,tt,s*a)
def noiseburst(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L]*np.hanning(L);m.put(buf,tt,s*a)
# ---- MUSIC ----
# I: curious, D major plucks (hook + the map)
m.pad(0,15.2,[146.8,220,293.7],.03,.6,.8)
mel=[587.3,659.3,740,880,740,659.3,587.3,493.9]
for i in range(int((15.0-.3)/.5)):pluck(.3+i*.5,mel[i%8]*(.5 if (i//8)%2 else 1),.022)
# fife + snare for the two "armies" (1.6-4.45)
for i,f in enumerate([587.3,740,880,740,587.3,659.3,740,587.3,880,740]):fife(1.7+i*.27,f)
for i in range(11):snare(1.6+i*.27,.04 if i%2 else .06)
# wrong-note sting at "old maps"
for f in(311.1,329.6):m.ding(11.8,f,.03,1.4)
# II: tension (B minor) strip + Toledo + governors
m.pad(15.2,29.45,[123.5,146.8,185],.04,.6,.6,trem=.25)
m.pulse(15.2,19.0,61.7,96,.03,rise=True)
for i,f in enumerate([493.9,587.3,740,659.3,587.3,493.9,440,493.9]):pluck(19.2+i*.5,f,.022,.35)
m.riser(27.0,29.45,.06)
# III: the "war": march with snare and fife (C minor-ish), lighter in tavern
m.pad(29.45,43.65,[130.8,155.6,196],.035,.4,.6)
march=[523.3,622.3,784,622.3,523.3,587.3,622.3,523.3]
for i in range(int((36.2-29.5)/.45)):tt=29.5+i*.45;fife(tt,march[i%8],.3,.014);snare(tt,.045);snare(tt+.225,.02)
for i in range(int((43.5-36.4)/.6)):pluck(36.4+i*.6,[392,349.2,311.1,293.7][i%4],.018,.3)
# IV: Jackson + votes: stately, then the deal (sad)
m.pad(43.65,51.4,[110,164.8,220,277.2],.035,.6,.6)
for i,f in enumerate([440,554.4,659.3,880]):pluck(43.9+i*.35,f,.025,.6)
m.pad(51.4,58.6,[98,116.5,146.8],.04,.5,.8,trem=.2)
for i,f in enumerate([392,349.2,311.1,293.7,261.6]):pluck(51.6+i*.7,f,.02,.6)
# V: the twist — rising major
m.pad(58.6,69.8,[146.8,185,220,293.7],.04,.4,1.0)
m.riser(56.8,58.65,.07)
for i in range(int((69.6-58.8)/.4)):pluck(58.8+i*.4,[587.3,740,880,1174.7,880,740][i%6]*(1 if i<12 else 1.122),.022,.4)
for i in range(int((69.6-63.1)/.8)):m.thud(63.1+i*.8,.05)
# archive: gentle
m.pad(69.8,77.7,[98,146.8,196,246.9],.035,1.0,3.0)
for i,f in enumerate([587.3,493.9,440,392,440,493.9]):pluck(70.0+i*1.1,f,.02,.8)
# ---- SFX ----
cuts=[1.6,4.45,6.55,11.7,15.2,19.0,23.1,25.65,27.9,29.45,31.35,36.3,39.4,42.7,43.65,46.45,51.4,55.55,58.6,61.8,63.1,66.6,69.8]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.4,.3);m.ding(1.35,784,.12);m.ding(1.35,1175,.05)
# field: wind + banners
m.sfx+=m.flt(nz,200,900)*(m.env(1.6,4.45,.2,.3)+m.env(31.35,36.3,.3,.3))*.016
# map room: paper, clock, magnifier
noiseburst(m.sfx,4.6,.35,1500,6000,.08);noiseburst(m.sfx,5.3,.3,1500,6000,.06)
for i in range(int((15.2-4.5)/1.0)):m.click(4.5+i*1.0,.05)
# ruler slide + line drawing
noiseburst(m.sfx,6.8,.9,800,3000,.05)
for i in range(8):m.ding(7.8+i*.42,880+i*90,.012,.2)
for i in range(6):noiseburst(m.sfx,12.0+i*.32,.2,2500,8000,.03)
# strip: flags planted + counter
m.thud(16.8,.25);m.thud(17.1,.25);m.counter(17.2,18.6,12,.18)
m.ding(17.0,1046.5,.04,1.0)
# Toledo: water, gulls, bustle
m.sfx+=m.flt(nz,80,500)*m.env(19.0,23.1,.3,.3)*(1+.5*np.sin(t*1.5))*.03
for x in(19.6,20.7,22.2):L3=int(.3*sr);n3=np.arange(L3)/sr;m.put(m.sfx,x,np.sin(2*np.pi*(1800-600*n3/.3)*n3)*np.hanning(L3)*.012)
m.sfx+=m.flt(nz,300,1800)*m.env(19.5,23.1,.4,.3)*.008
# museum labels shimmer
for x in(23.3,25.85,43.9):
    for j,f in enumerate((1318.5,1568,2093)):m.ding(x+j*.06,f,.02,1.0)
# stare: heartbeat
for i in range(3):m.thud(28.1+i*.5,.18);m.thud(28.3+i*.5,.12)
# seals
for x in(6.65,29.5,58.65):m.thud(x,.7)
# march footsteps
for i in range(int((31.3-29.5)/.45)):m.thud(29.5+i*.45,.1)
# musket shots (over heads) + birds scatter
for i in range(5):m.boom(33.85+i*.12,.18,.5,90);noiseburst(m.sfx,33.85+i*.12,.25,400,4000,.12)
for i in range(10):m.ding(34.2+i*.07,2600+(i%3)*500,.006,.08)
m.ding(35.1,880,.03,.8)
# tavern: murmur, clinks, scuffle, lunge, relief
m.sfx+=m.flt(nz,250,1600)*m.env(36.3,43.65,.3,.3)*(1+.4*np.sin(t*7))*.014
m.ding(36.6,2400,.015,.3);m.ding(37.4,2700,.012,.3)
for i in range(6):m.thud(37.0+i*.45,.12)
noiseburst(m.sfx,40.25,.18,2000,7000,.08);m.thud(40.4,.2)
noiseburst(m.sfx,40.5,.4,600,2000,.05)
m.ding(42.85,659.3,.03,1.0)
# votes: ballots drop, scale creak
for i in range(16):m.click(46.65+i*.1,.07)
noiseburst(m.sfx,47.0,.6,300,900,.03)
# deal: stamp, then wind on the UP
m.thud(51.6,.4);m.ding(51.6,220,.03,.6)
m.sfx+=m.flt(nz,150,1200)*(m.env(53.6,55.55,.4,.2)*.012+m.env(55.55,58.6,.2,.4)*.03)*(1+.5*np.sin(t*.9))
# mine: pick strikes, copper shimmer, iron clunk
for n in range(4):
    tt=58.6+.374+1.496*n
    if tt<61.8:m.ding(tt,2200,.03,.15);m.click(tt,.2)
for i in range(10):m.ding(59.6+i*.13,1568+(i%4)*200,.012,.5)
m.boom(61.85,.25,.4,70);m.thud(61.9,.3)
# copper town: counter + steam
m.counter(63.7,65.7,40,.16)
m.sfx+=m.flt(nz,2000,8000)*m.env(63.1,66.6,.3,.3)*.006
# final: swell
for f in(587.3,740,880,1174.7):m.ding(68.35,f,.03,1.6)
# ribbon ticks
for x in(1.7,6.6,11.8,15.3,31.4,36.4,43.7,58.7,63.2):m.tick(x,.15)
m.ding(70.0,440,.06,2);m.ding(75.65,660,.06,2);m.ding(75.65,990,.03,2)
m.save('/home/claude/w/toledo/music.wav','/home/claude/w/toledo/sfx.wav')
print('ok')
