import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=75.4;m=Mix(D,1859);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2),vib=0):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d)*(1+vib*np.sin(2*np.pi*6*n));ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def pluck(tt,f,a=.014,dec=.45):
    L=int(1.3*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.65**h) for h in range(1,7))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.02,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def drum(tt,a=.05,f=60):
    L=int(.7*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*np.exp(-n*5)+f*.6)*n)*np.exp(-n/.18);m.put(m.mus,tt,sig*a)
def cello(tt,f,d,a=.011):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.004*np.sin(2*np.pi*5.2*n);ph=2*np.pi*f*np.cumsum(vib)/sr
    sig=sum(np.sin(ph*h)*(.75**h) for h in range(1,7));e=np.minimum(1,n/.15)*np.minimum(1,(d-n)/.3).clip(0,1);m.put(m.mus,tt,sig*e*a)
G=[196,246.9,293.7,392];C=[130.8,164.8,196,261.6];D_=[146.8,185,220,293.7];Em=[164.8,196,246.9,329.6];Am=[110,130.8,164.8,220];B7=[123.5,155.6,185,246.9]
B=60/104.
def arps(a,b,prog,amp=.012,mul=2):
    i=0;x=a
    while x<b-.05:
        ch=prog[(i//8)%len(prog)];pluck(x,ch[[0,1,2,3,2,1,2,1][i%8]]*mul/2,amp);i+=1;x+=B/2
# ---------- MUSIC ----------
m.pad(0,1.66,[98,146.8,196],.02,.4,.6);bell(.1,587.3,.02);bell(.5,880,.012)
arps(1.66,4.56,[G,C],.011)
# ominous turn: the war
m.pad(4.56,7.33,[82.4,123.5,164.8],.016,.3,.6);cello(4.6,82.4,2.7,.013);drum(4.6,.06,50)
# story (7.33-20.54): pastoral, slightly wistful
arps(7.33,20.54,[G,Em,C,D_],.010)
for x,f in[(7.4,98),(11.4,82.4),(15.4,65.4),(19.0,73.4)]:cello(x,f,3.9,.008)
# invasion (20.54-39.47): minor, quickening
arps(20.54,30.1,[Em,C,Am,B7],.011)
m.pad(20.54,39.47,[82.4,123.5,164.8],.011,1,1)
for j in range(int((39.47-30.1)/(B/2))):
    x=30.1+j*B/2
    if j%2==0:drum(x,.035,58)
arps(30.1,39.47,[Em,Am,C,B7],.012)
m.riser(36.5,39.4,.04)
# the war (39.47-53): drums + low strings
for j in range(int((48.9-39.47)/(B))):drum(39.47+j*B,.05,52)
for x,f in[(39.5,82.4),(43.5,73.4)]:cello(x,f,3.9,.012)
m.pad(44.9,48.9,[61.7,92.5,123.5],.016,.3,.6)
# twist sting
bell(46.6,329.6,.03,1.8);bell(46.6,493.9,.02,1.8)
arps(48.9,53,[Em,C,Am,B7],.012);m.pad(48.9,53,[82.4,123.5,164.8],.012,1,1)
# lab: eerie
m.pad(53,56.88,[110,155.6,207.7],.012,1,.8,trem=3)
for i,f in enumerate([659.3,622.3,587.3]):bell(53.3+i*1.1,f,.01,1.2)
# collapse + recovery
tone(m.mus,56.9,1.7,220,110,.02,(1,.5,.3))
arps(58.63,65.07,[Em,C,G,D_],.011);m.riser(58.6,60.6,.03)
for x,f in[(60.7,82.4),(62.9,65.4)]:cello(x,f,2.3,.009)
# full circle (65.07-68.6): gentle
arps(65.07,68.6,[G,C],.010);for_bells=[587.3,740,880]
for i,f in enumerate(for_bells):bell(65.3+i*.45,f,.014,1.6)
# archive
m.pad(68.6,D,[98,146.8,196,246.9],.04,1.0,2.5)
for i,f in enumerate([392,493.9,587.3,784]):bell(68.8+i*.35,f,.028,2.0)
for i,f in enumerate([587.3,740,880,1174.7]):bell(73.15+i*.28,f,.022,2.0)
# ---------- SFX ----------
cuts=[1.66,4.56,7.33,10.0,12.12,14.55,17.6,20.54,22.95,25.8,28.0,30.1,35.78,39.47,44.9,48.9,53.0,56.88,58.63,60.67,65.07,68.6]
for x in cuts:m.whoosh(x-.15,.5,.03)
m.whoosh(0,1.3,.25);m.ding(1.2,784,.05);m.ding(1.2,1175,.025)
# estate birds
for x in(2.0,2.6,3.3,3.9):tone(m.sfx,x,.18,2800,3600,.007,(1,.3))
# rabbit stampede patter
for i in range(70):x=4.7+i*.037+m.rng.random()*.02;m.thud(x,.03+.05*(i/70))
m.sfx+=m.flt(nz,150,900)*m.env(4.6,7.3,.6,.5)*.01
# museum ding
m.ding(7.6,523.3,.03,1.4)
# sheep bleats
for x in(10.6,11.5):tone(m.sfx,x,.55,330,300,.012,(1,.6,.4,.3),vib=.05)
# sea + creaks
m.sfx+=m.flt(nz,150,1200)*m.env(12.12,14.55,.3,.3)*(.012+.006*np.sin(2*np.pi*.5*t))
for x in(12.6,13.6):tone(m.sfx,x,.5,160,120,.01,(1,.6,.5,.4))
# dock: gulls, cage creak, counter
for x in(14.7,16.4):tone(m.sfx,x,.35,1400,900,.006,(1,.5,.3),vib=.08)
tone(m.sfx,15.05,.6,240,150,.012,(1,.7,.5,.3));m.counter(14.95,17.25,24,.07)
for i in range(10):m.thud(15.4+i*.17,.05)
# quill scratch
for i in range(14):nb(m.sfx,17.8+i*.16,.1,2500,8000,.012)
# seals
for x in(7.35,20.56,39.49):m.thud(x,.55);m.tick(x,.12)
# grass wind + patter
m.sfx+=m.flt(nz,300,1800)*m.env(20.54,30.1,.6,.6)*.006
for i in range(20):m.thud(20.7+i*.11,.03)
# burrow: month ticks + squeaks
for i in range(1,13):
    u=i/12.;lo,hi=0.,1.
    for _ in range(30):
        mid=(lo+hi)/2;v=mid*mid*(3-2*mid)
        if v<u:lo=mid
        else:hi=mid
    m.tick(22.95+.2+lo*2.5,.06)
for x in(23.6,24.4,25.1):tone(m.sfx,x,.12,2200,2600,.004,(1,.3))
# munching
for i in range(18):nb(m.sfx,25.9+i*.11,.05,1500,6000,.015)
# map spread: rumble whoosh + counter
m.whoosh(30.2,5.4,.04);m.counter(30.5,31.7,30,.06);m.ding(31.8,880,.03,.8)
m.counter(35.8,39.1,38,.05)
# fence building: hammer thuds + wire twang
x=39.6
while x<44.8:m.thud(x,.22);m.click(x,.1);x+=.42
for x in(40.5,42.3,44.0):tone(m.sfx,x,.5,700,690,.008,(1,.5,.3,.2))
m.counter(40.1,44.1,38,.05)
# twist: wind + sting
m.sfx+=m.flt(nz,200,1200)*m.env(44.9,48.9,.5,.5)*.01;m.boom(46.55,.25,1.0,45)
# millions: rustle + counter
m.sfx+=m.flt(nz,800,4000)*m.env(48.9,53.0,.6,.5)*.01;m.counter(49.2,51.9,38,.06)
# lab: glass clinks + bubbles
for x in(53.4,54.2,55.6):m.ding(x,2400,.012,.25)
for i in range(16):tone(m.sfx,53.2+i*.22,.06,500+m.rng.random()*400,900,.004,(1,))
# fewer: descending
m.counter(57.0,58.3,30,.05)
# bred back: pops
for i in range(26):tone(m.sfx,58.8+i*.07,.05,600+i*20,900+i*20,.004,(1,))
# today: windmill creak + wind + counter
m.sfx+=m.flt(nz,300,1500)*m.env(60.67,65.07,.5,.5)*.007
for x in(61.2,62.6,64.0):tone(m.sfx,x,.6,300,260,.007,(1,.6,.4))
m.counter(61.0,63.3,38,.05)
# crate: gentle
m.ding(65.6,659.3,.03,1.4)
m.ding(68.9,440,.035,2);m.ding(73.15,660,.035,2);m.ding(73.15,990,.018,2)
m.save('/home/claude/w/rb/music.wav','/home/claude/w/rb/sfx.wav')
print('ok')
