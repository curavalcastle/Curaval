const tracks = {
  pharmacy: {"label":"الصيدليات","art":[],"points":[["","تعاملك مع كيورافال كاسيل كصيدلية يعني حصولك على أفضل خصم."],["","تعاملك مع كيورافال كاسيل كصيدلية يعني حصولك على أعلى خدمات ممكنة."],["","تعاملك مع كيورافال كاسيل كصيدلية يعني حصولك على الدواء آمناً وفعالاً."],["","تعاملك مع كيورافال كاسيل كصيدلية يعني حضورك لأهم الفعاليات والمؤتمرات في سوق الدواء المصري."],["","تعاملك مع كيورافال كاسيل كصيدلية يعني حصولك على أكبر عدد من أصناف المستحضرات الطبية."],["","تعاملك مع كيورافال كاسيل كصيدلية يعني أنك ستحصل على الأدوية والمستلزمات الطبية ومستحضرات التجميل من مكان واحد."],["","تعاملك مع كيورافال كاسيل كصيدلية يعني تعاملك مع شركة توزيع تقدّر دور الصيدلي المصري كخط دفاع أول في الأزمات الصحية للمريض المصري."]]},
  distributor: {
    label: 'شركات التوزيع الصغيرة والمتوسطة',
    art: ['org', 'map', 'shield', 'growth', 'hex', 'support'],
    points: [
      ['علامة وسمة تجارية كبرى', 'انضمامك لينا معناه الانضمام الى علامة وسمة تجارية كبيره تحصل على العديد من المزايا بمجرد الانضمام لنا.'],
      ['وصول آمن ومباشر من المصنع', 'الانضمام لنا يعني المساهمة في وصول الدواء امنا لكل صيدليه في مصر لانك ستحصل على الادوية مباشرة من الشركة المنتجه.'],
      ['عدالة توزيعية على مستوى الجمهورية', 'انضمامك لنا يعني المساهمة في ايجاد نموذج يساهم في تقديم العداله التوزيعيه للدواء على مستوى الجمهورية.'],
      ['أفضل خصم من المصانع', 'انضمامك لنا يعني الحصول على المستحضرات الطبيه من المصانع بافضل خصم.'],
      ['انخفاض تكاليف التشغيل', 'انضمامك لنا يعني انخفاض تكاليف التشغيل لان جميع الادارات ستكون موحده.'],
      ['أفضل نموذج لتطبيق GSPD', 'الانضمام الينا يعني الوصول لافضل نموذج في تطبيق معايير التخزين والتوزيع الجيد.']
    ]
  },
  manufacturer: {
    label: 'الموردون وشركات الإنتاج',
    art: ['network', 'warehouse', 'coldchain', 'analytics', 'gps', 'speed', 'hub'],
    points: [
      ['سلاسل التوريد الأكثر انتشاراً', 'انضمامك الينا كمورد يعني الانضمام لاكثر سلاسل التوريد انتشارا على مستوى الجمهورية.'],
      ['العدالة التوزيعية لمنتجاتك', 'يعني العداله التوزيعيه في منتجاتك.'],
      ['تواجد في كل صيدلية بمصر', 'يعني وجود مستحضراتك الطبيه في كل صيدليه في مصر.'],
      ['أعلى معايير التخزين والتوزيع الجيد', 'يعني تحقيق اعلى معايير التخزين والتوزيع الجيد لمنتجاتك.'],
      ['خدمات تسويقية في الصيدليات', 'يعني الحصول على خدمات تسويقيه في الصيدليات على مستوى الجمهوريه.'],
      ['تحقيق الأرقام البيعية', 'تحقيق ارقامك البيعيه لمستحضراتك الطبيه.'],
      ['متابعة وحركة الأصناف', 'الحصول على متابعه وتحقيق حركة المستحضرات الطبيه للاصناف على مستوى الجمهورية.']
    ]
  }
};

