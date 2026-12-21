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
      whatsappLink.innerHTML = `<svg class="cv-header-whatsapp-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg><span class="cv-header-whatsapp-label">${arabic ? 'ابدأ محادثة' : 'Start a conversation'}</span><span class="cv-header-whatsapp-arrow" aria-hidden="true">↗</span>`;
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
