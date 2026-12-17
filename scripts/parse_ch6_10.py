import re,json
T=open('/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/f1eead42-5a95-453d-aaac-2b6e5b6d7f09/scratch/extracted/training/CH6_10.pdf.txt').read()
pages=re.split(r'--- Page (\d+) ---',T)
pg={int(pages[i]):pages[i+1] for i in range(1,len(pages),2)}
bounds=[(6,1,16),(7,17,48),(8,49,73),(9,74,90),(10,91,104)]
out=[];rep=[]
for ch,a,b in bounds:
    txt=''
    for p in range(a,b+1): txt+=f'\n@@P{p}\n'+pg.get(p,'')
    # answers
    ans={};tags=[]
    PAIR=r'(?m)^(?:\s*\d+\s+[A-Da-d]\b[ \t]*)+$'
    for m in re.finditer(PAIR,txt):
        for k,v in re.findall(r'(\d+)\s+([A-Da-d])\b',m.group(0)): ans.setdefault(int(k),v.upper())
    # questions
    pos=[(m.start(),int(m.group(1))) for m in re.finditer(r'(?m)^(\d+)\s*[-–]\s*(?=[A-Za-z(])',txt)]
    seq=[];last=0
    for s,n in pos:
        if n==last+1 or n==last+2: seq.append((s,n));last=n
    for i,(s,n) in enumerate(seq):
        e=seq[i+1][0] if i+1<len(seq) else len(txt)
        blk=txt[s:e]
        pgn=re.findall(r'@@P(\d+)',txt[:s]); pgn=int(pgn[-1]) if pgn else a
        om=re.search(r'(?mi)^\s*a\)',blk)
        if not om: rep.append((ch,n,'noopt'));continue
        stem=blk[:om.start()]
        stem=re.sub(r'^\d+\s*[-–]\s*','',stem)
        stem=re.sub(r'[^\x00-\x7F\u00b0\u00b2\u00b3\u03b8\u03bc\u2212\u00d7\u2013]+',' ',stem)
        stem=' '.join(stem.split())
        ops=re.findall(r'(?ims)^\s*([a-d])\)\s*(.*?)(?=^\s*[a-d]\)|^\s*Answers|^(?:\s*\d+\s+[A-Da-d]\b[ \t]*)+$|^\s*M\d|^@@P|\Z)',blk[om.start():])
        ops=[' '.join(re.sub(r'[^\x00-\x7F\u00b0\u00b2\u00b3\u03b8\u03bc\u2212\u00d7\u2013]+',' ',b).split()) for a_,b in ops]
        if len(ops)<4: rep.append((ch,n,'ops%d'%len(ops)));continue
        if n not in ans: rep.append((ch,n,'noans'));continue
        if stem.strip().upper().startswith('XX') : continue
        out.append(dict(ch=ch,n=n,page=pgn,stem=stem,options=ops[:4],ans='ABCD'.index(ans[n])))
print(len(out),len(rep),rep)
json.dump(out,open('/home/antigravity/madar-phys103/scripts_ch610.json','w'),ensure_ascii=False,indent=1)
from collections import Counter;print(Counter(q['ch'] for q in out))
for q in out[::30]:print(q)
