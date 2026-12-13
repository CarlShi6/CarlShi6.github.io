// Register during HTML parsing. On a static host the app router otherwise
// treats a native chapter jump as a new page request and repeatedly resets focus.
export const chapterFragmentNavigation = `(() => {
  const pagePath = location.pathname + location.search;
  let previousHash = location.hash;
  window.addEventListener('popstate', event => {
    if (!event.isTrusted || location.pathname + location.search !== pagePath) return;
    const page = document.querySelector('main[data-single-case], main[data-branch]');
    const chapter = page?.dataset.singleCase ? document.getElementById(page.dataset.singleCase) : page;
    if (!chapter) return;
    const hash = location.hash;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if ((target && chapter.contains(target)) || (!hash && previousHash)) {
      event.stopImmediatePropagation();
      // Static navigation bypasses the router's manual scroll restoration.
      if (history.scrollRestoration === 'manual') requestAnimationFrame(() => {
        if (location.hash !== hash) return;
        const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'auto';
        if (target) target.scrollIntoView({ block: 'start', behavior });
        else window.scrollTo({ top: 0, behavior });
      });
    }
    previousHash = hash;
  });
})();`;
