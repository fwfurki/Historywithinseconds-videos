import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=76.2;m=Mix(D,1859);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.25):
    L=int(.9*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.0 for h in(1,2,3,4,5))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
def honk(tt,f,a=.02,d=.35):
    L=int(d*sr);n=np.arange(L)/sr;sig=np.sign(np.sin(2*np.pi*f*n))*np.hanning(L);m.put(m.mus,tt,m.flt(np.concatenate([sig,np.zeros(m.N-L)]),200,2500)[:L]*a)
# 1859 hook: saloon piano-ish plucks, curious (G major)
m.pad(0,13.9,[98,146.8,196],.03,.5,.8)
mel=[392,440,493.9,587.3,493.9,440,392,329.6,392,440,392,293.7]
for i,f in enumerate(mel*2):pluck(.3+i*.55,f,.026)
# the fall: minor, tension builds then crash
m.pad(13.9,29.8,[110,130.8,164.8],.04,.6,.6,trem=.3)
m.pulse(16.0,23.6,55,100,.035,rise=True)
m.riser(21.5,23.6,.07)
for i,f in enumerate([440,415.3,392,370,349.2,329.6]):pluck(25.2+i*.25,f,.03,.3)
m.pad(26.7,29.8,[87.3,103.8,130.8],.04,.3,.6)
# the emperor: pompous little march (C major)
m.pad(29.8,55.4,[130.8,164.8,196],.03,.5,.8)
march=[523.3,523.3,659.3,784,659.3,523.3,587.3,493.9]
for i in range(int((55.2-30.0)/.42)):tt=30.0+i*.42;pluck(tt,march[i%8]*(.5 if (i//8)%2 else 1),.02,.18)
for i in range(int((55.2-30.0)/.84)):m.thud(30.0+i*.84,.06)
# arrest: darker pause
m.pad(45.9,50.0,[110,130.8,155.6],.035,.3,.3,trem=.4)
# twist: hopeful rising
m.pad(55.4,64.5,[146.8,185,220,293.7],.04,.8,.8)
m.riser(59.5,61.6,.07)
for i,f in enumerate([587.3,659.3,740,880,987.8,1174.7]):pluck(61.6+i*.4,f,.03,.5)
# goodbye: gentle, slow
m.pad(64.5,76.2,[98,123.5,146.8,196],.04,1.0,3.0)
for i,f in enumerate([392,349.2,329.6,293.7,261.6,293.7,392]):pluck(64.8+i*1.2,f,.025,.7)
# ---- SFX ----
cuts=[1.65,5.65,9.05,11.5,13.85,16.0,18.65,21.15,23.6,25.2,26.75,29.75,31.95,33.65,36.95,38.95,43.1,45.95,50.0,51.9,55.4,60.2,61.55,64.5,68.9]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.4,.3);m.ding(1.35,784,.12);m.ding(1.35,1175,.05)
# street: footsteps on boards, horse hooves, crowd murmur
for i in range(int(4.0/.42)):m.thud(1.75+i*.42,.07);m.click(1.75+i*.42,.05)
for i in range(int(4.0/.3)):m.click(1.8+i*.3,.08)
street=[(1.65,5.65),(36.95,43.1),(45.95,55.4),(60.2,61.55),(64.5,68.9)]
for a,b in street:m.sfx+=m.flt(nz,250,1400)*m.env(a,b,.3,.3)*.012
# letter: paper rustle; press: thumps
L=int(.35*sr);rust=lambda tt,a:m.put(m.sfx,tt,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),1500,6000)[:L]*np.hanning(L)*a)
rust(5.8,.1);rust(6.6,.08)
for i in range(4):m.thud(9.2+i*.71,.25);m.click(9.2+i*.71,.15)
for i in range(6):m.ding(9.6+i*.3,300+(i%3)*60,.012,.15)
m.ding(11.7,1046.5,.04,1.2)
# wharf: water, gulls
m.sfx+=m.flt(nz,80,500)*(m.env(13.85,16.0,.3,.3)+m.env(21.15,25.2,.3,.3)+m.env(55.4,64.5,.4,.4))*(1+.5*np.sin(t*1.5))*.03
for x in(14.3,15.2,22.0,57.0):L3=int(.3*sr);n3=np.arange(L3)/sr;m.put(m.sfx,x,np.sin(2*np.pi*(1800-600*n3/.3)*n3)*np.hanning(L3)*.012)
# coins pushed
for i in range(8):m.ding(16.6+i*.12,2400+i*80,.02,.2);m.click(16.6+i*.12,.08)
# chalk squeak while price rises; crash
for i in range(5):m.ding(18.9+i*.45,1800+i*120,.008,.1)
m.boom(25.3,.15,1.2,50)
# lawsuits: papers stacking
for i in range(6):rust(27.0+i*.4,.06);m.thud(27.0+i*.4,.05)
# uniform: fanfare-ish ding
for f in(1046.5,1318.5,1568):m.ding(30.0,f,.03,1.4)
# quill scratch
for i in range(8):L4=int(.12*sr);m.put(m.sfx,32.0+i*.2,m.flt(np.concatenate([m.rng.standard_normal(L4),np.zeros(m.N-L4)]),3000,8000)[:L4]*np.hanning(L4)*.03)
# Capitol: wind, single bird chirp (ignored)
m.sfx+=m.flt(nz,200,900)*m.env(33.65,36.95,.3,.3)*.015
for i in range(3):L5=int(.1*sr);n5=np.arange(L5)/sr;m.put(m.sfx,35.8+i*.18,np.sin(2*np.pi*(3400+600*np.sin(n5*80))*n5)*np.hanning(L5)*.01)
# restaurant: plate clink + note
m.ding(43.3,2600,.02,.3);rust(44.0,.08);m.ding(44.6,1318.5,.03,.8)
# arrest: stern footsteps
for i in range(int(4.0/.5)):m.thud(46.0+i*.5,.12)
# furious crowd
m.sfx+=m.flt(nz,300,2200)*m.env(50.0,51.9,.15,.3)*(1+.6*np.sin(t*9))*.03
# salutes: heel clicks
for i in range(3):m.click(52.9+i*.5,.25);m.thud(52.9+i*.5,.1)
# bridge blueprint shimmer; bridge opens: horns + cheer
for i in range(12):m.ding(56.6+i*.3,1500+(i%4)*250,.012,.4)
for i in range(3):m.ding(60.3+i*.25,300+i*40,.03,.15)
honk(61.9,220,.02);honk(62.5,262,.018);m.sfx+=m.flt(nz,400,2500)*m.env(61.6,64.4,.3,.5)*.02
# goodbye: slow church-like bell
for i in range(3):m.ding(64.7+i*1.5,196,.05,2.5);m.ding(64.7+i*1.5,392,.02,2.0)
for x in(13.95,29.85,55.5):m.thud(x,.7)
for x in(1.8,13.9,26.8,29.8,46.0,55.5,61.6,64.6):m.tick(x,.15)
m.ding(69.2,440,.06,2);m.ding(74.25,660,.06,2);m.ding(74.25,990,.03,2)
m.save('/home/claude/w/norton/music.wav','/home/claude/w/norton/sfx.wav')
print('ok')
