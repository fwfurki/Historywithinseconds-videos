import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.0;m=Mix(D,1983);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def beep(tt,f=1000,a=.04,d=.12):
    L=int(d*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,np.sign(np.sin(2*np.pi*f*n))*.5*np.minimum(1,np.minimum(n,d-n)/.005)*a)
def bell(tt,f,a=.03,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.25))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def pluck(tt,f,a=.02,dec=.5):
    L=int(1.5*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.55**h) for h in(1,2,3,4))*np.exp(-n/dec)*(1-np.exp(-n/.004));m.put(m.mus,tt,sig*a)
# ---------- MUSIC: airy synth, tension builds, drops to silence when the engines die ----------
Dm=[73.4,110,146.8]
m.pad(0,11.6,[73.4,110,146.8,220],.03,.5,1.2)
arp=[293.7,349.2,440,587.3,440,349.2]
for i in range(int((11.4-2.6)/.25)):pluck(2.6+i*.25,arp[i%6],.011,.3)
bell(.05,587.3,.03,2.5)
# silence-ish drone for the question
m.pad(11.6,13.9,[55,82.4],.03,.3,.6)
# the mistake: ticking clock pulse that rises
m.pad(13.9,36.0,[73.4,110,146.8,174.6],.022,.6,.6)
m.pulse(13.95,35.9,73.4,104,.05,rise=True)
for i in range(int((35.8-23.7)/.2885)):pluck(23.7+i*.2885,[587.3,523.3,440,523.3][i%4],.009,.2)
m.riser(34.2,36.0,.05)
# the glide: suspended, wind-like pad
m.pad(36.0,51.5,[61.7,92.5,123.5,185],.03,.4,1.0,trem=.25)
for i,(x,f) in enumerate([(41.3,493.9),(41.8,587.3),(42.3,740),(43.3,587.3),(43.8,740),(44.3,987.8)]):pluck(x,f,.013,.9)
# approach + landing: driving pulse
m.pad(51.5,59.25,[55,82.4,110,116.5],.04,.3,.4,trem=5)
m.pulse(51.5,59.2,55,132,.06,rise=True);m.riser(57.4,59.25,.06)
# relief: D major
m.pad(62.2,77.0,[73.4,110,146.8,185,220],.032,1.2,3)
for i,(x,f) in enumerate([(64.3,587.3),(64.8,740),(65.3,880),(66.3,740),(66.8,880),(67.3,1174.7)]):pluck(x,f,.014,.9)
for i,f in enumerate([587.3,440,370,293.7]):bell(69.2+i*1.4,f,.016,2)
# ---------- SFX ----------
cuts=[2.6,5.65,8.5,11.6,13.9,15.5,17.6,19.65,21.65,23.7,29.95,32.5,36.0,36.95,37.85,41.2,44.8,46.6,49.9,51.5,55.0,59.25,62.15,64.2,65.5,68.75]
for x in cuts:m.whoosh(x-.15,.5,.05)
m.whoosh(0,1.5,.3);m.ding(1.3,784,.08);m.ding(1.3,1175,.04)
# jet engines at cruise (low roar + whine) until they spool down
eng=m.flt(nz,60,700)*.012+m.flt(nz,2000,5000)*.0025
m.sfx+=eng*m.env(2.6,11.0,.6,2.0)
L=int(2.4*sr);n=np.arange(L)/sr;whine=np.sin(2*np.pi*np.cumsum(1800*np.exp(-n*.9)+200)/sr)*np.exp(-n/.9)*.02;m.put(m.sfx,9.0,whine)
m.put(m.sfx,10.1,whine*.8)
# wind (gliding): from the silence onward
wind=m.flt(nz,200,1400)*.016*(1+.3*np.sin(2*np.pi*.17*t))
m.sfx+=wind*(m.env(11.0,15.5,1.2,.6)+m.env(36.0,51.5,.8,.8)+m.env(55.0,59.4,.4,.2)*1.4)
# rewind: tape-like falling sweep
tone(m.sfx,13.9,.9,1400,200,.03)
# blank gauge beeps
for i in range(3):beep(15.8+i*.32,1200,.035)
# airport ambience + dipstick slide
m.sfx+=m.flt(nz,150,900)*.005*(m.env(13.9,15.5,.2,.2)+m.env(17.6,19.65,.2,.2)+m.env(32.5,36.0,.2,.3))
nb(m.sfx,18.1,1.0,1500,6000,.03)
# metric: car passes; display click
nb(m.sfx,19.9,1.6,100,900,.08);m.click(21.7,.2);m.ding(21.75,880,.03,.6)
# pencil scratch on the clipboard
for i in range(10):nb(m.sfx,24.3+i*.12,.09,2500,8000,.025)
m.ding(26.65,1320,.05,.9);m.ding(26.7,1760,.025,.9)
tone(m.sfx,28.65,.5,180,150,.04,(1,.6,.4,.3))
# balance scale clunk
m.thud(30.5,.25);m.click(31.0,.15)
# fuel gurgle + counter
for i in range(14):tone(m.sfx,32.8+i*.15+m.rng.random()*.05,.12,300+m.rng.random()*300,600+m.rng.random()*300,.012)
m.counter(33.0,35.3,30,.12)
# seals
for x in(13.95,36.05,55.05):m.thud(x,.6);m.tick(x,.12)
# power down + warning chime
tone(m.sfx,36.4,.9,600,60,.05,(1,.5));
for i in range(3):m.ding(36.9+i*.45,660,.035,.25)
# RAT whir
L=int(3.3*sr);n=np.arange(L)/sr;whir=np.sin(2*np.pi*90*n)*(1+np.sin(2*np.pi*18*n))*.01;m.put(m.sfx,37.9,whir*np.hanning(L))
m.counter(38.2,39.6,25,.12)
m.ding(41.6,523.3,.04,1.5)
# map: pen line + X
nb(m.sfx,44.9,.8,2500,7000,.025);m.thud(45.7,.15)
# Quintal: idea sting
m.ding(47.2,880,.035,1);m.ding(47.25,1318.5,.02,1)
# race day: engines revving + crowd murmur
for a,b in((49.9,55.0),(59.25,64.2)):
    m.sfx+=m.flt(nz,300,2500)*.004*m.env(a,b,.4,.4)
for i in range(6):tone(m.sfx,51.7+i*.5,.45,140,320,.012,(1,.5,.3,.2))
# touchdown: tyre screech, two bangs (tyres), long scrape, spark crackle
nb(m.sfx,59.3,.6,1500,4000,.06);m.thud(59.6,.35);m.thud(59.95,.3)
scr=m.flt(nz,600,3500)*.02*(1+.5*np.sin(2*np.pi*13*t));m.sfx+=scr*m.env(60.0,62.4,.1,.6)
m.sfx+=m.flt(nz,200,800)*.03*m.env(60.0,62.6,.05,.8)
for i in range(40):L=int(.01*sr);m.put(m.sfx,60.1+i*.055+m.rng.random()*.03,m.rng.standard_normal(L)*np.exp(-np.arange(L)/sr/.002)*.03)
# extinguisher hiss + footsteps
nb(m.sfx,62.6,1.4,2500,9000,.03)
m.ding(64.3,440,.04,1.5)
# engines again (it flew on)
m.sfx+=eng*.8*m.env(65.5,68.75,.5,.5)
m.ding(69.0,440,.05,2);m.ding(74.65,660,.05,2);m.ding(74.65,990,.025,2)
m.save('/home/claude/w/gimli/music.wav','/home/claude/w/gimli/sfx.wav')
print('ok')
