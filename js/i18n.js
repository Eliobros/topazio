
i18next
  .use(i18nextBrowserLanguageDetector)
  .init({
    debug: false,
    fallbackLng: 'pt',
    backend: {
      loadPath: '/locales/{{lng}}.json'
    }
  }, function(err, t) {
    updateContent();
  });

function updateContent() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = i18next.t(key);
  });
}

function mudarIdioma(lang) {
  i18next.changeLanguage(lang, updateContent);
}
