(() => {
  if (!('IntersectionObserver' in window)) return;

  const selector = [
    '#cv-content > .cv-section',
    '#cv-content > .cv-contact',
    '.cv-profile-focus article',
    '.cv-timeline article',
    '.cv-project-link',
    '.journal-wrap > .journal-intro',
    '.journal-wrap > .journal-controls',
    '.journal-grid > .journal-card',
    'main.entry-wrap > .entry-back',
    'main.entry-wrap > article',
    '.article-page .entry-header',
    '.article-page .entry-cover',
    '.article-page .entry-content > section',
    '.article-page .entry-callout',
    '.article-page .entry-author',
    'main.entry-wrap #entry-content > article',
    'main.section-wrap.section'
  ].join(',');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -5% 0px'
  });

  const observeTargets = (node) => {
    if (!(node instanceof Element)) return;
    if (node.matches(selector)) observe(node);
    node.querySelectorAll(selector).forEach(observe);
  };

  const observe = (element) => {
    if (element.classList.contains('cv-scroll-reveal')) return;
    element.classList.add('cv-scroll-reveal');
    observer.observe(element);
  };

  observeTargets(document.documentElement);

  if (document.body) {
    new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeTargets));
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
