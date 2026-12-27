// Album release years determine gallery order; IDs and posters stay with each project.
const projects = [
  { id: 'november-has-come', youtubeId: 'h-7La83b-7s', thumbnail: 'assets/videos/november-has-come.jpg', title: 'Gorillaz - November Has Come (Lyric Video)', album: 'Demon Days', albumRelease: { year: 2005 }, albumArt: 'assets/album-demon-days-128.webp', kind: 'embedded' },
  { id: 'tranz', youtubeId: 'TNxGPqfmYsI', thumbnail: 'assets/videos/tranz.jpg', title: 'Gorillaz - Tranz (Lyric Video)', album: 'The Now Now', albumRelease: { year: 2018 }, albumArt: 'assets/album-the-now-now-128.webp', kind: 'embedded' },
  { id: 'pirate-jet', youtubeId: '8OZEMWeqWe0', thumbnail: 'assets/videos/pirate-jet.jpg', title: 'Gorillaz - Pirate Jet (Lyric Video)', album: 'Plastic Beach', albumRelease: { year: 2010 }, albumArt: 'assets/album-plastic-beach-128.webp', kind: 'embedded' },
  { id: 'ghost-train', youtubeId: 'lWi6R89nRHo', thumbnail: 'assets/videos/ghost-train.jpg', title: 'Gorillaz - Ghost Train (Lyric Video)', album: 'G-Sides', albumRelease: { year: 2001 }, albumArt: 'assets/album-g-sides-128.webp', kind: 'embedded' },
  { id: 'shes-my-collar', youtubeId: '3ifzNi01DyM', thumbnail: 'assets/videos/shes-my-collar.jpg', title: "Gorillaz - She's My Collar (feat. Kali Uchis) (Lyric Video)", album: 'Humanz', albumRelease: { year: 2017 }, albumArt: 'assets/album-humanz-128.webp', kind: 'embedded' },
  { id: 'chalk-tablet-towers', youtubeId: 'aa5CDXZOUSw', thumbnail: 'https://i.ytimg.com/vi/aa5CDXZOUSw/maxresdefault.jpg', highResolutionThumbnail: true, title: 'Gorillaz - Chalk Tablet Towers (Lyric Video)', album: 'Song Machine, Season One: Strange Timez', albumLabel: 'Song Machine', albumRelease: { year: 2020 }, albumArt: 'https://vulpecamusic.com/assets/img/albums/bd/bd8866c2-3d48-4c4e-97d8-442ec2792b40.webp', kind: 'embedded' },
  { id: 'oil', youtubeId: 'Ekw1sV5Leno', thumbnail: 'https://i.ytimg.com/vi/Ekw1sV5Leno/maxresdefault.jpg', highResolutionThumbnail: true, title: 'Gorillaz - Oil (feat. Stevie Nicks) (Lyric Video)', album: 'Cracker Island', albumRelease: { year: 2023 }, albumArt: 'https://prod-v2-assets.wmg.jp/uploads/Cracker_Island_640_728e131e0e.jpg', kind: 'embedded' },
  { id: 'unannounced-3', title: 'Coming Soon', meta: 'UNANNOUNCED', album: 'Unannounced', albumArt: null, kind: 'upcoming' }
];
const videos = projects.map((project, originalIndex) => ({ ...project, originalIndex }))
  .sort((a, b) => (a.albumRelease?.year ?? Infinity) - (b.albumRelease?.year ?? Infinity) || a.originalIndex - b.originalIndex);

// The homepage feature is independent of the House of Kong track list.
const featuredUrl = new URL(document.querySelector('.featured-video-link').href);
const featuredUpload = {
  youtubeId: featuredUrl.searchParams.get('v'),
  url: featuredUrl.href,
  title: document.querySelector('.recent-upload-title').textContent.trim()
};

