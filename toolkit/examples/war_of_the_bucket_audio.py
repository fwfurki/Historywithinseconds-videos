import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.5;m=Mix(D,1325);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.25,buf=None):
    L=int(1.0*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.9**h)/h for h in(1,2,3,4,5,6))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus if buf is None else buf,tt,sig*a)
def bell(tt,f,a=.03,dec=1.5,buf=None):
    L=int(2.5*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.4)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.2))*np.exp(-n/dec);m.put(m.mus if buf is None else buf,tt,sig*a)
def flute(tt,f,d,a=.02):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.006*np.sin(2*np.pi*5.5*n)*np.minimum(1,n/.3);ph=2*np.pi*f*np.cumsum(vib)/sr
    sig=(np.sin(ph)+.25*np.sin(2*ph)+.1*np.sin(3*ph))*np.minimum(1,n/.06)*np.minimum(1,(d-n)/.12);m.put(m.mus,tt,sig*a)
def horn(tt,f,d,a=.03,buf=None):
    L=int(d*sr);n=np.arange(L)/sr;ph=2*np.pi*f*n;sig=sum(np.sin(h*ph)*(1/h)**.8 for h in range(1,9))*np.minimum(1,n/.08)*np.minimum(1,(d-n)/.2)
    sig=m.flt(np.concatenate([sig,np.zeros(m.N-L)]),0,2200)[:L];m.put(m.mus if buf is None else buf,tt,sig*a)
def drum(tt,a=.3,f=90):
    L=int(.5*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*np.exp(-n*6)+f*.6)*n)*np.exp(-n/.14)+m.rng.standard_normal(L)*np.exp(-n/.02)*.25;m.put(m.mus,tt,sig*a)
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L]*np.hanning(L);m.put(buf,tt,s*a)
def hoof(tt,a=.12):
    L=int(.12*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(180*np.exp(-n*30)+90)*n)*np.exp(-n/.025)+m.rng.standard_normal(L)*np.exp(-n/.006)*.4;m.put(m.sfx,tt,sig*a)
Dd=[146.8,164.8,174.6,196,220,246.9,261.6,293.7]  # D dorian
# ---------------- MUSIC ----------------
# hook: low drone + deep drum
m.pad(0,7.1,[73.4,110,146.8],.04,.4,1.0)
for x in(.05,1.6,3.4,5.2):drum(x,.35,70)
bell(3.45,587.3,.03,2.5);bell(3.45,880,.015,2.5)
# map: lute in D dorian
m.pad(7.1,15.8,[73.4,110,146.8],.025,.6,.6)
mel=[0,2,4,3,4,2,1,0,4,5,7,5,4,3,2,1]
for i in range(int((15.6-7.2)/.27)):pluck(7.2+i*.27,Dd[mel[i%16]],.018,.3)
for i in range(int((15.6-7.2)/1.08)):pluck(7.2+i*1.08,73.4,.03,.6)
# legend: sneaky low plucks, then war drums
m.pad(15.8,23.3,[73.4,87.3,110],.03,.4,.4)
for i in range(int((19.9-15.9)/.34)):pluck(15.9+i*.34,[146.8,174.6,164.8,130.8][i%4],.022,.12)
for i in range(int((23.2-20.0)/.25)):drum(20.0+i*.25,.12+.1*(i%4==0),110)
horn(20.2,146.8,1.2,.025);horn(21.6,174.6,1.4,.025)
# not true: hard stop
# truth / march build
m.pad(24.7,42.3,[73.4,110,146.8,220],.03,1.5,.6)
for i in range(int((42.2-24.8)/.5)):drum(24.8+i*.5,.1+.08*(i%2==0)+.1*(i/(35)),95)
for i in range(int((42.2-30.6)/.25)):pluck(30.6+i*.25,Dd[[0,0,4,0,3,0,2,1][i%8]]/2,.02,.15)
m.riser(40.3,42.4,.06)
# battle: fast drums, horns at the charge
m.pad(42.35,51.0,[73.4,110,146.8,174.6],.035,.3,.8,trem=6)
for i in range(int((50.8-42.4)/.125)):drum(42.4+i*.125,.06+.1*(i%4==0),120)
horn(44.25,146.8,.5,.04);horn(44.8,196,.5,.04);horn(45.3,220,1.2,.045)
m.riser(49.0,51.0,.05)
# the race: lively, mocking major dance (D major)
m.pad(51.0,60.8,[73.4,110,146.8,185],.025,.4,.8)
dance=[293.7,370,440,370,329.6,293.7,329.6,370,440,493.9,440,370,329.6,370,293.7,220]
for i in range(int((60.6-51.1)/.22)):pluck(51.1+i*.22,dance[i%16],.02,.18)
for i in range(int((60.6-51.1)/.44)):drum(51.1+i*.44,.08+.05*(i%2==0),130)
# the poet: gentle lute + recorder
m.pad(60.8,69.7,[73.4,110,146.8,220],.03,.8,1.0)
for i in range(int((69.4-60.9)/.4)):pluck(60.9+i*.4,[146.8,220,293.7,220][i%4],.016,.5)
for k,(f,d) in enumerate([(587.3,1.2),(523.3,.6),(440,1.2),(493.9,.6),(440,1.8),(392,.8),(440,1.6)]):flute(61.2+sum(x[1] for x in[(587.3,1.2),(523.3,.6),(440,1.2),(493.9,.6),(440,1.8),(392,.8),(440,1.6)][:k]),f,d*.95,.012)
# archive
m.pad(69.7,77.5,[73.4,110,146.8,220],.035,1.0,3.0)
for i,f in enumerate([587.3,440,523.3,440,293.7]):bell(69.9+i*1.3,f,.016,2)
# ---------------- SFX ----------------
cuts=[1.6,3.4,7.1,15.8,20.0,23.35,24.65,30.55,33.65,36.15,39.95,42.35,44.2,46.8,50.95,53.15,56.15,58.65,60.8,64.2,67.4,69.7]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.5,.35);m.ding(1.35,784,.1);m.ding(1.35,1175,.05)
# hook: wind over the field, counter clicks
m.sfx+=m.flt(nz,200,1200)*m.env(1.6,3.4,.3,.3)*.03
m.counter(1.7,3.0,20,.18)
# museum shimmer
for x in(3.5,4.6):
    for j,f in enumerate((1318.5,1568,2093)):m.ding(x+j*.06,f,.02,1.0)
