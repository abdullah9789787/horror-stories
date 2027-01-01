# usage: add_lines.py STORY_DIR GENERATION_ID AT : insert a second generation's lines (story.json "extra") before line AT of part 1
import json,sys,subprocess,os,tempfile
D,G,AT=sys.argv[1],sys.argv[2],int(sys.argv[3]);E=os.path.dirname(os.path.abspath(__file__));S=json.load(open(D+'/story.json'));p=S['parts'][0];X=p.pop('extra')
T=tempfile.mkdtemp();subprocess.run([sys.executable,E+'/get_eleven.py',T,G],check=True)
clean=lambda W:[q for q in W if not(q['text'][0]=='[' and q['text'][-1]==']')]
A=clean(json.load(open(D+'/part1_words.json')));B=clean(json.load(open(T+'/part1_words.json')))
n=sum(len(l.split()) for l in p['lines'][:AT]);cut=(A[n-1]['end']+A[n]['start'])/2
d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',T+'/part1.mp3']))
sh=lambda W,o:[dict(q,start=q['start']+o,end=q['end']+o) for q in W]
f=f'[0:a]aresample=44100,aformat=channel_layouts=mono,asplit[u][v];[u]atrim=0:{cut},asetpts=N/SR/TB[a];[v]atrim={cut},asetpts=N/SR/TB[c];[1:a]aresample=44100,aformat=channel_layouts=mono,loudnorm=I=-16:TP=-2,aresample=44100,atrim=0:{d},asetpts=N/SR/TB[b];[a][b][c]concat=n=3:v=0:a=1'
subprocess.run(['ffmpeg','-y','-v','error','-i',D+'/part1.mp3','-i',T+'/part1.mp3','-filter_complex',f,'-b:a','192k',T+'/o.mp3'],check=True);subprocess.run(['cp',T+'/o.mp3',D+'/part1.mp3'],check=True)
json.dump(A[:n]+sh(B,cut)+sh(A[n:],d),open(D+'/part1_words.json','w'),ensure_ascii=False)
k=len(X);p['lines'][AT:AT]=X;p['gap']={str(int(i)+(k if int(i)>=AT else 0)):g for i,g in p['gap'].items()}|{str(AT+j):.35 for j in range(k)}
json.dump(S,open(D+'/story.json','w'),ensure_ascii=False,indent=1)
C=json.load(open(D+'/cues.json'))
for c in C[0]:
  if c[1]>=AT:c[1]+=k
C[0]+=[[q[0],q[1]+AT]+q[2:] for q in json.load(open(D+'/extra_cues.json'))];json.dump(C,open(D+'/cues.json','w'));os.remove(D+'/extra_cues.json');print('ok',len(p['lines']))
