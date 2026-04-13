/* ══════════════════════════════════════════════════════════
   script.js — Maison Blush
   รวม: Bloom & Mist (เก่า) + Cart Sidebar + Filter + Reviews
         + FAQ + Scroll Reveal + Responsive Nav + Toast
══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════
   CANVAS — Falling Petals & Mist (โค้ดเก่า ไม่เปลี่ยน)
══════════════════════════════════════ */
const canvas = document.getElementById('petalCanvas');
const ctx    = canvas.getContext('2d');

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function drawPetal(ctx, x, y, size, angle, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.5, size, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawMist(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0,   'rgba(253,232,236,0.9)');
  grad.addColorStop(0.5, 'rgba(243,198,206,0.4)');
  grad.addColorStop(1,   'rgba(243,198,206,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

const PETAL_COLORS = ['#f9dde2','#f3c6ce','#e8b4be','#fde8ec','#dbeedd','#b8d4ae'];

class Petal {
  constructor() { this.reset(true); }
  reset(initial) {
    this.x           = Math.random() * canvas.width;
    this.y           = initial ? Math.random() * canvas.height : -20;
    this.size        = 4 + Math.random() * 9;
    this.speedY      = 0.4 + Math.random() * 0.8;
    this.speedX      = (Math.random() - 0.5) * 0.6;
    this.angle       = Math.random() * Math.PI * 2;
    this.spin        = (Math.random() - 0.5) * 0.03;
    this.alpha       = 0.3 + Math.random() * 0.45;
    this.color       = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
    this.wobble      = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.015 + Math.random() * 0.015;
  }
  update() {
    this.wobble += this.wobbleSpeed;
    this.x      += this.speedX + Math.sin(this.wobble) * 0.5;
    this.y      += this.speedY;
    this.angle  += this.spin;
    if (this.y > canvas.height + 20) this.reset(false);
  }
  draw() { drawPetal(ctx, this.x, this.y, this.size, this.angle, this.color, this.alpha); }
}

class MistDrop {
  constructor() { this.reset(true); }
  reset(initial) {
    this.x      = Math.random() * canvas.width;
    this.y      = initial ? Math.random() * canvas.height : canvas.height + 20;
    this.r      = 8 + Math.random() * 22;
    this.speedY = -(0.15 + Math.random() * 0.35);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.alpha  = 0.06 + Math.random() * 0.12;
    this.life   = 1;
    this.decay  = 0.002 + Math.random() * 0.003;
  }
  update() {
    this.x     += this.speedX;
    this.y     += this.speedY;
    this.r     += 0.15;
    this.alpha -= this.decay;
    if (this.alpha <= 0 || this.y < -this.r) this.reset(false);
  }
  draw() { drawMist(ctx, this.x, this.y, this.r, this.alpha); }
}

const petals = Array.from({ length: 38 }, () => new Petal());
const mists  = Array.from({ length: 22 }, () => new MistDrop());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  mists.forEach(m  => { m.update(); m.draw(); });
  petals.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();

/* ══════════════════════════════════════
   SPARKLE (โค้ดเก่า ไม่เปลี่ยน)
══════════════════════════════════════ */
const styleEl = document.createElement('style');
styleEl.textContent = `
  @keyframes sparkleFloat {
    0%   { opacity:1; transform:translateY(0) scale(1); }
    100% { opacity:0; transform:translateY(-56px) scale(0.3); }
  }
  .sparkle-el {
    position:fixed; font-size:20px; color:#c4607a;
    pointer-events:none; z-index:9999;
    animation:sparkleFloat 0.9s ease forwards;
  }
`;
document.head.appendChild(styleEl);

function spawnSparkle(el) {
  const r = el.getBoundingClientRect();
  const s = document.createElement('div');
  s.className  = 'sparkle-el';
  s.textContent = '✦';
  s.style.left = `${r.left + r.width / 2}px`;
  s.style.top  = `${r.top - 8}px`;
  document.body.appendChild(s);
  s.addEventListener('animationend', () => s.remove());
}

/* ══════════════════════════════════════
   DOMContentLoaded — ฟีเจอร์ทั้งหมด
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Marquee pause on hover (โค้ดเก่า) ── */
  const track = document.querySelector('.marquee-track');
  document.querySelector('.marquee-bar')?.addEventListener('mouseenter', () => {
    if (track) track.style.animationPlayState = 'paused';
  });
  document.querySelector('.marquee-bar')?.addEventListener('mouseleave', () => {
    if (track) track.style.animationPlayState = 'running';
  });

  /* ── pc-btn click handler (โค้ดเก่า — fallback สำหรับ .pc-btn) ── */
  document.querySelectorAll('.pc-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const prevText = this.textContent;
      this.textContent = '✦ Added!';
      this.style.background = 'var(--deep-rose, #c4607a)';
      this.style.color = '#fff';
      const card = this.closest('.product-card, .card');
      const name = card?.querySelector('h3')?.innerText || 'Item';
      addToCart(name, '', 0, '🌸');
      spawnSparkle(this);
      setTimeout(() => {
        this.textContent = prevText;
        this.style.background = '';
        this.style.color = '';
      }, 1600);
    });
  });

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* Staggered delay for cards */
  document.querySelectorAll('.cards .card').forEach((c, i) => {
    c.style.transitionDelay = (i * 0.12) + 's';
  });

  /* ── Responsive: hamburger ── */
  function handleResize() {
    const h = document.getElementById('hamburger');
    if (!h) return;
    h.style.display = window.innerWidth < 768 ? 'flex' : 'none';
    if (window.innerWidth >= 768) closeMobileNav();
  }
  handleResize();
  window.addEventListener('resize', handleResize);

}); // end DOMContentLoaded

