(() => {
  const key = 'mwasfi-cv-theme';
  const root = document.documentElement;
  const header = document.querySelector('.cv-header');
  const nav = header?.querySelector('nav');
  const button = document.querySelector('.theme-toggle');

  const setupHeader = () => {
    if (!header || !nav) return;

    let tools = header.querySelector('.cv-header-tools');
    if (!tools) {
      tools = document.createElement('div');
      tools.className = 'cv-header-tools';
      nav.insertAdjacentElement('afterend', tools);
    }

    const syncControls = () => {
      const homeLink = [...nav.querySelectorAll('a')].find((link) =>
        link.hash.endsWith('#profile') && ['About', 'نبذة'].includes(link.textContent.trim())
      );
      homeLink?.remove();

      const languageLink = nav.querySelector('a[lang]');
      if (languageLink) {
        languageLink.classList.add('cv-language');
        tools.insertBefore(languageLink, tools.firstChild);
      }

      const themeButton = header.querySelector('.theme-toggle');
      if (themeButton && themeButton.parentElement !== tools) tools.append(themeButton);

      header.querySelector('.cv-download')?.remove();
      let whatsappLink = header.querySelector('.cv-header-whatsapp');
      if (!whatsappLink) {
        whatsappLink = document.createElement('a');
        whatsappLink.className = 'cv-header-whatsapp';
        whatsappLink.target = '_blank';
        whatsappLink.rel = 'noreferrer';
      }
      const arabic = root.lang === 'ar';
      const message = arabic ? 'مرحباً محمد، أود مناقشة مشروع.' : 'Hello Mohammed, I would like to discuss a project.';
      whatsappLink.href = `https://wa.me/9647730500554?text=${encodeURIComponent(message)}`;
      whatsappLink.setAttribute('aria-label', arabic ? 'تواصل عبر واتساب' : 'Contact via WhatsApp');
      whatsappLink.innerHTML = `<svg class="cv-header-whatsapp-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M13.6 2.4A7.7 7.7 0 0 0 1.7 11.6L1 15l3.5-.9A7.7 7.7 0 0 0 13.6 2.4Z"/><path d="M5 4.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.4 3.9 2.2.9 2.6.7 3.1.7s1.6-.6 1.8-1.2c.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.4l-1.8-.9c-.2-.1-.4-.1-.6.1-.2.2-.7.9-.9 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5Z"/></svg><span class="cv-header-whatsapp-label">${arabic ? 'ابدأ محادثة' : 'Start a conversation'}</span><span class="cv-header-whatsapp-arrow" aria-hidden="true">↗</span>`;
      if (whatsappLink.parentElement !== tools) tools.append(whatsappLink);

      nav.setAttribute('aria-label', root.lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
      nav.id = 'primary-navigation';
      if (document.body.classList.contains('journal-page') && !nav.querySelector('[aria-current]')) {
        nav.querySelector('a[href^="blog"]')?.setAttribute('aria-current', 'page');
      }
    };

    syncControls();
    new MutationObserver(syncControls).observe(nav, { childList: true });

    let menuButton = header.querySelector('.cv-menu-toggle');
    if (!menuButton) {
      menuButton = document.createElement('button');
      menuButton.className = 'cv-menu-toggle';
      menuButton.type = 'button';
      menuButton.setAttribute('aria-controls', 'primary-navigation');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerHTML = '<span></span><span></span><span></span>';
      tools.append(menuButton);
    }

    let backdrop = document.querySelector('.cv-nav-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('button');
      backdrop.className = 'cv-nav-backdrop';
      backdrop.type = 'button';
      backdrop.tabIndex = -1;
      backdrop.setAttribute('aria-label', root.lang === 'ar' ? 'إغلاق القائمة' : 'Close menu');
      document.body.append(backdrop);
    }

    const setMenuOpen = (open) => {
      if (window.matchMedia('(min-width: 801px)').matches) open = false;
      header.classList.toggle('cv-nav-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open
        ? (root.lang === 'ar' ? 'إغلاق القائمة' : 'Close menu')
        : (root.lang === 'ar' ? 'فتح القائمة' : 'Open menu'));
      backdrop.classList.toggle('is-visible', open);
      document.body.classList.toggle('cv-nav-locked', open);
      if (open) nav.querySelector('a:not([lang])')?.focus();
      else menuButton.focus();
    };

    menuButton.setAttribute('aria-label', root.lang === 'ar' ? 'فتح القائمة' : 'Open menu');
    menuButton.addEventListener('click', () => setMenuOpen(!header.classList.contains('cv-nav-open')));
    backdrop.addEventListener('click', () => setMenuOpen(false));
    nav.addEventListener('click', (event) => {
      if (header.classList.contains('cv-nav-open') && event.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('cv-nav-open')) setMenuOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.matchMedia('(min-width: 801px)').matches && header.classList.contains('cv-nav-open')) setMenuOpen(false);
    }, { passive: true });
  };

  const setupSectionNavigation = () => {
    const links = [...(nav?.querySelectorAll('a[href^="#"]') || [])];
    const sections = links
      .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
      .filter((item) => item.section);
    if (!sections.length) return false;

    let activeId = '';
    const updateActiveLink = () => {
      const threshold = Math.max(110, window.innerHeight * 0.3);
      let active = null;
      for (const item of sections) {
        if (item.section.getBoundingClientRect().top <= threshold) active = item.section;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        active = sections[sections.length - 1].section;
      }
      const nextActiveId = active?.id || '';
      if (nextActiveId === activeId) return;
      activeId = nextActiveId;
      sections.forEach(({ link, section }) => {
        if (activeId && section.id === activeId) link.setAttribute('aria-current', 'location');
        else if (link.getAttribute('aria-current') === 'location') link.removeAttribute('aria-current');
      });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', updateActiveLink, { passive: true });
    updateActiveLink();
    return true;
  };

  setupHeader();
  if (!button) return;

  const stored = localStorage.getItem(key);
  const preferred = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  root.dataset.theme = stored || preferred;

  const updateThemeControl = () => {
    const light = root.dataset.theme === 'light';
    const label = root.lang === 'ar'
      ? (light ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح')
      : (light ? 'Switch to dark mode' : 'Switch to light mode');
    const icon = button.querySelector('.theme-icon');
    if (icon) icon.textContent = light ? '☾' : '☀';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.setAttribute('aria-pressed', String(light));
  };

  updateThemeControl();
  new MutationObserver(updateThemeControl).observe(root, { attributes: true, attributeFilter: ['lang'] });
  button.addEventListener('click', () => {
    const transitionGuard = document.createElement('style');
    transitionGuard.textContent = '*,*::before,*::after{transition:none!important}';
    document.head.append(transitionGuard);
    void document.body.offsetHeight;
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem(key, root.dataset.theme);
    updateThemeControl();
    requestAnimationFrame(() => requestAnimationFrame(() => transitionGuard.remove()));
  });

  if (!setupSectionNavigation()) {
    const content = document.querySelector('#cv-content');
    if (content) {
      const observer = new MutationObserver(() => {
        if (setupSectionNavigation()) observer.disconnect();
      });
      observer.observe(content, { childList: true });
    }
  }
})();
