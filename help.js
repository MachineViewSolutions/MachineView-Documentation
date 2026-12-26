// MachineView Help: topic search (search-index.js), current-section highlight and the phone menu.
(function () {
  // On the public website there is no designer or runtime, so hide those two links.
  if (/(^|\.)machineviewsolutions\.com$|\.github\.io$/.test(location.hostname))
    document.querySelectorAll('.app-link').forEach(a => a.remove());

  const input = document.querySelector('#search'), results = document.querySelector('#results');
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
  });

  function snippet(text, words) {
    const lower = text.toLowerCase();
    let at = -1;
    for (const w of words) { at = lower.indexOf(w); if (at >= 0) break; }
    const start = Math.max(0, at - 40);
    return (start > 0 ? '…' : '') + text.substr(start, 130) + (text.length > start + 130 ? '…' : '');
  }

  function search() {
    results.replaceChildren();
    const q = input.value.trim().toLowerCase();
    if (!q || !window.helpTopics) return;
    const words = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const t of window.helpTopics) {
      const hay = (t.title + ' ' + t.section + ' ' + t.text).toLowerCase();
      if (!words.every(w => hay.includes(w))) continue;
      let score = 0;
      for (const w of words) {
        if (t.section.toLowerCase().includes(w)) score += 6;
        if (t.title.toLowerCase().includes(w)) score += 4;
        score += Math.min(5, hay.split(w).length - 1);
      }
      scored.push([score, t]);
    }
    scored.sort((a, b) => b[0] - a[0]);
    const label = document.createElement('p');
    label.textContent = scored.length === 0 ? 'No matching topics' : scored.length + ' matching section' + (scored.length === 1 ? '' : 's');
    results.append(label);
    for (const [, t] of scored.slice(0, 40)) {
      const a = document.createElement('a');
      a.href = t.url + (t.url.includes('#') ? '' : '');
      a.textContent = t.section ? t.title + ' › ' + t.section : t.title;
      const s = document.createElement('small');
      s.textContent = snippet(t.text, words);
      a.append(s);
      results.append(a);
    }
  }

  if (input) {
    input.addEventListener('input', search);
    input.addEventListener('keydown', e => {
      if (e.key === 'Escape') { input.value = ''; search(); }
      if (e.key === 'Enter') { const first = results.querySelector('a'); if (first) location.href = first.href; }
    });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
    });
  }

  // "On this page": highlight the section in view.
  const links = [...document.querySelectorAll('.toc a')];
  if (links.length) {
    const heads = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
    const mark = () => {
      let current = heads[0];
      for (const h of heads) if (h.getBoundingClientRect().top < 120) current = h;
      links.forEach(a => a.classList.toggle('on', current && a.hash === '#' + current.id));
    };
    document.addEventListener('scroll', mark, { passive: true });
    mark();
  }
})();