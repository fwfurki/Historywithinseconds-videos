import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=76.6;m=Mix(D,1963);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def oud(tt,f,a=.02,dec=.6):
    L=int(1.8*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n+h)*(.55**h)*np.exp(-n*h*.9) for h in(1,2,3,4,5,6))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def ney(tt,f,d,a=.01):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.006*np.sin(2*np.pi*5*n)*np.minimum(1,n/.5);ph=2*np.pi*f*np.cumsum(vib)/sr
    br=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),f*.8,f*3)[:L]*.25
    sig=(np.sin(ph)+.25*np.sin(2*ph)+.08*np.sin(3*ph)+br);e=np.minimum(1,n/.25)*np.clip((d-n)/.4,0,1);m.put(m.mus,tt,sig*e*a)
def daf(tt,a=.05,low=True):
    L=int(.5*sr);n=np.arange(L)/sr
    if low:sig=np.sin(2*np.pi*(90*np.exp(-n*6)+55)*n)*np.exp(-n/.14)
    else:sig=m.rng.standard_normal(L)*np.exp(-n/.03)*.6+np.sin(2*np.pi*320*n)*np.exp(-n/.05)*.4
    m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.02,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def piano(tt,f,a=.02,dec=1.3):
    L=int(3.5*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n*(1+.0004*h*h))*(.5**h)*np.exp(-n*h*.4) for h in range(1,7))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
# D Hijaz scale: D Eb F# G A Bb C D
HJ=[146.8,155.6,185,196,220,233.1,261.6,293.7]
B=60/92.
# ---------- MUSIC ----------
m.pad(0,1.6,[73.4,110,146.8],.02,.4,.6);bell(.1,587.3,.02);bell(.5,880,.012)
# I: discovery (1.5-21.9): low drone, sparse oud motifs
m.pad(1.5,21.9,[73.4,110],.013,1.5,1.5)
motif=[0,1,2,1,0,4,3,2]
x=5.6;i=0
while x<21.5:
    oud(x,HJ[motif[i%8]],.013 if x<9.3 else .016);i+=1;x+=B*(1 if i%4 else 2)
