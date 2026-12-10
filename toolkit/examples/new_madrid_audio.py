import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=76.4;m=Mix(D,1811);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def cello(tt,f,d,a=.011):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.004*np.sin(2*np.pi*5.2*n);ph=2*np.pi*f*np.cumsum(vib)/sr
    sig=sum(np.sin(ph*h)*(.75**h) for h in range(1,7));e=np.minimum(1,n/.15)*np.minimum(1,(d-n)/.3).clip(0,1);m.put(m.mus,tt,sig*e*a)
def bell(tt,f,a=.02,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def drum(tt,a=.05,f=55):
    L=int(.8*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*np.exp(-n*5)+f*.6)*n)*np.exp(-n/.22);m.put(m.mus,tt,sig*a)
def rumble(a,b,amp,lo=25,hi=160):
    m.sfx[:]+=m.flt(nz,lo,hi)*m.env(a,b,.5,1.0)*amp*(1+.4*np.sin(2*np.pi*3.1*t))
def creak(tt,a=.012):tone(m.sfx,tt,.45,180+m.rng.random()*80,120,a,(1,.6,.5,.4,.3))
# ---------- MUSIC ----------
# hook: river, mysterious
m.pad(0,7.15,[73.4,110,146.8],.018,1.0,1.0)
for x,f in[(1.5,146.8),(4.3,130.8)]:cello(x,f,2.8,.010)
bell(.1,587.3,.02);bell(.6,880,.01)
# night: hushed
m.pad(7.15,10.95,[73.4,87.3,110],.016,.6,.4)
for x,f in [(7.4,440),(8.6,523.3),(9.8,440)]:bell(x,f,.008,1.2)
# quake I (10.95-19.85): heartbeat drums, low strings
for j in range(int((19.85-10.95)/.6)):drum(10.95+j*.6,.05 if j%2==0 else .03)
for x,f in[(10.95,55),(14.3,58.3),(17.2,49)]:cello(x,f,3.4,.012)
m.pad(10.95,19.85,[55,82.4,110],.012,1,1)
# calm town (19.85-23.85)
m.pad(19.85,23.85,[98,146.8,196],.014,1,1)
for i,f in enumerate([293.7,349.2,440,392]):bell(20.1+i*.9,f,.012,1.4)
# three quakes + destroy (23.85-34)
m.pad(23.85,34,[73.4,110,146.8],.012,1,1)
for x in(24.3,26.9,28.9):drum(x,.08,45);drum(x+.3,.05,45)
m.riser(26.2,28.8,.04)
for j in range(int((34-28.8)/.4)):drum(28.8+j*.4,.045)
for x,f in[(28.8,49),(31.3,55)]:cello(x,f,2.6,.013)
# river (34-40.45)
m.pad(34,40.45,[87.3,130.8,174.6],.013,1,1)
for x,f in[(34,87.3),(37.2,98)]:cello(x,f,3.2,.011)
# sink + lake (40.45-46.85)
m.pad(40.45,46.85,[65.4,98,130.8],.014,1,1)
for i,f in enumerate([392,493.9,587.3]):bell(43.8+i*.4,f,.014,1.6)
# far away (46.85-53)
m.pad(46.85,53,[73.4,110,146.8,220],.012,1,1)
for j in range(int((53-46.85)/.6)):m.put(m.mus,46.85+j*.6,np.sin(2*np.pi*880*np.arange(int(.05*sr))/sr)*np.exp(-np.arange(int(.05*sr))/sr/.015)*.008)
# the reason (53-63.4): deep, mysterious
m.pad(53,63.4,[55,82.4,110,164.8],.014,1.5,1.5,trem=.25)
for x,f in[(53,55),(56.5,58.3),(60,49)]:cello(x,f,3.4,.012)
m.riser(58.6,61.0,.035)
# few / today (63.4-69.7)
m.pad(63.4,69.7,[73.4,110,146.8],.014,1,1)
for i,f in enumerate([293.7,440,587.3]):bell(66.2+i*.5,f,.014,1.8)
# archive
m.pad(69.7,D,[73.4,110,146.8,174.6],.04,1.0,2.5)
for i,f in enumerate([293.7,349.2,440,587.3]):bell(69.9+i*.35,f,.028,2.0)
for i,f in enumerate([587.3,740,880,1174.7]):bell(74.15+i*.28,f,.022,2.0)
# ---------- SFX ----------
cuts=[1.48,4.6,7.15,10.95,13.6,16.45,19.85,23.85,28.8,34.0,37.2,40.45,43.6,46.85,48.35,50.45,53.0,57.2,63.4,65.9,69.7]
for x in cuts:m.whoosh(x-.15,.5,.03)
m.whoosh(0,1.3,.25);m.ding(1.2,784,.05);m.ding(1.2,1175,.025)
# river lapping
m.sfx+=m.flt(nz,200,900)*m.env(1.48,7.15,.4,.5)*(.006+.003*np.sin(2*np.pi*.7*t))
for x in(3.3,3.8,5.0,5.6):nb(m.sfx,x,.4,300,1400,.02)
# night crickets
for i in range(10):tone(m.sfx,7.4+i*.36,.1,4300,4350,.004,(1,))
# ground rolls
rumble(10.95,19.9,.09);m.boom(10.95,.35,1.5,40)
for x in(11.4,12.0,12.7,13.3,14.0,14.6):creak(x)
# chimney stones fall (fall=ss(.2,1.6) from 13.6)
for i,x in enumerate([14.1,14.35,14.6,14.85,15.05,15.25]):m.thud(x,.25);m.click(x,.08)
# tree snap + fall
nb(m.sfx,15.0,.12,800,6000,.12);m.click(15.0,.4);m.click(15.06,.3);m.thud(15.95,.45)
# sand blows: hiss + gurgle
m.sfx+=m.flt(nz,1500,7000)*m.env(16.6,19.85,.3,.4)*.012
for x in(16.55,17.05,17.55,18.05):nb(m.sfx,x,.5,150,900,.05)
# calm town
for x in(20.3,21.1,22.0,22.9):tone(m.sfx,x,.2,2600,3300,.006,(1,.3))
# stone tablets rise
for x in(24.0,26.85,28.85):rumble(x,x+.9,.06);m.thud(x+.8,.4)
for x in(24.3,27.1,29.1):m.click(x,.15);m.click(x+.05,.1)
# biggest quake: town destroyed
m.boom(28.85,.6,1.8,38);rumble(28.85,34.0,.12)
for x in(29.3,29.8,30.4,31.0,31.6,32.2):creak(x,.014);m.thud(x+.15,.2)
# wave rushes upstream
w=m.flt(nz,120,1600)*m.env(34.0,37.3,.8,.6)*.035;m.sfx+=w
m.whoosh(34.3,2.6,.08)
# diagram
m.ding(37.3,523.3,.025,.8);m.whoosh(38.4,1.8,.05)
# ground drops
rumble(40.6,43.0,.09);m.boom(40.8,.3,1.2,35)
for x in(40.9,41.4,42.0):nb(m.sfx,x,.25,300,3000,.03)
# lake fills
m.sfx+=m.flt(nz,250,1400)*m.env(43.6,46.0,.6,.8)*.022
m.ding(44.4,659.3,.03,1.2)
# map rings
for x in(46.9,47.45,48.0):m.ding(x,440,.015,.6)
# chimney falls in Cincinnati
rumble(48.35,50.2,.05)
for i in range(8):m.click(48.9+i*.11,.2);m.thud(48.9+i*.11,.12)
m.counter(48.7,50.1,30,.06)
# cities
for x,f in((50.45,659.3),(51.45,784),(52.05,987.8)):m.ding(x,f,.03,.9)
# seals
for x in(7.17,34.02,53.02):m.thud(x,.55);m.tick(x,.12)
# plate edge dots + line
for i in range(16):m.tick(53.7+i*.12,.03)
m.whoosh(55.6,1.0,.05)
# rift slip
m.whoosh(57.3,1.2,.04);rumble(60.6,61.8,.1);m.thud(61.0,.4)
# few: birds + wind
m.sfx+=m.flt(nz,300,1500)*m.env(63.4,65.9,.4,.4)*.006
for x in(63.7,64.4,65.1):tone(m.sfx,x,.2,2500,3300,.006,(1,.3))
# today: city hum + shimmer
m.sfx+=m.flt(nz,80,500)*m.env(65.9,69.7,.5,.5)*.01
for i in range(6):m.ding(66.7+i*.2,1200+i*90,.006,.5)
m.ding(70.0,440,.035,2);m.ding(74.15,660,.035,2);m.ding(74.15,990,.018,2)
m.save('/home/claude/w/nm/music.wav','/home/claude/w/nm/sfx.wav')
print('ok')
