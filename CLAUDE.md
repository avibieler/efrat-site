# Harei Efrat — project guide

Volunteer bilingual (Hebrew/English) transparency site for the Efrat local
council, at **hareiefrat.com**. Built from official council protocols, Israel
Land Registry data and WhatsApp real-estate groups.

Deployed to Vercel from GitHub (`avibieler/efrat-site`, branch `main`).
**Pure static — no build step, no framework, no package.json.** Pushing to
`main` deploys.

Site root is `efrat-council-site/`. The repo root also holds the raw WhatsApp
export folders (`נדל_ן *`) used for the real-estate supply chart.

---

## Layout

```
efrat-council-site/
  index.html              homepage — election countdown, latest-meeting strip,
                          two topic bar charts, then the topic list
  meetings.html           all meetings, newest first, collapsible agenda + votes
  members.html            member index;  members/<id>.html  per-member profiles
  alignment.html          full vote matrix, every vote × every member
  real-estate.html        land-registry prices (top) + WhatsApp supply (bottom)
  budget-2026.html        2026 budget & demographics
  wrapped-2026.html       scroll-through year in review
  about.html contact.html
  assets/
    data.js               ← the whole dataset. Single source of truth.
    app.js                EfratSite helpers + the language toggle
    style.css
    topics-render.js      homepage topic list + search
    member-profile.js     renders members/<id>.html
    housing-data.js  housing-chart.js     land-registry sales
    supply-data.js   supply-chart.js      WhatsApp listings
    population-data.js population-chart.js
    outage-data.js   outage-calendar.js
  v/<vote id>.html  v/en/<vote id>.html   one page per vote, so a shared link gets its
                          own preview; generated, don't edit by hand (see below)
  meetings - reference/   the source protocol PDFs
```

`assets/data.js` defines one global, `COUNCIL_DATA`, with keys in this order:
`metadata`, `members[]`, `meetings[]`, `votes[]`, `topic_words{}`, `topics[]`,
`key_moments[]`.

Current scale: **37 meetings, 284 agenda items, 233 votes, 14 members,
30 topics.** Keep `metadata.meetings_analyzed` in step with `meetings.length`.

---

## The bilingual convention — read this before editing any page

Every user-visible string exists twice, wrapped in a toggle:

```html
<span class="inline-toggle-lang">
  <span data-lang="he">עברית</span><span data-lang="en">English</span>
</span>
```

CSS hides both and reveals one by a class on the wrapper (`.he` or `.en`).
Use `.toggle-lang` for block-level pairs, `.inline-toggle-lang` for inline.
Language is persisted in `localStorage['efrat-lang']`, default `he`. A link can
pick it with `?lang=en` or `?lang=he` (handled at the top of `app.js`, before page
scripts read the setting), e.g. for the English half of a social-media post.

Three rules that matter:

1. **Never put an inline `display:` on a toggle wrapper.** It overrides the
   hiding rule and both languages render at once. This has broken the site before.
2. **Anything injected by JS after load needs the language class applied**, e.g.
   `document.querySelectorAll('.toggle-lang, .inline-toggle-lang').forEach(el => el.classList.add(saved))`.
3. Hebrew is the default and the page is RTL. Check both directions.

English uses the transliterations residents actually say — **shmira** (not
"guard levy" or "watch tax"), **arnona**, **TaBaR** — not literal translations.

---

## Traps that have cost real time

**1. Writing large files can corrupt them.** Writing `data.js` (≈500 KB)
directly has intermittently truncated it mid-string or injected null bytes.
Build to a scratch path, `node --check` it, then copy into place. Always
verify after writing, whatever the surface.

**2. Hebrew gershayim.** `תב"ר`, `יו"ר`, `מנכ"ל` contain a quote. The file
mixes the ASCII `"` (escaped `\"` inside JS strings) and the Hebrew gershayim
`״` (U+05F4, needs no escaping). **Check which one a string uses before
matching on it** — they look almost identical and a wrong guess silently
fails or produces invalid JS.

**3. Don't bracket-walk to find the end of an array.** Topic and agenda text
contains `[` and `]`, so depth-counting from `topics: [` lands in the wrong
place. Anchor on the next top-level key instead (`\n  key_moments:`), then
walk back.

