(() => {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const enhance = () => {
    const hero = document.querySelector('.cv-hero');
    if (!hero || hero.dataset.motionReady === 'true') return;
    hero.dataset.motionReady = 'true';

    const copy = hero.querySelector('.cv-hero-copy');
    const photo = hero.querySelector('.cv-photo');
    const details = hero.querySelectorAll('.cv-hero h2, .cv-hero .cv-lead, .cv-hero .cv-actions, .cv-hero .cv-location');
    const motifs = hero.querySelectorAll('.cv-hero-motif');

    gsap.fromTo(photo, { autoAlpha: 0, y: 24, scale: .97 }, {
      autoAlpha: 1, y: 0, scale: 1, duration: 1.05, delay: .35, ease: 'power3.out'
    });
    gsap.fromTo(details, { autoAlpha: 0, y: 14 }, {
      autoAlpha: 1, y: 0, duration: .65, stagger: .1, delay: 1.05, ease: 'power2.out'
    });
    gsap.to(photo, { y: -5, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(motifs, {
      y: 'random(-10, 10)', x: 'random(-8, 8)', rotation: 'random(-8, 8)',
      duration: 'random(5, 8)', repeat: -1, yoyo: true, stagger: .22, ease: 'sine.inOut'
    });

    if (window.matchMedia('(hover: hover)').matches) {
      hero.addEventListener('pointermove', (event) => {
        const bounds = hero.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width - .5) * 5;
        const y = ((event.clientY - bounds.top) / bounds.height - .5) * 4;
        gsap.to(copy, { x: x * -.35, y: y * -.35, duration: .55, overwrite: true, ease: 'power2.out' });
        gsap.to(photo, { x, y: -5 + y, duration: .55, overwrite: true, ease: 'power2.out' });
      });
      hero.addEventListener('pointerleave', () => {
        gsap.to([copy, photo], { x: 0, duration: .7, ease: 'power3.out' });
        gsap.to(photo, { y: -5, duration: .7, ease: 'power3.out' });
      });
    }

    if (!window.ScrollTrigger) return;
    gsap.utils.toArray('.cv-profile-focus article, .cv-timeline article, .cv-project-link').forEach((element, index) => {
      gsap.fromTo(element, { autoAlpha: 0, y: 22 }, {
        autoAlpha: 1, y: 0, duration: .72, delay: (index % 3) * .06, ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      });
    });
  };

  if (document.querySelector('.cv-hero')) enhance();
  else new MutationObserver(enhance).observe(document.body, { childList: true, subtree: true });
})();
