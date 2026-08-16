const target = document.querySelector('#source-list');
if (target) {
  const catalog = document.currentScript?.dataset.catalog || 'assets/sorcerer-sources.json';
  const search = document.querySelector('#search');
  const type = document.querySelector('#type');
  let sources = [];
  const esc = (value) => String(value || '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
  const render = () => {
    const query = search.value.toLowerCase();
    const chosen = type.value;
    const filtered = sources.filter(s => (!chosen || s.type === chosen) && JSON.stringify(s).toLowerCase().includes(query));
    target.innerHTML = filtered.map(s => `<article class="source-card"><h3>${esc(s.id)} — ${esc(s.title)}</h3><p class="meta">${esc(s.creator || 'Creator/publisher not recorded')} · ${esc(s.date || 'Date not recorded')} · <span class="label">${esc(s.type)}</span><span class="label">tier ${esc(s.tier)}</span></p><p>${esc(s.role)}</p><p><strong>Access:</strong> ${esc(s.access)} ${s.url ? `<a href="${esc(s.url)}" rel="noopener">Open source or catalogue</a>` : ''}</p></article>`).join('') || '<p>No matching source.</p>';
  };
  fetch(new URL(catalog, document.baseURI)).then(r => r.json()).then(data => { sources = data; [...new Set(data.map(s => s.type))].sort().forEach(v => type.insertAdjacentHTML('beforeend', `<option>${esc(v)}</option>`)); render(); search.addEventListener('input', render); type.addEventListener('change', render); }).catch(() => { target.textContent = 'The source catalogue could not load.'; });
}
