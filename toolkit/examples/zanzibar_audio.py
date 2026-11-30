import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=81.0;m=Mix(D,96);t=m.t;nz=m.noise()
def kal(tt,f,a=.045):
    L=int(.9*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.35*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.03))*np.exp(-n/.35)
    m.put(m.mus,tt,sig*a)
# music: warm pads + kalimba-like plucks (island), tense pulse for the ultimatum, low drones for the bombardment, warm sunset end
m.pad(0,13.5,[110,138.6,164.8,220],.045,.6,.8,trem=.2)
sc=[293.7,329.6,392,440,523.3];k=0;tt=10.5
while tt<29.4:kal(tt,sc[(k*3+k//4)%5],.04 if tt<21.7 else .03);k+=1;tt+=60/112
m.pad(13.5,29.55,[98,123.5,146.8,196],.045,.6,.6,trem=.15)
m.pad(29.55,47.55,[82.4,98,123.5,164.8],.055,.5,.5,trem=.3)
m.pulse(29.55,47.5,82.4,100,.05,rise=True)
m.riser(44.5,47.55,.12)
m.pad(47.55,59.1,[73.4,87.3,110,146.8],.065,.2,.8,trem=.4)
m.pulse(50.6,56.3,55,140,.05)
m.pad(59.1,67.6,[82.4,98,123.5],.045,.8,.8)
m.pad(67.6,81.0,[110,138.6,164.8,329.6],.045,1.0,2.5)
k=0;tt=68.0
while tt<72.4:kal(tt,[440,392,329.6,293.7][k%4],.03);k+=1;tt+=60/80
cuts=[3.1,7.9,10.4,13.5,16.85,19.55,21.75,24.35,29.55,32.75,36.95,41.95,47.55,49.0,50.6,53.25,54.75,56.35,59.1,62.2,65.0,67.6,72.6]
for x in cuts:m.whoosh(x-.15,.5,.07)
m.whoosh(0,2.0,.3);m.ding(2.0,784,.14);m.ding(2.0,1175,.05)
# watch ticking + counter
for i in range(int((7.8-3.2)/.25)):m.tick(3.2+i*.25,.07)
m.counter(3.8,7.3,38,.12)
# teaser: distant guns
for x in(8.1,8.6,9.3,9.9):m.boom(x,.35,.9,50)
# surf + gulls on island and harbour scenes
m.sfx+=m.flt(nz,150,900)*(.6+.4*np.sin(2*np.pi*.12*t))*(m.env(10.4,24.4,.5,.5)+m.env(29.55,47.5,.5,.5)+m.env(67.6,72.6,.5,.5))*.02
for x in(11.2,12.6,14.8,30.5,43.0,69.0,70.6):
    L=int(.35*sr);n=np.arange(L)/sr;m.put(m.sfx,x,np.sin(2*np.pi*(1500+500*np.sin(n*30))*n)*np.hanning(L)*.012)
# flag lowering: rope squeaks
for x in(14.0,14.7,15.4):m.click(x,.06)
# footsteps of Khalid's men
for i in range(int((19.4-17.0)/.24)):m.click(17.0+i*.24,.06);m.thud(17.0+i*.48,.08) if i%2==0 else None
m.ding(19.8,1568,.04,1.5)
# stamp
m.thud(28.2,.9);m.thud(28.22,.4)
# fleet: ship horns (low)
for x,f in((30.2,98),(31.3,110)):
    L=int(1.1*sr);n=np.arange(L)/sr;m.put(m.sfx,x,(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*2*f*n))*np.minimum(1,n/.1)*np.minimum(1,(1.1-n)/.3)*.06)
m.counter(30.1,31.8,5,.18)
# clock tower ticks + chime at 9:00
for i in range(int((36.9-33.0)/.5)):m.tick(33.0+i*.5,.1)
for f in(523,659,784):m.ding(47.9,f,.05,2.2)
for x in(48.4,49.0):m.ding(x,392,.07,1.8)
m.counter(39.9,42.0,38,.12)
# yacht bell
m.ding(42.6,1046,.05,1.2);m.ding(43.0,1046,.04,1.2)
# bombardment
for x in(50.8,51.15,51.5,51.9,52.3,52.7,53.1):m.boom(x,.55,1.0,48)
m.sfx+=m.flt(nz,500,4000)*m.env(53.25,59.0,.2,.8)*.015  # fire crackle
for x in(53.4,54.0):m.boom(x,.3,1.2,40)
L=int(1.5*sr);n=np.arange(L)/sr;m.put(m.sfx,54.8,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),100,1200)[:L]*np.exp(-n/.5)*.25)  # splash/gurgle
for x in(56.8,57.6,58.4):m.click(x,.07)
m.counter(59.6,61.6,38,.1)
m.ding(62.9,880,.05,.8)
# gate clang
m.thud(67.0,.5);m.ding(67.0,330,.05,.6)
for x in(13.55,29.6,47.6,59.15):m.thud(x,.7)
for x in(3.1,13.6,32.8,47.7,56.4,67.7):m.tick(x,.15)
m.ding(72.9,440,.06,2);m.ding(78.75,660,.06,2);m.ding(78.75,990,.03,2)
m.save('/home/claude/w/zanzibar/music.wav','/home/claude/w/zanzibar/sfx.wav')
print('ok')
