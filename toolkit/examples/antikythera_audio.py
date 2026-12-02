import sys;sys.path.insert(0,'/home/claude/historywithinseconds-videos/toolkit/scripts')
from sfxlib import *
D=76.5;m=Mix(D,2025);t=m.t;nz=m.noise()
def pluck(tt,f,a=.04,dec=.3):
    L=int(1.0*sr);n=np.arange(L)/sr;sig=sum(np.sin(2*np.pi*f*h*n)/h**1.3 for h in(1,2,3))*np.exp(-n/dec);m.put(m.mus,tt,sig*a)
# storm + dive: dark D minor drone, waves
m.pad(0,10.7,[73.4,110,146.8],.045,.6,1.0,trem=.3)
m.pulse(1.9,6.7,55,70,.03)
# haul/lump: questioning lyre plucks (D dorian)
m.pad(10.7,22.0,[146.8,174.6,220],.035,.8,.8)
for i,f in enumerate([293.7,349.2,440,392,349.2,329.6,293.7,261.6,293.7,349.2,392,440,523.3,440]):pluck(10.9+i*.8,f,.03)
# crack / gears: tense rising
m.pad(22.0,33.7,[110,130.8,164.8],.045,.4,.6,trem=.5)
m.pulse(24.7,33.6,55,96,.04,rise=True)
m.riser(30.5,33.7,.08)
# scans: cool shimmer
m.pad(33.7,37.1,[220,277.2,329.6,440],.03,.3,.4)
# the answer: bright major, ticking clockwork rhythm
m.pad(37.1,57.0,[146.8,185,220,293.7],.035,.6,.8)
for i in range(int((57.0-37.3)/.25)):tt=37.3+i*.25;pluck(tt,[587.3,740,880,740][i%4]*(.5 if i%8>=4 else 1),.012,.12)
m.pulse(40.8,56.8,73.4,120,.028)
# haunting: minor, slow
m.pad(57.0,69.3,[110,130.8,164.8,196],.045,1.0,1.5,trem=.2)
for i,f in enumerate([440,392,349.2,329.6,293.7,261.6]):pluck(59.3+i*1.4,f,.03,.6)
m.riser(62.5,64.5,.06)
m.pad(69.3,76.5,[73.4,110,146.8,220],.04,1.0,3.0)
for i,f in enumerate([587.3,523.3,440,293.7]):pluck(69.6+i*1.0,f,.03,.7)
# ---- SFX ----
cuts=[1.9,6.75,10.7,14.3,17.4,22.0,24.7,28.0,30.2,32.35,33.7,37.1,40.8,45.0,47.35,49.55,52.4,57.0,59.1,64.5,66.75,69.3]
for x in cuts:m.whoosh(x-.15,.5,.06)
m.whoosh(0,1.6,.3);m.ding(1.5,784,.12);m.ding(1.5,1175,.05)
# storm: wind, rain, thunder, waves
m.sfx+=m.flt(nz,300,2500)*m.env(1.9,6.75,.3,.3)*(1+.6*np.sin(t*1.3))*.035
m.sfx+=m.flt(nz,2000,8000)*m.env(1.9,6.75,.3,.3)*.02
m.boom(3.0,.25,1.6,45);m.sfx+=m.flt(nz,60,300)*(m.env(1.9,6.75,.3,.3)+m.env(10.7,14.3,.3,.3))*(1+.7*np.sin(t*1.9))*.05
# underwater: muffled + bubbles
m.sfx+=m.flt(nz,40,250)*(m.env(6.75,10.7,.3,.3)+m.env(66.75,69.3,.3,.3))*.06
for i in range(18):m.ding(6.9+i*.21,600+(i*137)%500,.012,.08)
for i in range(10):m.ding(66.9+i*.24,500+(i*173)%400,.012,.08)
# haul: rope creak, splash
for i in range(4):L2=int(.5*sr);n2=np.arange(L2)/sr;m.put(m.sfx,10.9+i*.7,np.sin(2*np.pi*(180+50*np.sin(n2*9))*n2)*np.hanning(L2)*.02)
m.sfx+=m.flt(nz,500,4000)*m.env(12.6,13.4,.05,.6)*.04
# lump: dull knock
m.thud(15.0,.35)
# museum: clock tick + crumble
for i in range(int(4.5/.5)):m.tick(17.5+i*.5,.05)
for i in range(10):m.click(20.0+i*.13+(i%3)*.04,.08)
m.boom(22.2,.08,.8,90)
# gear reveals: metallic chimes
for x,f in((24.85,1568),(25.95,1760),(27.0,2093)):m.ding(x,f,.06,1.4);m.ding(x,f*1.5,.025,1.0);m.click(x,.15)
m.counter(28.1,30.0,30,.15)
for i in range(6):m.tick(30.4+i*.25,.06)
# what: questioning tone; CT hum + scan beeps
m.ding(32.5,523.3,.04,.8);m.ding(32.8,622.3,.04,.8)
m.sfx+=np.sin(2*np.pi*120*t)*m.env(33.7,37.1,.2,.3)*.006;m.sfx+=m.flt(nz,800,3000)*m.env(33.7,37.1,.3,.3)*.008
for i in range(6):m.ding(34.0+i*.55,1400,.025,.12)
# assembly: gears click into place
for i in range(12):m.click(38.6+i*.12,.12);
m.ding(40.0,1046.5,.06,1.6);m.ding(40.0,1568,.03,1.6)
# crank: ratcheting clicks
for i in range(int(4.1/.11)):m.click(40.9+i*.11,.07)
# moon: soft chime
m.ding(45.2,1318.5,.04,1.4)
# eclipse: deep swell
m.boom(47.9,.12,1.6,40);m.ding(48.6,880,.035,1.4)
# olympia: crowd cheer + running feet
m.sfx+=m.flt(nz,400,2500)*m.env(49.55,52.4,.3,.3)*(1+.5*np.sin(t*5))*.02
for i in range(int(2.8/.17)):m.thud(49.6+i*.17,.05)
for i in range(4):m.click(50.0+i*.6,.15)
# hidden text: shimmer scan
for i in range(20):m.ding(52.6+i*.22,2000+(i%5)*200,.012,.3)
m.sfx+=m.flt(nz,3000,8000)*m.env(52.4,57.0,.3,.3)*.006
# gap: footsteps echo; counter
for i in range(9):m.thud(59.3+i*.6,.1)
m.counter(59.5,63.9,40,.12)
m.ding(63.6,659.3,.05,2.0)
# workshop: filing metal
for i in range(6):L=int(.18*sr);m.put(m.sfx,64.7+i*.33,m.flt(np.concatenate([m.rng.standard_normal(L),np.zeros(m.N-L)]),2500,7000)[:L]*np.hanning(L)*.05)
# sinking: low boom
m.boom(67.0,.15,2.0,38)
for x in(2.0,37.2,57.1):m.thud(x,.7)
for x in(2.0,17.5,33.8,37.2,59.4,64.6):m.tick(x,.15)
m.ding(69.6,440,.06,2);m.ding(74.65,660,.06,2);m.ding(74.65,990,.03,2)
m.save('/home/claude/w/anti/music.wav','/home/claude/w/anti/sfx.wav')
print('ok')
