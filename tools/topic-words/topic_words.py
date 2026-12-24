# -*- coding: utf-8 -*-
"""Estimate words spent per topic from the meeting transcripts.

    python topic_words.py           print the estimate and write topic_words.json
    python topic_words.py --check   also compare with topic_words in data.js; exit 1 if any differ

Each transcript turn is matched to topics by keyword, but only to topics whose
meetings[] in data.js include that transcript's meeting: that scoping is what keeps
generic words from over-attributing. Needs Node on PATH (to read data.js).
"""
import re, glob, json, os, sys, subprocess
sys.stdout.reconfigure(encoding='utf-8')
HERE=os.path.dirname(os.path.abspath(__file__))
DATA_JS=os.path.join(HERE,'..','..','efrat-council-site','assets','data.js')

def load_from_data_js(path):
    js=("const fs=require('fs');const D=(new Function(fs.readFileSync(process.argv[1],'utf8')+';return COUNCIL_DATA;'))();"
        "const o={};D.topics.forEach(t=>o[t.id]=t.meetings);process.stdout.write(JSON.stringify({tm:o,tw:D.topic_words}));")
    r=subprocess.run(['node','-e',js,path],capture_output=True,check=True)
    d=json.loads(r.stdout.decode('utf-8'))
    return d['tm'], d['tw']
CORP=os.path.join(HERE,'corpus')+os.sep
CTRL=dict.fromkeys(map(ord,'‎‏‪‫‬‭‮⁦⁧⁨⁩'),None)
def clean(t):
    t=t.translate(CTRL)
    for a,b in [('״','"'),('”','"'),('“','"'),('׳',"'"),('’',"'")]: t=t.replace(a,b)
    return t
