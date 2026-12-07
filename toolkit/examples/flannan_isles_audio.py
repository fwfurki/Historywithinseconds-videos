import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=75.5;m=Mix(D,1900);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def bell(tt,f,a=.03,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.25))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def pluck(tt,f,a=.02,dec=.5):
    L=int(1.5*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.55**h) for h in(1,2,3,4))*np.exp(-n/dec)*(1-np.exp(-n/.004));m.put(m.mus,tt,sig*a)
def cello(tt,f,d,a=.012):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.004*np.sin(2*np.pi*5*n);ph=2*np.pi*f*np.cumsum(vib)/sr;sig=sum(np.sin(ph*h)*(.6**h) for h in(1,2,3,4,5));e=np.minimum(1,n/.4)*np.minimum(1,(d-n)/.6);m.put(m.mus,tt,sig*e*a)
# ---------- MUSIC: cold minor drones (D minor), music-box motif for the clues, low swell for the wave ----------
m.pad(0,16.55,[73.4,110,146.8],.026,1.0,.8,trem=.15)
for i,f in enumerate([587.3,440,349.2,293.7]):bell(.3+i*.55,f,.02,1.6)
for x,f,d in[(5.8,146.8,3),(8.9,130.8,4),(12.95,174.6,3.6)]:cello(x,f,d,.011)
# the dark light: lower, uneasy
m.pad(16.55,29.45,[55,82.4,110,116.5],.028,1.0,.8,trem=.25)
m.pulse(22.6,29.4,55,70,.04)
# the clues: music box (sparse, eerie)
m.pad(29.45,47.4,[73.4,110,146.8,174.6],.022,.8,.8)
mb=[587.3,698.5,880,698.5,587.3,523.3,440,523.3]
for i in range(int((47.2-29.6)/.55)):
    if i%8 not in(6,7):pluck(29.6+i*.55,mb[i%8],.009,.7)
for x,f,d in[(42.5,146.8,2.4),(45,110,2.4)]:cello(x,f,d,.012)
# the twist: build to the wave
m.pad(47.4,58.1,[55,73.4,110],.03,.6,.6)
m.pulse(47.5,55.8,55,92,.05,rise=True);m.riser(53.9,56.0,.05)
# the myth + ending
m.pad(58.1,75.5,[73.4,110,146.8,220],.026,1.0,3,trem=.12)
for i,f in enumerate([587.3,523.3,440,349.2,293.7]):bell(62.6+i*1.1,f,.014,2.2)
for i,f in enumerate([440,349.2,293.7]):bell(67.6+i*1.3,f,.016,2.5)
# ---------- SFX ----------
cuts=[2.5,5.75,8.85,12.95,16.55,21.2,22.6,26.3,29.45,31.55,33.2,35.0,38.3,42.45,47.4,50.2,53.95,58.1,62.5,67.4]
for x in cuts:m.whoosh(x-.15,.5,.04)
m.whoosh(0,1.5,.3);m.ding(1.4,784,.07);m.ding(1.4,1175,.035)
# wind + waves under every outdoor scene
for a,b,w in((5.75,21.2,.012),(21.2,26.3,.02),(26.3,31.55,.012),(38.3,42.45,.02),(47.4,58.1,.016),(62.5,67.4,.009)):
    m.sfx+=m.flt(nz,200,900)*m.env(a,b,.4,.4)*w*(1+.5*np.sin(2*np.pi*.17*t))
    m.sfx+=m.flt(nz,60,300)*m.env(a,b,.4,.4)*w*.9*(1+.7*np.sin(2*np.pi*.11*t+1))
# gulls on the island shots
for x in(6.4,7.6,27.2,63.5):tone(m.sfx,x,.45,1500,1100,.012,(1,.5,.2));tone(m.sfx,x+.5,.35,1400,1050,.009,(1,.5,.2))
# coat creak in the hook
nb(m.sfx,2.8,.5,400,1400,.02)
# steamer horn (low) + engine
L=int(1.6*sr);n=np.arange(L)/sr;m.put(m.sfx,17.6,sum(np.sin(2*np.pi*98*h*n)*(.6**h) for h in(1,2,3,4))*np.minimum(1,n/.1)*np.minimum(1,(1.6-n)/.3)*.03)
for i in range(30):m.thud(16.7+i*.15,.02)
# light out: low drop
tone(m.sfx,21.25,.9,220,110,.03)
# storm: rain + thunder
m.sfx+=m.flt(nz,2500,9000)*m.env(21.2,26.3,.3,.4)*.012
m.boom(24.0,.18,2.0,40)
m.counter(23.3,25.6,11,.12)
# footsteps on stone steps
for i in range(9):m.click(26.6+i*.32,.07)
# gate rattle + door
m.click(30.6,.2);m.click(30.7,.15);nb(m.sfx,30.75,.35,300,1600,.02)
m.thud(29.5,.6);m.tick(29.5,.12)
# beds: fabric rustle; clock: last tick then silence
nb(m.sfx,31.7,.6,800,4000,.012)
for i in range(4):m.tick(33.25+i*.45,.06 if i<3 else .03)
# coat on the peg: gold shimmer
m.ding(35.3,880,.03,1.2);m.ding(35.45,1318,.015,1.2)
# running out into the storm: door bang, rain, footsteps
m.thud(38.6,.3);m.sfx+=m.flt(nz,2500,9000)*m.env(38.3,42.45,.2,.3)*.014
for i in range(10):m.click(39.0+i*.28,.06)
# names: three soft bells (keepers)
for i,x in enumerate((42.6,43.8,45.1)):m.ding(x,[440,392,349.2][i],.03,1.6)
tone(m.sfx,46.3,1.0,440,330,.012)
# twist seal + landing metal creak
m.thud(47.45,.6);m.tick(47.45,.12)
tone(m.sfx,48.8,.7,180,140,.02,(1,.6,.4,.3))
# box: wood crack + counter
nb(m.sfx,50.5,.3,600,3000,.05);m.counter(51.5,53.0,33,.1)
# the wave: rising roar, crash, wash back
m.sfx+=m.flt(nz,40,600)*m.env(54.4,57.8,1.6,.8)*.06
m.boom(56.4,.35,2.5,45);nb(m.sfx,56.4,2.2,300,5000,.08)
# diary: page turn + stamp
nb(m.sfx,58.3,.35,1500,6000,.02);m.thud(59.85,.4);m.click(59.85,.2)
m.ding(67.7,440,.05,2);m.ding(73.05,660,.05,2);m.ding(73.05,990,.025,2)
m.save('/home/claude/w/flannan/music.wav','/home/claude/w/flannan/sfx.wav')
print('ok')
