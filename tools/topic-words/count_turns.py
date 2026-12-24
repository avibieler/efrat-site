# -*- coding: utf-8 -*-
"""Count speaking turns per council member in one corpus transcript.

    python count_turns.py corpus/<meeting>.txt

A turn is a line that opens with "name [role]:", the same speaker pattern
topic_words.py uses; members are matched by surname (or first name where the
surname is shared or ambiguous). total_speaker_turns in data.js is the sum over
members. These counts land within a few turns of the older stored figures, which
were counted a slightly different way.
"""
import json, re, sys

sys.stdout.reconfigure(encoding='utf-8')
CTRL = dict.fromkeys(map(ord, '\u200e\u200f\u202a\u202b\u202c\u202d\u202e\u2066\u2067\u2068\u2069'), None)
TURN = re.compile(r'^\s*([\u0590-\u05FF][\u0590-\u05FF\s\'"]{1,30}?)\s*[\[\(]([^\]\)]{1,30})[\]\)]\s*:')
# current members: id -> a name fragment unique among the people who speak at meetings
MEMBERS = {
    'dovi-shefler': 'שפלר', 'tzuri-dotan': 'דותן', 'hanani-feigin': 'פייגין', 'avi-hadida': 'חדידה',
    'dana-spiegel': 'שפיגל', 'menachem-spitz': 'שפיץ', 'avital-cohen': 'אביטל', 'ariella-perry': 'אריאלה',
    'yishai-fleisher': 'פליישר', 'shlomo-bentzvi': 'בן צבי', 'talia-marcus': 'טליה',
}


def clean(t):
    t = t.translate(CTRL)
    for a, b in [('״', '"'), ('”', '"'), ('“', '"'), ('׳', "'"), ('’', "'")]:
        t = t.replace(a, b)
    return t


def count(path):
    with open(path, encoding='utf-8', errors='replace') as f:
        txt = clean(f.read())
    counts = {k: 0 for k in MEMBERS}
    others = {}
    for line in txt.split('\n'):
        m = TURN.match(line)
        if not m:
            continue
        name = m.group(1).strip()
        hit = [k for k, frag in MEMBERS.items() if frag in name]
        if len(hit) == 1:
            counts[hit[0]] += 1
        else:
            others[name] = others.get(name, 0) + 1
    return counts, others


if __name__ == '__main__':
    counts, others = count(sys.argv[1])
    print(json.dumps(counts, ensure_ascii=False, indent=1))
    print('total (members):', sum(counts.values()))
    top = dict(sorted(others.items(), key=lambda x: -x[1])[:10])
    print('other speakers (staff, guests; not counted):', json.dumps(top, ensure_ascii=False))
    # Avital Cohen and Ariella Perry are matched by first name: check no other speaker shares it
    for frag in ('אביטל', 'אריאלה', 'טליה'):
        names = {n for n in others if frag in n}
        if names:
            print(f'note: "{frag}" also appears in other speaker names: {names}')
