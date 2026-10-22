(() => {
  const root = document.documentElement;
  const loader = document.querySelector('#site-preloader');
  if (!loader) return;
  if (!root.classList.contains('is-loading')) {
    loader.remove();
    return;
  }

  const progress = document.querySelector('#site-preloader-progress');
  const fill = document.querySelector('#site-preloader-fill');
  const content = [...document.body.children].filter((element) => element !== loader && element.tagName !== 'SCRIPT');
  const previousInert = content.map((element) => element.inert);
  content.forEach((element) => { element.inert = true; });

  let completed = 0;
  let finishing = false;
  let cleaned = false;
  const timeout = window.setTimeout(() => reveal(true), 5000);

  function setProgress(value) {
    progress.setAttribute('aria-valuenow', String(value));
    fill.style.transform = `scaleX(${value / 100})`;
  }

  function markReady() {
    if (finishing) return;
    completed++;
    setProgress(Math.round(completed * 100 / 3));
    if (completed === 3) reveal(false);
  }

  function decode(image) {
    if (!image) return Promise.resolve();
    if (image.decode) return image.decode();
    if (image.complete) return Promise.resolve();
    return new Promise((resolve) => {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', resolve, { once: true });
    });
  }

  function afterPaint() {
    return new Promise((resolve) => {
      let settled = false;
      let firstFrame = 0;
      let secondFrame = 0;
      const fallback = window.setTimeout(done, 150);
      function done() {
        if (settled) return;
        settled = true;
        window.clearTimeout(fallback);
        window.cancelAnimationFrame(firstFrame);
        window.cancelAnimationFrame(secondFrame);
        resolve();
      }
      firstFrame = window.requestAnimationFrame(() => {
        if (!settled) secondFrame = window.requestAnimationFrame(done);
      });
    });
  }

  function waitForFade() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
    return new Promise((resolve) => {
      const fallback = window.setTimeout(done, 350);
      function onEnd(event) {
        if (event.target === loader && event.propertyName === 'opacity') done();
      }
      function done() {
        window.clearTimeout(fallback);
        loader.removeEventListener('transitionend', onEnd);
        resolve();
      }
      loader.addEventListener('transitionend', onEnd);
    });
  }

  function cleanUp() {
    if (cleaned) return;
    cleaned = true;
    window.clearTimeout(timeout);
    window.clearTimeout(window.__wtoPreloaderEmergency);
    delete window.__wtoPreloaderEmergency;
    document.removeEventListener('keydown', window.__wtoPreloaderKeyGuard, true);
    delete window.__wtoPreloaderKeyGuard;
    window.removeEventListener('pageshow', onPageShow);
    root.classList.remove('is-loading');
    content.forEach((element, index) => { element.inert = previousInert[index]; });
    loader.remove();
    window.dispatchEvent(new Event('wto:ready'));
    try { sessionStorage.setItem('wto-home-ready', '1'); } catch { /* Storage may be unavailable. */ }
  }

  async function reveal(timedOut) {
    if (finishing || cleaned) return;
    finishing = true;
    window.clearTimeout(timeout);
    if (timedOut) progress.setAttribute('aria-valuetext', 'Opening site');
    setProgress(100);
    await afterPaint();
    if (cleaned) return;
    loader.classList.add('is-fading');
    await waitForFade();
    cleanUp();
  }

  function onPageShow(event) {
    if (event.persisted) cleanUp();
  }
  window.addEventListener('pageshow', onPageShow);

  const logos = [
    loader.querySelector('img'),
    document.querySelector('.header-wordmark img'),
    document.querySelector('.hero-logo img')
  ];
  Promise.allSettled(logos.map(decode)).then(markReady);

  // The display face appears throughout the first content section. Loading it
  // under the existing screen prevents a visible fallback-font swap.
  if (document.fonts?.load) document.fonts.load('900 16px "Pitch Black"').then(markReady, markReady);
  else markReady();

  // The paper is already requested by CSS. Decoding the same URL reuses its browser cache.
  const paper = new Image();
  paper.src = 'assets/paper-354l-1900-q90.webp';
  decode(paper).then(markReady, markReady);
})();