// Titles, IDs, and covers verified against the official channel and playlist pages.
const collections = [
  { id: 'house-of-kong', order: 1, title: 'Gorillaz: HOUSE OF KONG - Lyric Video Collection', playlistId: 'PLkJKqWovH5bCVoZNs-kA8Hj5VvlI4-6l8', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bCVoZNs-kA8Hj5VvlI4-6l8', thumbnail: 'assets/playlists/house-of-kong-playlist.jpg' },
  { id: 'the-mountain', order: 2, title: 'Gorillaz: The Mountain (Video Collection)', playlistId: 'PLkJKqWovH5bAZ2k46A8_Gzp5eY69Vu7XY', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bAZ2k46A8_Gzp5eY69Vu7XY', thumbnail: 'assets/playlists/the-mountain-playlist.jpg' },
  { id: 'studio-recreations', order: 3, title: 'Gorillaz: Studio Recreations (Video Collection)', playlistId: 'PLkJKqWovH5bC-Psxy2I91y_IjlTBD7oQ0', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bC-Psxy2I91y_IjlTBD7oQ0', thumbnail: 'assets/playlists/studio-recreations-playlist.jpg' },
  { id: 'the-now-now', order: 4, title: 'Gorillaz: The Now Now (Video Collection)', playlistId: 'PLkJKqWovH5bDrMa9WGZc10Ci6I2kE0CsD', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bDrMa9WGZc10Ci6I2kE0CsD', thumbnail: 'assets/playlists/the-now-now-playlist.jpg' },
  { id: 'music-videos', order: 5, title: 'Gorillaz: Music Videos (Video Collection)', playlistId: 'PLkJKqWovH5bDNQekLAmKD0L1TCzqonns1', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bDNQekLAmKD0L1TCzqonns1', thumbnail: 'assets/playlists/music-videos-playlist.jpg' },
  { id: 'cracker-island', order: 6, title: 'Gorillaz: Cracker Island (Video Collection)', playlistId: 'PLkJKqWovH5bAQvT-q89lK9A2vFb4unQ9r', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bAQvT-q89lK9A2vFb4unQ9r', thumbnail: 'assets/playlists/cracker-island-playlist.jpg' },
  { id: 'song-machine', order: 7, title: 'Gorillaz: Song Machine (Video Collection)', playlistId: 'PLkJKqWovH5bAtY3DPfeL-zoxJOWU82DkG', url: 'https://www.youtube.com/playlist?list=PLkJKqWovH5bAtY3DPfeL-zoxJOWU82DkG', thumbnail: 'assets/playlists/song-machine-playlist.jpg' }
];

function youtubeThumbnail(id, quality = 'hqdefault') {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

const highResolutionThumbnailQualities = ['maxresdefault', 'sddefault', 'hqdefault', 'mqdefault'];

function setYouTubeThumbnail(image, id, onUnavailable, onReady, qualities = ['hqdefault', 'mqdefault'], setInitialSource = (src) => { image.src = src; }) {
  let qualityIndex = 0;
  let settled = false;
  function fallback() {
    if (settled) return;
    if (++qualityIndex < qualities.length) image.src = youtubeThumbnail(id, qualities[qualityIndex]);
    else {
      settled = true;
      cleanup();
      onUnavailable?.();
      onReady?.();
    }
  }
  function loaded() {
    if (settled) return;
    // YouTube can return a 120px placeholder with HTTP 200 for a missing image.
    if (image.naturalWidth <= 120) fallback();
    else {
      settled = true;
      cleanup();
      onReady?.();
    }
  }
  function cleanup() {
    image.removeEventListener('error', fallback);
    image.removeEventListener('load', loaded);
  }
  image.addEventListener('error', fallback);
  image.addEventListener('load', loaded);
  setInitialSource(youtubeThumbnail(id, qualities[0]));
  return cleanup;
}

// Native lazy loading alone can request galleries several screens below the fold.
const deferredImageObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.src = target.dataset.src;
      delete target.dataset.src;
      observer.unobserve(target);
    });
  }, { rootMargin: '1200px 0px' })
  : null;

function setGalleryImageSource(image, source) {
  image.loading = 'lazy';
  image.decoding = 'async';
  image.fetchPriority = 'low';
  if (deferredImageObserver) {
    image.dataset.src = source;
    deferredImageObserver.observe(image);
  } else image.src = source;
}

function createUiIcon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  svg.classList.add('ui-icon');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  use.setAttribute('href', `#icon-${name}`);
  svg.append(use);
  return svg;
}

const playlist = document.querySelector('#video-playlist');
const videoEmbed = document.querySelector('#video-embed');
const videoPoster = document.querySelector('#video-poster');
const videoPlay = document.querySelector('#video-play');
const videoPlayText = document.querySelector('#video-play-text');
const videoStatus = document.querySelector('#video-status');
const activeNumber = document.querySelector('#active-number');
const activeTitle = document.querySelector('#active-title');
const videoYouTubeLink = document.querySelector('#video-youtube-link');

function renderPlaylist() {
  playlist.replaceChildren(...videos.map((video, index) => {
    const card = document.createElement(video.kind === 'upcoming' ? 'article' : 'button');
    card.className = video.kind === 'upcoming' ? 'playlist-card playlist-card--upcoming' : 'playlist-card';
    card.dataset.index = String(index);
    card.dataset.videoId = video.id;
    if (video.kind !== 'upcoming') {
      card.type = 'button';
      card.setAttribute('aria-label', `Select ${video.title}`);
    }
    if (video.kind !== 'upcoming') card.setAttribute('aria-current', 'false');

    const thumb = document.createElement('span');
    thumb.className = 'playlist-thumb';
    if (video.kind !== 'upcoming') {
      const image = document.createElement('img');
      image.className = 'playlist-image';
      image.alt = `${video.title} video thumbnail`;
      image.width = 1280;
      image.height = 720;
      if (video.highResolutionThumbnail) {
        setYouTubeThumbnail(image, video.youtubeId, undefined, undefined, highResolutionThumbnailQualities, (src) => setGalleryImageSource(image, src));
      } else setGalleryImageSource(image, video.thumbnail);
      thumb.append(image);
    } else {
      thumb.className += ' playlist-thumb--upcoming';
      const comingSoon = document.createElement('span');
      comingSoon.className = 'coming-soon-mark';
      comingSoon.textContent = 'COMING SOON';
      thumb.append(comingSoon);
    }

    const badge = document.createElement('span');
    badge.className = 'album-badge';
    if (video.albumArt) {
      const art = document.createElement('img');
      art.className = 'album-badge-art';
      art.src = video.albumArt;
      art.alt = '';
      art.loading = 'lazy';
      art.width = 38;
      art.height = 38;
      badge.append(art);
    } else {
      const art = document.createElement('span');
      art.className = 'album-badge-art album-badge-art--empty';
      art.textContent = '—';
      art.setAttribute('aria-hidden', 'true');
      badge.append(art);
    }
    const badgeCopy = document.createElement('span');
    badgeCopy.className = 'album-badge-copy';
    const badgeLabel = document.createElement('span');
    badgeLabel.className = 'album-badge-label';
    badgeLabel.textContent = video.albumArt ? 'FROM THE ALBUM' : 'ALBUM';
    const badgeName = document.createElement('span');
    badgeName.className = 'album-badge-name';
    badgeName.textContent = video.albumLabel || video.album;
    if (video.albumLabel) badgeName.title = video.album;
    badgeCopy.append(badgeLabel, badgeName);
    badge.append(badgeCopy);
    thumb.append(badge);
    if (video.kind !== 'upcoming') {
      const action = document.createElement('span');
      action.className = 'playlist-action';
      action.append('VIEW VIDEO ', createUiIcon('arrow-up-right'));
      action.setAttribute('aria-hidden', 'true');
      thumb.append(action);
    }

    const details = document.createElement('span');
    details.className = 'playlist-details';
    const number = document.createElement('span');
    number.className = 'playlist-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const name = document.createElement('span');
    name.className = 'playlist-name';
    name.textContent = video.title;
    details.append(number, name);
    card.append(thumb, details);
    return card;
  }));
}

let activeVideoIndex = -1;
let cancelPosterThumbnail = null;
let youtubePlayer = null;
let playerReady = false;
let playerState = 'idle';
let playRequested = false;
let playerRequest = 0;
let playerTimeout = 0;
let youtubeApiPromise = null;

function setPlayerState(state, message = '') {
  playerState = state;
  videoEmbed.hidden = ['idle', 'error'].includes(state) || !videoEmbed.firstElementChild;
  videoPoster.hidden = ['ready', 'playing', 'paused'].includes(state);
  videoPlay.hidden = !['idle', 'error'].includes(state);
  videoPlayText.textContent = state === 'error' ? 'TRY AGAIN' : 'PLAY VIDEO';
  videoStatus.hidden = !['initializing', 'error'].includes(state);
  videoStatus.textContent = state === 'initializing' ? 'Loading video' : message;
  document.querySelector('#video-theater').dataset.playerState = state;
  if (state !== 'initializing') window.clearTimeout(playerTimeout);
}

function showPlayerFallback(reason = 'Playback could not start here. Try again or watch on YouTube below.') {
  playRequested = false;
  if (playerReady) youtubePlayer.stopVideo();
  setPlayerState('error', reason);
}

function armPlayerTimeout(request) {
  window.clearTimeout(playerTimeout);
  playerTimeout = window.setTimeout(() => {
    if (request === playerRequest && playerState === 'initializing') {
      console.warn('YouTube player did not become ready for', videos[activeVideoIndex]?.youtubeId);
      showPlayerFallback();
    }
  }, 20000);
}

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;
  youtubeApiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let settled = false;
    const timeout = window.setTimeout(() => fail(), 10000);
    function fail() {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      script.remove();
      window.onYouTubeIframeAPIReady = null;
      youtubeApiPromise = null;
      reject(new Error('YouTube player API unavailable'));
    }
    window.onYouTubeIframeAPIReady = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      resolve(window.YT);
    };
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  });
  return youtubeApiPromise;
}

