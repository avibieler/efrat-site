// Shared site logic for language toggle + chart drawing
(function() {
  // A link can choose the language: page.html?lang=en (or ?lang=he). It is saved
  // straight away, before the page's own scripts read 'efrat-lang', and remembered.
  var urlLang = null;
  try {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'he') { urlLang = q; localStorage.setItem('efrat-lang', q); }
  } catch (e) {}
  function applyLang(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('.toggle-lang, .inline-toggle-lang').forEach(el => {
      el.classList.remove('he', 'en');
      el.classList.add(lang);
    });
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    try { localStorage.setItem('efrat-lang', lang); } catch (e) {}
  }
  function initLang() {
    let saved = urlLang || 'he';
    try { saved = urlLang || localStorage.getItem('efrat-lang') || 'he'; } catch (e) {}
    applyLang(saved);
    document.querySelectorAll('.lang-toggle button').forEach(b => {
      b.addEventListener('click', () => {
        var lang = b.dataset.lang; // 'he' or 'en'
        // Push a GTM dataLayer event so a tag can fire on each language click
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'language_toggle', language: lang });
        applyLang(lang);
      });
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLang);
  } else {
    initLang();
  }

  // Expose helpers globally
  window.EfratSite = {
    fmtDate(iso) { if (!iso) return ''; var p = String(iso).split('-'); return p.length === 3 ? p[2] + '-' + p[1] + '-' + p[0].slice(2) : iso; },
    // Unambiguous full date: "6-Oct-2026" / "6 באוק׳ 2026" — avoids the dd/mm vs mm/dd ambiguity
    fmtDateFull(iso, lang) {
      if (!iso) return '';
      var p = String(iso).split('-');
      if (p.length !== 3) return iso;
      var mi = parseInt(p[1], 10) - 1, d = parseInt(p[2], 10);
      if (!(mi >= 0 && mi < 12) || !d) return iso;
      var EN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      var HE = ['ינו׳','פבר׳','מרץ','אפר׳','מאי','יוני','יולי','אוג׳','ספט׳','אוק׳','נוב׳','דצמ׳'];
      return lang === 'he' ? d + ' ב' + HE[mi] + ' ' + p[0] : d + '-' + EN[mi] + '-' + p[0];
    },
    initials(name) {
      return name.split(/\s+/).map(n => n[0]).slice(0, 2).join('').toUpperCase();
    },
    // One colour per 2024 list, keyed by list.en. Six colours people would call by different
    // names (blue, brick, green, gold, charcoal, rose), toned to the site. Avoid neighbours such
    // as blue + purple + lavender: they score well for colour-blindness but are hard to follow.
    // Brick and green differ in lightness too, so colour-blind readers can separate them.
    // fg is the readable text on bg. Key order is display order: the mayor's list, then by seats.
    LIST_COLORS: {
      'Yachad':             { bg: '#e3b02f', fg: '#1e2a36' },
      'Efrat Sheli':        { bg: '#2e6fb7', fg: '#ffffff' },
      'Efrat Mitchadeshet': { bg: '#ad3b27', fg: '#ffffff' },
      'Efrat BaTnufa':      { bg: '#6fa656', fg: '#1e2a36' },
      'Yoter LeEfrat':      { bg: '#33373d', fg: '#ffffff' },
      'Efrat City':         { bg: '#e592a8', fg: '#1e2a36' }
    },
    listColor(m) {
      return (m && m.list && this.LIST_COLORS[m.list.en]) || { bg: 'var(--accent-soft)', fg: 'var(--accent)' };
    },
    avatarStyle(m) { const c = this.listColor(m); return 'background:' + c.bg + ';color:' + c.fg + ';'; },
    // Members grouped by list, in LIST_COLORS order; former members last, grouped the same way
    byList(members) {
      const order = Object.keys(this.LIST_COLORS);
      const rank = m => { const i = m.list ? order.indexOf(m.list.en) : -1; return (m.council_to ? 100 : 0) + (i < 0 ? 99 : i); };
      return members.map((m, i) => ({ m, i })).sort((a, b) => rank(a.m) - rank(b.m) || a.i - b.i).map(x => x.m);
    },
    // Key of list colours, in the same order
    listKey(members) {
      const seen = {};
      return '<div class="list-key">' + this.byList(members).filter(m => m.list && !seen[m.list.en] && (seen[m.list.en] = true)).map(m =>
        '<span class="lk"><span class="lk-sw" style="background:' + this.listColor(m).bg + ';"></span>' +
        '<span class="inline-toggle-lang"><span data-lang="he">' + m.list.he + '</span><span data-lang="en">' + m.list.en + '</span></span></span>'
      ).join('') + '</div>';
    },
    // Opens the meetings page at the agenda item that explains this vote (v.item)
    voteUrl(v) { return 'meetings.html#vote-' + v.id; },
    // The address to share. Each vote has its own small page (built by tools/share-pages/build.js),
    // because a link preview can only show the tags of the page it points to.
    shareUrl(v, lang) { return 'https://www.hareiefrat.com/v/' + (lang === 'en' ? 'en/' : '') + v.id + '.html'; },
    // WhatsApp + Facebook links for a vote, one pair per language. iconsOnly drops the labels.
    shareLinks(v, iconsOnly) {
      const iso = COUNCIL_DATA.meetings.find(m => m.id === v.meeting).date;
      const pair = lang => {
        const he = lang === 'he', url = this.shareUrl(v, lang);
        const text = [he ? 'איך הצביעה מועצת אפרת?' : 'How did Efrat’s council vote?', '*' + v.title[lang] + '*',
          this.fmtDateFull(iso, lang) + ' · ' + v.result[lang], v.note ? v.note[lang] : '', url].filter(Boolean).join('\n');
        const a = (cls, href, name, tip) => '<a class="share-link ' + cls + '" target="_blank" rel="noopener" title="' + tip + '" aria-label="' + tip + '" href="' + href + '">' + (iconsOnly ? '' : name) + '</a>';
        return a('share-wa', 'https://wa.me/?text=' + encodeURIComponent(text), he ? 'וואטסאפ' : 'WhatsApp', he ? 'שיתוף בוואטסאפ' : 'Share on WhatsApp') +
          a('share-fb', 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), he ? 'פייסבוק' : 'Facebook', he ? 'שיתוף בפייסבוק' : 'Share on Facebook');
      };
      return '<span class="share-links' + (iconsOnly ? ' icons' : '') + ' inline-toggle-lang"><span data-lang="he">' + (iconsOnly ? '' : '<span class="share-label">שיתוף:</span>') + pair('he') + '</span><span data-lang="en">' + (iconsOnly ? '' : '<span class="share-label">Share:</span>') + pair('en') + '</span></span>';
    },
    cellClass(pos) { return 'cell-' + (pos || 'absent'); },
    posLabel(pos, lang) {
      const m = {
        for:      { he: 'בעד',      en: 'For' },
        against:  { he: 'נגד',      en: 'Against' },
        abstain:  { he: 'נמנע',     en: 'Abstain' },
        not_voting:{ he: 'לא משתתף', en: 'N/P' },
        absent:   { he: 'נעדר',     en: 'Absent' }
      };
      return m[pos] ? m[pos][lang] : '';
    }
  };
})();