**4. RTL digit reversal in the 2024 data.** TaBaR numbers were stored
reversed — 493 as 394, 773 as 377, 905 as 509. All known cases are fixed, but
**verify any number against the protocol before trusting it.** A reversed
budget number makes the record unusable for anyone looking it up.

**5. Member attendance anchors move.** `attendance` and `speaker_turns` are
flat objects keyed by meeting id, and new meetings are appended, so the *last*
key changes every time. Assert on it rather than hard-coding.

**6. Trailing commas make array holes.** Inserting after an element that
already has a trailing comma produces `},,` — a `null` entry. Check with
`arr.filter(x => !x).length === 0`.

**7. Protocol attendance headers can be stale.** The 31 Mar and 15 Apr 2024
headers list people from the outgoing council (Gnatek, Wolfe, Gershinsky, and
Spitz months before he joined), which once put three non-members on the site.
Check attendance against who speaks or is named in votes, and membership
against the Interior Ministry's official list of those elected
(gov.il/he/pages/reshumak-elected).

**8. Two people named Ben Tzvi.** Avraham Ben Tzvi left the council in March 2024
and later appears as a resident, though the 31 Mar 2024 transcript still labels
him `[חבר מועצה]`. His turns are not Shlomo Ben Tzvi's: match the first name.

---

## Verify before every commit

```bash
node --check assets/*.js                     # each file individually
```
Then parse `data.js` and assert:
- counts: meetings / votes / members / topics match expectations
- no agenda item missing `details.he` or `details.en`
- every vote's `item` is the `num` of an agenda item in its own meeting
- no topic pointing at a non-existent meeting or member
- no `<`, `>` or `&` in text that gets interpolated into `innerHTML`
- every `.html` ends with `</html>`; no null bytes anywhere
- `node tools/share-pages/build.js --check` reports nothing out of date

A render check is worth it for anything touching the templates: rebuild the
innerHTML string the page builds, confirm tags balance and no text was lost.

---

## Common jobs

### Adding a meeting

1. `python tools/topic-words/prepare_transcript.py "efrat-council-site/meetings - reference/<file>.pdf"`
   extracts the text into `tools/topic-words/corpus/`. It handles the
   Windows traps: Git Bash's `pdftotext` silently drops every Hebrew letter
   without `-enc UTF-8`, and writes speaker labels as `name ]role :]` where
   the tools expect `name [role]:`. Numbers in the transcript can come out
   scrambled (`075,4`); use only ones that read unambiguously.
2. Pull agenda items, decisions, attendance, speaker turns per member.
   `python tools/topic-words/count_turns.py tools/topic-words/corpus/<file>.txt`
   gives each member's turns; `total_speaker_turns` is their sum. Votes list
   all 11 current members: a member who left mid-meeting is `not_voting`, one
   who never came is `absent`.
3. Insert the meeting object and its votes into `data.js`. Each vote needs
   `item`: the `num` of the agenda item whose summary explains it. The matrix and
   member profiles link each vote there (`meetings.html#vote-<id>`).
4. Add the new meeting id to `attendance` **and** `speaker_turns` for **all 14
   members** — including former members, who get `false` / `0`.
5. Wire the meeting into the relevant `topics[].meetings`.
6. Bump `metadata.meetings_analyzed` and `date_range.to` if newer.
7. Update the counts that are hard-coded elsewhere: `about.html` source lists
   (Hebrew **and** English), `alignment.html` (3 places), `meetings.html` schema,
   and for a 2026 meeting the figures in `wrapped-2026.html` (protocols, agenda
   items, votes, speaking turns, unanimity % and the sentence under it), and the
   transcript word total on the homepage (`index.html`, Hebrew and English; it
   matches the "corpus words" figure `topic_words.py` prints), and the figures in
   the wrapped page's Facebook preview image: edit `tools/og-image/wrapped-2026.html`,
   then re-render `efrat-council-site/assets/og-wrapped-2026.png` with headless Edge
   (`msedge --headless=new --user-data-dir=<temp dir> --window-size=1200,630
   --force-device-scale-factor=1 --virtual-time-budget=8000 --screenshot=<png> <html>`).
