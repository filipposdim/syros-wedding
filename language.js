// Greek is the default. English translations live alongside Greek text in index.html.
(() => {
  const key = 'syros-wedding-language';
  const buttons = [...document.querySelectorAll('[data-language]')];
  const translations = [];
  for (const element of document.querySelectorAll('[data-en], [data-en-parts]')) {
    const nodes = [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    const entries = element.hasAttribute('data-en-parts') ? JSON.parse(element.dataset.enParts) : [[0, element.dataset.en]];
    for (const [index, english] of entries) {
      const node = nodes[index];
      if (node) translations.push({ node, el: node.textContent, en: english });
    }
  }
  const labels = [...document.querySelectorAll('[data-en-label]')].map(element => ({
    element, el: element.getAttribute('aria-label'), en: element.dataset.enLabel
  }));
  function setLanguage(language) {
    const lang = language === 'en' ? 'en' : 'el';
    document.documentElement.lang = lang;
    for (const entry of translations) entry.node.textContent = entry[lang];
    for (const entry of labels) entry.element.setAttribute('aria-label', entry[lang]);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.language === lang));
    try { localStorage.setItem(key, lang); } catch { /* Storage may be disabled. */ }
    document.dispatchEvent(new CustomEvent('wedding:languagechange', { detail: { lang } }));
  }
  for (const button of buttons) button.addEventListener('click', () => setLanguage(button.dataset.language));
  let saved = 'el';
  try { saved = localStorage.getItem(key) || 'el'; } catch { /* Keep Greek. */ }
  setLanguage(saved);
})();
