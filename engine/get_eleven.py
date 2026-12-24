# usage: get_eleven.py STORY_DIR GENERATION_ID_PART1 GENERATION_ID_PART2 : finds finished generations in this session's transcript, downloads audio + word timings
import json,sys,glob,subprocess,os
D=sys.argv[1];ids=sys.argv[2:4];F={}
def walk(o):
  if isinstance(o,str):
    if o.lstrip().startswith('{') and 'fallback_download_url' in o:
      try:j=json.loads(o)
      except Exception:return
      for g in j.get('generation_links',[]):F.setdefault(g['generation_id'],{})['u']=g['fallback_download_url']
      for m in j.get('media',[]):F.setdefault(m['generation_id'],{})['w']=m['words']
  elif isinstance(o,dict):[walk(x) for x in o.values()]
  elif isinstance(o,list):[walk(x) for x in o]
for f in glob.glob('/root/.claude/projects/**/*',recursive=True):
  if os.path.isfile(f):
    for l in open(f,errors='ignore'):
      if any(i in l for i in ids):
        try:walk(json.loads(l))
        except Exception:walk(l)
for n,i in enumerate(ids,1):
  subprocess.run(['curl','-sf','-o',f'{D}/part{n}.mp3',F[i]['u']],check=True);json.dump(F[i]['w'],open(f'{D}/part{n}_words.json','w'),ensure_ascii=False)
print('ok')
