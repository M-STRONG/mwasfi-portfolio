(() => {
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);

  const projectId = new URLSearchParams(window.location.search).get('id');
  const isArabic = new URLSearchParams(window.location.search).get('lang') === 'ar';
  const language = isArabic ? 'ar' : 'en';
  const target = document.querySelector('#entry-content');

  const setLanguage = () => {
    if (!isArabic) return;

    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.body.dir = 'rtl';
    document.title = 'تفاصيل المشروع | محمد وصفي';
    document.querySelector('.cv-skip-link').textContent = 'تخطي إلى المحتوى';
    document.querySelector('.cv-brand').innerHTML = '<span>MW</span> محمد وصفي';
    document.querySelector('nav').innerHTML = `
      <a href="index-ar.html#profile">نبذة</a>
      <a href="index-ar.html#experience">الخبرة</a>
      <a href="index-ar.html#projects">المشاريع</a>
      <a href="blog-ar.html">المدونة</a>
      <a href="index-ar.html#education">التعليم</a>
      <a href="index-ar.html#contact">تواصل</a>
      <a href="journal-entry.html?id=${escapeHTML(projectId)}" lang="en">English</a>`;
    document.querySelector('.entry-back').textContent = '← العودة إلى المدونة';
    document.querySelector('.entry-back').href = 'blog-ar.html';
    document.querySelector('.cv-footer').innerHTML = '<a href="blog-ar.html">المدونة</a><span>© 2026 محمد وصفي</span>';
  };

  const showNotFound = () => {
    const title = isArabic ? 'المشروع غير موجود' : 'Project not found';
    const message = isArabic
      ? 'ارجع إلى المدونة واختر مشروعاً من القائمة.'
      : 'Return to the Journal and choose a project.';
    target.innerHTML = `<h1 class="entry-title">${title}</h1><p class="entry-summary">${message}</p>`;
  };

  const renderProject = async () => {
    if (!target) return;
    setLanguage();

    try {
      const response = await fetch('content/project-details.json');
      if (!response.ok) throw new Error(`Project data request failed: ${response.status}`);
      const projects = await response.json();
      const project = projects[projectId]?.[language];
      if (!project) return showNotFound();

      const { title, summary, image, sections } = project;
      const siteUrl = 'https://mwasfi.com';
      const pageUrl = `${siteUrl}/journal-entry.html?id=${encodeURIComponent(projectId)}${isArabic ? '&lang=ar' : ''}`;
      document.title = `${title} | ${isArabic ? 'محمد وصفي' : 'Mohammed Wasfi'}`;

      const setMeta = (selector, property, content) => {
        let meta = document.head.querySelector(selector);
        if (!meta) {
          meta = document.createElement('meta');
          meta.setAttribute(selector.startsWith('meta[name=') ? 'name' : 'property', property);
          document.head.append(meta);
        }
        meta.content = content;
      };
      setMeta('meta[name="description"]', 'description', summary);
      setMeta('meta[property="og:type"]', 'og:type', 'article');
      setMeta('meta[property="og:title"]', 'og:title', document.title);
      setMeta('meta[property="og:description"]', 'og:description', summary);
      setMeta('meta[property="og:url"]', 'og:url', pageUrl);
      setMeta('meta[property="og:image"]', 'og:image', `${siteUrl}/${image}`);

      const setLink = (rel, hreflang, href) => {
        const selector = hreflang ? `link[rel="alternate"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
        let link = document.head.querySelector(selector);
        if (!link) {
          link = document.createElement('link');
          link.rel = rel;
          if (hreflang) link.hreflang = hreflang;
          document.head.append(link);
        }
        link.href = href;
      };
      setLink('canonical', '', pageUrl);
      setLink('alternate', 'en', `${siteUrl}/journal-entry.html?id=${encodeURIComponent(projectId)}`);
      setLink('alternate', 'ar-IQ', `${siteUrl}/journal-entry.html?id=${encodeURIComponent(projectId)}&lang=ar`);
      setLink('alternate', 'x-default', `${siteUrl}/journal-entry.html?id=${encodeURIComponent(projectId)}`);

      let schema = document.head.querySelector('script[data-project-schema]');
      if (!schema) {
        schema = document.createElement('script');
        schema.type = 'application/ld+json';
        schema.dataset.projectSchema = 'true';
        document.head.append(schema);
      }
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': pageUrl,
        url: pageUrl,
        name: title,
        description: summary,
        image: `${siteUrl}/${image}`,
        inLanguage: isArabic ? 'ar-IQ' : 'en',
        author: { '@id': `${siteUrl}/#mohammed-wasfi` },
      });
      target.innerHTML = `
        <img class="entry-hero" src="${escapeHTML(image)}" alt="${escapeHTML(title)}">
        <p class="entry-kicker">${isArabic ? 'مشروع' : 'PROJECT'}</p>
        <h1 class="entry-title">${escapeHTML(title)}</h1>
        <p class="entry-summary">${escapeHTML(summary)}</p>
        <div class="entry-content">
          ${sections.map(({ heading, text }) => `<h2>${escapeHTML(heading)}</h2><p>${escapeHTML(text)}</p>`).join('')}
        </div>
        <p class="entry-meta">${isArabic ? 'محمد وصفي' : 'Mohammed Wasfi'}</p>`;
    } catch (error) {
      console.error('Could not load project details:', error);
      showNotFound();
    }
  };

  renderProject();
})();
