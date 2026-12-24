# Topic words and speaker turns

Offline tools behind two figures in `efrat-council-site/assets/data.js`:
`topic_words` (estimated words spent per topic, shown on the homepage and in
member focus summaries) and each meeting's speaker turns. This folder sits
outside the site root, so Vercel does not serve it.

| File | What it does |
|---|---|
| `corpus/` | One cleaned transcript per meeting, extracted from the protocol PDFs in `efrat-council-site/meetings - reference/`. |
| `prepare_transcript.py` | Turns a protocol PDF into a corpus transcript. |
| `count_turns.py` | Counts speaking turns per council member in one transcript. |
| `topic_words.py` | Recomputes `topic_words` over the whole corpus. |

Needs Python 3, Node (to read `data.js`) and `pdftotext` (poppler; Git Bash
ships one).

## Adding a meeting

1. `python prepare_transcript.py "../../efrat-council-site/meetings - reference/<file>.pdf"`
2. Add the printed file name to `FILE2MTG` in `topic_words.py`, mapped to the
   meeting id used in `data.js`.
3. `python count_turns.py corpus/<file>.txt` gives each member's turns for
   `speaker_turns`; their sum is the meeting's `total_speaker_turns`.
4. After the meeting is in `data.js` and wired into `topics[].meetings`, run
   `python topic_words.py` and copy the printed values into `topic_words`
   (the same numbers are written to `topic_words.json`). Update the corpus size
   in the comment above `topic_words` ("~461K words total").
5. `python topic_words.py --check` confirms `data.js` matches the script; it
   exits 1 and lists the differences if not.

## How the estimate works, and its limits

Each speaking turn is scored against keyword lists per topic, **but only for
topics whose `meetings[]` include that transcript's meeting**. That scoping is
what keeps generic words (מים, ועדה) from piling up on unrelated topics, so link
a meeting to a topic only when the topic was actually discussed there: a
passing mention pulls in words from neighbouring discussion. A turn with no
keyword inherits the previous topic for up to two turns, and an agenda marker
resets it. About a third of all words end up attributed to a topic.

The Sept 26 2025 protocol is a scanned image with no text layer, so that
meeting is not in the corpus; `topic_words.py` lists any such meeting when it
runs.
