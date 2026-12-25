// Renders an individual member profile based on the data-member-id on #profile
(function() {
  const root = document.getElementById('profile');
  if (!root) return;
  const id = root.dataset.memberId;
  const m = COUNCIL_DATA.members.find(x => x.id === id);
  if (!m) { root.innerHTML = '<p>Member not found</p>'; return; }

  const meetings = COUNCIL_DATA.meetings.slice().sort((a,b)=>a.date.localeCompare(b.date));
  const myVotes = COUNCIL_DATA.votes.map(v => ({ v, pos: v.positions[id] }));
  const mayor = COUNCIL_DATA.members.find(x => x.role.en.toLowerCase().includes('mayor'));

  // Voting stats vs mayor: share of votes where both took part and voted the same way
  const skip = p => !p || p === 'absent' || p === 'not_voting';
  function alignmentOf(mid) {
    let same = 0, total = 0;
    COUNCIL_DATA.votes.forEach(v => {
      const my = v.positions[mid], may = v.positions[mayor.id];
      if (skip(my) || skip(may)) return;
      total++;
      if (my === may) same++;
    });
    return { same, total, pct: total ? 100 * same / total : null };
  }
  const { total } = alignmentOf(id);
  const alignPct = total ? Math.round(alignmentOf(id).pct) : null;

  // Benchmark: mean alignment of the current members other than the mayor. Near-unanimity is
  // the norm here, so a figure like 88% only reads as low next to this average.
  const peers = COUNCIL_DATA.members
    .filter(x => x.id !== mayor.id && x.council_to === null)
    .map(x => alignmentOf(x.id)).filter(a => a.total);
  const avgPct = peers.length ? Math.round(peers.reduce((s, a) => s + a.pct, 0) / peers.length) : null;
  const diff = (alignPct !== null && avgPct !== null) ? alignPct - avgPct : null;
  const pts = (n, lang) => lang === 'he' ? (n === 1 ? 'נקודה אחת' : n + ' נקודות') : (n === 1 ? '1 point' : n + ' points');
  const vsAvg = lang => {
    if (diff === null) return '';
    const n = Math.abs(diff);
    const txt = lang === 'he'
      ? (diff === 0 ? `בדיוק בממוצע חברי המועצה המכהנים (${avgPct}%)` : `${pts(n, 'he')} ${diff > 0 ? 'מעל ל' : 'מתחת ל'}ממוצע חברי המועצה המכהנים (${avgPct}%)`)
      : (diff === 0 ? `Exactly the average of current members (${avgPct}%)` : `${pts(n, 'en')} ${diff > 0 ? 'above' : 'below'} the average of current members (${avgPct}%)`);
    const small = total < 20 ? (lang === 'he' ? `, על סמך ${total} הצבעות בלבד` : `, based on only ${total} votes`) : '';
    return txt + small;
  };

  // Vote tallies
  const tally = { for: 0, against: 0, abstain: 0, not_voting: 0, absent: 0 };
  myVotes.forEach(({pos}) => { if (pos) tally[pos]++; });

  // Total speaker turns + attendance — count only meetings during the member's council tenure
  const onCouncil = (mt) => m.tenure ? m.tenure.some(([f,to]) => mt.date >= f && (!to || mt.date <= to)) : (mt.date >= m.council_from && (!m.council_to || mt.date <= m.council_to));
  const tenureMeetings = meetings.filter(onCouncil);
  const meetingIds = meetings.map(mt => mt.id);
  const totalSpeaks = meetingIds.reduce((s, k) => s + (m.speaker_turns[k] || 0), 0);
  const meetingsAttended = tenureMeetings.filter(mt => m.attendance[mt.id]).length;
  const totalMeetings = tenureMeetings.length;

  root.innerHTML = `
    <div style="display:flex;gap:16px;align-items:center;margin-bottom:16px;flex-wrap:wrap;">
      <a href="../members.html" style="color:var(--muted);font-size:0.9rem;">
        <span class="inline-toggle-lang"><span data-lang="he">← חזרה לכל חברי המועצה</span><span data-lang="en">← Back to all members</span></span>
      </a>
    </div>

    <section class="hero" style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;">
      <div class="avatar" style="width:80px;height:80px;border-radius:50%;${EfratSite.avatarStyle(m)}display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.8rem;flex-shrink:0;">${EfratSite.initials(m.en)}</div>
      <div style="flex:1;min-width:220px;">
        <h2 style="margin:0;font-size:2rem;">
          <span class="inline-toggle-lang"><span data-lang="he">${m.he}</span><span data-lang="en">${m.en}</span></span>
        </h2>
        <div style="color:var(--muted);font-size:1rem;margin-top:4px;">
          <span class="inline-toggle-lang"><span data-lang="he">${m.role.he}</span><span data-lang="en">${m.role.en}</span></span>
          ${m.list ? `<span class="inline-toggle-lang"><span data-lang="he"> · רשימת ${m.list.he}</span><span data-lang="en"> · ${m.list.en} list</span></span>` : ''}

        </div>
      </div>
    </section>

    <div class="stat-grid">
      <div class="stat">
        <div class="v">${meetingsAttended}/${totalMeetings}</div>
        <div class="l"><span class="inline-toggle-lang"><span data-lang="he">ישיבות שנכח</span><span data-lang="en">Meetings attended</span></span></div>
      </div>
      <div class="stat">
        <div class="v">${totalSpeaks}</div>
        <div class="l"><span class="inline-toggle-lang"><span data-lang="he">תורות דיבור</span><span data-lang="en">Speaker turns</span></span></div>
      </div>
      <div class="stat">
        <div class="v">${tally.for}</div>
        <div class="l"><span class="inline-toggle-lang"><span data-lang="he">הצביע בעד</span><span data-lang="en">Voted "For"</span></span></div>
      </div>
      <div class="stat">
        <div class="v">${tally.against}</div>
        <div class="l"><span class="inline-toggle-lang"><span data-lang="he">הצביע נגד</span><span data-lang="en">Voted "Against"</span></span></div>
      </div>
      <div class="stat">
        <div class="v">${tally.abstain + tally.not_voting}</div>
        <div class="l"><span class="inline-toggle-lang"><span data-lang="he">נמנע / לא הצביע</span><span data-lang="en">Abstain / N.P.</span></span></div>
      </div>
      ${m.id !== mayor.id && alignPct !== null ? `
      <div class="stat">
        <div class="v">${alignPct}%</div>
        <div class="l"><span class="inline-toggle-lang"><span data-lang="he">תאימות עם ראש המועצה</span><span data-lang="en">Alignment with mayor</span></span></div>
        ${diff !== null ? `<div style="font-size:0.8rem;margin-top:6px;line-height:1.4;font-weight:600;color:${diff < 0 ? 'var(--warn)' : 'var(--muted)'};"><span class="inline-toggle-lang"><span data-lang="he">${vsAvg('he')}</span><span data-lang="en">${vsAvg('en')}</span></span></div>` : ''}
      </div>` : ''}
    </div>

    ${m.focus ? `
    <section>
      <h3 class="section-title">
        <span class="inline-toggle-lang"><span data-lang="he">על מה הוא/היא מדבר/ת בישיבות</span><span data-lang="en">What they talk about at meetings</span></span>
      </h3>
      <p style="font-size:1rem;line-height:1.7;">
        <span class="inline-toggle-lang"><span data-lang="he">${m.focus.he}</span><span data-lang="en">${m.focus.en}</span></span>
      </p>
      <p style="font-size:0.82rem;color:var(--muted);line-height:1.6;margin-top:10px;">
        <span class="inline-toggle-lang"><span data-lang="he">מבוסס על שיוך תורות הדיבור בתמלילי הישיבות לנושאים, לפי מילות מפתח. אומדן גס — לא כל משפט מסווג נכון, ואצל חברים שמדברים מעט המדגם קטן.</span><span data-lang="en">Based on matching speaking turns in the meeting transcripts to topics by keyword. A rough estimate: not every sentence is classified correctly, and for members who speak little the sample is small.</span></span>
      </p>
    </section>` : ''}

    <section>
      <h3 class="section-title">
        <span class="inline-toggle-lang"><span data-lang="he">איך אנחנו רואים את החבר/ה הזה/הזו</span><span data-lang="en">How we read this member</span></span>
      </h3>
      <p style="font-size:1rem;line-height:1.7;">
        <span class="inline-toggle-lang"><span data-lang="he">${m.note.he}</span><span data-lang="en">${m.note.en}</span></span>
      </p>
    </section>

    <section>
      <h3 class="section-title">
        <span class="inline-toggle-lang"><span data-lang="he">נוכחות לפי ישיבה</span><span data-lang="en">Attendance by meeting</span></span>
      </h3>
      <table class="votes" style="font-size:0.92rem;">
        <tr>
          <th style="text-align:start;"><span class="inline-toggle-lang"><span data-lang="he">ישיבה</span><span data-lang="en">Meeting</span></span></th>
          <th><span class="inline-toggle-lang"><span data-lang="he">נכח?</span><span data-lang="en">Present?</span></span></th>
          <th><span class="inline-toggle-lang"><span data-lang="he">תורות דיבור</span><span data-lang="en">Speaker turns</span></span></th>
        </tr>
        ${tenureMeetings.map(mt => `
          <tr>
            <td class="title">
              <span class="inline-toggle-lang">
                <span data-lang="he">${mt.title.he} — ${EfratSite.fmtDate(mt.date)}</span>
                <span data-lang="en">${mt.title.en}, ${EfratSite.fmtDate(mt.date)}</span>
              </span>
            </td>
            <td>${m.attendance[mt.id] ? '✓' : '–'}</td>
            <td>${m.speaker_turns[mt.id]}</td>
          </tr>
        `).join('')}
      </table>
    </section>

    <section>
      <h3 class="section-title">
        <span class="inline-toggle-lang"><span data-lang="he">איך הצביע/ה בכל הצבעה</span><span data-lang="en">Every vote</span></span>
      </h3>
      <table class="votes" style="font-size:0.9rem;">
        <tr>
          <th style="text-align:start;"><span class="inline-toggle-lang"><span data-lang="he">הצבעה</span><span data-lang="en">Vote</span></span></th>
          <th><span class="inline-toggle-lang"><span data-lang="he">עמדה</span><span data-lang="en">Position</span></span></th>
          <th><span class="inline-toggle-lang"><span data-lang="he">תוצאה</span><span data-lang="en">Outcome</span></span></th>
        </tr>
        ${myVotes.map(({v, pos}) => `
          <tr>
            <td class="title">
              <a href="../${EfratSite.voteUrl(v)}"><span class="inline-toggle-lang"><span data-lang="he">${v.title.he}</span><span data-lang="en">${v.title.en}</span></span></a>
            </td>
            <td class="cell-${pos || 'absent'}">
              <span class="inline-toggle-lang">
                <span data-lang="he">${EfratSite.posLabel(pos || 'absent','he')}</span>
                <span data-lang="en">${EfratSite.posLabel(pos || 'absent','en')}</span>
              </span>
            </td>
            <td>
              <span class="inline-toggle-lang"><span data-lang="he">${v.result.he}</span><span data-lang="en">${v.result.en}</span></span>
            </td>
          </tr>
        `).join('')}
      </table>
    </section>
  `;

  const saved = (function(){ try { return localStorage.getItem('efrat-lang') || 'he'; } catch(e){ return 'he'; }})();
  document.querySelectorAll('.toggle-lang, .inline-toggle-lang').forEach(el => {
    el.classList.add(saved);
  });
})();
