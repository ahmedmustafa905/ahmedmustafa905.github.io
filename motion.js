(() => {
  const toggle = document.querySelector('.motion-toggle');
  const regions = document.querySelectorAll('.motion-region');
  if (!toggle || !regions.length) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  const render = () => {
    const stopped = paused || preference.matches;
    document.body.classList.toggle('motion-paused', stopped);
    toggle.hidden = preference.matches;
    toggle.setAttribute('aria-pressed', String(stopped));
    toggle.textContent = stopped ? 'Resume graphics' : 'Pause graphics';
  };
  toggle.addEventListener('click', () => { paused = !paused; render(); });
  preference.addEventListener('change', render);
  render();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('motion-visible', entry.isIntersecting));
    }, { threshold: 0 });
    regions.forEach(region => observer.observe(region));
  } else {
    regions.forEach(region => region.classList.add('motion-visible'));
  }
})();
