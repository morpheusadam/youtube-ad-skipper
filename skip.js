(() => {
  const SKIP = [
    '.ytp-skip-ad-button', '.ytp-ad-skip-button', '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button-slot button', '.ytp-ad-skip-button-container button',
    'button[id^="skip-button"]', '.ytp-skip-ad button', '[class*="skip-ad"] button',
    'button[class*="skip-ad"]', 'button[class*="ad-skip"]'
  ].join(',');
  const CLOSE = '.ytp-ad-overlay-close-button, .ytp-ad-overlay-close-container button';
  let mutedByUs = false, oldRate = 1, oldMuted = false;

  function inAd(player) {
    return !!player && (player.classList.contains('ad-showing') || player.classList.contains('ad-interrupting'));
  }

  function tick() {
    const player = document.querySelector('#movie_player, .html5-video-player');
    const video = (player && player.querySelector('video')) || document.querySelector('video');
    document.querySelectorAll(SKIP).forEach(b => { try { b.click(); } catch (e) {} });
    document.querySelectorAll(CLOSE).forEach(b => { try { b.click(); } catch (e) {} });
    if (video && inAd(player)) {
      if (!mutedByUs) { mutedByUs = true; oldMuted = video.muted; oldRate = video.playbackRate === 16 ? 1 : video.playbackRate; }
      video.muted = true;
      if (video.playbackRate !== 16) { try { video.playbackRate = 16; } catch (e) {} }
      // Jump to the end of the ad: works for unskippable ads too.
      if (isFinite(video.duration) && video.duration > 0 && video.duration <= 180 && video.currentTime < video.duration - 0.2) {
        try { video.currentTime = video.duration - 0.1; } catch (e) {}
      }
    } else if (video && mutedByUs) {
      mutedByUs = false; video.muted = oldMuted; video.playbackRate = oldRate || 1;
    }
  }

  setInterval(tick, 250);
  new MutationObserver(tick).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  document.addEventListener('loadedmetadata', tick, true);
})();
