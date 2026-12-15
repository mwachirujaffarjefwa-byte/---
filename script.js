function setLang(lang) {
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute('data-' + lang);
  });
}

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {pageLanguage: 'en', includedLanguages: 'hi,zh-CN,ja,fr,es,ar,pt,de,sw'},
    'google_translate_element'
  );
}
