import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=74.0;m=Mix(D,1902);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.25,bend=0):
    L=int(1.0*sr);n=np.arange(L)/sr;fr=f*(1+bend*np.exp(-n/.08));ph=2*np.pi*np.cumsum(fr)/sr
    sig=sum(np.sin(ph*h)*(.85**h)/h for h in(1,2,3,4,5))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.03,dec=1.5):
    L=int(2.5*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.4)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.2))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L]*np.hanning(L);m.put(buf,tt,s*a)
def squeak(tt,a=.02,f=3200):
    L=int(.09*sr);n=np.arange(L)/sr;fr=f*(1+.25*np.sin(np.pi*n/.09));sig=np.sin(2*np.pi*np.cumsum(fr)/sr)*np.hanning(L);m.put(m.sfx,tt,sig*a)
def patter(t0,t1,rate=14,a=.02):
    tt=t0
    while tt<t1:
        L=int(.012*sr);n=np.arange(L)/sr;m.put(m.sfx,tt,m.rng.standard_normal(L)*np.exp(-n/.003)*a);tt+=1/rate*(.6+.8*m.rng.random())
def drip(tt,a=.04):
    L=int(.25*sr);n=np.arange(L)/sr;f=900+1400*np.exp(-n*40);sig=np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-n/.05);m.put(m.sfx,tt,sig*a)
