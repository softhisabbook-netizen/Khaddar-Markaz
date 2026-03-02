/* ============================================================
   KHADDAR MARKAZ — Shared JavaScript
   ============================================================ */

/* ── Product Data Store ─────────────────────────── */
const WHATSAPP_NUMBER = '923001234567'; // <-- owner's WhatsApp number

const products = [
  {
    id: 'p1',
    name: 'Royal Cobalt Summer Suit',
    urdu: 'رائل کوبالٹ سمر سوٹ',
    season: 'Summer',
    category: 'summer',
    price: 2800,
    oldPrice: 3500,
    fabric: 'Pure Khaddar (60s Count)',
    weight: '180 GSM',
    length: '4.5 Meters',
    threadCount: '60×60',
    desc: 'Lightweight cobalt weave — ideal for warm days. Breathable, crisp finish.',
    image: 'images/ps1.png',
    images: ['images/ps1.png', 'images/pw1.png'],
    badge: 'Sale',
  },
  {
    id: 'p2',
    name: 'Ivory Blossom Summer Fabric',
    urdu: 'عاج بلوسم سمر فیبرک',
    season: 'Summer',
    category: 'summer',
    price: 2500,
    oldPrice: null,
    fabric: 'Fine Kamalia Khaddar',
    weight: '160 GSM',
    length: '4 Meters',
    threadCount: '80×80',
    desc: 'A soft peach-ivory blend with traditional Kamalia weave for effortless elegance.',
    image: 'images/ps2.png',
    images: ['images/ps2.png', 'images/ps1.png'],
    badge: 'New',
  },
  {
    id: 'p3',
    name: 'Sage Breeze Unstitched',
    urdu: 'سیج بریز ان اسٹچڈ',
    season: 'Summer',
    category: 'summer',
    price: 2200,
    oldPrice: null,
    fabric: 'Kamalia Cotton-Khaddar',
    weight: '155 GSM',
    length: '4 Meters',
    threadCount: '70×70',
    desc: 'Light-as-air summer fabric with refined handwoven texture. Perfect for daily wear.',
    image: 'images/ps1.png',
    images: ['images/ps1.png', 'images/ps2.png'],
    badge: null,
  },
  {
    id: 'p4',
    name: 'Aqua Breeze Summer Collection',
    urdu: 'اکوا بریز سمر کلیکشن',
    season: 'Summer',
    category: 'summer',
    price: 3100,
    oldPrice: 3800,
    fabric: 'Premium Khaddar Silk Blend',
    weight: '175 GSM',
    length: '4.5 Meters',
    threadCount: '90×90',
    desc: 'Silk-touch Khaddar for special occasions — light, lustrous and supremely comfortable.',
    image: 'images/ps2.png',
    images: ['images/ps2.png', 'images/pw2.png'],
    badge: 'Sale',
  },
  {
    id: 'p5',
    name: 'Navy Heritage Winter Suit',
    urdu: 'نیوی ہیریٹیج ونٹر سوٹ',
    season: 'Winter',
    category: 'winter',
    price: 3800,
    oldPrice: 4800,
    fabric: 'Heavy Kamalia Khaddar',
    weight: '320 GSM',
    length: '5 Meters',
    threadCount: '40×40',
    desc: 'Thick, warm heritage navy weave with golden thread accents — the signature of Kamalia craft.',
    image: 'images/pw1.png',
    images: ['images/pw1.png', 'images/pw2.png'],
    badge: 'Sale',
  },
  {
    id: 'p6',
    name: 'Charcoal Majesty Winter Fabric',
    urdu: 'چارکول ماجسٹی ونٹر',
    season: 'Winter',
    category: 'winter',
    price: 4200,
    oldPrice: null,
    fabric: 'Royal Wool-Khaddar Blend',
    weight: '380 GSM',
    length: '5 Meters',
    threadCount: '36×36',
    desc: 'Rich charcoal and burgundy — a winter fabric with unmatched warmth and character.',
    image: 'images/pw2.png',
    images: ['images/pw2.png', 'images/pw1.png'],
    badge: 'New',
  },
  {
    id: 'p7',
    name: 'Maroon Royale Winter Shawl Suit',
    urdu: 'مارون رائل ونٹر شال سوٹ',
    season: 'Winter',
    category: 'winter',
    price: 4600,
    oldPrice: 5500,
    fabric: 'Khaddar + Pashmina Shawl',
    weight: '400 GSM',
    length: '5.5 Meters',
    threadCount: '32×32',
    desc: 'Three-piece shawl suit with pashmina dupatta. The pinnacle of traditional winter fashion.',
    image: 'images/pw1.png',
    images: ['images/pw1.png', 'images/pw2.png'],
    badge: 'Sale',
  },
  {
    id: 'p8',
    name: 'Caramel Dusk Winter 3-Piece',
    urdu: 'کیرامل ڈسک ونٹر 3 پیس',
    season: 'Winter',
    category: 'winter',
    price: 3500,
    oldPrice: null,
    fabric: 'Blended Heavy Khaddar',
    weight: '340 GSM',
    length: '5 Meters',
    threadCount: '38×38',
    desc: 'Warm caramel tones with classic geometric weave. Sophisticated comfort for cold months.',
    image: 'images/pw2.png',
    images: ['images/pw2.png', 'images/ps1.png'],
    badge: null,
  },
  {
    id: 'p9',
    name: 'Ivory Linen Summer 2-Piece',
    urdu: 'عاج لینن سمر 2 پیس',
    season: 'Summer',
    category: 'summer',
    price: 1950,
    oldPrice: 2400,
    fabric: 'Linen-Khaddar Blend',
    weight: '145 GSM',
    length: '3.75 Meters',
    threadCount: '80×80',
    desc: 'Cool and crisp linen-Khaddar — the modern take on summer unstitched fabric.',
    image: 'images/ps2.png',
    images: ['images/ps2.png', 'images/ps1.png'],
    badge: 'Sale',
  },
  {
    id: 'p10',
    name: 'Graphite Storm Winter Exclusive',
    urdu: 'گریفائٹ اسٹارم ونٹر ایکسکلوسو',
    season: 'Winter',
    category: 'winter',
    price: 5200,
    oldPrice: 6200,
    fabric: 'Premium Wool-Khaddar',
    weight: '420 GSM',
    length: '5.5 Meters',
    threadCount: '30×30',
    desc: 'Our most luxurious winter offering. Deep graphite with silver-spun woven detailing.',
    image: 'images/pw1.png',
    images: ['images/pw1.png', 'images/pw2.png'],
    badge: 'New',
  },
];

