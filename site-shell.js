(() => {
  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#primary-navigation');
  const backdrop = document.querySelector('#menu-backdrop');
  const header = document.querySelector('.site-header');
  if (!button || !menu || !backdrop || !header) return;
  const language = () => localStorage.getItem('curaval-lang') === 'en' ? 'en' : 'ar';
  const setOpen = open => {
    menu.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    button.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', language() === 'ar' ? (open ? 'إغلاق القائمة' : 'فتح القائمة') : (open ? 'Close menu' : 'Open menu'));
    backdrop.classList.toggle('open', open);
    backdrop.setAttribute('aria-hidden', String(!open));
    button.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
    window.lucide?.createIcons();
  };
  button.addEventListener('click', event => { event.stopPropagation(); setOpen(!menu.classList.contains('open')); });
  menu.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('click', event => {
    if (menu.classList.contains('open') && !menu.contains(event.target) && !button.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) setOpen(false);
  });

  const contactDropdown = menu.querySelector('.nav-contact-dropdown');
  const contactTrigger = contactDropdown?.querySelector('.nav-dropdown-trigger');
  const closeContact = () => {
    contactDropdown?.classList.remove('is-open');
    contactTrigger?.setAttribute('aria-expanded', 'false');
  };
  contactTrigger?.addEventListener('click', () => {
    if (matchMedia('(max-width: 760px)').matches) {
      const open = !contactDropdown.classList.contains('is-open');
      closeContact();
      if (open) {
        contactDropdown.classList.add('is-open');
        contactTrigger.setAttribute('aria-expanded', 'true');
      }
    } else {
      closeContact();
      document.querySelector('#contact')?.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  });
  document.addEventListener('click', event => {
    if (!contactDropdown?.contains(event.target)) closeContact();
  });
  contactDropdown?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeContact));
  contactDropdown?.addEventListener('pointerenter', () => {
    if (matchMedia('(min-width: 761px)').matches) contactTrigger?.setAttribute('aria-expanded', 'true');
  });
  contactDropdown?.addEventListener('pointerleave', () => {
    if (matchMedia('(min-width: 761px)').matches) contactTrigger?.setAttribute('aria-expanded', 'false');
  });
  const socialLabels = {
    ar: {facebook:'فيسبوك',youtube:'يوتيوب',x:'إكس',tiktok:'تيك توك',instagram:'إنستغرام',footer:'بيانات التواصل'},
    en: {facebook:'Facebook',youtube:'YouTube',x:'X',tiktok:'TikTok',instagram:'Instagram',footer:'Contact details'}
  };
  const renderSocialLabels = () => menu.querySelectorAll('[data-social-label]').forEach(item => {
    const label = socialLabels[language()][item.dataset.socialLabel];
    if (label) item.querySelector('span').textContent = label;
  });
  renderSocialLabels();
  document.querySelector('.language-switch')?.addEventListener('click', () => setTimeout(renderSocialLabels, 0));

  if (!document.querySelector('#why-join-page')) return;
  const labels = {
    ar: {home:'الرئيسية',about:'من نحن',branches:'فروعنا',contact:'تواصل معنا',joinUs:'انضم إلينا',whyJoinUs:'لماذا تنضم إلينا',services:'خدماتنا',media:'إعلامنا',professional:'النشاط المهني والاجتماعي العام للشركة',marketNews:'أخبار سوق الدواء',tagline:'من المصنع للصيدلية'},
    en: {home:'Home',about:'About Us',branches:'Our Branches',contact:'Contact Us',joinUs:'Join Us',whyJoinUs:'Why Join Us',services:'Services',media:'Our Media',professional:'Company Professional and Social Activities',marketNews:'Pharmaceutical Market News',tagline:'From Factory to Pharmacy'}
  };
  function renderShell() {
    const lang = language();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-nav]').forEach(el => {
      if (labels[lang][el.dataset.nav]) el.textContent = labels[lang][el.dataset.nav];
    });
    document.querySelector('.language-switch').textContent = lang === 'ar' ? 'EN' : 'ع';
    window.dispatchEvent(new CustomEvent('curaval-language-change', {detail: lang}));
    const current = menu.querySelector('[data-nav="whyJoinUs"]');
    const pill = menu.querySelector('.nav-pill');
    if (current && pill && current.getClientRects().length) {
      const parent = menu.getBoundingClientRect(), rect = current.getBoundingClientRect();
      pill.style.width = rect.width + 'px';
      pill.style.transform = 'translateX(' + (rect.left - parent.left) + 'px)';
      pill.classList.add('ready');
    }
    window.lucide?.createIcons();
  }
  document.body.classList.toggle('dark', localStorage.getItem('curaval-theme') === 'dark');
  document.querySelector('.theme-switch').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('curaval-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    window.lucide?.createIcons();
  });
  document.querySelector('.language-switch').addEventListener('click', () => {
    localStorage.setItem('curaval-lang', language() === 'ar' ? 'en' : 'ar');
    renderShell();
  });
  menu.querySelectorAll('.nav-dropdown-trigger').forEach(trigger => trigger.addEventListener('click', event => {
    const dropdown = trigger.closest('.nav-dropdown');
    if (!matchMedia('(max-width: 760px)').matches) {
      if (trigger.dataset.nav === 'joinUs') window.location.href = 'index.html#join-us';
      return;
    }
    event.stopPropagation();
    const open = !dropdown.classList.contains('is-open');
    menu.querySelectorAll('.nav-dropdown.is-open').forEach(item => {
      item.classList.remove('is-open');
      item.querySelector('.nav-dropdown-trigger')?.setAttribute('aria-expanded', 'false');
    });
    if (open) {
      dropdown.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  }));
  window.addEventListener('resize', renderShell, {passive:true});
  renderShell();
})();
