import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=79.0;m=Mix(D,1747);t=m.t;nz=m.noise()
def nb(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L];m.put(buf,tt,s*np.hanning(L)*a)
def tone(buf,tt,d,f0,f1,a,harm=(1,.4,.2)):
    L=int(d*sr);n=np.arange(L)/sr;f=f0*(f1/f0)**(n/d);ph=2*np.pi*np.cumsum(f)/sr;sig=sum(np.sin(ph*(i+1))*h for i,h in enumerate(harm));m.put(buf,tt,sig*np.hanning(L)*a)
def pluck(tt,f,a=.02,dec=.4):
    L=int(1.5*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.55**h) for h in(1,2,3,4))*np.exp(-n/dec)*(1-np.exp(-n/.004));m.put(m.mus,tt,sig*a)
def harpsi(tt,f,a=.012,dec=.35):
    L=int(1.2*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.8**h)*(1 if h%2 else .6) for h in range(1,9))*np.exp(-n/dec)*(1-np.exp(-n/.002));m.put(m.mus,tt,sig*a)
def bassoon(tt,f,d,a=.012):
    L=int(d*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)*(.7**h) for h in(1,2,3,4,5));e=np.minimum(1,n/.03)*np.exp(-n/max(d*.6,.1));m.put(m.mus,tt,sig*e*a)
def bell(tt,f,a=.03,dec=1.6):
    L=int(3*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
# ---------- MUSIC: cheeky baroque harpsichord + bassoon "oompah", G major; tavern jig for the tales ----------
B=60/112.
G=[196,246.9,293.7,392];C=[261.6,329.6,392,523.3];Dm=[293.7,370,440,587.3];Em=[164.8,196,246.9,329.6]
prog=[G,C,Dm,G,Em,C,Dm,G]
def section(a,b,amp=.011,bass=True):
    i=0;x=a
    while x<b-.05:
        ch=prog[(i//4)%len(prog)]
        harpsi(x,ch[(i*3)%4],amp,.3)
        if bass and i%2==0:bassoon(x,ch[0]/2,B*.9,.012)
        i+=1;x+=B/2
section(2.4,23.3,.010)
m.pad(0,2.4,[98,146.8,196],.02,.5,.6)
for i,f in enumerate([392,493.9,587.3,784]):bell(.2+i*.4,f,.016,1.2)
# legends: travelling music (lighter, faster)
section(23.3,47.95,.010)
m.pad(23.3,47.95,[98,146.8,196],.014,.8,.8)
# book: plucky, quieter
for i in range(int((60.9-47.95)/(B/2))):pluck(47.95+i*B/2,[587.3,493.9,392,493.9,440,370,293.7,370][i%8],.011,.3)
m.pad(47.95,60.95,[98,146.8,196],.016,.8,.8)
# tavern jig for the tall tales
for i in range(int((65.3-61.0)/(B/3))):harpsi(61.0+i*B/3,[392,493.9,587.3,493.9,392,293.7][i%6],.009,.22)
for i in range(int((65.3-61.0)/B)):bassoon(61.0+i*B,[98,146.8][i%2],B*.8,.012)
# fool or genius + today: warm end
m.pad(65.4,79,[98,146.8,196,246.9],.024,1.0,3)
for x,f in[(65.5,587.3),(66.6,493.9),(67.9,523.3),(68.9,493.9),(69.9,440),(71.1,392)]:bell(x,f,.014,1.8)
for i,f in enumerate([392,493.9,587.3,784]):bell(76.5+i*.3,f,.012,2.0)
# ---------- SFX ----------
cuts=[2.4,4.5,6.3,10.2,15.0,17.1,21.0,23.3,25.3,28.4,32.2,35.6,39.4,43.1,45.5,47.95,50.6,53.45,55.1,57.85,60.95,65.4,67.9,71.0]
for x in cuts:m.whoosh(x-.15,.5,.035)
m.whoosh(0,1.5,.3);m.ding(1.4,784,.07);m.ding(1.4,1175,.035)
# hook: stumble + coin shower
m.thud(2.6,.3);nb(m.sfx,2.55,.3,300,1500,.03)
for i in range(26):m.ding(2.7+i*.07+.03*np.sin(i*3),2400+300*np.sin(i*1.7),.012,.12)
# plinth chime
m.ding(4.7,523.3,.04,1.5)
# leather scraping
for i in range(8):nb(m.sfx,6.5+i*.45,.3,1500,5000,.02)
# street ambience + paper rustles
for a,b in((10.2,17.1),(45.5,47.95),(53.45,55.1)):
    m.sfx+=m.flt(nz,300,1500)*m.env(a,b,.3,.3)*.005
for i in range(10):nb(m.sfx,10.4+i*.45,.18,2000,7000,.018)
# buys piles: thump of bundles
for i in range(5):m.thud(15.2+i*.3,.12)
# pay: stamp + coins clinking
m.thud(17.8,.3);m.click(17.8,.15)
for i in range(18):m.ding(18.5+i*.12,2600+200*np.sin(i),.01,.1)
# rich: coins pour
for i in range(30):m.ding(21.1+i*.07,2300+400*np.sin(i*2.3),.011,.1)
m.ding(21.2,784,.03,1.2)
# legends seal + harbour gulls + water
m.thud(23.35,.6);m.tick(23.35,.12)
for a,b in((23.3,28.4),(32.2,39.4)):m.sfx+=m.flt(nz,80,700)*m.env(a,b,.3,.3)*.008
for x in(23.9,26.0):tone(m.sfx,x,.4,1500,1100,.01,(1,.5,.2))
# molasses bubbling + ladle
for i in range(14):tone(m.sfx,28.5+i*.27,.08,180,320,.012,(1,))
# coal: shovel scrapes; strike crowd murmur; sold out ding
for i in range(4):nb(m.sfx,32.6+i*.7,.35,500,3000,.02)
m.sfx+=m.flt(nz,200,900)*m.env(35.6,39.4,.3,.3)*.008
m.counter(36.2,38.4,12,.08);m.ding(38.5,1046.5,.04,.8)
# statues counter + "one of himself" sparkle
m.counter(39.9,42.6,40,.08);m.ding(43.3,1318.5,.03,1.0);m.ding(43.45,1568,.02,1.0)
# Lord: fanfare-ish
for i,f in enumerate([392,493.9,587.3,784]):m.ding(45.6+i*.12,f,.025,.6)
# book seal + quill scratching
m.thud(48.0,.6);m.tick(48.0,.12)
for i in range(10):nb(m.sfx,48.5+i*.22,.12,3000,9000,.015)
nb(m.sfx,50.7,.35,1500,6000,.02)
# readers: grumbles (low filtered noise bursts)
for i in range(3):nb(m.sfx,53.6+i*.45,.3,150,600,.03)
# punctuation page: sparkle; pepper shaking
m.ding(55.3,880,.03,1.0);m.ding(55.4,1318.5,.015,1.0)
for i in range(16):nb(m.sfx,58.0+i*.17,.07,3000,9000,.02)
# truth seal + tavern ambience + laughter-like bursts
m.thud(61.0,.6);m.tick(61.0,.12)
m.sfx+=m.flt(nz,300,1200)*m.env(61.0,65.4,.3,.3)*.006
# scale tilting creaks
for x in(65.7,66.7,67.5):tone(m.sfx,x,.4,500,420,.01,(1,.5))
m.ding(71.3,440,.05,2);m.ding(76.45,660,.05,2);m.ding(76.45,990,.025,2)
m.save('/home/claude/w/dexter/music.wav','/home/claude/w/dexter/sfx.wav')
print('ok')
