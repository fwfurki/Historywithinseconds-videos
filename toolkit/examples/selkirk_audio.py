import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=72.0;m=Mix(D,1704);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2),vib=0):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d)*(1+vib*np.sin(2*np.pi*6*n));ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def pluck(tt,f,a=.014,dec=.5):
    L=int(1.4*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.62**h) for h in range(1,7))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.02,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def drum(tt,a=.05,f=60):
    L=int(.7*sr);n=np.arange(L)/sr;sig=np.sin(2*np.pi*(f*np.exp(-n*5)+f*.6)*n)*np.exp(-n/.18);m.put(m.mus,tt,sig*a)
def cello(tt,f,d,a=.011):
    L=int(d*sr);n=np.arange(L)/sr;vib=1+.004*np.sin(2*np.pi*5.2*n);ph=2*np.pi*f*np.cumsum(vib)/sr
    sig=sum(np.sin(ph*h)*(.75**h) for h in range(1,7));e=np.minimum(1,n/.15)*np.minimum(1,(d-n)/.3).clip(0,1);m.put(m.mus,tt,sig*e*a)
Dm=[146.8,174.6,220,293.7];Bb=[116.5,146.8,174.6,233.1];C=[130.8,164.8,196,261.6];A=[110,138.6,164.8,220];Gm=[98,116.5,146.8,196];F=[87.3,130.8,174.6,220]
B=60/96.
def arp68(a,b,prog,amp=.011,mul=2,step=None):
    # 6/8 lilt: three notes per beat
    st=step or B/3;i=0;x=a;pat=[0,1,2,3,2,1]
    while x<b-.05:
        ch=prog[(i//12)%len(prog)];pluck(x,ch[pat[i%6]]*mul/2,amp*(1.25 if i%6==0 else 1));i+=1;x+=st
# ---------- MUSIC ----------
m.pad(0,6.35,[73.4,110,146.8],.02,.4,.8);bell(.1,587.3,.02);bell(.55,880,.012)
cello(1.7,73.4,3.3,.01);arp68(1.7,5.0,[Dm,Bb],.009)
drum(5.05,.07,46);tone(m.mus,5.05,1.3,110,104,.012,(1,.5,.3))
# the voyage + warning (6.35-20.9)
arp68(6.35,11.95,[Dm,Bb,C,A],.010)
for x,f in[(6.4,73.4),(9.9,58.3)]:cello(x,f,3.4,.008)
m.pad(11.95,20.9,[73.4,110,146.8],.012,1,1,trem=2)
arp68(11.95,20.9,[Dm,Gm,A,Dm],.011)
for j in range(int((20.9-11.95)/B)):drum(11.95+j*B,.03,55)
m.riser(17.0,18.05,.03);drum(18.05,.06,48)
# ashore (20.9-29.85)
arp68(20.9,27.3,[Dm,Bb,F,C],.010);cello(20.95,73.4,3,.008);cello(24.0,58.3,3.2,.008)
m.riser(27.3,28.5,.03);drum(28.55,.07,44);tone(m.mus,28.55,.9,146.8,138.6,.01,(1,.5,.3))
# night (29.85-35.2)
m.pad(29.85,35.2,[73.4,110,174.6],.014,1,1)
for i,f in enumerate([587.3,523.3,440,523.3,587.3,698.5,587.3]):pluck(30.0+i*.75,f,.008,.9)
# goats + Spanish (35.2-43.2): driving
arp68(35.2,43.2,[Dm,C,Bb,A],.012,step=B/4)
for j in range(int((43.2-35.2)/(B/2))):
    x=35.2+j*B/2
    drum(x,.04 if j%2==0 else .025,56)
m.pad(40.1,43.2,[69.3,103.8,138.6],.013,.4,.6)
# the twist: sinking + prison (43.2-49.75)
drum(43.22,.09,42);m.pad(43.2,49.75,[58.3,87.3,116.5],.017,.3,1)
cello(43.3,58.3,3.6,.012);cello(47.0,55,2.6,.011)
for i,f in enumerate([466.2,440,415.3]):bell(47.3+i*.8,f,.008,1.2)
# rescue (49.75-55): hopeful major
arp68(49.75,55.05,[F,C,Bb,F],.012)
m.pad(49.75,55.05,[87.3,130.8,174.6],.012,.6,.6)
for i,f in enumerate([523.3,659.3,784]):bell(49.9+i*.35,f,.014,1.6)
# legend (55-64.65)
arp68(55.05,64.65,[Dm,F,Bb,C],.010)
cello(55.1,73.4,3.5,.008);cello(58.7,87.3,1.6,.009);cello(60.4,58.3,4,.008)
for i,f in enumerate([587.3,698.5,880]):bell(58.75+i*.3,f,.016,1.6)
# archive
m.pad(64.65,D,[73.4,110,146.8,174.6],.016,1.0,2.5)
for i,f in enumerate([293.7,349.2,440,587.3]):bell(64.8+i*.35,f,.012,2.0)
for i,f in enumerate([587.3,698.5,880,1174.7]):bell(69.6+i*.28,f,.011,2.0)
# ---------- SFX ----------
cuts=[1.7,5.05,6.35,9.9,11.95,14.15,18.05,20.9,24.0,27.3,29.85,33.15,35.2,38.9,40.1,43.2,47.0,49.75,52.0,55.05,58.7,60.35,64.65]
for x in cuts:m.whoosh(x-.15,.5,.03)
m.whoosh(0,1.3,.25);m.ding(1.2,784,.05);m.ding(1.2,1175,.025)
def waves(a,b,amp=.012):
    m.sfx[:]+=m.flt(nz,120,1400)*m.env(a,b,.4,.4)*(amp*(.7+.3*np.sin(2*np.pi*.16*t)))
def gull(x,a=.006):tone(m.sfx,x,.35,1500,950,a,(1,.5,.3),vib=.08)
def creak(x,a=.009):tone(m.sfx,x,.55,180,130,a,(1,.7,.5,.4))
def splash(x,a=.02):nb(m.sfx,x,.25,400,3000,a)
# opening: waves, gulls, oars
waves(1.7,5.05);gull(2.2);gull(3.6)
for x in np.arange(1.9,5.0,.66):splash(x,.015)
# right: ship groan + boom
m.boom(5.05,.3,1.2,42);creak(5.3,.012);waves(5.05,6.35,.01)
m.ding(6.6,523.3,.03,1.4)
# privateer sea + wind
waves(9.9,11.95,.014);m.sfx[:]+=m.flt(nz,300,2000)*m.env(9.9,11.95,.4,.4)*.006;creak(10.6)
# seals
for x in(11.97,29.87,43.22,55.07):m.thud(x,.55);m.tick(x,.12)
# leak: hiss jets, drips, pump
m.sfx[:]+=m.flt(nz,1500,7000)*m.env(11.95,14.15,.2,.3)*.012
for x in np.arange(12.1,14.1,.34):creak(x,.006);m.click(x+.1,.05)
for i in range(8):tone(m.sfx,12.0+i*.27,.07,900,1400,.005,(1,))
# deck: creaks + waves
waves(14.15,20.9,.008)
for x in(14.6,15.9,17.2,19.0,20.2):creak(x,.008)
# leave me here: low sting
m.boom(18.1,.18,1.0,50)
# rowing ashore + counter
waves(20.9,24.0,.012)
for x in np.arange(21.0,24.0,.66):splash(x,.016)
m.counter(21.2,23.1,30,.05)
# kit: items drop
for x in(24.03,24.97,25.68,26.43):m.thud(x,.25);m.ding(x+.02,1046.5,.02,.5)
# too late: surf + boom
waves(27.3,29.85,.012);m.boom(28.5,.22,.8,40)
# night: crickets + fire crackle
for i in range(60):x=29.9+i*.09;tone(m.sfx,x,.04,4200,4300,.0025*(1 if (i//6)%2==0 else 0),(1,))
for i in range(50):nb(m.sfx,29.9+m.rng.random()*5.3,.03,1500,6000,.02)
for x in(30.8,31.3,31.9,32.4):tone(m.sfx,x,.12,2600,3200,.004,(1,.3))  # squeaks
for x in(33.6,34.3):tone(m.sfx,x,.5,700,480,.008,(1,.6,.4,.3),vib=.03)  # meow
for i in range(14):m.thud(33.5+i*.06,.03)
# goats: hooves + bleats + steps
for i in range(40):m.click(35.3+i*.09+m.rng.random()*.02,.05)
for x in(35.8,37.4):tone(m.sfx,x,.45,520,480,.009,(1,.6,.4,.3),vib=.12)
for x in np.arange(35.3,38.9,.3):m.thud(x,.04)
# skins: soft shimmer
m.ding(39.0,659.3,.02,1.2)
# hide: soldiers' steps + metal clinks
for x in np.arange(40.2,43.1,.42):m.thud(x,.05);m.click(x+.05,.04)
waves(40.1,43.2,.006)
# sinking: groans, bubbles
creak(43.4,.014);creak(44.4,.012);m.boom(44.0,.2,1.5,38)
for i in range(30):tone(m.sfx,43.5+i*.11,.06,300+m.rng.random()*300,700,.004,(1,))
waves(43.2,47.0,.012)
# prison: drips + chain
for x in(47.3,48.2,49.1):m.ding(x,1800,.008,.25)
for i in range(6):m.click(47.8+i*.07,.06)
# rescue: counter, gulls, surf
waves(49.75,55.05,.012);gull(50.3);gull(51.4);m.counter(49.95,51.15,4,.06)
for x in np.arange(52.1,54.9,.5):m.thud(x,.03)
# book: page + quill
for i in range(10):nb(m.sfx,55.4+i*.16,.1,2500,8000,.01)
nb(m.sfx,57.6,.35,800,6000,.02)
m.ding(58.75,880,.03,1.2)
# today: waves + gulls
waves(60.35,64.65,.01);gull(61.0);gull(62.6)
m.ding(64.9,440,.018,2);m.ding(69.6,660,.018,2);m.ding(69.6,990,.009,2)
m.save('/home/claude/work/selkirk/music.wav','/home/claude/work/selkirk/sfx.wav')
print('ok')