function getCardSvg(type, isTeal) {
  const art = {
    org: '<path d="M150 25v28M65 76V53h170v23"/><rect x="125" y="5" width="50" height="25" rx="6"/><rect x="40" y="76" width="50" height="25" rx="6"/><rect x="210" y="76" width="50" height="25" rx="6"/>',
    map: '<circle cx="66" cy="70" r="12"/><circle cx="150" cy="27" r="15"/><circle cx="235" cy="75" r="12"/><path d="M77 64l59-31m28 1 60 34M78 75l145 2"/>',
    shield: '<path d="M150 8l52 18v30q0 31-52 49-52-18-52-49V26zM124 54l18 18 35-37"/>',
    growth: '<path d="M35 96V75h35v21m18 0V56h35v40m18 0V39h35v57m18 0V17h35v79M25 57q85-5 145-35t100-15"/>',
    hex: '<path d="M80 20l25 14v29L80 77 55 63V34zM130 20l25 14v29l-25 14-25-14V34zM180 20l25 14v29l-25 14-25-14V34zM105 63l25 14v28l-25 14-25-14V77z"/>',
    support: '<circle cx="122" cy="52" r="27"/><circle cx="122" cy="52" r="9"/><circle cx="179" cy="72" r="21"/><circle cx="179" cy="72" r="7"/><path d="M122 15v12m0 50v12M85 52h12m50 0h12m20-9v8m0 42v8m-29-29h8m42 0h8"/>',
    network: '<path d="M50 75l75-49 80 45 50-51M50 75l155-4 50 21M125 26l130-6"/><circle cx="50" cy="75" r="8"/><circle cx="125" cy="26" r="9"/><circle cx="205" cy="71" r="10"/><circle cx="255" cy="20" r="7"/><circle cx="255" cy="92" r="7"/>',
    warehouse: '<path d="M70 42l80-33 80 33v57H70zM70 42l80 23 80-23M150 65v34m-53-44v44m26-37v37m54-37v37m26-44v44"/>',
    coldchain: '<path d="M100 15v75m-33-57 66 39m-66 0 66-39M100 15l-9 10m9-10 9 10m-9 65-9-10m9 10 9-10M145 63q28-25 52 0t48 0"/>',
    analytics: '<path d="M35 90h230M45 78l50-24 48 12 51-41 55 10"/><circle cx="95" cy="54" r="6"/><circle cx="143" cy="66" r="6"/><circle cx="194" cy="25" r="6"/>',
    gps: '<path d="M150 8a29 29 0 0 0-29 29c0 23 29 47 29 47s29-24 29-47a29 29 0 0 0-29-29z"/><circle cx="150" cy="37" r="10"/><ellipse cx="150" cy="88" rx="66" ry="12"/>',
    speed: '<path d="M35 28h160l-20-14m20 14-20 15M65 56h180l-20-15m20 15-20 15M35 83h160l-20-14m20 14-20 15"/>',
    hub: '<path d="M0 90q75-55 150-20t150-15 150-15 150 35M0 110q75-55 150-20t150-15 150-15 150 35M0 70q75-55 150-20t150-15 150-15 150 35"/>'
  };
  const color = isTeal ? '#0284c7' : '#075985';
  const light = isTeal ? '#38bdf8' : '#0284c7';
  return `<svg class="card-art" viewBox="0 0 ${type === 'hub' ? '600 140' : '300 110'}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><g fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${art[type] || ''}</g><path d="M0 104h${type === 'hub' ? 600 : 300}" stroke="${light}" stroke-width="2"/></svg>`;
}

const tabs = [...document.querySelectorAll('[data-track]')];
const panel = document.querySelector('#track-panel');
const grid = document.querySelector('.benefit-grid');
const cta = document.querySelector('.cta-link');
const toast = document.querySelector('.partner-toast');
let activeTrack = 'distributor';
let toastTimer;

const english = {
  pharmacy: {"label":"Pharmacies","art":[],"points":[["","Working with Curaval Castle as a pharmacy means receiving the best discount."],["","Working with Curaval Castle as a pharmacy means access to the highest possible service levels."],["","Working with Curaval Castle as a pharmacy means receiving safe and effective medicine."],["","Working with Curaval Castle as a pharmacy means attending the most important events and conferences in the Egyptian pharmaceutical market."],["","Working with Curaval Castle as a pharmacy means access to the widest range of medical products."],["","Working with Curaval Castle as a pharmacy means getting medicines, medical supplies and cosmetics from one place."],["","Working with Curaval Castle as a pharmacy means working with a distributor that values the Egyptian pharmacist as a first line of defense for patients during health crises."]]},
  distributor: {
    label: 'Small and medium distribution companies',
    points: [
      ['A major commercial brand', 'Joining connects you to a major commercial brand and its benefits.'],
      ['Safe, direct access from manufacturers', 'Help deliver medicine safely to every pharmacy in Egypt and receive medicines directly from manufacturers.'],
      ['Fair distribution nationwide', 'Help build a model that supports fair medicine distribution across Egypt.'],
      ['Better factory discounts', 'Source medical products directly from factories at the best discount.'],
      ['Lower operating costs', 'Shared departments help reduce operating costs.'],
      ['Good storage and distribution practices', 'Work toward the best model for applying good storage and distribution practices.']
    ]
  },
  manufacturer: {
    label: 'Suppliers and manufacturers',
    points: [
      ['Widespread supply chains', 'Join one of the most widely distributed supply chains across Egypt.'],
      ['Fair distribution of your products', 'Support fair distribution of your products.'],
      ['Presence in every pharmacy', 'Make your medical products available in every pharmacy in Egypt.'],
      ['High storage and distribution standards', 'Achieve the highest storage and distribution standards for your products.'],
      ['Pharmacy marketing services', 'Access marketing services in pharmacies across Egypt.'],
      ['Sales targets', 'Reach your medical product sales targets.'],
      ['Product movement tracking', 'Track and support the movement of products across Egypt.']
    ]
  }
};
const benefitImageFolders = {"pharmacy":"Why join us/الصيدليات","distributor":"Why join us/شركات التوزيع الصغيره والمتوسطه","manufacturer":"Why join us/الموردون وشركات الانتاج"};