/* ── WhatsApp Helper ────────────────────────────── */
function buildWhatsAppURL(productName, price, pageURL) {
  const text = `Asalam-o-Alaikum Khaddar Markaz! 🌿\n\nMujhe yeh product order karni hai:\n\n*Product:* ${productName}\n*Price:* PKR ${price.toLocaleString()}\n*Link:* ${pageURL || window.location.href}\n\nMeherbani farma ke availability aur delivery details batayein. Shukriya! 🙏`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function orderViaWhatsApp(productName, price, pageURL) {
  window.open(buildWhatsAppURL(productName, price, pageURL), '_blank');
}

/* ── Product Card Builder ───────────────────────── */
function buildProductCard(p) {
  const badgeHTML = p.badge
    ? `<span class="card-badge ${p.badge.toLowerCase()}">${p.badge}</span>`
    : '';
  const oldPriceHTML = p.oldPrice
    ? `<span class="old-price">PKR ${p.oldPrice.toLocaleString()}</span>`
    : '';
  const detailURL = `product.html?id=${p.id}`;

  return `
    <div class="product-card" data-season="${p.category}" onclick="window.location='${detailURL}'">
      <div class="card-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${badgeHTML}
        <div class="card-overlay">
          <a href="${detailURL}" class="btn btn-primary" onclick="event.stopPropagation()">View Details</a>
        </div>
      </div>
      <div class="card-body">
        <div class="card-season">${p.season}</div>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-footer">
          <div class="card-price">
            PKR ${p.price.toLocaleString()}
            ${oldPriceHTML}
          </div>
          <button class="card-wa" title="Order via WhatsApp"
            onclick="event.stopPropagation(); orderViaWhatsApp('${p.name}', ${p.price}, window.location.origin+'/${detailURL}')"
            aria-label="Order via WhatsApp">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>`;
}

/* ── Product Filter ─────────────────────────────── */
function initFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const container = document.getElementById('productsGrid');
  if (!btns.length || !container) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const cards = container.querySelectorAll('.product-card');
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.season === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

/* ── Hero Slider ────────────────────────────────── */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const track = document.querySelector('.hero-slides');
  if (!track || !slides.length) return;

  let current = 0;
  let autoplay;

  function goTo(i) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
    track.style.transform = `translateX(-${current * 100}%)`;
  }

  function next() { goTo((current + 1) % slides.length); }
  function prev() { goTo((current - 1 + slides.length) % slides.length); }

  function startAuto() { autoplay = setInterval(next, 5000); }
  function stopAuto() { clearInterval(autoplay); }

  goTo(0);
  startAuto();

  document.querySelector('.hero-next')?.addEventListener('click', () => { stopAuto(); next(); startAuto(); });
  document.querySelector('.hero-prev')?.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); }));
}

/* ── Sticky Header ──────────────────────────────── */
function initStickyHeader() {
  const header = document.querySelector('.header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ── Hamburger Menu ─────────────────────────────── */
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.nav-menu');
  if (!hamburger || !menu) return;
  hamburger.addEventListener('click', () => {
    menu.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    hamburger.classList.remove('open');
  }));
}

/* ── Scroll Reveal ──────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ── Active Nav Link ────────────────────────────── */
function initActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

/* ── Contact Form Submit ─────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value;
    const phone = form.phone.value;
    const message = form.message.value;
    const text = `Asalam-o-Alaikum Khaddar Markaz! 🌿\n\n*Name:* ${name}\n*Phone:* ${phone}\n\n*Message:* ${message}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  });
}

/* ── Hamburger Animation ────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initHeroSlider();
  initStickyHeader();
  initHamburger();
  initReveal();
  initActiveNav();
  initFilter();
  initContactForm();
});
