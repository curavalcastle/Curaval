(() => {
  const mobile = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stats = document.querySelector('#stats');
  const section = document.querySelector('.mobile-hero-stats');
  const slot = section?.querySelector('.mobile-stats-slot');
  const description = document.querySelector('.hero-description');
  if (!stats || !section || !slot || !description) return;
  const homePosition = document.createComment('Desktop statistics position');
  stats.before(homePosition);
  const icons = ['cross', 'building-2', 'truck', 'briefcase-business', 'users', 'pill'];
  let observer;
  let started = false;

  function highlight() {
    if (!mobile.matches || description.querySelector('.hero-standard')) return;
    const match = description.textContent.match(/\b(GSPD|GSDP)\b/);
    if (!match) return;
    const text = description.textContent;
    const mark = document.createElement('span');
    mark.className = 'hero-standard';
    mark.textContent = 'GSDP';
    description.replaceChildren(document.createTextNode(text.slice(0, match.index)), mark,
      document.createTextNode(text.slice(match.index + match[0].length)));
  }

  function prepare() {
    stats.querySelectorAll('.stat').forEach((item, index) => {
      const number = item.querySelector('strong[data-value]');
      if (!number) return;
      number.classList.toggle('counter', !mobile.matches);
      if (mobile.matches && !item.querySelector('svg, i')) {
        const icon = document.createElement('i');
        icon.dataset.lucide = icons[index] || 'activity';
        icon.setAttribute('aria-hidden', 'true');
        item.prepend(icon);
      }
    });
    if (mobile.matches) window.lucide?.createIcons();
  }

  function count() {
    if (started || !mobile.matches) return;
    started = true;
    if (reduced.matches) return;
    stats.querySelectorAll('strong[data-value]').forEach(number => {
      const target = Number(number.dataset.value);
      if (!Number.isFinite(target)) return;
      const start = performance.now();
      number.classList.add('is-counting');
      function tick(now) {
        const progress = Math.min((now - start) / 1500, 1);
        const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
        number.textContent = (number.dataset.prefix || '') + value.toLocaleString('en-US') + (number.dataset.suffix || '');
        if (progress < 1 && mobile.matches) requestAnimationFrame(tick);
        else {
          number.textContent = number.dataset.raw;
          number.classList.remove('is-counting');
        }
      }
      requestAnimationFrame(tick);
    });
  }

  function sync() {
    observer?.disconnect();
    if (mobile.matches) {
      section.hidden = false;
      slot.append(stats);
      highlight();
      prepare();
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(entries => {
          if (entries.some(entry => entry.isIntersecting)) { count(); observer.disconnect(); }
        }, { threshold: .1 });
        if (!started) observer.observe(section);
      } else count();
    } else {
      homePosition.after(stats);
      section.hidden = true;
      prepare();
      if (description.querySelector('.hero-standard'))
        description.textContent = description.textContent.replace('GSDP', 'GSPD');
    }
  }

  new MutationObserver(() => {
    started = false;
    prepare();
    if (mobile.matches && observer) observer.observe(section);
  }).observe(stats, { childList: true });
  new MutationObserver(highlight).observe(description, { childList: true });
  mobile.addEventListener('change', sync);
  sync();
})();