FILE2MTG={
'march_31_meeting_2024':'mar31','april_15_2024_meeting':'apr15','meeting_7_5_2024':'may7',
'3_june_2024':'jun3','25_june_2024_meeting_1':'jun25arn','25_june_2024_meeting_3':'jun25bud',
'25_june_2024_meeting_4':'jun25app','30_june_2024':'jun30','9_july_2024':'jul9',
'meeting_3_9_2024':'sep3','oct_8_2024_meeting':'oct8','nov_5_2024_meeting':'nov5',
'dec_3_2024_meeting':'dec3','dec_23_2024_meeting':'dec23','jan_7_2025_meeting':'jan7',
'feb_4_2025':'feb4','meeting_4_3_2025':'mar4','april_8_meeting':'apr8','may_6_meeting':'may6',
'June_10_meeting':'jun10','July_22_meeting':'jul22','sep_9_meeting':'sep9','sep_30_meeting':'sep30',
'nov_4_meeting':'nov4','dec_2_meeting':'dec2','jan_6_meeting':'jan6',
'Jan_6_2026_second_meeting':'jan6b','feb_3_meeting':'feb3','meeting_10_3_2026':'mar10',
'April_14_2026':'apr14','May_12_2026_meeting':'may12','meeting_June_9_2026':'jun9','7_7_2026_meeting':'jul7','november_3_2026_meeting':'nov3','october_6_2026_meeting':'oct6','september_1_2026_meeting':'sep1',
}
TM,STORED=load_from_data_js(DATA_JS)
# generic keywords are safe now because topics are scoped to their own meetings
K={
'synagogue-allocation':[('בית כנסת',3),('הקצאת קרקע',3),('ועדת הקצאות',3),('חב"ד',3),('גן',1)],
'mayor-us-trip':[('מועצת יש"ע',3),('ארה"ב',3),('ריבונות',3),('נסיע',2)],
'palestinian-workers':[('כניסת פועלים',3),('פלסטינים',3),('מח"ט',3),('עובדים זרים',3),('פועלים',2),('ערבים',2)],
'budget':[('תקציב 2026',3),('הצעת התקציב',3),('144',2),('תקציב',1),('גירעון',2)],
'eitam-farm':[('חוות עיטם',3),('עיטם',3),('כוכב יהודה',3),('שרבף',3)],
'audit-disputes':[('ועדת ביקורת',3),('קיזוז',3),('דוח המבקר',3),('דוח מבקר',3),('מבקר',1)],
'ev-charging':[('עמדות טעינה',3),('עמדת טעינה',3),('רכב חשמלי',3),('טעינה',2)],
'mordot-hazayit':[('מורדות הזית',3),('משרד השיכון',3),('יחידות דיור',2),('רמ"י',2),('שיווק',2)],
'budget-rounds':[('עדכון תקציב',3),('תקציב 2025',3),('137',2),('קיצוץ',2),('תקציב',1)],
'capital-projects':[('תב"ר',3),('תב"רים',3)],
'social-services':[('אגף שירותים חברתיים',3),('תיקון 20',3),('מונדלאק',3),('רכז התנדבות',3),('רווחה',2),('הנחות',2)],
'rabbi-selection':[('בחירת רב',3),('מועצה דתית',3),('שר הדתות',3),('אסיפה הבוחרת',3),('הרב',2)],
'credit-sewage':[('חוק עזר',3),('היטל שמירה',3),('מסגרת אשראי',3),('ביוב',3),('היטל',2),('אגרת',2)],
'tamar-water':[('לחץ המים',3),('בריכת מים',3),('משבר המים',3),('שיקום צנרת',3),('צנרת',2),('מים',2)],
'mifal-hapais':[('מפעל הפיס',3),('הפיס',3),('מקדמה',2)],
'efrat-beclick':[('אפרת בקליק',3),('בקליק',3),('רישוי עסקים',3),('עסקים',2)],
'audit-change':[('מבקרת המועצה',3),('נעה דניאל',3),('מבקרת',2),('עבודה נוספת',2)],
'security-gates':[('LPR',3),('מצלמות',3),('קב"ט',3),('מיגונית',3),('מקלט',3),('שערי היישוב',3),('ביטחון',2)],
'procedure':[('אישור פרוטוקול',3),('לא משתתף',3),('סדר היום',2),('פרוטוקול',2)],
'council-committees':[('נציגי ציבור',3),('יו"ר ועדת',3),('מינוי חברי',3),('ועדת',2),('מינוי',2)],
'youth-prayer':[('דבר תורה',3),('תפילה',3),('חטופים',3)],
'welfare-dept-review':[('מחלקת רווחה',3),('אגף הרווחה',3),('רווחה',2)],
'youth-dept-review':[('מחלקת נוער',3),('מועצת הנוער',3),('מטה הנוער',3),('נוער',2)],
'budget-2025-approval':[('תקציב 2025',3),('אישור תקציב',3),('תקציב',1)],
'social-solidarity':[('סולידריות',3),('מילואים',2),('מלחמה',2)],
'education-director-extension':[('מנהל חינוך',3),('מנהל החינוך',3),('הארכת כהונ',3),('כהונת מנהל',3),('מנהל מחלקת החינוך',3)],
'education-youth':[('בית ספר',3),('בתי ספר',3),('מתי"א',3),('שנת הלימודים',3),('תלמידים',3),('חינוך',2),('גני ילדים',2),('קייטנ',2)],
'mall-parking-arnona':[('חניון הקניון',3),('הקניון',3),('חניון',2),('ארנונה',2)],
'cleanliness':[('\u05e0\u05d9\u05e7\u05d9\u05d5\u05df',3),('\u05d2\u05d9\u05e0\u05d5\u05df',3),('\u05de\u05d7\u05d6\u05d5\u05e8',3),('\u05db\u05dc\u05d1\u05d9\u05dd \u05de\u05e9\u05d5\u05d8\u05d8\u05d9\u05dd',3),('\u05e9\u05e4"\u05e2',3),('\u05de\u05e0\u05e7\u05d4',2),('\u05de\u05e0\u05e7\u05d9\u05dd',2),('\u05d0\u05e9\u05e4\u05d4',2)],
'post-election-2024':[('תוספת ארנונה',3),('אחרי הבחירות',3),('ארנונה',2),('מינויים',2),('הבחירות',2)],
}
TURN=re.compile(r'^\s*[֐-׿][֐-׿\s\'"]{1,30}\s*[\[\(][^\]\)]{1,30}[\]\)]\s*:')
AGENDA=re.compile(r'\[\s*\d+\s*\]')
totals={k:0 for k in K}; corpus=0; unmapped=[]
for path in sorted(glob.glob(CORP+'*.txt')):
    base=os.path.basename(path)[:-4]
    mid=FILE2MTG.get(base)
    if not mid: unmapped.append(base); continue
    allowed=[t for t in K if mid in TM.get(t,[])]
    txt=clean(open(path,encoding='utf-8',errors='replace').read())
    turns=[]; cur=[]
    for ln in txt.split('\n'):
        if TURN.match(ln):
            if cur: turns.append('\n'.join(cur))
            cur=[ln]
        else: cur.append(ln)
    if cur: turns.append('\n'.join(cur))
    curt=None; miss=0
    for t in turns:
        w=len(t.split()); corpus+=w
        if not allowed: continue
        if AGENDA.search(t): curt=None; miss=0
        sc={tid:sum(wt for kw,wt in K[tid] if kw in t) for tid in allowed}
        sc={k:v for k,v in sc.items() if v}
        if sc:
            best=max(sc.items(),key=lambda x:x[1])[0]; curt=best; miss=0; totals[best]+=w
        elif curt:
            miss+=1
            if miss<=2: totals[curt]+=w
            else: curt=None
print('unmapped files:',unmapped)
print('corpus words:',corpus)
att=sum(totals.values()); print(f'attributed: {att} ({att/corpus*100:.0f}%)')
print()
for k,v in sorted(totals.items(),key=lambda x:-x[1]): print(f'{k:32} {v}')
json.dump(totals,open(os.path.join(HERE,'topic_words.json'),'w',encoding='utf-8'),indent=1)
missing_mtg=sorted({m for ms in TM.values() for m in ms} - set(FILE2MTG.values()))
if missing_mtg: print('meetings with no transcript in corpus/ (their words are not counted):', ', '.join(missing_mtg))
if '--check' in sys.argv:
    diff={k:(STORED.get(k),totals.get(k)) for k in set(STORED)|set(totals) if STORED.get(k)!=totals.get(k)}
    print('check against data.js:', 'all %d values match' % len(totals) if not diff else '%d differ' % len(diff))
    for k,(a,b) in sorted(diff.items()): print(f'  {k:32} data.js {a}  script {b}')
    sys.exit(1 if diff else 0)
