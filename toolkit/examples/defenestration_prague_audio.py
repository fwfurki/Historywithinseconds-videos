import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=80.4;m=Mix(D,77);t=m.t;nz=m.noise()
# music: baroque-ish minor pads + harpsichord-like plucks; tension at the storming, comic lift at the stories, dark at the war, warm at the end
def pluck(tt,f,a=.05):
    L=int(.6*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h for h in(1,2,3,4))*np.exp(-n/.18)
    m.put(m.mus,tt,sig*a)
m.pad(0,8.5,[110,130.8,164.8,220],.05,1.0,.6,trem=.2)
m.pad(8.5,26.4,[98,116.5,146.8,196],.05,.6,.6,trem=.15)
arp=[196,233.1,293.7,233.1]
k=0;tt=8.6
while tt<26.2:pluck(tt,arp[k%4]);k+=1;tt+=60/120
m.pad(26.4,42.6,[82.4,98,123.5,164.8],.06,.5,.5,trem=.3)
m.pulse(26.4,42.5,82.4,112,.05,rise=True)
m.riser(34.0,36.3,.12)
m.pad(42.6,59.6,[110,138.6,164.8,220],.05,.4,.6,trem=.15)
k=0;tt=45.4
while tt<59.4:pluck(tt,[220,277.2,329.6,440][k%4],.04);k+=1;tt+=60/132
m.pad(59.6,67.95,[73.4,87.3,110,146.8],.07,.4,.6,trem=.35)
m.pulse(62.65,67.9,55,70,.05)
m.pad(67.95,80.4,[110,138.6,164.8,329.6],.045,.8,2.5)
cuts=[2.9,6.8,8.5,12.3,15.95,20.35,22.85,26.4,30.9,33.5,36.3,39.6,42.6,45.3,47.7,50.8,53.7,56.3,59.6,62.65,67.95,72.0]
for x in cuts:m.whoosh(x-.15,.5,.07)
m.whoosh(0,2.0,.3);m.ding(2.0,784,.14);m.ding(2.0,1175,.05)
# the falls: falling whistle-whoosh then soft thump into the heap
for x in(3.2,4.1,5.0):m.whoosh(x,1.1,.18,up=False)
for x in(5.9,6.4,6.8):m.thud(x,.4)
m.ding(7.1,523,.05,1);m.ding(7.4,659,.05,1)
# map pin, town murmur, seal on letter
m.ding(8.9,700,.06,.5)
m.sfx+=m.flt(nz,200,1400)*(m.env(12.3,15.95,.3,.3)+m.env(20.35,22.85,.3,.3))*.016
m.thud(16.9,.35)
# church doors slam + hammering
m.thud(21.2,.8);m.thud(21.25,.4)
for x in(21.8,22.1,22.4):m.click(x,.3);m.thud(x,.25)
m.ding(23.2,1568,.04,1.5)
# marching footsteps
for i in range(int((30.8-27.0)/.25)):m.click(27.0+i*.25,.08);m.thud(27.0+i*.5,.12) if i%2==0 else None
# accusation: low hit
m.thud(31.3,.5)
# push + falls
for x in(37.3,38.2,40.1):m.whoosh(x,1.2,.2,up=False)
m.thud(42.8,.45);m.thud(43.0,.35);m.thud(43.25,.35)
# angels: shimmering chord
for f in(1047,1319,1568,2093):m.ding(45.5,f,.025,2.5)
# dung: squelch + flies
L=int(.4*sr);n=np.arange(L)/sr;m.put(m.sfx,48.5,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),80,700)[:L]*np.exp(-n/.12)*.5)
m.sfx+=np.sin(2*np.pi*(220+30*np.sin(2*np.pi*7*t))*t)*m.env(48.8,50.7,.2,.2)*.006
# horse gallop
for i in range(int((53.6-51.0)/.32)):
    for d in(0,.07,.16):m.thud(51.0+i*.32+d,.18)
# knighting: sword ting + fanfare-ish chord at the title
m.ding(54.4,2400,.05,.6);m.ding(55.0,2400,.05,.6)
for f in(523,659,784,1047):m.ding(56.7,f,.04,2.2)
# window shutters creak + thunder
L=int(.8*sr);n=np.arange(L)/sr;m.put(m.sfx,60.2,np.sin(2*np.pi*(300+80*np.sin(n*9))*n)*np.hanning(L)*.02)
m.boom(61.4,.25,1.6,40)
# war: distant drums + counter
for i in range(12):m.thud(63.0+i*.4,.22)
m.counter(63.8,67.4,30,.14)
for x in(8.55,26.45,42.65,59.65):m.thud(x,.7)
for x in(3.0,16.0,23.0,26.5,62.8):m.tick(x,.15)
m.ding(72.3,440,.06,2);m.ding(78.05,660,.06,2);m.ding(78.05,990,.03,2)
m.save('/home/claude/w/prague/music.wav','/home/claude/w/prague/sfx.wav')
print('ok')