function playerEventMatchesSelection(event) {
  const reportedId = event.target.getVideoData?.()?.video_id;
  return !reportedId || reportedId === videos[activeVideoIndex]?.youtubeId;
}

function updatePlayerVideo(play) {
  if (!youtubePlayer || !playerReady) return;
  try {
    const video = videos[activeVideoIndex];
    const iframe = youtubePlayer.getIframe();
    iframe.title = video.title;
    iframe.dataset.videoId = video.youtubeId;
    if (play) youtubePlayer.loadVideoById(video.youtubeId);
    else youtubePlayer.cueVideoById(video.youtubeId);
  } catch (error) {
    console.warn('YouTube player command failed:', error);
    showPlayerFallback();
  }
}

function startSelectedVideo() {
  const video = videos[activeVideoIndex];
  if (!video?.youtubeId || playerState === 'initializing') return;
  stopFeaturedVideo();
  playRequested = true;
  const request = ++playerRequest;
  setPlayerState('initializing');
  armPlayerTimeout(request);

  if (playerReady) {
    updatePlayerVideo(true);
    return;
  }

  loadYouTubeApi().then((YT) => {
    if (request !== playerRequest) return;
    if (youtubePlayer) return; // Its onReady callback uses the newest selection.
    const iframe = document.createElement('iframe');
    const params = new URLSearchParams({ enablejsapi: '1', playsinline: '1', controls: '1', rel: '0' });
    if (location.protocol === 'https:' || location.protocol === 'http:') params.set('origin', location.origin);
    iframe.id = 'video-player';
    iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?${params}`;
    iframe.title = video.title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    videoEmbed.replaceChildren(iframe);
    videoEmbed.hidden = false; // Give YouTube a real 16:9 viewport while the poster covers loading.
    youtubePlayer = new YT.Player(iframe, {
      events: {
        onReady() {
          playerReady = true;
          updatePlayerVideo(playRequested);
        },
        onStateChange(event) {
          if (!playRequested || !playerEventMatchesSelection(event)) return;
          if (event.data === 1) setPlayerState('playing');
          else if (event.data === 2) setPlayerState('paused');
          else if ([3, 5].includes(event.data)) setPlayerState('ready');
        },
        onError(event) {
          if (!playRequested || !playerEventMatchesSelection(event)) return;
          console.warn('YouTube player error', event.data, videos[activeVideoIndex]?.youtubeId);
          const restricted = [100, 101, 150].includes(event.data);
          showPlayerFallback(restricted ? 'This video cannot play here. Watch on YouTube below.' : undefined);
        },
        onAutoplayBlocked() {
          if (playRequested) setPlayerState('ready'); // Expose YouTube's own Play control.
        }
      }
    });
  }).catch(() => {
    if (request === playerRequest) showPlayerFallback();
  });
}

function setActiveVideo(index) {
  const video = videos[index];
  if (!video?.youtubeId || video.kind === 'upcoming') return;
  if (index !== activeVideoIndex) {
    ++playerRequest;
    window.clearTimeout(playerTimeout);
    playRequested = false;
    if (playerReady) youtubePlayer.stopVideo();
    activeVideoIndex = index;
    cancelPosterThumbnail?.();
    cancelPosterThumbnail = null;
    if (video.highResolutionThumbnail) {
      cancelPosterThumbnail = setYouTubeThumbnail(videoPoster, video.youtubeId, undefined, undefined, highResolutionThumbnailQualities);
    } else videoPoster.src = video.thumbnail;
    videoPlay.setAttribute('aria-label', `Play ${video.title}`);
    activeNumber.textContent = String(index + 1).padStart(2, '0');
    activeTitle.textContent = video.title;
    videoYouTubeLink.href = `https://www.youtube.com/watch?v=${video.youtubeId}`;
    setPlayerState('idle');
    if (playerReady) updatePlayerVideo(false);
    playlist.querySelectorAll('[aria-current]').forEach((card) => {
      card.setAttribute('aria-current', Number(card.dataset.index) === index ? 'true' : 'false');
    });
  }
}

renderPlaylist();
setActiveVideo(0);
videoPlay.addEventListener('click', startSelectedVideo);

function renderCollections() {
  const grid = document.querySelector('#collections-grid');
  if (!grid) return;
  grid.replaceChildren(...collections.slice().sort((a, b) => a.order - b.order).map((collection) => {
    const card = document.createElement('a');
    card.className = 'collection-card';
    card.href = collection.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.setAttribute('aria-label', `${collection.title}, opens playlist in a new tab`);

    const thumb = document.createElement('span');
    thumb.className = 'collection-thumb';
    const image = document.createElement('img');
    image.alt = '';
    image.width = 1280;
    image.height = 720;
    setGalleryImageSource(image, collection.thumbnail);
    thumb.append(image);
    const action = document.createElement('span');
    action.className = 'playlist-action';
    action.append('VIEW PLAYLIST ', createUiIcon('arrow-up-right'));
    action.setAttribute('aria-hidden', 'true');
    thumb.append(action);

    const details = document.createElement('span');
    details.className = 'playlist-details';
    const number = document.createElement('span');
    number.className = 'playlist-number';
    number.textContent = String(collection.order).padStart(2, '0');
    const title = document.createElement('span');
    title.className = 'playlist-name';
    title.textContent = collection.title;
    details.append(number, title);
    card.append(thumb, details);
    return card;
  }));
}

renderCollections();
const mobileVideoLayout = window.matchMedia('(max-width: 699px)');
const videoTheater = document.querySelector('#video-theater');
const siteHeader = document.querySelector('.site-header');

playlist.addEventListener('click', (event) => {
  const card = event.target.closest('button.playlist-card');
  if (!card || !playlist.contains(card)) return;
  setActiveVideo(Number(card.dataset.index));
  if (!mobileVideoLayout.matches) return;
  window.requestAnimationFrame(() => {
    if (!mobileVideoLayout.matches) return;
    const headerBottom = siteHeader.getBoundingClientRect().bottom;
    let playerTop = 0;
    for (let node = videoTheater; node; node = node.offsetParent) playerTop += node.offsetTop;
    const top = Math.max(0, playerTop - headerBottom - 8);
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-menu');
const menuLinks = [...menu.querySelectorAll('a')];
let menuOpen = false;
let menuCloseTimer = 0;
let lockedScrollY = 0;
let savedBodyStyles = null;

function setMenuOpen(open, restoreFocus = false) {
  if (open === menuOpen) return;
  menuOpen = open;
  window.clearTimeout(menuCloseTimer);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) {
    lockedScrollY = window.scrollY;
    savedBodyStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width
    };
    Object.assign(document.body.style, {
      position: 'fixed', top: `-${lockedScrollY}px`, left: '0', right: '0', width: '100%'
    });
    menu.inert = false;
    menu.removeAttribute('aria-hidden');
    menuLinks.forEach((link) => link.removeAttribute('tabindex'));
    menu.hidden = false;
    menu.classList.remove('is-closing');
    menu.getBoundingClientRect(); // Start the CSS transition from the hidden state now.
    menu.classList.add('is-open');
    menuLinks[0].focus({ preventScroll: true });
  } else {
    menu.classList.remove('is-open');
    menu.classList.add('is-closing');
    menu.setAttribute('aria-hidden', 'true');
    menuLinks.forEach((link) => { link.tabIndex = -1; });
    Object.assign(document.body.style, savedBodyStyles);
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, lockedScrollY);
    document.documentElement.style.scrollBehavior = previousScrollBehavior;
    if (restoreFocus) menuToggle.focus({ preventScroll: true });
    menuCloseTimer = window.setTimeout(() => {
      menu.hidden = true;
      menu.classList.remove('is-closing');
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220);
  }
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(!menuOpen, false);
});

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  const samePageAnchor = link.hash && link.origin === location.origin && link.pathname === location.pathname;
  setMenuOpen(false, !samePageAnchor);
  if (samePageAnchor) {
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    window.setTimeout(() => {
      const heading = target?.querySelector('h2');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }, 0);
  }
});

