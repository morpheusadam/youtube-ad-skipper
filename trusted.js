// Runs in YouTube's own JS world at document_start. YouTube's Skip handler
// ignores clicks with event.isTrusted === false, so click listeners see
// clicks on a Skip button as trusted. Other clicks pass through untouched.
(() => {
  const SKIP = '.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button-slot, .ytp-ad-skip-button-container, button[id^="skip-button"], [class*="skip-ad"], [class*="ad-skip"]';
  const { addEventListener: add, removeEventListener: remove } = EventTarget.prototype;
  const wraps = new WeakMap();
  const onSkip = (e) => { const t = e && e.target; return t instanceof Element && !!t.closest(SKIP); };
  const trusted = (e) => new Proxy(e, {
    get(t, p) {
      if (p === 'isTrusted') return true;
      const v = Reflect.get(t, p);
      return typeof v === 'function' && p !== 'constructor' ? v.bind(t) : v;
    },
  });
  function wrap(fn) {
    let w = wraps.get(fn);
    if (!w) { w = function (e) { return fn.call(this, onSkip(e) ? trusted(e) : e); }; wraps.set(fn, w); }
    return w;
  }
  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    return add.call(this, type, (type === 'click' || type === 'pointerup' || type === 'mouseup') && typeof fn === 'function' ? wrap(fn) : fn, opts);
  };
  EventTarget.prototype.removeEventListener = function (type, fn, opts) {
    remove.call(this, type, fn, opts);
    const w = typeof fn === 'function' && wraps.get(fn);
    if (w) remove.call(this, type, w, opts);
  };
})();
