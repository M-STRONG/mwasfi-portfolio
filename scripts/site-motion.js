(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;
  const hasGsap = typeof window.gsap === 'object';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const animate = (element, keyframes, options) => {
    if (!element) return;
    if (hasGsap) return null;
    if (typeof element.animate === 'function') return element.animate(keyframes, options);
    return null;
  };

  const enhance = () => {
    const hero = document.querySelector('.cv-hero');
    if (!hero || hero.dataset.motionReady === 'true') return;
    hero.dataset.motionReady = 'true';

    const copy = hero.querySelector('.cv-hero-copy');
    const photo = hero.querySelector('.cv-photo');
    const details = hero.querySelectorAll('.cv-hero h2, .cv-hero .cv-lead, .cv-hero .cv-actions, .cv-hero .cv-location');
    const motifs = hero.querySelectorAll('.cv-hero-motif');

    if (hasGsap) {
      gsap.fromTo(photo, { autoAlpha: 0, y: 24, scale: .97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.05, delay: .35, ease: 'power3.out' });
      gsap.fromTo(details, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .65, stagger: .1, delay: 1.05, ease: 'power2.out' });
      gsap.to(photo, { y: -5, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to(motifs, { y: 'random(-10, 10)', x: 'random(-8, 8)', rotation: 'random(-8, 8)', duration: 'random(5, 8)', repeat: -1, yoyo: true, stagger: .22, ease: 'sine.inOut' });
    } else {
      animate(photo, [{ opacity: 0, transform: 'translateY(24px) scale(.97)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 1050, delay: 350, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
      details.forEach((element, index) => animate(element, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 650, delay: 1050 + index * 100, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' }));
      animate(photo, [{ transform: 'translateY(-5px)' }, { transform: 'translateY(5px)' }], { duration: 3600, direction: 'alternate', iterations: Infinity, easing: 'ease-in-out' });
      motifs.forEach((element, index) => animate(element, [{ transform: 'translate(0, 8px) rotate(-8deg)', opacity: .18 }, { transform: `translate(${8 + (index % 3) * 4}px, -18px) rotate(12deg)`, opacity: .48 }], { duration: 5200 + index * 260, direction: 'alternate', iterations: Infinity, delay: index * -240, easing: 'ease-in-out', fill: 'both' }));
    }

    if (window.matchMedia('(hover: hover)').matches) {
      hero.addEventListener('pointermove', (event) => {
        const bounds = hero.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - .5) * 5;
        const y = ((event.clientY - bounds.top) / bounds.height - .5) * 4;
        if (hasGsap) {
          gsap.to(copy, { x: x * -.35, y: y * -.35, duration: .55, overwrite: true, ease: 'power2.out' });
          gsap.to(photo, { x, y: -5 + y, duration: .55, overwrite: true, ease: 'power2.out' });
        } else {
          copy.style.transform = `translate(${x * -.35}px, ${y * -.35}px)`;
          photo.style.transform = `translate(${x}px, ${-5 + y}px)`;
        }
      });
      hero.addEventListener('pointerleave', () => {
        if (hasGsap) {
          gsap.to([copy, photo], { x: 0, duration: .7, ease: 'power3.out' });
          gsap.to(photo, { y: -5, duration: .7, ease: 'power3.out' });
        } else {
          copy.style.transform = '';
          photo.style.transform = '';
        }
      });
    }

    const targets = document.querySelectorAll('.cv-profile-focus article, .cv-timeline article, .cv-project-link');
    if (hasGsap && window.ScrollTrigger) {
      gsap.utils.toArray(targets).forEach((element, index) => gsap.fromTo(element, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .72, delay: (index % 3) * .06, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } }));
    } else if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target, [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 720, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
        observer.unobserve(entry.target);
      }), { threshold: .12 });
      targets.forEach((element) => observer.observe(element));
    }
  };

  if (document.querySelector('.cv-hero')) enhance();
  else new MutationObserver(enhance).observe(document.body, { childList: true, subtree: true });
})();
