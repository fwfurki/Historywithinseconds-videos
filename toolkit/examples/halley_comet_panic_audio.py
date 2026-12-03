import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=77.4;m=Mix(D,1910);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.25):
    L=int(.9*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.0 for h in(1,2,3,4,5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def bell(tt,f,a=.03,dec=1.5):
    L=int(2.5*sr);n=np.arange(L)/sr;sig=(np.sin(2*np.pi*f*n)+.5*np.sin(2*np.pi*f*2.76*n)*np.exp(-n/.4)+.3*np.sin(2*np.pi*f*5.4*n)*np.exp(-n/.2))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def noiseburst(buf,tt,d,lo,hi,a):
    L=int(d*sr);s=m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),lo,hi)[:L]*np.hanning(L);m.put(buf,tt,s*a)
# ---- MUSIC ----
# I: eerie celesta-like bells over a soft pad (E minor)
m.pad(0,15.2,[82.4,123.5,164.8],.035,.8,.8)
cel=[659.3,784,987.8,784,659.3,587.3,493.9,587.3]
for i in range(int((15.0-.2)/.6)):bell(.2+i*.6,cel[i%8],.014,1.0)
# science: curious pulses (spectroscope)
m.pad(15.2,28.5,[110,130.8,164.8],.035,.6,.6)
for i in range(int((22.9-17.7)/.3)):pluck(17.7+i*.3,[880,1046.5,1318.5,1046.5][i%4],.012,.15)
m.riser(26.3,28.55,.07)
# II: the panic — busy ragtime-ish plucks (A minor), tense
m.pad(28.5,43.55,[110,130.8,164.8],.03,.3,.6,trem=.3)
rag=[440,523.3,659.3,523.3,587.3,698.5,659.3,523.3]
for i in range(int((39.6-28.6)/.25)):pluck(28.6+i*.25,rag[i%8]*(1 if (i//8)%2==0 else .75),.014,.12)
for i in range(int((39.6-28.6)/.5)):m.thud(28.6+i*.5,.05)
# party: brighter major
for i in range(int((43.4-41.0)/.25)):pluck(41.0+i*.25,[523.3,659.3,784,1046.5][i%4],.016,.15)
# nothing: silence then a soft major chord at dawn
m.pad(44.7,51.5,[130.8,196,261.6,329.6],.035,.8,1.0)
for i,f in enumerate([523.3,659.3,784]):bell(44.8+i*.15,f,.02,2)
# III: twist — slow, haunting (D minor) to the end
m.pad(51.5,69.6,[73.4,110,146.8,174.6],.04,.8,1.2)
for i,f in enumerate([587.3,523.3,440,349.2,440,523.3,587.3,698.5,587.3,440,523.3,587.3]):bell(51.8+i*1.35,f,.015,1.8)
m.riser(60.3,62.4,.05)
# archive
m.pad(69.6,77.4,[73.4,110,146.8,220],.035,1.0,3.0)
for i,f in enumerate([587.3,440,523.3,440,349.2]):bell(69.8+i*1.3,f,.016,2)
# ---- SFX ----
cuts=[1.6,6.95,11.55,15.2,17.6,22.95,28.5,30.3,33.9,36.0,39.75,40.95,43.55,45.6,51.5,54.0,56.95,62.3,67.2,69.6]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.5,.35);m.ding(1.35,784,.1);m.ding(1.35,1175,.05)
# comet whoosh sweeps
for x,d in((.3,1.2),(7.2,3.5),(11.7,3.2),(62.4,4.5)):m.sfx+=m.flt(nz,300,2500)*m.env(x,x+d,.8,1.0)*.02
# sealing: paper tearing, tapping; keyhole stuffing cloth
for i in range(5):noiseburst(m.sfx,2.0+i*.45,.25,1500,6000,.07);m.click(2.1+i*.45,.06)
for i in range(4):noiseburst(m.sfx,5.0+i*.3,.2,400,2500,.06)
m.ding(5.9,220,.02,.4)
# observatory: dome motor rumble, spectroscope chime + poison sting
m.sfx+=m.flt(nz,60,300)*m.env(15.3,17.5,.4,.4)*.04
for i,f in enumerate((1568,1760,1976,2349,2637,2960,3136)):m.ding(18.3+i*.08,f,.012,.6)
for f in(233.1,246.9):m.ding(20.3,f,.04,1.6)
m.ding(21.6,155.6,.04,1.4)
# museum shimmer
for x in(23.2,52.4):
    for j,f in enumerate((1318.5,1568,2093)):m.ding(x+j*.06,f,.02,1.0)
# seals
for x in(7.05,28.55,51.55):m.thud(x,.7)
# newsboy shout-ish + paper rustle, street bustle
for i in range(3):noiseburst(m.sfx,28.7+i*.5,.3,1500,5000,.05)
m.sfx+=m.flt(nz,300,1800)*m.env(28.5,36.0,.3,.3)*(1+.4*np.sin(t*5))*.01
# pills: coins, box rattle; masks: muffled breathing
for i in range(4):m.ding(31.2+i*.12,2600+i*150,.02,.2)
for i in range(6):m.click(32.0+i*.07,.06)
for i in range(3):noiseburst(m.sfx,34.2+i*.6,.45,200,900,.05)
# insurance: stamp + register bell
m.thud(37.9,.3);m.thud(38.5,.3);m.ding(39.0,2093,.04,.8)
# hide: cellar door slam; party: glasses clink + chatter
m.thud(40.7,.45);m.boom(40.7,.1,.4,80)
for i in range(4):m.ding(41.4+i*.18,3000+i*200,.02,.4)
m.sfx+=m.flt(nz,400,2500)*m.env(40.95,43.55,.2,.3)*(1+.5*np.sin(t*8))*.015
# nothing: crickets then dawn birds
for i in range(10):m.ding(43.6+i*.12,4200,.004,.05)
for i in range(6):L3=int(.12*sr);n3=np.arange(L3)/sr;m.put(m.sfx,44.6+i*.2,np.sin(2*np.pi*(3200+700*np.sin(n3*60))*n3)*np.hanning(L3)*.012)
# thin: airy shimmer, then a soft "pass" for Earth
m.sfx+=m.flt(nz,3000,9000)*m.env(45.6,51.5,.6,.6)*.004
for i in range(12):m.ding(47.5+i*.15,2000+(i%5)*300,.008,.5)
# porch: crickets, rocking-chair creaks
m.sfx+=m.flt(nz,4000,7000)*(m.env(51.5,54.0,.3,.3)+m.env(56.95,62.3,.3,.3)+m.env(67.2,69.6,.3,.5))*(.5+.5*np.sign(np.sin(t*30)))*.004
for x in np.arange(51.7,54.0,1.96):noiseburst(m.sfx,x,.35,250,900,.04)
for x in np.arange(57.1,62.2,1.96):noiseburst(m.sfx,x,.35,250,900,.04)
for x in np.arange(67.4,69.5,2.2):noiseburst(m.sfx,x,.35,250,900,.03)
# 1835 birth: a soft night wind
m.sfx+=m.flt(nz,150,800)*m.env(54.0,56.95,.4,.4)*.015
# perihelion: deep swell
m.boom(64.6,.25,2.5,45)
# the next day: a single low bell
bell(67.35,196,.05,3)
# ribbon ticks
for x in(1.7,7.0,15.3,28.6,39.8,54.1,57.0,62.4,67.3):m.tick(x,.15)
m.ding(69.8,440,.06,2);m.ding(75.35,660,.06,2);m.ding(75.35,990,.03,2)
m.save('/home/claude/w/comet/music.wav','/home/claude/w/comet/sfx.wav')
print('ok')
