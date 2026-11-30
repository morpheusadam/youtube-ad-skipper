(() => {
  const SKIP = '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot button, button[id^="skip-button"]';
  let mutedByUs = false, oldRate = 1;
  function tick() {
    const player = document.querySelector('.html5-video-player');
    const video = document.querySelector('video.html5-main-video') || document.querySelector('video');
    const btn = document.querySelector(SKIP);
    if (btn && btn.offsetParent !== null) btn.click();
    const inAd = player && (player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting'));
    if (video && inAd) {
      if (!mutedByUs) { mutedByUs = true; oldRate = video.playbackRate === 16 ? 1 : video.playbackRate; video.muted = true; }
      if (video.playbackRate !== 16) video.playbackRate = 16;
      document.querySelectorAll('.ytp-ad-overlay-close-button').forEach(b => b.click());
    } else if (video && mutedByUs) {
      mutedByUs = false; video.muted = false; video.playbackRate = oldRate || 1;
    }
  }
  setInterval(tick, 300);
  new MutationObserver(tick).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
})();