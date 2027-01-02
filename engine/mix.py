# usage: mix.py STORY_DIR PART : builds the horror bed + cues from STORY_DIR/cues.json, writes buildN/mix.wav
# cue = [name, line, "a"|"b", offset_seconds, gain, optional repeat, optional interval]   a = line start, b = line end
import numpy as np,soundfile as sf,json,sys
D,P=sys.argv[1],int(sys.argv[2]);W=f'{D}/build{P}';R=44100;tl=json.load(open(W+'/tl.json'));SN=tl['SN'];DUR=tl['DUR'];N=int(DUR*R);rng=np.random.default_rng(P*11)
cue=json.load(open(D+'/cues.json'))[P-1];v=sf.read(W+'/voice.wav')[0];v=np.pad(v,(0,max(0,N-len(v))))[:N];m=np.zeros(N)
at=lambda c:SN[c[1]][c[2]]+c[3];T=lambda d:np.arange(int(R*d))/R
def add(t,a,g=1):
  i=max(0,int(t*R));a=a[:max(0,N-i)];m[i:i+len(a)]+=a*g
def nz(d,lo,hi):
  n=int(R*d);X=np.fft.rfft(rng.standard_normal(n));q=np.fft.rfftfreq(n,1/R);X[(q<lo)|(q>hi)]=0;y=np.fft.irfft(X,n);return y/abs(y).max()
def verb(x,d=2.2,wet=.5):
  ir=rng.standard_normal(int(R*d))*np.exp(-T(d)*6.4/d);ir/=np.sqrt((ir**2).sum());n=len(x)+len(ir);y=np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n);return np.pad(x,(0,len(ir)))*(1-wet)+y*wet
def thud():t=T(.7);return verb(np.sin(2*np.pi*(36*t+1.6*(1-np.exp(-t*22))))*np.exp(-t*8)+nz(.7,60,500)*np.exp(-t*25)*.5,1.2,.3)
def heart():
  x=T(.3);b=np.sin(2*np.pi*(46*x+1.1*(1-np.exp(-x*35))))*np.exp(-x*13);y=np.zeros(int(.55*R));y[:len(b)]+=b*.65;y[int(.2*R):int(.2*R)+len(b)]+=b*.42;return y
def sting():x=T(2.4);return verb(sum(np.sin(2*np.pi*q*x*(1+.004*np.sin(2*np.pi*6*x+q)))for q in(622,659,698,740,1245,1320,1397))*np.exp(-x*1.7)*np.minimum(1,x/.01),2,.4)*.1
def scream():x=T(1.9);ph=2*np.pi*np.cumsum(np.interp(x,[0,.25,1.2,1.9],[520,980,900,430])*(1+.03*np.sin(2*np.pi*7*x)))/R;return verb(sum(np.sin(ph*h)/h**.8 for h in range(1,9))*np.interp(x,[0,.1,1.3,1.9],[0,1,.8,0]),2.6,.85)*.05
def jump(d=.95):x=T(d);ph=2*np.pi*np.cumsum(np.interp(x,[0,.12,d],[700,1500,1150])*(1+.09*np.sin(2*np.pi*31*x)))/R;y=np.tanh(2*sum(np.sin(ph*r)for r in(1,1.06,1.41,2.13)))+nz(d,700,8000)*.9;return y*np.minimum(1,x/.008)*np.minimum(1,(d-x)/.02)*.3
def knock():t=T(.18);return verb((np.sin(2*np.pi*170*t)+.6*np.sin(2*np.pi*410*t)+nz(.18,200,2500)*.5)*np.exp(-t*38),.7,.3)*.45
def wood():t=T(.25);return verb(nz(.25,250,3500)*np.exp(-t*28)+np.sin(2*np.pi*230*t)*np.exp(-t*30),.6,.25)*.35
def step():return nz(.1,100,900)*np.exp(-T(.1)*40)*.25
def scratch():t=T(.5);return verb(nz(.5,1200,5000)*np.abs(np.sin(2*np.pi*11*t))*np.sin(np.pi*t/.5),1.2,.35)*.13
def creak():t=T(1);ph=2*np.pi*np.cumsum(90+60*t+25*np.sin(2*np.pi*3*t))/R;return verb(np.sign(np.sin(ph))*np.sin(np.pi*t)*(.5+.5*rng.random(len(t)))*.3,1.2,.4)*.12
def drip():t=T(.2);return verb(np.sin(2*np.pi*(900*t+1500*t*t))*np.exp(-t*30),2.4,.7)*.25
def whoosh():t=T(1.1);return nz(1.1,200,2600)*np.sin(np.pi*t/1.1)**2*.22
def riser():t=T(2);return nz(2,300,3000)*(t/2)**3*.18
def breath():t=T(1.1);return verb(nz(1.1,300,1600)*np.sin(np.pi*t/1.1)**2,1.4,.4)*.13
def ding():t=T(1.6);return verb(sum(np.sin(2*np.pi*f*t)*np.exp(-t*(3+k)) for k,f in enumerate((1318,1976,2637))),1.6,.4)*.08
def rope():t=T(.4);return nz(.4,600,3200)*(np.sin(2*np.pi*9*t)>0)*np.exp(-t*2)*.09
t=np.arange(N)/R;cut=DUR-1.7;env=np.interp(t,[0,1.2,DUR*.5,cut-.1,cut,DUR],[0,.8,.95,1.25,0 if P==2 else .7,0]);q=[c for c in cue if c[0]=='silence']
for c in q:a=at(c);env*=np.interp(t,[a-.15,a,a+c[4],a+c[4]+.3],[1,.05,.05,1])
_S=json.load(open(D+'/story.json'));MOOD=_S['parts'][P-1].get('mood',_S.get('mood','horror'))
if MOOD=='horror':
  m+=sum(np.sin(2*np.pi*f*t+2*np.sin(2*np.pi*(.07+i*.03)*t))/(1+i*.4) for i,f in enumerate((41.2,43.6,61.7,82.8,87.3)))*env*.045+nz(DUR,150,700)*(.55+.45*np.sin(2*np.pi*.11*t+1)*np.sin(2*np.pi*.047*t))*(env*.6+.06)*.1*np.interp(t,[cut-.1,cut],[1,.2])
  for i,b in enumerate(np.arange(.5,DUR*.45,.95)):x=T(1.6);n=440*2**(([76,79,75,83,76,82,75,71][(i+P*3)%8]-69)/12);add(b,verb(np.sin(2*np.pi*n*x)*np.exp(-x*4)+.3*np.sin(2*np.pi*n*2.76*x)*np.exp(-x*7),1.8,.45),.045)