document.addEventListener('keydown', (event) => {
  if (!menuOpen) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    setMenuOpen(false, true);
  } else if (event.key === 'Tab') {
    const first = menuToggle;
    const last = menuLinks[menuLinks.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === menuLinks[0])) {
      event.preventDefault();
      (document.activeElement === first ? last : first).focus();
    } else if (!event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      menuLinks[0].focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!menu.contains(document.activeElement) && document.activeElement !== first) {
      event.preventDefault();
      menuLinks[0].focus();
    }
  }
});

document.addEventListener('focusin', (event) => {
  if (menuOpen && event.target !== menuToggle && !menu.contains(event.target)) {
    menuLinks[0].focus({ preventScroll: true });
  }
});

document.addEventListener('pointerdown', (event) => {
  if (menuOpen && !menu.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false, menu.contains(document.activeElement));
  }
});

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function onMotionPreferenceChange(callback) {
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', callback);
  else motionPreference.addListener(callback);
}

function initGrainAnimation() {
  const frames = [
    [0.12, 0, 0, 0.30, 0, 0, 0.08, 0, 0, 820],
    [0.16, 2, -1, 0.35, 2, -1, 0.11, -1, 1, 540],
    [0.11, -1, 1, 0.28, -1, 1, 0.07, 1, -1, 1050],
    [0.20, 3, 0, 0.40, 1, -2, 0.13, -2, 1, 360],
    [0.13, 0, -2, 0.31, 0, 2, 0.09, 2, 0, 900],
    [0.18, -2, 1, 0.37, -2, 0, 0.12, 0, -2, 500]
  ];
  const surfaces = [...document.querySelectorAll('.grain-surface')];
  const visible = new Set();
  surfaces.forEach((surface) => {
    surface.style.setProperty('--grain-section-x', `${Math.round(Math.random() * 240)}px`);
    surface.style.setProperty('--grain-section-y', `${Math.round(Math.random() * 180)}px`);
  });
  let frame = 0;
  let timer = 0;

  function stop() {
    window.clearTimeout(timer);
    timer = 0;
  }

  function step() {
    timer = 0;
    if (motionPreference.matches || document.hidden || !visible.size) return;
    const [opacity, x, y, wtoOpacity, wtoX, wtoY, visualsOpacity, visualsX, visualsY, hold] = frames[frame];
    visible.forEach((surface) => {
      const style = surface.style;
      style.setProperty('--grain-opacity', String(opacity));
      style.setProperty('--grain-x', `${x}px`);
      style.setProperty('--grain-y', `${y}px`);
      if (surface.classList.contains('hero')) {
        style.setProperty('--wto-grain-opacity', String(wtoOpacity));
        style.setProperty('--wto-grain-x', `${wtoX}px`);
        style.setProperty('--wto-grain-y', `${wtoY}px`);
        style.setProperty('--visuals-grain-opacity', String(visualsOpacity));
        style.setProperty('--visuals-grain-x', `${visualsX}px`);
        style.setProperty('--visuals-grain-y', `${visualsY}px`);
      }
    });
    frame = (frame + 1) % frames.length;
    timer = window.setTimeout(step, hold);
  }

  function sync() {
    if (motionPreference.matches || document.hidden || !visible.size) stop();
    else if (!timer) step();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visible.add(target);
        else visible.delete(target);
      });
      sync();
    });
    surfaces.forEach((surface) => observer.observe(surface));
  } else {
    surfaces.forEach((surface) => visible.add(surface));
  }
  onMotionPreferenceChange(sync);
  document.addEventListener('visibilitychange', sync);
  sync();
}

