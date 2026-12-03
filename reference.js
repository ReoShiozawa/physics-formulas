const courseFilter = document.getElementById('course');
courseFilter.addEventListener('change', () => {
  for (const section of document.querySelectorAll('.reference-main section')) {
    for (const article of section.querySelectorAll('article')) {
      for (const row of article.querySelectorAll('[data-level]')) {
        row.hidden = courseFilter.value !== 'all' && row.dataset.level !== courseFilter.value;
      }
      article.hidden = !article.querySelector('[data-level]:not([hidden])');
    }
    section.hidden = !section.querySelector('article:not([hidden])');
    document.querySelector('nav a[href="#' + section.id + '"]').hidden = section.hidden;
  }
});