8. Rebuild the share pages: `node tools/share-pages/build.js`. Run it after any change
   to a vote's title, result or note too.
9. Recompute `topic_words` (`python tools/topic-words/topic_words.py`, after
   mapping the new transcript in its `FILE2MTG`). Link a meeting to a topic
   only if it was actually discussed there: a passing mention inflates that
   topic's word count.

Decisions read `פה אחד` / `Unanimous`, or
`עבר ברוב קולות; נגד: X` / `Passed by majority; against: X`.
Vote positions are `for | against | abstain | not_voting | absent`.

### Share buttons

`EfratSite.shareLinks(v)` in `app.js` makes the WhatsApp and Facebook links, in the
vote box and the votes table on `meetings.html`. They point at `v/…`, not at
`meetings.html#vote-…`: Facebook takes only an address, and builds its card from that
page's tags, so a `#` link would give every vote the same card. The pages forward
visitors with JavaScript, which preview crawlers don't run. All of them share one
image, `assets/og-vote.png`, rendered from `tools/og-image/vote.html` the same way as
the wrapped page's.

### Recomputing topic_words

`tools/topic-words/topic_words.py` (see its README) attributes transcript
words to topics by keyword, **scoped to each topic's own meetings** — that
scoping is what keeps generic words like מים or ועדה from over-attributing.
It runs over `tools/topic-words/corpus/`, one cleaned transcript per meeting,
and reads each topic's meetings straight from `data.js`.
`python tools/topic-words/topic_words.py --check` confirms the values in
`data.js` match the script (it did for all 30 topics on 24 Dec 2026).

Caveat worth knowing: the Sept 26 2025 protocol is a **scanned image**, so it
yields no text and sits outside the corpus. That's why `mayor-us-trip` shows
0 estimated words.

### Refreshing real-estate data

`nadlan.gov.il` is a client-rendered SPA — `web_fetch` returns an empty shell,
so this needs a real browser. Efrat is settlement id **3650**.

- Keep only `דירה בבית קומות` and `דירת גן`. Cottages and shops are excluded.
- **Exclude the gush 6705 twins.** The registry records some new-build sales
  twice — once against the building parcel (63650) and once against the land
  parcel (6705), same price, a day apart, type `לא ידוע`. Only the first is real.
- Diff the whole recent window, not just the tail: deals are registered late
  and appear *behind* the last date you pulled.

### Date formats

ISO in the data (`2026-11-03`). `EfratSite.fmtDate` renders `03-11-26`;
`fmtDateFull(iso, lang)` renders `3-Nov-2026` / `3 בנוב׳ 2026` and is used on
the alignment page, where month names avoid dd/mm vs mm/dd ambiguity.

### Homepage topic ordering

Each topic has `priority`: **3** leads the page (housing, Palestinian workers,
Eitam, water, cleanliness, security), **2** is substantive council business,
**1** is procedural or closed. Within a tier, most recently discussed first.

---

## Editorial stance

It's a transparency site, so the record has to be defensible:

- Every claim traceable to a protocol. Quote rather than characterise where
  the wording matters.
- State what the source says, including when it's unflattering or unresolved.
- Where a figure is an estimate, say so visibly — the member focus summaries
  and the topic word counts both carry a caveat explaining the method.
- Calibrate confidence to evidence. A member who speaks little gets a
  description of that pattern, not an invented focus area.
- Don't infer beyond the record. A past error here removed a real council
  member on an inference from a farewell speech; it took protocols from the
  user to catch.

---

## Open items

- Stored speaker turns differ from a regex recount by a few turns either way in
  some meetings.
- `fmtDate` renders dashes (`03-11-26`) though dd/mm/yy was originally asked
  for; deliberate change at some point, unconfirmed.
- Queued: Reddit-style topic upvotes (Upstash Redis + a Vercel serverless
  function in `api/`, IP-hash dedup — the repo is public, so the token must
  live in Vercel env vars); a "how well do you know Efrat" quiz; polish on
  `wrapped-2026.html`.
