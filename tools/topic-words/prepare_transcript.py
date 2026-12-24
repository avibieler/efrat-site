# -*- coding: utf-8 -*-
"""Turn a protocol PDF into a corpus transcript.

    python prepare_transcript.py "../../efrat-council-site/meetings - reference/<file>.pdf"

Writes corpus/<file name, spaces as underscores>.txt. Then add that name to FILE2MTG
in topic_words.py, mapped to the meeting id used in data.js.

What it does, and why:
- pdftotext -enc UTF-8 -layout: without -enc UTF-8 the Windows (Git Bash / mingw)
  build silently drops every Hebrew letter.
- strips RTL control characters (U+200E/200F/202A-202E/2066-2069).
- rewrites speaker labels from that build's "name ]role :]" to the corpus format
  "name [role]:" (and the parenthesis form likewise), which topic_words.py and
  count_turns.py look for.
- rewrites agenda markers "]  ] 3" to "[ 3 ]", so item boundaries are seen.
A scanned (image-only) PDF yields no text; such a meeting cannot be counted.
"""
import os, re, subprocess, sys, tempfile

sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
RTL = re.compile('[\u200e\u200f\u202a-\u202e\u2066-\u2069]')
NAME = r'[\u0590-\u05FF][\u0590-\u05FF\s\'"״׳.]{1,30}?'


def prepare(pdf):
    with tempfile.TemporaryDirectory() as tmp:
        raw = os.path.join(tmp, 'raw.txt')
        subprocess.run(['pdftotext', '-enc', 'UTF-8', '-layout', pdf, raw], check=True)
        with open(raw, encoding='utf-8') as f:
            t = f.read()
    t = RTL.sub('', t)
    t = re.sub(r'^(\s*' + NAME + r')\s*\]([^\]\[\n]{1,40}?)\s*:\]', r'\1 [\2]: ', t, flags=re.M)
    t = re.sub(r'^(\s*' + NAME + r')\s*\)([^\)\(\n]{1,40}?)\s*:\)', r'\1 (\2): ', t, flags=re.M)
    t = re.sub(r'\]\s*\]\s*(\d{1,2})', r'[ \1 ]', t)
    return t


if __name__ == '__main__':
    pdf = sys.argv[1]
    text = prepare(pdf)
    name = os.path.splitext(os.path.basename(pdf))[0].replace(' ', '_')
    out = os.path.join(HERE, 'corpus', name + '.txt')
    with open(out, 'w', encoding='utf-8', newline='') as f:
        f.write(text)
    labels = len(re.findall(r'^\s*[\u0590-\u05FF][^\n]{0,32}?[\[\(][^\]\)\n]{1,40}[\]\)]: ', text, flags=re.M))
    print(f'wrote corpus/{name}.txt  ({len(text):,} chars, {labels} speaker labels)')
    if labels == 0:
        print('no speaker labels found: the PDF may be scanned, or its label format differs')
    print(f"next: add '{name}': '<meeting id>' to FILE2MTG in topic_words.py")