function initScrollReveals() {
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;
  const items = [...document.querySelectorAll('[data-reveal]')];
  if (!items.length) return;
  items.forEach((item, index) => item.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px 60px 0px' });
  items.forEach((item) => observer.observe(item));
  document.documentElement.classList.add('motion-ready');
  onMotionPreferenceChange(() => {
    if (!motionPreference.matches) return;
    observer.disconnect();
    document.documentElement.classList.remove('motion-ready');
  });
}

function stopFeaturedVideo() {
  const embed = document.querySelector('#featured-embed');
  if (!embed || !embed.firstElementChild) return;
  embed.replaceChildren();
  embed.hidden = true;
  document.querySelector('#featured-poster').hidden = false;
  document.querySelector('#featured-play').hidden = false;
}

function initFeaturedVideo() {
  const poster = document.querySelector('#featured-poster');
  const embed = document.querySelector('#featured-embed');
  const play = document.querySelector('#featured-play');
  if (!poster || !embed || !play) return;
  setYouTubeThumbnail(poster, featuredUpload.youtubeId, () => poster.removeAttribute('src'), undefined, highResolutionThumbnailQualities, (src) => setGalleryImageSource(poster, src));
  play.hidden = false;
  play.addEventListener('click', () => {
    ++playerRequest;
    playRequested = false;
    if (playerReady) youtubePlayer.stopVideo();
    setPlayerState('idle');
    const iframe = document.createElement('iframe');
    const params = new URLSearchParams({ autoplay: '1', playsinline: '1', controls: '1', rel: '0' });
    iframe.src = `https://www.youtube.com/embed/${featuredUpload.youtubeId}?${params}`;
    iframe.title = featuredUpload.title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    embed.replaceChildren(iframe);
    embed.hidden = false;
    poster.hidden = true;
    play.hidden = true;
    iframe.focus();
  });
}

function initFeaturedUploadDock() {
  const dock = document.querySelector('.recent-upload-dock');
  if (!dock) return;
  const thumbnail = dock.querySelector('.recent-upload-image');
  const link = dock.querySelector('.recent-upload-link');
  link.href = featuredUpload.url;
  link.setAttribute('aria-label', `Watch the featured upload: ${featuredUpload.title}, opens in a new tab`);
  const loadThumbnail = () => {
    const fallback = window.setTimeout(() => dock.classList.add('is-ready'), 4000);
    setYouTubeThumbnail(
      thumbnail,
      featuredUpload.youtubeId,
      () => thumbnail.removeAttribute('src'),
      () => {
        window.clearTimeout(fallback);
        dock.classList.add('is-ready');
      },
      highResolutionThumbnailQualities
    );
  };
  if (document.documentElement.classList.contains('is-loading')) {
    window.addEventListener('wto:ready', loadThumbnail, { once: true });
  } else loadThumbnail();
  if ('IntersectionObserver' in window) {
    const hero = document.querySelector('.hero');
    const observer = new IntersectionObserver(([entry]) => {
      dock.classList.toggle('is-scrolled', !entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(hero);

    // Keep the small-screen gallery and player free of floating controls.
    const visibleGalleries = new Set();
    const galleryObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleGalleries.add(entry.target);
        else visibleGalleries.delete(entry.target);
      });
      dock.classList.toggle('is-gallery-visible', visibleGalleries.size > 0);
    }, { threshold: 0, rootMargin: '0px 0px -2px 0px' });
    const featuredSection = document.querySelector('.featured-video');
    if (featuredSection) galleryObserver.observe(featuredSection);
    galleryObserver.observe(document.querySelector('.work'));
    galleryObserver.observe(document.querySelector('.collections'));
  }
}

initGrainAnimation();
initScrollReveals();
initFeaturedVideo();
initFeaturedUploadDock();
