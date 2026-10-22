(() => {
  const overlays = [...document.querySelectorAll('video.aggressive-dust')];
  if (!overlays.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let siteReady = !document.documentElement.classList.contains('is-loading');
  const visible = new Set();
  const ready = new WeakSet();
  const loading = new WeakSet();
  let sharedSource;

  function getSharedSource() {
    if (!sharedSource) {
      sharedSource = fetch(overlays[0].dataset.src)
        .then((response) => {
          if (!response.ok) throw new Error(`Dust video: ${response.status}`);
          return response.blob();
        })
        .then((blob) => URL.createObjectURL(blob))
        .catch(() => overlays[0].dataset.src);
    }
    return sharedSource;
  }

  function syncPlayback(video) {
    if (!siteReady || reducedMotion.matches || document.hidden || !visible.has(video) || !ready.has(video)) {
      video.pause();
      return;
    }
    if (video.paused) video.play().catch(() => {});
  }

  function loadWhenNeeded(video) {
    if (!siteReady || reducedMotion.matches || document.hidden || video.hasAttribute('src') || loading.has(video)) return;
    loading.add(video);
    getSharedSource().then((source) => {
      loading.delete(video);
      if (reducedMotion.matches || document.hidden || !visible.has(video)) return;
      video.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          // Each section retains its own randomly offset film footage.
          video.currentTime = Math.random() * video.duration;
        } else {
          ready.add(video);
          syncPlayback(video);
        }
      }, { once: true });
      video.addEventListener('seeked', () => {
        ready.add(video);
        syncPlayback(video);
      }, { once: true });
      video.preload = 'metadata';
      video.src = source;
      video.load();
    });
  }

  function syncAll() {
    overlays.forEach((video) => {
      if (visible.has(video)) loadWhenNeeded(video);
      syncPlayback(video);
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
        if (isIntersecting) loadWhenNeeded(target);
        syncPlayback(target);
      }
    });
    overlays.forEach((video) => observer.observe(video));
  } else {
    overlays.forEach((video) => visible.add(video));
    syncAll();
  }

  document.addEventListener('visibilitychange', syncAll);
  if (!siteReady) window.addEventListener('wto:ready', () => {
    siteReady = true;
    syncAll();
  }, { once: true });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncAll);
  else reducedMotion.addListener(syncAll);
})();
