import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=80.0;m=Mix(D,1944);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def snare(tt,a=.02):
    L=int(.18*sr);n=np.arange(L)/sr;m.put(m.mus,tt,(m.rng.standard_normal(L)*np.exp(-n/.04)*.7+np.sin(2*np.pi*190*n)*np.exp(-n/.03))*a)
def horn(tt,f,d,a=.012):
    L=int(d*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.7**h) for h in(1,2,3,4,5,6));e=np.minimum(1,n/.08)*np.minimum(1,(d-n)/.25);m.put(m.mus,tt,sig*e*a)
def bell(tt,f,a=.03,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.25))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def pluck(tt,f,a=.02,dec=.5):
    L=int(1.5*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.55**h) for h in(1,2,3,4))*np.exp(-n/dec)*(1-np.exp(-n/.004));m.put(m.mus,tt,sig*a)
# ---------- MUSIC: sly 1940s march (snare + low horns), playful pizzicato for the tricks ----------
m.pad(0,16.1,[65.4,98,130.8],.025,.6,.8)
for i in range(int((12.2-2.45)/.25)):
    if i%4 in(0,2,3):snare(2.45+i*.25,.012 if i%4 else .018)
for x,f,d in[(2.5,196,.7),(3.3,261.6,.7),(4.1,329.6,1.2),(5.6,293.7,.7),(6.4,246.9,.7),(7.2,196,1.4)]:horn(x,f,d,.01)
# reveal: playful
for i in range(int((16.0-12.3)/.25)):pluck(12.3+i*.25,[392,523.3,659.3,523.3][i%4],.012,.25)
bell(16.15,523.3,.035,2.2);bell(16.2,784,.02,2.2)
# the men + the job
m.pad(16.1,27.35,[65.4,98,130.8,196],.024,.6,.6)
for i in range(int((27.2-18.3)/.5)):pluck(18.3+i*.5,[261.6,329.6,392,329.6][i%4],.01,.4)
# the three tricks: marching pulse with snare
m.pad(27.35,51.9,[73.4,110,146.8],.02,.4,.6)
m.pulse(27.4,51.8,73.4,112,.045)
for i in range(int((51.8-27.4)/(60/112))):
    if i%2==1:snare(27.4+i*60/112,.01)
for k0 in(27.4,35.2,43.7):
    for j,f in enumerate((293.7,370,440)):pluck(k0+.05+j*.12,f,.016,.6)
# the Rhine: serious build
m.pad(51.9,64.1,[55,82.4,110,130.8],.032,.8,.6)
m.pulse(55.4,64.0,55,96,.05,rise=True);m.riser(62.3,64.1,.05)
# relief + secret
m.pad(64.1,80,[65.4,98,130.8,164.8,196],.03,1.0,3)
for x,f,d in[(64.3,261.6,.9),(65.2,329.6,.9),(66.1,392,1.6),(68.6,349.2,.9),(69.5,329.6,1.8)]:horn(x,f,d,.009)
for i,f in enumerate([523.3,392,329.6,261.6]):bell(72.5+i*1.4,f,.016,2)
# ---------- SFX ----------
cuts=[2.45,5.2,8.6,12.3,16.1,18.3,23.2,27.35,31.6,35.15,39.3,43.65,47.2,49.3,51.9,55.4,59.2,61.25,64.15,68.5,72.1]
for x in cuts:m.whoosh(x-.15,.5,.05)
m.whoosh(0,1.5,.3);m.ding(1.3,784,.08);m.ding(1.3,1175,.04)
# countryside birds + breeze
for a,b in((2.45,16.1),(23.2,27.35),(31.6,35.15),(39.3,43.65),(47.2,49.3),(51.9,68.5)):
    m.sfx+=m.flt(nz,300,1800)*m.env(a,b,.3,.3)*.007
    for i in range(int((b-a)/1.1)):
        L=int(.1*sr);n=np.arange(L)/sr;m.put(m.sfx,a+.3+i*1.1+m.rng.random()*.3,np.sin(2*np.pi*(3200+700*np.sin(n*70))*n)*np.hanning(L)*.008)
# bicycle bell + chain
m.ding(3.0,2400,.03,.25);m.ding(3.15,2400,.025,.25)
for i in range(10):m.click(2.6+i*.25,.03)
# soldiers grunt-free lift: creak + light thump when set down
nb(m.sfx,6.0,.8,200,1200,.04);m.thud(8.2,.15)
# rubber squeak + air hiss (reveal)
for x in(13.3,13.7):tone(m.sfx,x,.25,900,1400,.02,(1,.3))
nb(m.sfx,14.2,1.8,2500,9000,.035)
# compressor chug
for i in range(12):m.thud(13.4+i*.2,.05)
m.ding(18.6,523.3,.04,1.5)
m.counter(19.7,22.5,30,.12)
# night: crickets during setup and sound truck
for a,b in((27.35,31.6),(35.15,39.3)):
    for i in range(int((b-a)*5)):
        L=int(.05*sr);n=np.arange(L)/sr;m.put(m.sfx,a+i*.2+m.rng.random()*.05,np.sin(2*np.pi*4300*n)*(np.sin(2*np.pi*60*n)>0)*np.hanning(L)*.006)
for i in range(3):nb(m.sfx,28.3+i*.9,1.0,2500,9000,.025)
# seals
for x in(27.4,35.2,43.7):m.thud(x,.6);m.tick(x,.12)
# camera shutter (spy plane) + plane drone
m.sfx+=m.flt(nz,80,400)*.01*m.env(31.6,35.15,.5,.5)
m.click(33.65,.4);m.click(33.72,.3)
# speakers: recorded tank rumble + clank
m.sfx+=m.flt(nz,40,300)*.03*m.env(36.6,43.6,.3,.8)
for i in range(14):m.click(37.4+i*.42,.08)
# radio: morse beeps
tt=44.2;pattern=[1,0,0,1,1,0,1,0,0,0,1,1,1,0,1,0,0,1]
for p in pattern:
    d=.18 if p else .07;L=int(d*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,np.sin(2*np.pi*760*n)*np.minimum(1,np.minimum(n,d-n)/.004)*.025);tt+=d+.07
tt=47.3
for p in pattern[::-1]:
    d=.18 if p else .07;L=int(d*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,np.sin(2*np.pi*760*n)*np.minimum(1,np.minimum(n,d-n)/.004)*.018);tt+=d+.07
m.sfx+=m.flt(nz,800,3000)*.003*m.env(43.65,49.3,.2,.2)
# needle + thread
for i in range(8):nb(m.sfx,49.5+i*.3,.12,3000,8000,.02)
# river water
m.sfx+=m.flt(nz,150,1200)*.009*m.env(51.9,68.5,.6,.6)
m.counter(56.0,57.0,6,.15)
# map
m.ding(59.5,659.3,.03,.8);m.ding(60.2,523.3,.03,.8)
# boats + trucks on pontoon
m.sfx+=m.flt(nz,60,350)*.015*m.env(61.25,64.15,.3,.4)
m.counter(64.6,66.8,30,.12)
# crate lid + padlock
m.thud(69.6,.35);m.click(70.1,.3);m.ding(70.15,1800,.02,.2)
m.ding(72.4,440,.05,2);m.ding(77.65,660,.05,2);m.ding(77.65,990,.025,2)
m.save('/home/claude/w/ghost/music.wav','/home/claude/w/ghost/sfx.wav')
print('ok')
