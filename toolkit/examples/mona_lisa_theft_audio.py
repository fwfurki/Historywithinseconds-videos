import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=72.5;m=Mix(D,1911);t=m.t;nz=m.noise()
def pluck(tt,f,a=.045):
    L=int(.7*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.3 for h in(1,2,3))*np.exp(-n/.22);m.put(m.mus,tt,sig*a)
# music: mysterious waltz-ish (3/4 plucks) for the empty wall, sneaky staccato for the heist, tense pulse for the hunt, bright major lift for the twist
m.pad(0,11.95,[110,130.8,164.8,207.7],.045,.6,.8,trem=.15)
k=0;tt=2.2
while tt<11.8:pluck(tt,[220,261.6,329.6][k%3] if k%3 else 110*2,.035);k+=1;tt+=60/150
m.pad(11.95,29.3,[98,116.5,146.8],.04,.5,.6)
k=0;tt=12.0;sneak=[196,233.1,196,174.6,196,233.1,261.6,233.1]
while tt<29.1:pluck(tt,sneak[k%8],.04);k+=1;tt+=60/176
m.pad(29.3,50.45,[82.4,98,123.5,164.8],.05,.5,.6,trem=.25)
m.pulse(29.3,48.0,82.4,104,.045,rise=True)
m.riser(45.5,48.0,.1)
m.pad(50.45,64.5,[130.8,164.8,196,261.6],.045,.4,1.0)
k=0;tt=50.6
while tt<64.2:pluck(tt,[261.6,329.6,392,523.3,392,329.6][k%6],.035);k+=1;tt+=60/132
m.pad(64.5,72.5,[130.8,164.8,196,329.6],.04,.8,2.5)
cuts=[2.05,6.9,9.1,11.95,14.6,17.4,19.8,22.6,24.6,26.95,29.25,30.6,33.9,36.45,38.5,42.9,44.8,48.0,50.45,55.0,60.3,64.5]
for x in cuts:m.whoosh(x-.15,.5,.07)
m.whoosh(0,1.6,.3);m.ding(1.5,784,.14);m.ding(1.5,1175,.05)
# gallery murmur
m.sfx+=m.flt(nz,200,1400)*(m.env(2.05,6.9,.3,.3)+m.env(55.0,64.4,.4,.6)*1.4)*.018
# hooks: metallic ting; ghost fade shimmer
for x,f in((5.2,2600),(5.5,2900),(5.8,2600),(6.1,2900)):m.ding(x,f,.03,.5)
for f in(880,1320):m.ding(7.0,f,.03,1.6)
# guard footsteps, closed door rattle
for i in range(int((11.9-9.2)/.42)):m.click(9.2+i*.42,.09);m.thud(9.2+i*.42,.07)
m.thud(12.6,.35);m.click(12.7,.15);m.click(12.85,.15)
# smock footsteps (soft, sneaky)
for i in range(int((17.3-14.7)/.4)):m.click(14.7+i*.4,.06)
m.ding(17.7,1568,.04,1.5)
# glass case placed
m.ding(21.3,1760,.04,.7);m.thud(21.4,.25)
# lifting off hooks, stairs footsteps, door creak, daylight
m.click(23.4,.2);m.click(23.5,.15);m.thud(24.2,.2)
for i in range(6):m.click(24.9+i*.3,.08);m.thud(24.9+i*.3,.08)
L=int(.9*sr);n=np.arange(L)/sr;m.put(m.sfx,27.5,np.sin(2*np.pi*(260+90*np.sin(n*8))*n)*np.hanning(L)*.03)
m.click(27.3,.2);m.whoosh(28.0,1.0,.12)
# thumbprint reveal shimmer
for f in(1047,1568):m.ding(29.5,f,.035,1.2)
# file drawer slide + steps
L=int(.5*sr);n=np.arange(L)/sr;m.put(m.sfx,31.2,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),300,2500)[:L]*np.hanning(L)*.08)
for i in range(7):m.click(30.8+i*.45,.08)
# interrogation lamp buzz
m.sfx+=np.sin(2*np.pi*120*t)*m.env(33.9,36.4,.2,.2)*.004
m.counter(36.8,37.8,2,.2);m.thud(37.7,.3)
# trunk creak + false bottom
L=int(1.0*sr);n=np.arange(L)/sr;m.put(m.sfx,38.9,np.sin(2*np.pi*(180+60*np.sin(n*6))*n)*np.hanning(L)*.03)
m.click(40.6,.2);for_x=[41.0];m.ding(41.2,1320,.04,1.2);m.counter(40.9,42.0,2,.2)
# Florence bells, police steps
for x in(43.1,43.7,44.3):m.ding(x,392,.06,1.6);m.ding(x,784,.02,1.0)
for i in range(6):m.thud(46.2+i*.3,.12);m.click(46.2+i*.3,.07)
m.thud(47.4,.4)
# crowd cheer for "Italy"
m.sfx+=m.flt(nz,300,2500)*m.env(48.1,50.4,.3,.6)*.03
# newspapers: paper whooshes + press rhythm
for i in range(6):m.whoosh(50.65+i*.55,.4,.12)
for i in range(int((54.9-50.6)/.3)):m.click(50.6+i*.3,.05)
m.counter(56.0,59.2,38,.12)
for f in(523,659,784,1047):m.ding(60.5,f,.035,2.2)
for x in(11.98,29.3,50.5):m.thud(x,.7)
for x in(2.1,9.15,12.0,19.85,22.65,33.95,38.55,42.95,55.05):m.tick(x,.15)
m.ding(64.8,440,.06,2);m.ding(70.25,660,.06,2);m.ding(70.25,990,.03,2)
m.save('/home/claude/w/monalisa/music.wav','/home/claude/w/monalisa/sfx.wav')
print('ok')