elif MOOD=='none':m+=nz(DUR,120,600)*(.6+.4*np.sin(2*np.pi*.09*t))*np.interp(t,[0,1,DUR-1.5,DUR],[0,1,1,0])*.02
elif MOOD=='epic':
  E=np.interp(t,[0,.6,DUR*.6,DUR-1.5,DUR],[0,.8,1,1,0]);x=T(.8);big=verb(np.sin(2*np.pi*(52*x+2*(1-np.exp(-x*18))))*np.exp(-x*7)+nz(.8,80,420)*np.exp(-x*22)*.4,1.6,.35);x=T(.25);sm=verb(np.sin(2*np.pi*(96*x+1*(1-np.exp(-x*30))))*np.exp(-x*17)+nz(.25,300,1800)*np.exp(-x*40)*.3,1,.3)
  for b in np.arange(0,DUR-1,2.4):
    for o,g in((0,1),(.9,.6),(1.2,.9)):add(b+o,big,g*.16)
    for o in(.3,.6,1.5,1.65,1.8,2.1):add(b+o,sm,.085)
  for i,b in enumerate(np.arange(0,DUR,4.8)):
    x=T(5.2);g=np.minimum(1,x/.7)*np.minimum(1,(5.2-x)/.9)
    for n in[[38,45,50,57],[34,41,50,53],[41,48,53,57],[36,43,52,55]][i%4]:
      q=440*2**((n-69)/12);add(b,sum(np.sin(2*np.pi*q*h*x+.25*np.sin(2*np.pi*5*x))/h**1.5 for h in range(1,7))*g,.022)
  m*=E
else:
  E=np.interp(t,[0,1,DUR-1.5,DUR],[0,1,1,0]);ch=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
  for i,b in enumerate(np.arange(0,DUR,3.2)):
    x=T(3.8);g=np.minimum(1,x/.8)*np.minimum(1,(3.8-x)/1)
    add(b,sum(np.sin(2*np.pi*440*2**((n-69)/12)*x)+.3*np.sin(4*np.pi*440*2**((n-69)/12)*x) for n in ch[i%4])*g,.03)
    for k in range(8):
      y=T(1.4);n=440*2**((ch[i%4][[0,1,2,1,0,2,1,2][k]]+12*(1+(k in(2,5)))-69)/12);add(b+k*.4,verb((np.sin(2*np.pi*n*y)+.35*np.sin(4*np.pi*n*y))*np.exp(-y*3.8),1.6,.35),.075)
  m*=E
if MOOD=='horror':
  keep=m.copy();m[:]=0
  for i,b in enumerate(np.arange(0,cut,3.2)):
    x=T(3.8);g=np.minimum(1,x/.8)*np.minimum(1,(3.8-x)/1);ch=[[45,52,60],[41,48,57],[38,45,53],[40,47,56]][i%4]
    add(b,sum(np.sin(2*np.pi*440*2**((n-69)/12)*x) for n in ch)*g,.022)
    for k in range(4):
      y=T(1.6);n=440*2**((ch[[0,1,2,1][k]]+24-69)/12);add(b+k*.8,verb((np.sin(2*np.pi*n*y)+.25*np.sin(4*np.pi*n*y))*np.exp(-y*3),1.8,.45),.04)
  for c in q:a=at(c);m*=np.interp(t,[a-.15,a,a+c[4],a+c[4]+.3],[1,.15,.15,1])
  m=keep+m*np.interp(t,[0,1,cut-.4,cut],[0,1,1,0])
for c in cue:
  if c[0]=='silence':continue
  for i in range(c[5] if len(c)>5 else 1):add(at(c)+i*(c[6] if len(c)>6 else .5),globals()[c[0]](),c[4])
s=np.sqrt(np.convolve(v**2,np.ones(6000)/6000,'same'));y=np.tanh((v+m*(1-.4*np.clip(s/.05,0,1)))*1.1);sf.write(W+'/mix.wav',np.stack([y,y],1),R);print('mix ok',DUR)
