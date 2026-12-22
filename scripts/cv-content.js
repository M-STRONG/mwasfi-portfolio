(() => {
  const language = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  const embeddedData = document.querySelector('#cv-data');

  const loadContent = () => {
    if (embeddedData && location.protocol === 'file:') {
      return Promise.resolve(JSON.parse(embeddedData.textContent));
    }
    return fetch(`content/${language}.json`).then((response) => response.json());
  };

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);

  const iconPaths = {
    download: [
      'M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5',
      'M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z',
    ],
    email: [
      'M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z',
    ],
    linkedin: [
      'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
    ],
    whatsapp: [
      'M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232',
    ],
  };
  const icon = (name) => `<span class="cv-icon cv-icon--${name}" aria-hidden="true"><svg viewBox="0 0 16 16" focusable="false">${iconPaths[name].map((path) => `<path d="${path}"></path>`).join('')}</svg></span>`;
  const linkedInUrl = 'https://www.linkedin.com/in/mohammed-wasfi1/';
  const whatsappUrl = (message) => `https://wa.me/9647730500554?text=${encodeURIComponent(message)}`;
  const platformLogos = {
    'Microsoft 365': 'microsoft-365.svg', Cisco: 'cisco.svg', FortiGate: 'fortinet.svg', AWS: 'aws.png',
    Docker: 'docker.svg', Odoo: 'odoo.svg', Python: 'python.svg', n8n: 'n8n.svg', Grafana: 'grafana.svg',
    HTML: 'html5.svg', CSS: 'css3.svg', JavaScript: 'javascript.svg', PHP: 'php.svg', MySQL: 'mysql.svg',
  };
  const companyLogos = {
    'Salt & Associates': 'salt-associates.svg', SWITCH: 'switch.jpg', Scopesky: 'scopesky.png', 'NASS AL-IRAQ HOLDING': 'nass-al-iraq.png',
  };
  const projectCovers = {
    'payment-monitoring': 'payment-monitoring-cover.svg',
    'odoo-payment': 'odoo-payment-cover.svg',
    'retail-inventory': 'projects/government-retail-inventory-system.jpg',
    sooqgate: 'projects/sooqgate-platform.jpg',
    doctorgate: 'doctorgate-cover.svg',
    'iraq-visa': 'projects/electronic-visa-platform.jpg',
  };

  loadContent().then((data) => {
    const isArabic = language === 'ar';
    const t = escapeHTML;
    const contactLabels = isArabic
      ? { email: 'البريد الإلكتروني', whatsapp: 'واتساب', linkedin: 'لينكدإن' }
      : { email: 'Email', whatsapp: 'WhatsApp', linkedin: 'LinkedIn' };
    const sectionLabel = (text) => `<div class="cv-label">${t(text)}</div>`;
    const platformNames = (data.platforms || []).flatMap((platform) => (platform.includes(' · ') ? platform.split(' · ') : [platform]));
    const platformGroup = () => `<div class="cv-platform-group">${platformNames.map((platform) => `<span class="cv-platform-item" title="${t(platform)}"><img src="assets/brands/${platformLogos[platform]}" alt="" decoding="async"></span>`).join('')}</div>`;
    const setupNameTyping = () => {
      const heading = content.querySelector('.cv-hero h1');
      const lines = [...(heading?.querySelectorAll('.cv-name-line') || [])];
      if (!heading || !lines.length) return;
      const names = [data.hero.firstName, data.hero.lastName];
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const segmenter = typeof Intl.Segmenter === 'function'
        ? new Intl.Segmenter(language, { granularity: 'grapheme' })
        : null;
      const characters = names.map((name) => segmenter
        ? [...segmenter.segment(name)].map((part) => part.segment)
        : Array.from(name));
      heading.setAttribute('aria-label', names.join(' '));

      if (prefersReducedMotion) {
        lines.forEach((line, index) => { line.querySelector('.cv-name-typed').textContent = names[index]; });
        return;
      }

      let lineIndex = 0;
      let characterIndex = 0;
      const typeNext = () => {
        const line = lines[lineIndex];
        const typed = line.querySelector('.cv-name-typed');
        const currentCharacters = characters[lineIndex];
        if (characterIndex < currentCharacters.length) {
          typed.textContent += currentCharacters[characterIndex];
          characterIndex += 1;
          window.setTimeout(typeNext, 135);
          return;
        }
        typed.classList.remove('is-typing');
        lineIndex += 1;
        characterIndex = 0;
        if (lineIndex < lines.length) {
          lines[lineIndex].querySelector('.cv-name-typed').classList.add('is-typing');
          window.setTimeout(typeNext, 140);
        }
      };
      lines[0].querySelector('.cv-name-typed').classList.add('is-typing');
      window.setTimeout(typeNext, 180);
    };
    const setupTopologyHero = async () => {
      const hero = content.querySelector('.cv-hero');
      if (!hero || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const layer = document.createElement('div');
      layer.className = 'cv-hero-vanta';
      layer.setAttribute('aria-hidden', 'true');
      hero.prepend(layer);

      const loadScript = (src, ready) => new Promise((resolve, reject) => {
        if (ready()) return resolve();
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      });

      try {
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.1.9/p5.min.js', () => Boolean(window.p5));
        await loadScript('https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.topology.min.js', () => Boolean(window.VANTA?.TOPOLOGY));
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

        const parseHex = (value, fallback) => {
          const hex = value.trim().match(/^#([\da-f]{3}|[\da-f]{6})$/i)?.[1];
          if (!hex) return fallback;
          const expanded = hex.length === 3 ? hex.split('').map((part) => part + part).join('') : hex;
          return Number.parseInt(expanded, 16);
        };
        const getThemeColors = () => {
          const style = getComputedStyle(hero);
          return {
            color: parseHex(style.getPropertyValue('--accent'), 0x71877b),
            backgroundColor: parseHex(style.getPropertyValue('--paper'), 0x151918),
          };
        };
        const effect = window.VANTA.TOPOLOGY({
          el: layer,
          p5: window.p5,
          mouseControls: false,
          touchControls: false,
          gyroControls: false,
          ...getThemeColors(),
        });

        const themeObserver = new MutationObserver(() => {
          const colors = getThemeColors();
          effect.setOptions(colors);
          const canvas = layer.querySelector('canvas');
          if (canvas) canvas.style.backgroundColor = `#${colors.backgroundColor.toString(16).padStart(6, '0')}`;
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        window.addEventListener('pagehide', () => {
          themeObserver.disconnect();
          effect.destroy();
        }, { once: true });
      } catch {
        // Keep the existing hero layout and static colors if canvas or the Vanta CDN is unavailable.
      }
    };
    const setupPlatformMarquee = () => {
      const marquee = content.querySelector('.cv-platform-marquee');
      const track = marquee?.querySelector('.cv-platform-track');
      const toggle = content.querySelector('.cv-platform-toggle');
      const sourceGroup = track?.firstElementChild?.cloneNode(true);
      if (!marquee || !track || !sourceGroup) return;
      const fillTrack = () => {
        const loopDistance = track.firstElementChild?.getBoundingClientRect().width || 0;
        if (!loopDistance) return;
        const groupCount = Math.max(3, Math.ceil(marquee.clientWidth / loopDistance) + 2);
        const groups = document.createDocumentFragment();
        for (let index = 0; index < groupCount; index += 1) groups.append(sourceGroup.cloneNode(true));
        track.replaceChildren(groups);
        track.style.setProperty('--cv-platform-loop-offset', `-${loopDistance}px`);
      };
      fillTrack();
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(fillTrack).observe(marquee);
      else window.addEventListener('resize', fillTrack, { passive: true });

      const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
      const setPaused = (paused) => {
        track.style.setProperty('animation-play-state', paused ? 'paused' : 'running');
        if (!toggle) return;
        toggle.setAttribute('aria-pressed', String(paused));
        toggle.setAttribute('aria-label', isArabic
          ? (paused ? 'استئناف حركة الشعارات' : 'إيقاف حركة الشعارات')
          : (paused ? 'Resume logo movement' : 'Pause logo movement'));
        toggle.title = toggle.getAttribute('aria-label');
        toggle.textContent = paused ? '▶' : 'Ⅱ';
      };
      setPaused(motionPreference.matches);
      toggle?.addEventListener('click', () => setPaused(track.style.animationPlayState !== 'paused'));
      motionPreference.addEventListener('change', (event) => {
        if (event.matches) setPaused(true);
      });
    };
    const content = document.querySelector('#cv-content');
    if (!content) return;

    content.innerHTML = `
      <section class="cv-hero" id="profile">
        <div class="cv-hero-copy">
          <p class="cv-eyebrow">${t(data.hero.eyebrow)}</p>
          <h1><span class="cv-name-line"><span class="cv-name-reserve" aria-hidden="true">${t(data.hero.firstName)}</span><span class="cv-name-typed" aria-hidden="true"></span></span><br><em><span class="cv-name-line"><span class="cv-name-reserve" aria-hidden="true">${t(data.hero.lastName)}</span><span class="cv-name-typed" aria-hidden="true"></span></span></em></h1>
          <h2>${t(data.role)}</h2>
          <p class="cv-lead">${t(data.hero.summary)}</p>
          <div class="cv-actions">
            <a class="cv-primary" href="${whatsappUrl(data.contact.whatsappMessage)}" target="_blank" rel="noreferrer">
              ${icon('whatsapp')}<span>${isArabic ? 'ابدأ محادثة' : 'Start a conversation'}</span><span class="button-arrow" aria-hidden="true">↗</span>
            </a>
            <a class="cv-linkedin-icon" href="${linkedInUrl}" target="_blank" rel="noreferrer" aria-label="${contactLabels.linkedin}" title="LinkedIn">
              ${icon('linkedin')}
            </a>
          </div>
          <p class="cv-location">${t(data.hero.location)}</p>
        </div>
        <div class="cv-photo">
          <img src="assets/mohammed-wasfi-cutout.png" alt="${isArabic ? 'صورة محمد وصفي' : 'Portrait of Mohammed Wasfi'}">
        </div>
      </section>

      <section class="cv-section cv-profile">
        ${sectionLabel(data.sections.profile)}
        <div>
          <h2>${t(data.profile.title)}</h2>
          <p>${t(data.profile.text)}</p>
          <div class="cv-profile-focus">
            ${(data.profile.focus || []).map((item, index) => `
              <article>
                <span class="cv-profile-focus-index">${String(index + 1).padStart(2, '0')}</span>
                <h3>${t(item.title)}</h3>
                <p>${t(item.text)}</p>
              </article>`).join('')}
          </div>
        </div>
      </section>

      <section class="cv-section">
        ${sectionLabel(data.sections.skills)}
        <div class="cv-skill-groups">
          ${(data.skillGroups || [{ title: '', skills: data.skills || [] }]).map((group) => `
            <div class="cv-skill-group">
              ${group.title ? `<h3>${t(group.title)}</h3>` : ''}
              <div class="cv-skill-list">${group.skills.map((skill) => `<span>${t(skill)}</span>`).join('')}</div>
            </div>`).join('')}
        </div>
        <div class="cv-platform-strip">
          <div class="cv-platform-heading">
            <h3>${t(data.sections.platforms || 'Platforms & Tools')}</h3>
          <button class="cv-platform-toggle" type="button" aria-controls="cv-platform-track" aria-pressed="false" aria-label="${isArabic ? 'إيقاف حركة الشعارات' : 'Pause logo movement'}" title="${isArabic ? 'إيقاف حركة الشعارات' : 'Pause logo movement'}">Ⅱ</button>
          </div>
          <div class="cv-platform-marquee" aria-hidden="true">
            <div class="cv-platform-track" id="cv-platform-track">${platformGroup()}</div>
          </div>
          <ul class="cv-visually-hidden" aria-label="${t(data.sections.platforms || 'Platforms & Tools')}">
            ${platformNames.map((platform) => `<li>${t(platform)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <section class="cv-section" id="experience">
        ${sectionLabel(data.sections.experience)}
        <div class="cv-timeline">
          ${data.experience.map((job) => `
            <article>
              <time>${t(job.date)}</time>
              <div>
                <div class="cv-job-heading">
                  <span class="cv-company-logo-box cv-company-logo-box--${companyLogos[job.company].split('.')[0]}" aria-hidden="true"><img class="cv-company-logo cv-company-logo--${companyLogos[job.company].split('.')[0]}" src="assets/companies/${companyLogos[job.company]}" alt="" decoding="async"></span>
                  <div class="cv-job-heading-copy">
                    <h3>${t(job.title)}</h3>
                    <span class="cv-company-name" dir="ltr">${t(job.company)}</span>
                    ${job.meta ? `<small class="cv-role-meta">${t(job.meta)}</small>` : ''}
                  </div>
                </div>
                ${job.highlights ? `<ul>${job.highlights.map((highlight) => `<li>${t(highlight)}</li>`).join('')}</ul>` : `<p>${t(job.text)}</p>`}
              </div>
            </article>`).join('')}
        </div>
      </section>

      <section class="cv-section" id="projects">
        ${sectionLabel(data.sections.projects)}
        <div class="cv-project-list">
          ${data.projects.slice(0, 4).map((project) => `
            <a class="cv-project-link" href="journal-entry.html?id=${t(project.id)}${isArabic ? '&lang=ar' : ''}">
              <img class="cv-project-cover" src="assets/${projectCovers[project.id]}" alt="${t(project.title)}" loading="lazy" decoding="async">
              <div class="cv-project-copy"><span>${t(project.tag)}</span><h3>${t(project.title)}</h3><p>${t(project.text)}</p></div>
            </a>`).join('')}
          <a class="cv-project-index-link" href="${isArabic ? 'blog-ar.html' : 'blog.html'}">${isArabic ? 'استكشف بقية المشاريع والمقالات' : 'Explore all projects and articles'} <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section class="cv-section cv-education" id="education">
        ${sectionLabel(data.sections.education)}
        <div>
          <h3>${t(data.education.institution)}</h3>
          <p>${t(data.education.degree)} <span>·</span> ${t(data.education.years)}</p>
          <p class="languages"><strong>${t(data.profile.languages)}</strong> ${t(data.profile.languageLine)}</p>
        </div>
      </section>

      <section class="cv-contact" id="contact">
        <div class="cv-contact-inner">
          <div>
            <p class="cv-eyebrow">${t(data.sections.contact)}</p>
            <h2>${t(data.contact.title)}</h2>
            <p>${t(data.contact.text)}</p>
          </div>
          <div class="cv-contact-links">
            <a href="mailto:${t(data.contact.email)}">
              ${icon('email')}<span class="cv-contact-copy"><span>${contactLabels.email}</span><strong>${t(data.contact.email)}</strong></span>
            </a>
            <a href="${whatsappUrl(data.contact.whatsappMessage)}" target="_blank" rel="noreferrer">
              ${icon('whatsapp')}<span class="cv-contact-copy"><span>${contactLabels.whatsapp}</span><strong>${t(data.contact.phone)}</strong></span>
            </a>
            <a href="${linkedInUrl}" target="_blank" rel="noreferrer">
              ${icon('linkedin')}<span class="cv-contact-copy"><span>${contactLabels.linkedin}</span><strong>${t(data.contact.linkedin)} ↗</strong></span>
            </a>
          </div>
        </div>
      </section>`;

    setupNameTyping();
    setupTopologyHero();
    setupPlatformMarquee();
    const footer = document.querySelector('.cv-footer>span');
    if (footer) footer.textContent = data.footer;
  }).catch((error) => console.error('Could not load CV content:', error));
})();
