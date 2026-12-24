const buttons = document.querySelectorAll('[data-set]');
function setLanguage(lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === 'fr' ? 'fr' : 'en-GB';
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === lang)));
  try { localStorage.setItem('frausoe-lang', lang); } catch (e) {}
}
buttons.forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.set)));
let saved;
try { saved = localStorage.getItem('frausoe-lang'); } catch (e) {}
setLanguage(saved || (navigator.language.startsWith('fr') ? 'fr' : 'en'));