PEN=[293.7,329.6,370,440,493.9,587.3,659.3,740]  # D major pentatonic
PMIN=[293.7,349.2,392,440,523.3,587.3,698.5,784]  # minor-ish pentatonic
# ---------------- MUSIC ----------------
# hook: mysterious plucks with bends
m.pad(0,7.45,[73.4,110,146.8],.035,.4,.8)
for i,(x,f) in enumerate([(1.8,587.3),(2.4,523.3),(3.0,440),(4.4,587.3),(4.9,698.5),(5.5,587.3),(6.2,440)]):pluck(x,f,.03,.6,bend=.04)
# rewind: reversed riser
L=int(1.5*sr);n=np.arange(L)/sr;m.put(m.mus,7.45,np.sin(2*np.pi*np.cumsum(800-500*n/1.5)/sr)*(1-n/1.5)*.05)
# colonial city: light, curious pentatonic
m.pad(8.95,21.65,[73.4,110,146.8,185],.025,.6,.6)
mel=[0,2,3,4,3,2,1,0,2,4,5,4,3,2,0,1]
for i in range(int((18.2-9.0)/.3)):pluck(9.0+i*.3,PEN[mel[i%16]],.016,.35)
for i in range(int((18.2-9.0)/1.2)):pluck(9.0+i*1.2,73.4,.03,.7)
# paradise: creepy low pulses
for i in range(int((21.6-18.4)/.4)):pluck(18.4+i*.4,[146.8,138.6][i%2],.03,.3)
# plague: dark drone
m.pad(21.65,26.8,[65.4,98,130.8,155.6],.04,.6,.6,trem=3)
m.riser(24.8,26.85,.05)
# the hunt: driving rhythm
m.pad(26.8,40.2,[73.4,110,146.8],.03,.5,.4)
m.pulse(26.85,40.2,73.4,120,.06,rise=True)
for i in range(int((40.1-26.9)/.25)):pluck(26.9+i*.25,PMIN[[0,3,2,3,0,4,3,2][i%8]],.013,.15)
m.riser(37.8,40.2,.05)
# reward: hopeful major
m.pad(41.3,48.15,[73.4,110,146.8,185],.03,.3,.4)
for i in range(int((48.0-41.4)/.27)):pluck(41.4+i*.27,PEN[[0,2,4,5,4,2,3,1][i%8]],.016,.25)
# twist: sneaky staccato low line, minor
m.pad(48.15,59.6,[73.4,87.3,110,146.8],.035,.2,.6)
for i in range(int((59.4-48.3)/.3)):pluck(48.3+i*.3,[146.8,174.6,164.8,130.8,146.8,196,174.6,130.8][i%8],.024,.14)
for i in range(int((59.4-48.3)/.6)):m.thud(48.3+i*.6,.05)
# 1903 + lesson: slow and haunting
m.pad(59.6,66.2,[65.4,98,130.8,155.6],.04,.8,1.0)
for i,f in enumerate([523.3,466.2,392,349.2,392,311.1]):bell(59.8+i*1.05,f,.016,2)
# archive
m.pad(66.2,74,[73.4,110,146.8,220],.035,1.0,3.0)
for i,f in enumerate([587.3,440,523.3,440,293.7]):bell(66.4+i*1.3,f,.016,2)
# ---------------- SFX ----------------
cuts=[1.75,4.45,7.45,8.95,11.9,15.0,18.35,21.65,26.8,30.4,34.15,40.2,41.3,45.6,48.15,49.85,54.8,57.75,59.6,62.75,66.2]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.5,.35);m.ding(1.35,784,.1);m.ding(1.35,1175,.05)
# street ambience in the Old Quarter
for a,b in((1.75,7.45),(40.2,41.3),(41.3,45.6),(49.85,54.8),(57.75,62.75)):m.sfx+=m.flt(nz,300,2000)*m.env(a,b,.3,.3)*(1+.4*np.sin(t*3))*.008
# rats: patter + squeaks
for a,b in((1.9,7.3),(18.4,21.6),(30.5,34.1),(40.2,41.3),(51.0,54.8),(62.8,66.1)):patter(a,b,16,.03)
for x in(2.3,3.6,5.0,6.1,18.9,19.8,20.9,31.0,32.6,40.5,40.9,51.3,53.2,53.8,54.3,63.4,64.6,65.6):squeak(x,.018,2800+m.rng.random()*1200)
# rewind tape sound
nb(m.sfx,7.45,1.4,800,5000,.05)
# map pin, plague pulses, ship horn
m.ding(9.3,880,.06,1.2)
for i in range(4):m.boom(22.0+i*1.2,.06,.6,60)
L=int(1.2*sr);n=np.arange(L)/sr;m.put(m.sfx,23.6,(np.sin(2*np.pi*110*n)+.5*np.sin(2*np.pi*165*n))*np.minimum(1,n/.1)*np.minimum(1,(1.2-n)/.3)*.05)
# sewer: flush, dripping water, echo
nb(m.sfx,15.2,1.6,300,2500,.06)
for i in range(12):drip(18.4+i*.27+m.rng.random()*.1,.03)
for i in range(10):drip(30.5+i*.36,.025)
m.sfx+=m.flt(nz,100,600)*(m.env(18.35,21.65,.2,.2)+m.env(30.4,34.15,.2,.2))*.02
# hiring: coins
for i in range(5):m.ding(28.0+i*.11,2600+i*180,.02,.2)
# seals
for x in(11.95,26.85,48.2):m.thud(x,.7)
# counter clicks
m.counter(35.8,39.6,38,.16)
for i in range(8):m.thud(34.6+i*.6,.12)
# reward: crowd murmur; stamp; coin clink
m.sfx+=m.flt(nz,300,1500)*m.env(41.3,45.6,.3,.3)*(1+.5*np.sin(t*4))*.012
m.thud(45.0,.3);m.ding(46.9,2400,.04,.6);m.ding(47.0,3100,.03,.5)
# mistake: freeze shimmer
for j,f in enumerate((1318.5,1568,2093)):m.ding(48.3+j*.06,f,.025,1.0)
# release: cage creak
nb(m.sfx,50.2,.5,400,1200,.05)
# farm: birds + crickets
for i in range(6):
    L3=int(.12*sr);n3=np.arange(L3)/sr;m.put(m.sfx,55.0+i*.4,np.sin(2*np.pi*(3200+700*np.sin(n3*60))*n3)*np.hanning(L3)*.012)
# scrapped: paper rip + fall
nb(m.sfx,58.3,.4,1500,6000,.07);m.thud(59.2,.2)
# 1903: low bell, wind
m.sfx+=m.flt(nz,150,800)*m.env(59.6,62.75,.4,.4)*.02;m.ding(59.75,196,.06,2.5)
# lesson: coin spin shimmer
m.sfx+=m.flt(nz,4000,9000)*m.env(62.75,66.2,.4,.4)*.003
for x in(1.8,7.5,26.85,34.2,59.65):m.tick(x,.15)
m.ding(66.4,440,.06,2);m.ding(72.05,660,.06,2);m.ding(72.05,990,.03,2)
m.save('/home/claude/w/rats/music.wav','/home/claude/w/rats/sfx.wav')
print('ok')