# map: crown + tiara chimes, rivalry crackle
for j,f in enumerate((1568,2093,2637)):m.ding(12.2+j*.05,f,.025,.9)
for j,f in enumerate((1175,1568,1976)):m.ding(14.1+j*.05,f,.025,.9)
for i in range(10):m.click(9.8+i*.12+m.rng.random()*.05,.08)
# legend: sneaking footsteps, rope creak, bucket clunk, running
for i in range(6):nb(m.sfx,15.9+i*.32,.08,300,1500,.05)
nb(m.sfx,17.9,.6,600,1400,.05);m.thud(18.6,.25)
for i in range(6):nb(m.sfx,18.9+i*.18,.07,300,2000,.07)
# gate opening + marching
nb(m.sfx,20.0,1.5,80,400,.12)
for i in range(int((23.2-20.4)/.5)):nb(m.sfx,20.4+i*.5,.12,150,900,.08)
# not true: record-stop dun
m.boom(23.4,.3,.6,70)
# castle: flags flap
m.sfx+=m.flt(nz,400,2500)*m.env(26.8,28.8,.2,.3)*(1+.6*np.sin(t*11))*.012
m.ding(28.0,880,.03,1.0)
# armies: march + counters
for i in range(int((36.1-30.6)/.5)):nb(m.sfx,30.6+i*.5,.12,120,800,.1)
m.counter(30.8,33.0,30,.16);m.counter(33.8,35.3,24,.16)
for i in range(int((36.1-33.7)/.6)):hoof(33.7+i*.6,.07);hoof(33.7+i*.6+.3,.06)
# militia murmur, pros clank
m.sfx+=m.flt(nz,300,1500)*m.env(36.2,39.9,.3,.3)*(1+.5*np.sin(t*4))*.012
for i in range(6):m.ding(40.1+i*.35,2600+(i%3)*300,.012,.15)
# seals
for x in(7.2,23.4,42.4):m.thud(x,.7)
# charge: galloping hooves (rising), rout: running + shouts
for i in range(int((51.0-44.2)/.36)):
    tt=44.2+i*.36;g=.09 if tt<46.8 else .06
    hoof(tt,g);hoof(tt+.08,g*.8);hoof(tt+.16,g*.9)
m.sfx+=m.flt(nz,80,500)*m.env(44.2,47.0,.4,.6)*.05
for i in range(12):nb(m.sfx,47.0+i*.3,.09,300,2200,.05)
for i in range(3):nb(m.sfx,47.5+i*.9,.4,600,1800,.04)
# walls: gate thud; race hooves + cheering crowd
m.boom(53.0,.12,.5,60)
for i in range(int((56.1-53.2)/.3)):hoof(53.2+i*.3,.08);hoof(53.2+i*.3+.07,.06)
m.sfx+=m.flt(nz,500,3000)*m.env(53.2,56.1,.3,.5)*(1+.6*np.sin(t*7)*np.sin(t*2.3))*.03
# well: rope + clunk, laughs (noisy bursts), horses walk off
nb(m.sfx,56.8,.7,500,1300,.05);m.thud(57.7,.25);m.ding(58.6,1568,.03,.6)
for i in range(4):nb(m.sfx,58.0+i*.18,.12,700,2500,.04)
for i in range(int((60.8-58.8)/.5)):hoof(58.8+i*.5,.06);hoof(58.8+i*.5+.25,.05)
# poet: quill scratching + page
for i in range(14):nb(m.sfx,61.0+i*.22,.09,3000,8000,.025)
nb(m.sfx,64.1,.5,1500,6000,.05)
for j,f in enumerate((1318.5,1568,2093)):m.ding(61.0+j*.06,f,.02,1.0)
# today: museum ambience, chime
m.ding(67.5,1046.5,.04,1.4)
# ribbon ticks
for x in(1.7,15.9,24.7,42.4,60.9,67.5):m.tick(x,.15)
m.ding(69.9,440,.06,2);m.ding(75.45,660,.06,2);m.ding(75.45,990,.03,2)
m.save('/home/claude/w/bucket/music.wav','/home/claude/w/bucket/sfx.wav')
print('ok')
