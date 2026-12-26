# usage: build_voice.py STORY_DIR PART(1|2) MODE   MODE = eleven (needs partN.mp3 + partN_words.json) | free (OmniVoice / VoiceStudio engine)
import json,sys,subprocess,os,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
D,P,MODE=sys.argv[1],int(sys.argv[2]),sys.argv[3];S=json.load(open(D+'/story.json'));p=S['parts'][P-1];L=p['lines'];R=44100
W=f'{D}/build{P}';os.makedirs(W,exist_ok=True);run=lambda c:subprocess.run(c,check=True)
SP=p.get('speed',1.08) if MODE=='eleven' else p.get('speed_free',1.0);SK=set(p.get('skip',[]));src=[]
if MODE=='eleven':
  run(['ffmpeg','-y','-v','error','-i',f'{D}/part{P}.mp3','-af','loudnorm=I=-16:TP=-2,aresample=44100','-ac','1',f'{W}/all.wav']);A=sf.read(f'{W}/all.wav')[0]
  w=[];tag=False
  for q in json.load(open(f'{D}/part{P}_words.json')):
    if q['text'][0]=='[':tag=True
    if not tag:w.append(q)
    elif q['text'][-1]==']':tag=False
  assert [q['text'] for q in w]==' '.join(L).split(),'word list does not match the script'
  i=0;G=[]
  for l in L:n=len(l.split());G.append(w[i:i+n]);i+=n
  for k,g in enumerate(G):
    pv=G[k-1][-1]['end'] if k else 0;nx=G[k+1][0]['start'] if k+1<len(G) else 1e9
    a=max(g[0]['start']-.05,(g[0]['start']+pv)/2 if k else 0);b=min(g[-1]['end']+.12,(g[-1]['end']+nx)/2)
    src.append((A[int(a*R):int(b*R)].copy(),[(q['text'],q['start']-a,q['end']-a) for q in g]))
else:
  import torch,time,hashlib;from omnivoice import OmniVoice
  torch.set_num_threads(os.cpu_count())
  E=os.path.dirname(os.path.abspath(__file__));m=OmniVoice.from_pretrained(os.environ.get('OV_MODEL','k2-fsa/OmniVoice'),device_map='cpu',dtype=torch.float32)
  pr=m.create_voice_clone_prompt(ref_audio=E+'/narrator_ref.wav',ref_text='في قريتنا بير قديم، وله قانون واحد. إذا ناداك باسمك، لا ترد عليه.')
  for k,l in enumerate(L):
    if k in SK:src.append((np.zeros(R//2),[]));continue
    t0=time.time();f=f'{W}/line_'+hashlib.md5(l.encode()).hexdigest()[:10]+'.wav'
    if not os.path.exists(f):torch.manual_seed(7+k);sf.write(f,m.generate(text=l,language='afb',voice_clone_prompt=pr,num_step=16)[0],24000)
    run(['ffmpeg','-y','-v','error','-i',f,'-af','loudnorm=I=-16:TP=-2,aresample=44100','-ac','1',f'{W}/f2.wav']);y=sf.read(f'{W}/f2.wav')[0]
    on=np.where(abs(y)>.01)[0];y=y[max(0,on[0]-1500):on[-1]+5000];d=len(y)/R-.1;c=np.cumsum([0]+[len(x)+1 for x in l.split()]);c=c/c[-1]*d+.03
    src.append((y,[(x,c[i],c[i+1]) for i,x in enumerate(l.split())]));print('line',k,round(d,2),'took',round(time.time()-t0),flush=True)
def fin(k):
  y=src[k][0];y[:200]*=np.linspace(0,1,200);y[-400:]*=np.linspace(1,0,400);sf.write(f'{W}/c{k}.wav',y,R)
  g=k in p.get('ghost',[]);f=f'atempo={SP}'
  if g:f=f'asetrate={int(R*.84)},aresample={R},atempo={SP/.84*.93:.4f},apad=pad_dur=1.2,aecho=0.8:0.6:90|210|380:0.45|0.3|0.2'
  run(['ffmpeg','-y','-v','error','-i',f'{W}/c{k}.wav','-af',f,f'{W}/d{k}.wav']);return sf.read(f'{W}/d{k}.wav')[0],SP*(.93 if g else 1),(1.2 if g else 0)
with ThreadPoolExecutor(4) as e:C=list(e.map(fin,range(len(L))))
t=.3;SN=[];cap=[];v=np.zeros(R*170)
for k,(y,sp,pad) in enumerate(C):
  if k in SK:SN.append(dict(a=round(t,3),b=round(t,3)));continue
  i=int(t*R);v[i:i+len(y)]+=y;d=len(src[k][0])/R/sp;SN.append(dict(a=round(t,3),b=round(t+d,3)));w=[(x,t+a/sp,t+b/sp) for x,a,b in src[k][1]];g=max(1,-(-len(w)//3))
  for j in range(g):q=w[len(w)*j//g:len(w)*(j+1)//g];cap.append([' '.join(z[0] for z in q),q[0][1],q[-1][2]+.2])
  t+=d+.04+p.get('gap',{}).get(str(k),0)
for i in range(len(cap)-1):
  if cap[i+1][1]-cap[i][2]<.3:cap[i][2]=cap[i+1][1]
DUR=float(p.get('target',30));tail=DUR-SN[-1]['b'];print('tail',round(tail,2),'(want 2.8 to 4.6)');json.dump(dict(SN=SN,CAP=cap,DUR=DUR,RED=p.get('red','$^'),END=p['end'],PART=P,TITLE=S['title'],HOOK=p.get('hook',''),LABEL=p.get('label',['','بارت ١','بارت ٢'][P])),open(f'{W}/tl.json','w'),ensure_ascii=False)
sf.write(f'{W}/voice.wav',v[:int(DUR*R)],R)
for s,l in zip(SN,L):print(s['a'],s['b'],l)
print('DUR',DUR)
