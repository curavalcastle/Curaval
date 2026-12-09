/* Temporary site launch screen. Remove this script include and the robots noindex tag at launch. */
const CURAVAL_PREVIEW_CODE = 'cc2026'; // Change or remove the private preview code here.
const CURAVAL_PREVIEW_STORAGE_KEY = 'curaval-site-preview-enabled';
const curavalUrl = new URL(window.location.href);
const curavalIsLocal = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);
const curavalHasPreviewCode = curavalUrl.searchParams.get('preview') === CURAVAL_PREVIEW_CODE;
let curavalWasUnlocked = false;

try {
  curavalWasUnlocked = window.localStorage.getItem(CURAVAL_PREVIEW_STORAGE_KEY) === 'true';
  if (curavalHasPreviewCode) {
    window.localStorage.setItem(CURAVAL_PREVIEW_STORAGE_KEY, 'true');
    curavalWasUnlocked = true;
  }
} catch {
  // Local preview still works even if storage is disabled.
}

if (curavalHasPreviewCode) {
  curavalUrl.searchParams.delete('preview');
  window.history.replaceState(window.history.state, '', `${curavalUrl.pathname}${curavalUrl.search}${curavalUrl.hash}`);
}

if (!curavalIsLocal && !curavalWasUnlocked) {
  const root = document.documentElement;
  root.classList.add('curaval-coming-soon-active');

  const style = document.createElement('style');
  style.textContent = `
    html.curaval-coming-soon-active,
    html.curaval-coming-soon-active body { width:100%; height:100%; min-height:100%; overflow:hidden!important; background:#0A3844!important; }
    html.curaval-coming-soon-active body>*:not(#curaval-coming-soon) { visibility:hidden!important; pointer-events:none!important; }
    #curaval-coming-soon { position:fixed!important; z-index:999999!important; inset:0!important; display:grid!important; place-items:center!important; box-sizing:border-box!important; width:100vw!important; height:100vh!important; height:100dvh!important; padding:28px!important; overflow:auto!important; visibility:visible!important; opacity:1!important; pointer-events:auto!important; color:#F4F1EA!important; text-align:center!important; direction:rtl!important; background:radial-gradient(ellipse at 50% 5%,rgba(80,204,188,.14),transparent 48%),linear-gradient(145deg,#0A3844,#0F4C5C)!important; font-family:Cairo,Arial,sans-serif!important; }
    #curaval-coming-soon * { box-sizing:border-box!important; }
    #curaval-coming-soon .cc-coming-soon-card { width:min(760px,100%); padding:clamp(32px,7vw,76px); border:1px solid rgba(244,241,234,.2); border-radius:28px; background:rgba(4,31,39,.38); box-shadow:0 28px 90px rgba(0,0,0,.24),inset 0 1px rgba(255,255,255,.08); }
    #curaval-coming-soon .cc-coming-soon-brand { margin:0 0 28px; color:#F4F1EA; font:700 clamp(1rem,2vw,1.2rem)/1.4 Inter,Cairo,sans-serif; letter-spacing:.18em; direction:ltr; }
    #curaval-coming-soon h1 { margin:0 auto 18px; max-width:680px; color:#fff; font:800 clamp(2rem,6vw,3.7rem)/1.45 Cairo,Arial,sans-serif; }
    #curaval-coming-soon p { margin:0; color:#d8e8e6; font:500 clamp(1rem,2vw,1.2rem)/1.9 Cairo,Arial,sans-serif; }
    #curaval-coming-soon .cc-coming-soon-en { margin-top:16px; direction:ltr; font:500 clamp(.92rem,1.8vw,1.08rem)/1.7 Inter,Arial,sans-serif; }
    @media(max-width:520px){ #curaval-coming-soon{padding:18px!important} #curaval-coming-soon .cc-coming-soon-card{padding:36px 22px;border-radius:22px} #curaval-coming-soon .cc-coming-soon-brand{margin-bottom:20px} }
  `;
  document.head.appendChild(style);

  const showComingSoon = () => {
    if (!document.body || document.getElementById('curaval-coming-soon')) return;
    [...document.body.children].forEach((child) => {
      if ('inert' in child) child.inert = true;
    });
    const overlay = document.createElement('main');
    overlay.id = 'curaval-coming-soon';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'curaval-coming-soon-title');
    overlay.innerHTML = `
      <div class="cc-coming-soon-card">
        <div class="cc-coming-soon-brand">CURAVAL CASTLE</div>
        <h1 id="curaval-coming-soon-title">قريباً نلتقي بكم</h1>
        <p>نعمل على إطلاق موقعنا الإلكتروني الجديد. ترقبوا تجربة Curaval Castle قريباً.</p>
        <p class="cc-coming-soon-en" lang="en">Our new website is on its way. Curaval Castle is coming soon.</p>
      </div>`;
    document.body.appendChild(overlay);
  };

  if (document.body) showComingSoon();
  else document.addEventListener('DOMContentLoaded', showComingSoon, { once: true });
}
