// Sticky navigation: highlight the chapter currently being viewed.
(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const links = [...header.querySelectorAll('nav a[href^="#"]')];
  const chapters = links.map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(chapter => chapter.section);
  if (!chapters.length) return;

  function updateActiveSection() {
    const activationLine = header.getBoundingClientRect().bottom + 24;
    let current = chapters[0];

    for (const chapter of chapters) {
      if (chapter.section.getBoundingClientRect().top <= activationLine) {
        current = chapter;
      }
    }

    // The final section might be shorter than the viewport.
    const root = document.documentElement;
    if (window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      current = chapters[chapters.length - 1];
    }

    for (const { link } of chapters) {
      const active = link === current.link;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  let scheduled = false;
  function onScroll() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      updateActiveSection();
    });
  }

  function syncHeaderHeight() {
    document.documentElement.style.setProperty(
      '--header-height', `${header.offsetHeight}px`
    );
    onScroll();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
  if ('ResizeObserver' in window) new ResizeObserver(syncHeaderHeight).observe(header);
  syncHeaderHeight();
  updateActiveSection();
})();
