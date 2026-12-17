import re,glob,os,json
D='/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f1eead42-5a95-453d-aaac-2b6e5b6d7f09/scratch/extracted/training/'
out=[];stats={}
for f in sorted(glob.glob(D+'*.txt')):
    n=os.path.basename(f)
    if n.startswith('CH6') or n.startswith('1.1') or n.startswith('3.2'): continue
    sec=n.split('_')[0]
    t=open(f).read()
    # track page numbers
    parts=re.split(r'(?=Past Exams Questions)',t)
    cnt=0;bad=0
    for p in parts[1:]:
        pages=re.findall(r'--- Page (\d+) ---',t[:t.index(p)])
        pg=int(pages[-1]) if pages else 0
        am=re.search(r'Answer\s*:\s*([A-Da-d])',p)
        om=re.search(r'(?m)^\s*A\)',p)
        if not om: bad+=1;continue
        head=p[:om.start()]
        head=re.sub(r'Past Exams Questions|PHYS\s*103|SEC\s*[\d.]+(?:\s*[-–]\s*[\d.]+)?','',head)
        tag=re.search(r'\[\s*([MF]\d?\s*-\s*\d+\s*-\s*\d+)\s*\]',head)
        head=re.sub(r'\[[^\]]*\]','',head)
        head=re.sub(r'[^\x00-\x7F\u00b0\u00b2\u00b3\u03b8\u03bc\u2212\u00d7\u2013]+',' ',head)
        stem=' '.join(head.split()).strip()
        ops=re.findall(r'(?ms)^\s*([A-D])\)\s*(.*?)(?=^\s*[A-D]\)|^\s*Answer|^---|\Z)',p[om.start():])
        ops=[(a,' '.join(b.split())) for a,b in ops]
        if len(ops)<4 or not am: bad+=1;continue
        o=[b for a,b in ops[:4]]
        out.append(dict(sec=sec,page=pg,tag=re.sub(r'\s','',tag.group(1)) if tag else '',stem=stem,options=o,ans='ABCD'.index(am.group(1).upper())))
        cnt+=1
    stats[sec]=(cnt,bad)
print(stats,len(out))
json.dump(out,open('/home/antigravity/madar-phys103/scripts_ch15.json','w'),ensure_ascii=False,indent=1)
