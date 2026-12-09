import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=81.2;m=Mix(D,1752);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def harp(tt,f,a=.014,dec=.5):
    L=int(1.4*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.7**h)*(1 if h%2 else .6) for h in range(1,9))*np.exp(-n/dec)*(1-np.exp(-n/.001));m.put(m.mus,tt,sig*a)
def cello(tt,f,d,a=.011):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.004*np.sin(2*np.pi*5.2*n);ph=2*np.pi*f*np.cumsum(vib)/sr
    sig=sum(np.sin(ph*h)*(.75**h) for h in range(1,7));e=np.minimum(1,n/.12)*np.minimum(1,(d-n)/.25).clip(0,1);m.put(m.mus,tt,sig*e*a)
def bell(tt,f,a=.02,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def drum(tt,a=.05,f=62):
    L=int(.7*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*np.exp(-n*5)+f*.6)*n)*np.exp(-n/.18);m.put(m.mus,tt,sig*a)
G=[196,246.9,293.7,392];Em=[164.8,196,246.9,329.6];C=[130.8,164.8,196,261.6];Dm=[146.8,185,220,293.7];Am=[110,130.8,164.8,220];F=[174.6,220,261.6,349.2]
B=60/100.
def arps(a,b,prog,amp=.012,mul=2):
    i=0;x=a
    while x<b-.05:
        ch=prog[(i//8)%len(prog)];harp(x,ch[[0,1,2,3,2,1,2,1][i%8]]*mul/2,amp);i+=1;x+=B/2
# I: hook (bedroom, quiet harpsichord)
m.pad(0,1.3,[98,146.8,196],.02,.4,.6);bell(.1,587.3,.02);bell(.5,880,.012)
arps(1.3,15.28,[G,Em,C,Dm],.010)
for x,f in[(1.3,98),(5.3,82.4),(9.3,65.4),(13.3,73.4)]:cello(x,f,3.9,.009)
# II: the error (15.28-38.67): ticking pulse, minor, building
for j in range(int((38.67-15.28)/(B/2))):
    x=15.28+j*B/2
    if j%2==0:m.put(m.mus,x,np.sin(2*np.pi*1800*np.arange(int(.03*sr))/sr)*np.exp(-np.arange(int(.03*sr))/sr/.006)*.012)
arps(15.28,38.67,[Am,F,C,G],.010)
for x,f in[(15.3,55),(19.3,87.3),(23.3,65.4),(27.3,98),(31.3,55),(35.3,87.3)]:cello(x,f,3.9,.01)
m.pad(15.28,38.67,[110,164.8,220],.009,1,1)
# III: the fix (38.67-50.6): bright, bells
arps(38.67,50.6,[C,G,F,G],.011)
for i,f in enumerate([523.3,659.3,784]):bell(38.8+i*.3,f,.02,1.6)
for x,f in[(38.7,65.4),(42.7,98),(46.7,87.3)]:cello(x,f,3.9,.01)
m.pad(38.67,50.6,[130.8,196,261.6],.01,.8,1)
# IV: skip & legend (50.6-63.85): drums for the crowd
arps(50.6,63.85,[Dm,Am,C,G],.009)
for j in range(int((60.3-55.9)/(B/2))):
    x=55.9+j*B/2
    if j%4==0:drum(x,.05)
    if j%4==2:drum(x,.03,80)
for x,f in[(50.6,73.4),(54.6,55),(58.6,65.4),(60.4,49)]:cello(x,f,3.9,.01)
m.pad(60.3,63.85,[73.4,110,146.8],.012,.8,1)
# V: trace (63.85-73.4)
arps(63.85,73.4,[G,C,G,Dm],.010)
for x,f in[(63.9,98),(67.9,65.4)]:cello(x,f,3.9,.009)
# VI: archive
m.pad(73.4,81.2,[98,146.8,196,246.9],.045,1.0,2.5)
for i,f in enumerate([392,493.9,587.3,784]):bell(73.6+i*.35,f,.03,2.0)
for i,f in enumerate([587.3,740,880,1174.7]):bell(79.1+i*.28,f,.025,2.0)
# ---------- SFX ----------
cuts=[1.3,3.73,5.4,7.11,8.75,12.38,15.28,19.63,22.36,26.37,29.78,34.53,38.67,41.0,43.4,45.68,50.6,53.27,55.9,60.32,63.85,65.83,68.9,73.4]
for x in cuts:m.whoosh(x-.15,.5,.03)
m.whoosh(0,1.2,.25);m.ding(1.0,784,.06);m.ding(1.0,1175,.03)
# candle blown out (sBed t=1.3)
nb(m.sfx,2.55,.35,400,3000,.05)
# night crickets then morning birds
for i in range(6):tone(m.sfx,1.5+i*.35,.12,4200,4300,.004,(1,))
for x in(3.9,4.4,4.6,5.0):tone(m.sfx,x,.18,2600,3400,.008,(1,.3))
# page flips (sFlip: pages fly from 5.4 to ~6.5)
for i in range(11):nb(m.sfx,5.45+i*.1,.09,1500,7000,.03)
m.ding(6.6,880,.03,.8)
# London street: footsteps, cart wheels
for i in range(9):m.thud(7.2+i*.18,.06)
m.sfx+=m.flt(nz,200,1500)*m.env(7.11,8.75,.2,.3)*.005
# map: ship creak + wave
nb(m.sfx,9.2,2.6,200,800,.012)
# deleted tiles fly off + slide
for i in range(11):nb(m.sfx,12.9+i*.06,.15,1200,6000,.02)
for i in range(6):m.click(14.35+i*.12,.12)
m.ding(15.0,659.3,.03,1.0)
# clock ticks + golden sweep
for j in range(int((19.6-15.3)/.5)):m.tick(15.3+j*.5,.08)
for i in range(11):m.ding(16.5+i*.22,1200+i*40,.006,.3)
# plinths
m.ding(19.8,523.3,.035,1.4);m.ding(38.9,493.9,.035,1.4)
# orbit: whoosh + day counter
m.whoosh(22.4,3.6,.05);m.counter(22.6,26.0,38,.07);m.ding(26.1,880,.03,.8)
# short: earth stops, gap shimmer
m.thud(27.8,.2);tone(m.sfx,27.9,1.2,880,1320,.012,(1,.4))
# stack: counter + +1 day ding
m.counter(30.0,33.6,38,.07);m.ding(33.7,1046.5,.04,1.2);m.thud(33.7,.3)
# seasons: birds + breeze
for x in(34.8,35.5,36.3,37.1,37.9):tone(m.sfx,x,.2,2400,3200,.008,(1,.3))
m.sfx+=m.flt(nz,300,1800)*m.env(34.53,38.67,.4,.4)*.004
# seals
for x in(15.3,38.7,50.62,63.87):m.thud(x,.6);m.tick(x,.12)
# scissors snips + falling tiles + slide
for i in range(6):m.click(41.05+i*.15,.25);nb(m.sfx,41.05+i*.15,.05,3000,9000,.02)
for i in range(10):nb(m.sfx,41.7+i*.05,.12,1200,6000,.018)
for i in range(5):m.click(42.6+i*.1,.1)
# leap: tiles drop
for i in range(5):m.thud(43.6+.2+i*.25,.15);m.click(43.6+.2+i*.25,.1)
# europe: stamps + 170 counter
for i in range(6):m.thud(45.9+i*.18,.12)
m.counter(47.1,49.6,38,.07);m.ding(49.7,523.3,.03,1.0)
# gap: tiles slide
nb(m.sfx,50.9,1.0,300,2500,.015);m.ding(51.9,880,.025,.8)
# parliament: murmur + seal stamp
m.sfx+=m.flt(nz,200,900)*m.env(53.27,55.9,.3,.4)*.008
m.thud(54.45,.45)
# crowd: murmur + shouts
m.sfx+=m.flt(nz,250,1200)*m.env(55.9,60.4,.4,.6)*(.014+.006*np.sin(t*7))
for x in(56.8,57.9,58.6,59.4):tone(m.sfx,x,.35,260,220,.012,(1,.8,.6,.4,.3))
# myth: reverse whoosh as it fades
m.whoosh(60.4,1.4,.08)
# trace: paper rustle
nb(m.sfx,64.0,.6,1500,7000,.015)
# tax office stamps: arm down when TIME*4 = pi (mod 2pi)
x=(np.ceil((65.83*4-np.pi)/(2*np.pi))*2*np.pi+np.pi)/4
while x<68.9:m.thud(x,.25);m.click(x,.12);x+=2*np.pi/4
# tax math: tiles light one by one (n = floor(ss(.9,3.4,t)*11))
for i in range(1,12):
    u=i/11.;
    # invert smoothstep approx by search
    lo,hi=0.,1.
    for _ in range(30):
        mid=(lo+hi)/2;v=mid*mid*(3-2*mid)
        if v<u:lo=mid
        else:hi=mid
    tt=68.9+.9+lo*2.5;m.tick(tt,.07)
m.ding(72.35,1046.5,.035,1.0)
m.ding(73.6,440,.04,2);m.ding(79.05,660,.04,2);m.ding(79.05,990,.02,2)
m.save('/home/claude/w/cal/music.wav','/home/claude/w/cal/sfx.wav')
print('ok')