function selectTrack(track, focus = false) {
  if (!tracks[track]) return;
  activeTrack = track;
  const isEnglish = document.documentElement.lang === 'en';
  const data = isEnglish ? english[track] : tracks[track];
  tabs.forEach(tab => {
    const selected = tab.dataset.track === track;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected && focus) tab.focus();
  });
  panel.setAttribute('aria-labelledby', 'tab-' + track);
  grid.innerHTML = data.points.map(([, description], index) => `
    <article class="benefit-card ${(track === 'manufacturer' || track === 'pharmacy') && index === 6 ? 'wide' : ''}" style="--delay:${index * 45}ms">
      <img class="benefit-image" src="${encodeURI(benefitImageFolders[track] + '/' + (index + 1) + '.jpg')}" alt="" loading="${index < 3 ? 'eager' : 'lazy'}" />
      <div class="benefit-copy">
        <span class="card-number">${String(index + 1).padStart(2, '0')}</span>
        <p>${description}</p>
      </div>
    </article>`).join('');
  document.querySelector('.cta-description').textContent = (isEnglish ? 'Partnership track for ' : 'مسار الشراكة الخاص بـ ') + data.label;
  cta.href = 'index.html?track=' + track + '#join-us';
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTrack(tab.dataset.track));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowLeft' ? 1 : -1) + tabs.length) % tabs.length;
    selectTrack(tabs[next].dataset.track, true);
  });
});
const copyElements = [
  ['.partner-badge','نموذج الشراكة الاستراتيجية • رؤية 2030','Strategic partnership model • Vision 2030'],
  ['#partner-title','لماذا تنضم إلينا؟','Why join us?'],
  ['.partner-hero > p:last-child','اكتشف مزايا الشراكة مع كيورافال كاسيل لشركات التوزيع والموردين وشركات الإنتاج الدوائي والصيدليات.','Discover the benefits of partnering with Curaval Castle for distributors, suppliers, pharmaceutical manufacturers and pharmacies.'],
  ['.partner-cta h2','ابدأ شراكتك معنا','Start your partnership with us'],
  ['.cta-link','انضم إلينا','Join us'],
];
function translateContent() {
  const en = document.documentElement.lang === 'en';
  copyElements.forEach(([selector, ar, english]) => { document.querySelector(selector).textContent = en ? english : ar; });
  tabs.forEach(tab => {
    const label = (en ? english : tracks)[tab.dataset.track].label;
    const count = tracks[tab.dataset.track].points.length;
    tab.innerHTML = label + '<small>' + count + (en ? ' points' : ' نقاط') + '</small>';
  });
  selectTrack(activeTrack);
}
window.addEventListener('curaval-language-change', translateContent);
translateContent();


// Load Facebook's player only after the visitor chooses a cover.
document.querySelectorAll('.field-video-card[data-facebook-video]').forEach((card, index) => {
  const button = card.querySelector('.video-cover-button');
  const player = card.querySelector('.video-player');
  button.addEventListener('click', () => {
    const width = Math.max(220, Math.round(card.clientWidth));
    const url = new URL('https://www.facebook.com/plugins/video.php');
    url.searchParams.set('href', card.dataset.facebookVideo);
    url.searchParams.set('width', String(width));
    url.searchParams.set('show_text', 'false');
    url.searchParams.set('autoplay', 'true');
    const frame = document.createElement('iframe');
    frame.src = url.href;
    frame.title = (document.documentElement.lang === 'en' ? 'Facebook video ' : 'فيديو فيسبوك ') + (index + 1);
    frame.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    player.replaceChildren(frame);
    button.hidden = true;
    player.hidden = false;
    frame.focus();
  });
});

if (matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  const benefitGrid = document.querySelector('.benefit-grid');
  benefitGrid.addEventListener('pointermove', event => {
    const card = event.target.closest('.benefit-card');
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    card.style.setProperty('--tilt-x', (-y * 10).toFixed(2) + 'deg');
    card.style.setProperty('--tilt-y', (x * 10).toFixed(2) + 'deg');
  });
  benefitGrid.addEventListener('pointerout', event => {
    const card = event.target.closest('.benefit-card');
    if (!card || card.contains(event.relatedTarget)) return;
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
  });
}
