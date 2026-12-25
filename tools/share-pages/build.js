// Builds one small page per vote and language, so a link shared on Facebook or WhatsApp
// shows that vote's own title and result:
//   efrat-council-site/v/<vote id>.html      Hebrew
//   efrat-council-site/v/en/<vote id>.html   English
// Visitors are forwarded to meetings.html#vote-<id>. The forward is JavaScript only: the
// preview crawlers don't run it, so they read this page's tags instead of following on.
//
//   node tools/share-pages/build.js           write the pages (after any change to votes)
//   node tools/share-pages/build.js --check   only report pages that don't match data.js
const fs = require('fs'), path = require('path');
const SITE = path.join(__dirname, '..', '..', 'efrat-council-site');
const HOST = 'https://www.hareiefrat.com/';   // the bare domain redirects here
const D = new Function(fs.readFileSync(path.join(SITE, 'assets/data.js'), 'utf8') + ';return COUNCIL_DATA;')();

const MONTHS = {
  he: ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
const TEXT = {
  he: { vote: 'הצבעה במועצת אפרת', result: 'תוצאה', more: 'לסיכום המלא', site: 'הרי אפרת', locale: 'he_IL', dir: 'rtl', alt: 'הצבעה במועצת אפרת: על מה הצביעו ומה הוחלט' },
  en: { vote: 'Efrat council vote', result: 'Result', more: 'Read the full summary', site: 'Harei Efrat', locale: 'en_US', dir: 'ltr', alt: 'An Efrat council vote: what it was about and what was decided' }
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function date(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  return lang === 'he' ? `${d} ב${MONTHS.he[m - 1]} ${y}` : `${d} ${MONTHS.en[m - 1]} ${y}`;
}

function page(v, lang) {
  const t = TEXT[lang], up = lang === 'en' ? '../../' : '../';
  const url = HOST + 'v/' + (lang === 'en' ? 'en/' : '') + v.id + '.html';
  const target = `${up}meetings.html?lang=${lang}#vote-${v.id}`;
  const when = date(D.meetings.find(m => m.id === v.meeting).date, lang);
  const desc = `${t.vote}, ${when}. ${t.result}: ${v.result[lang]}.` + (v.note ? ' ' + v.note[lang] : '');
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(v.title[lang])} · ${t.site}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${t.site}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(v.title[lang])}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${HOST}assets/og-vote.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.alt)}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('${target}');</script>
</head>
<body style="font-family:sans-serif;max-width:40em;margin:3em auto;padding:0 1em;">
<h1 style="font-size:1.3em;">${esc(v.title[lang])}</h1>
<p>${esc(desc)}</p>
<p><a href="${target}">${t.more}</a></p>
</body>
</html>
`;
}

const want = new Map();
for (const v of D.votes) {
  want.set(path.join(SITE, 'v', v.id + '.html'), page(v, 'he'));
  want.set(path.join(SITE, 'v', 'en', v.id + '.html'), page(v, 'en'));
}
const dirs = [path.join(SITE, 'v'), path.join(SITE, 'v', 'en')];
const have = dirs.filter(fs.existsSync).flatMap(d => fs.readdirSync(d).filter(f => f.endsWith('.html')).map(f => path.join(d, f)));
const read = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') : null;   // git may check out CRLF
const stale = [...want].filter(([f, html]) => read(f) !== html).map(([f]) => f);
const extra = have.filter(f => !want.has(f));

if (process.argv.includes('--check')) {
  console.log(`${want.size} pages expected, ${stale.length} missing or out of date, ${extra.length} for votes that no longer exist`);
  [...stale, ...extra].slice(0, 10).forEach(f => console.log('  ' + path.relative(SITE, f)));
  process.exit(stale.length || extra.length ? 1 : 0);
}
fs.mkdirSync(dirs[1], { recursive: true });
stale.forEach(f => fs.writeFileSync(f, want.get(f), 'utf8'));
extra.forEach(f => fs.unlinkSync(f));
console.log(`${want.size} pages: ${stale.length} written, ${extra.length} removed`);