/* ══════════════════════════════════════
   MOBILE NAV
══════════════════════════════════════ */
function openMobileNav()  { document.getElementById('mobileNav')?.classList.add('open'); }
function closeMobileNav() { document.getElementById('mobileNav')?.classList.remove('open'); }

/* ══════════════════════════════════════
   SHOPPING CART SIDEBAR (ใหม่)
══════════════════════════════════════ */
let cartItems = [];

function openCart() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartSidebar')?.classList.add('open');
}
function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartSidebar')?.classList.remove('open');
}

function addToCart(name, size, price, emoji) {
  const existing = cartItems.find(i => i.name === name && i.size === size);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ name, size, price, emoji, qty: 1, id: Date.now() });
  }
  renderCart();
  updateCartBadge();
  showToast(`${emoji} "${name}" เพิ่มในตะกร้าแล้ว!`);
}

function removeFromCart(id) {
  cartItems = cartItems.filter(i => i.id !== id);
  renderCart();
  updateCartBadge();
}

function changeQty(id, delta) {
  const item = cartItems.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else renderCart();
  }
  updateCartBadge();
}

function updateCartBadge() {
  const total = cartItems.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
  /* อัปเดต cart-count เดิม (backward compat) */
  const oldCount = document.getElementById('cart-count');
  if (oldCount) oldCount.innerText = total;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const empty     = document.getElementById('cartEmpty');
  const footer    = document.getElementById('cartFooterPanel');
  if (!container) return;

  if (cartItems.length === 0) {
    if (empty)  empty.style.display  = 'block';
    if (footer) footer.style.display = 'none';
    container.innerHTML = '';
    if (empty) container.appendChild(empty);
    return;
  }

  if (empty)  empty.style.display  = 'none';
  if (footer) footer.style.display = 'block';
  container.innerHTML = '';

  cartItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-img">${item.emoji || '🌸'}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">${item.size}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        ${item.price ? `<div class="cart-item-price">฿${(item.price * item.qty).toLocaleString()}</div>` : ''}
      </div>
      <button class="cart-remove" onclick="removeFromCart(${item.id})">✕</button>
    `;
    container.appendChild(div);
  });

  const total = cartItems.reduce((s, i) => s + (i.price * i.qty), 0);
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = '฿' + total.toLocaleString();

  /* อัปเดต #cart-items เดิม (backward compat) */
  const oldList = document.getElementById('cart-items');
  if (oldList) {
    oldList.innerHTML = '';
    cartItems.forEach(item => {
      const li = document.createElement('li');
      li.innerText = `${item.name} ${item.size} (×${item.qty})`;
      oldList.appendChild(li);
    });
  }
}

/* toggleCart เดิม (backward compat) */
window.toggleCart = function () {
  document.getElementById('cart-panel')?.classList.toggle('active');
};

/* ══════════════════════════════════════
   TOAST NOTIFICATION
══════════════════════════════════════ */
let toastTimeout;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ══════════════════════════════════════
   PRODUCT FILTER (ใหม่)
══════════════════════════════════════ */
function applyFilters() {
  const priceVal = document.getElementById('filterPrice')?.value || '';
  const sizeVal  = document.getElementById('filterSize')?.value  || '';
  const cards    = document.querySelectorAll('#productCards .card');
  let visible    = 0;

  cards.forEach(card => {
    const price = parseInt(card.dataset.price) || 0;
    const size  = parseInt(card.dataset.size)  || 0;
    let show = true;

    if (priceVal) {
      const [min, max] = priceVal.split('-').map(Number);
      if (price < min || price > max) show = false;
    }
    if (sizeVal && size !== parseInt(sizeVal)) show = false;

    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  const noResults = document.getElementById('noResults');
  if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
}

function resetFilters() {
  const fp = document.getElementById('filterPrice');
  const fs = document.getElementById('filterSize');
  if (fp) fp.value = '';
  if (fs) fs.value = '';
  document.querySelectorAll('#productCards .card').forEach(c => { c.style.display = ''; });
  const noResults = document.getElementById('noResults');
  if (noResults) noResults.style.display = 'none';
}

/* ══════════════════════════════════════
   FAQ ACCORDION (ใหม่)
══════════════════════════════════════ */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  /* ปิดทุกอัน */
  document.querySelectorAll('.faq-question.open').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.style.maxHeight = '0';
  });

  /* เปิดอันที่กด (ถ้ายังไม่ได้เปิด) */
  if (!isOpen) {
    btn.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

/* ══════════════════════════════════════
   STAR RATING (ใหม่)
══════════════════════════════════════ */
let selectedStars = 0;
function setStars(n) {
  selectedStars = n;
  document.querySelectorAll('#starSelect span').forEach((s, i) => {
    s.classList.toggle('active', i < n);
  });
}

/* ══════════════════════════════════════
   REVIEW FORM SUBMIT (ใหม่)
══════════════════════════════════════ */
function submitReview() {
  const name = document.getElementById('reviewName')?.value.trim();
  const text = document.getElementById('reviewText')?.value.trim();

  if (!name || !text || selectedStars === 0) {
    showToast('⚠️ กรุณากรอกข้อมูลให้ครบถ้วน');
    return;
  }
  showToast('🌸 ขอบคุณสำหรับรีวิวของคุณ!');
  document.getElementById('reviewName').value = '';
  document.getElementById('reviewText').value = '';
  setStars(0);
}