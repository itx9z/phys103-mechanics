import json,re
a=json.load(open('scripts_ch15.json'));b=json.load(open('scripts_ch610.json'))
F={'1':'1rDTx7yGOWqo6NTDevhQhnyUtdh5EQiua','2':'1mMHxhGtzVo22Uio9lwG2b4UNzthiTrrT','3':'16lyvQRmZdS46BiToPGzgQ13q87_0pQfV','4':'13RKuO35NnT1dcLwvi3JFSHnvS3yW1xEk','5':'1V0sNaikrOrEaKBvOVRy6hNYwX1VdBj4x'}
LM={'1.4':'ch1-dimensional','1.5':'ch1-dimensional','2.1':'ch2-velocity','2.2':'ch2-velocity','2.3':'ch2-constant-acc','2.5':'ch2-constant-acc','2.6':'ch2-free-fall','3.1':'ch3-coordinates','3.3':'ch3-components','3.4':'ch3-components','4.1':'ch4-2d-kinematics','4.2':'ch4-2d-kinematics','4.3':'ch4-projectile','4.4':'ch4-circular','4.5':'ch4-circular','5.1':'ch5-newton-laws','5.7':'ch5-applications','5.8':'ch5-friction'}
def has(s,*w): return any(x in s.lower() for x in w)
def lesson(ch,s):
    s=s.lower()
    if ch==6:return 'ch6-circular-dynamics'
    if ch==7:
        if has(s,'power','kinetic energy','watt','speed'):return 'ch7-kinetic-power'
        if has(s,'spring','integral','graph','varying','x^2','n/m'):return 'ch7-varying-force'
        return 'ch7-work-scalar'
    if ch==8:
        if has(s,'conserv','mechanical energy','speed','released','slides','rise','height of'):return 'ch8-energy-conservation'
        return 'ch8-potential-energy'
    if ch==9:
        if has(s,'collid','collision','stick','elastic','head-on'):return 'ch9-collisions'
        return 'ch9-momentum-impulse'
    if has(s,'inertia','pulley','disk','rod','sphere','cylinder'):return 'ch10-moment-inertia'
    if has(s,'torque','newton'):return 'ch10-torque-dynamics'
    return 'ch10-angular-kinematics'
def clean(s):
    s=re.sub(r'\s*SEC\s*[\d.]+(\s*-\s*[\d.]+)?\s*$','',s)
    s=re.sub(r'\s*K\s*S\s*U\s*$','',s)
    s=re.sub(r'\s*SEC\s*[\d.]+(\s*-\s*[\d.]+)?','',s)
    s=s.strip()
    return s[:1].upper()+s[1:]
FIG=re.compile(r'figure|shown|as in|diagram|graph|picture|above|below|following',re.I)
out=[];cnt={}
for q in a:
    u='u'+q['sec'].split('.')[0]
    i=cnt[q['sec']]=cnt.get(q['sec'],0)+1
    out.append(dict(id=f"sabr-{q['sec']}-{i}",unitId=u,lessonId=LM[q['sec']],section=q['sec'],page=q['page'],exam=q['tag'],stem=clean(q['stem']),options=[clean(o) for o in q['options']],correct=q['ans'],folder=F[q['sec'][0]]))
for q in b:
    out.append(dict(id=f"sabr-c{q['ch']}-{q['n']}",unitId=f"u{q['ch']}",lessonId=lesson(q['ch'],q['stem']),section=f"CH{q['ch']}",page=q['page'],exam='',stem=clean(q['stem']),options=[clean(o) for o in q['options']],correct=q['ans'],folder='1Ouy55ittjxOlz7v-rLdbscksDFaeFFWi'))
for q in out: q['figure']=bool(re.search(r'figure|shown|as in|diagram|picture|graph|the following (graph|figure)',q['stem'],re.I))
ts="""// بنك أسئلة «سبر» — مستخرج من ملفات التدريب (اختبارات سابقة لجامعة الملك سعود). مولَّد آليًا بواسطة scripts/build_sabr_bank.py
export interface SabrItem {
  id: string; unitId: string; lessonId: string; section: string; page: number; exam: string;
  stem: string; options: string[]; correct: number; folder: string; figure: boolean;
}
export const SABR_BANK: SabrItem[] = """+json.dumps(out,ensure_ascii=False,indent=1)+";\n"
open('src/data/sabrBank.ts','w').write(ts)
print(len(out),sum(q['figure'] for q in out))