for x in(9.4,):bell(x,440,.02,2.2);bell(x+.05,659.3,.012,2.2)
# II: builders (21.9-36.35): frame drum pulse + oud line
for j in range(int((36.35-24.1)/(B/2))):
    x=24.1+j*B/2
    if j%4==0:daf(x,.05)
    if j%4==2:daf(x,.025,False)
    if j%2==1:oud(x,HJ[[4,3,2,1,2,3,4,5][(j//2)%8]]*.5,.012,.35)
m.pad(21.9,36.35,[73.4,110,146.8],.012,1,1.2)
ney(24.2,293.7,2.4,.008);ney(28.9,311.1,1.8,.008);ney(32.3,293.7,3.6,.009)
# III: refuge (36.35-57.39): driving drums, ney melody
for j in range(int((57.39-36.35)/(B/2))):
    x=36.35+j*B/2
    if j%4==0:daf(x,.06)
    if j%4==2:daf(x,.04)
    if j%2==1:daf(x,.022,False)
    if j%2==0:oud(x,HJ[[0,0,4,0,3,2,1,0][(j//2)%8]]*.5,.013,.3)
for x,f,d in[(36.5,440,1.6),(38.4,392,1.2),(40.0,370,1.6),(42.8,440,2.2),(45.2,466.2,1.6),(47.0,440,2.0),(49.4,392,1.4),(51.0,370,1.4),(52.6,293.7,3.0),(55.8,293.7,1.4)]:ney(x,f,d,.0075)
m.pad(36.35,57.39,[73.4,110,146.8,185],.012,.6,1.0,trem=5)
# IV: silence (57.39-68.7): sparse piano + drone
for x,f in[(57.5,293.7),(58.9,277.2),(60.3,233.1),(61.7,220),(63.2,185),(64.8,146.8)]:piano(x,f,.016)
m.pad(57.39,66.0,[73.4,110],.012,1,2.0)
for x in(66.05,):bell(x,880,.02,2.5)
m.pad(66.0,68.7,[73.4,110,146.8,185],.014,.8,1.2)
# V: archive (68.7-76.6)
m.pad(68.7,76.6,[73.4,110,146.8,185],.045,1.0,2.5)
for i,f in enumerate([293.7,370,440,587.3]):bell(68.9+i*.35,f,.03,2.0)
for i,f in enumerate([587.3,740,880,1174.7]):bell(74.5+i*.28,f,.025,2.0)
# ---------- SFX ----------
cuts=[1.52,5.54,7.77,9.34,14.78,18.89,21.91,24.08,26.72,28.91,32.22,34.6,36.35,40.95,42.84,45.18,47.02,48.7,49.6,50.8,52.25,55.55,57.39,60.3,63.1,66.0,68.7]
for x in cuts:m.whoosh(x-.15,.5,.03)
m.whoosh(0,1.4,.25);m.ding(1.2,784,.06);m.ding(1.2,1175,.03)
# basement room tone
m.sfx+=m.flt(nz,100,500)*m.env(1.5,5.6,.3,.3)*.003
# hammer hits (sHammer starts 1.52; hits at t=.9,2.1,3.3) + crumble
for h in(.9,2.1,3.3):x=1.52+h;m.thud(x,.55);m.click(x,.3);nb(m.sfx,x,.18,300,3000,.04)
nb(m.sfx,4.82,1.1,150,2500,.07)
for i in range(10):m.thud(4.9+i*.07,.12)
# tunnel: hollow wind + drips
m.sfx+=m.flt(nz,80,400)*m.env(5.5,9.4,.5,.6)*.008
for x in(6.3,7.2,8.6):m.ding(x,1900,.01,.15)
# stairs footsteps
for i in range(5):m.thud(7.9+i*.3,.12)
# reveal
m.whoosh(9.4,2.5,.12)
# seals
for x in(5.6,21.95,36.4,57.45):m.thud(x,.6);m.tick(x,.12)
# depth counter 0->85
m.counter(15.0,18.4,38,.09);m.ding(18.5,880,.03,.8)
# tower rises
tone(m.sfx,19.1,1.5,220,440,.02,(1,.5,.25))
# question: lamp flame crackle
for i in range(6):nb(m.sfx,22.0+i*.33,.06,2000,6000,.01)
# tuff: wind outside
m.sfx+=m.flt(nz,200,1200)*m.env(24.08,26.72,.4,.4)*.006
# carve picks: hits where (T*1.6)%1==.75 in sCarve
n0=int(np.ceil(26.72*1.6-.75));x=(n0+.75)/1.6
while x<28.91:m.click(x,.22);m.thud(x,.12);nb(m.sfx,x,.15,1500,6000,.02);x+=1/1.6
# ancient picks: (T*1.3+i*.37)%1==.75
for ii in(2,4):
    off=ii*.37;n0=int(np.ceil(28.91*1.3+off-.75));x=(n0+.75-off)/1.3
    while x<32.22:m.click(x,.16);m.thud(x,.08);x+=1/1.3
# expand: rooms carved one after another
for i in range(22):m.thud(32.3+i*.09,.07)
# raiders: hoof rumble
for i in range(int(1.75/.11)):m.thud(34.6+i*.11,.07+.03*(i%2))
m.sfx+=m.flt(nz,60,300)*m.env(34.6,36.35,.2,.3)*.02
# flee: footsteps + counter
for i in range(14):m.thud(36.5+i*.3,.07)
m.counter(36.75,40.35,38,.08);m.ding(40.45,1046.5,.035,1.0)
tone(m.sfx,38.0,.5,600,520,.01,(1,.6,.4,.3));tone(m.sfx,39.2,.45,640,560,.009,(1,.6,.4,.3))
# fill shimmer
for i,f in enumerate([523.3,622.3,740,880,1046.5]):m.ding(41.0+i*.3,f,.012,1.0)
# air shafts
m.sfx+=m.flt(nz,400,3000)*m.env(42.84,45.18,.5,.5)*.012
# well: rope + splash
nb(m.sfx,45.3,1.2,800,3000,.008);nb(m.sfx,46.6,.5,300,4000,.05);m.ding(46.65,1500,.012,.3)
# stable: soft low moo
tone(m.sfx,47.3,.9,140,115,.02,(1,.6,.4,.25))
# wine press squelch
for i in range(3):nb(m.sfx,48.75+i*.28,.18,200,1500,.03)
# chapel bell
m.ding(49.65,659.3,.03,1.6);m.ding(49.7,987.8,.015,1.6)
# school: chalk taps
for i in range(4):m.click(50.95+i*.3,.08)
# rolling stone: rumble (52.25+1.2 .. +2.9) then thud
x0,x1=53.45,55.15
m.sfx+=m.flt(nz,40,250)*m.env(x0,x1,.3,.2)*.05
for i in range(12):m.thud(x0+i*.14,.05)
m.boom(55.15,.35,.6,45);m.thud(55.15,.7)
m.thud(55.6,.4)
# leaving: wind + cart creak
m.sfx+=m.flt(nz,150,900)*m.env(57.39,63.1,.6,.6)*.006
for i in range(6):nb(m.sfx,57.6+i*.9,.3,600,1500,.01)
# silence: deep wind
m.sfx+=m.flt(nz,60,350)*m.env(63.1,66.0,.5,.6)*.01
# wall end: two hits from the other side, then the break
for x in(66.35,67.2):m.thud(x,.5);m.click(x,.25)
nb(m.sfx,67.2,1.0,150,2500,.06)
m.whoosh(67.25,1.2,.1)
m.ding(68.9,440,.04,2);m.ding(74.45,660,.04,2);m.ding(74.45,990,.02,2)
m.save('/home/claude/w/derin/music.wav','/home/claude/w/derin/sfx.wav')
print('ok')
