// Draws the verses from arghya-data.js and handles Hindi/English.
function esc(s){
  return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderArghya(){
  const container = document.getElementById('arghya-grid');
  if (!container) return;
  container.innerHTML = arghyaData.map(v => `
    <article class="arghya-card" id="arghya-${v.n}">
      <h2>
        <span class="lang-content lang-hi" hidden>${v.n.toLocaleString('hi-IN')}. ${esc(v.hiName)}</span>
        <span class="lang-content lang-en">${v.n}. ${esc(v.name)}</span>
      </h2>
      <div class="lang-content lang-hi" hidden>
        <div class="arghya-verse">${esc(v.hi)}</div>
        <div class="arghya-mantra">${esc(v.mantra)}</div>
      </div>
      <div class="lang-content lang-en">
        <div class="arghya-verse roman">${esc(v.roman)}</div>
        <div class="arghya-mantra roman">${esc(v.romanMantra)}</div>
      </div>
    </article>
  `).join('');
}

function renderAdditionalArghya(){
  const container = document.getElementById('additional-arghya-grid');
  if (!container) return;
  container.innerHTML = additionalArghyaData.map((v, i) => `
    <article class="arghya-card" id="additional-arghya-${i+1}">
      <h2>
        <span class="lang-content lang-hi" hidden>${esc(v.hiName)}</span>
        <span class="lang-content lang-en">${esc(v.name)}</span>
      </h2>
      <div class="lang-content lang-hi" hidden>
        <div class="arghya-verse">${esc(v.hi)}</div>
      </div>
      <div class="lang-content lang-en">
        <div class="arghya-verse roman">${esc(v.roman)}</div>
      </div>
    </article>
  `).join('');
}

function syncArghyaLanguage(lang){
  document.querySelectorAll('.lang-content').forEach(el => {
    el.hidden = !el.classList.contains('lang-' + lang);
  });
  document.querySelectorAll('.site-lang').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
  document.documentElement.lang = lang;
}

renderArghya();
renderAdditionalArghya();
function savedLanguage() {
  try { return localStorage.getItem('jyk-language') || 'en'; } catch { return 'en'; }
}
syncArghyaLanguage(savedLanguage());

document.querySelectorAll('.site-lang[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => {
    syncArghyaLanguage(btn.dataset.lang);
    try { localStorage.setItem('jyk-language', btn.dataset.lang); } catch {}
  });
});

window.addEventListener('storage', e => {
  if (e.key === 'jyk-language' && e.newValue) syncArghyaLanguage(e.newValue);
});
