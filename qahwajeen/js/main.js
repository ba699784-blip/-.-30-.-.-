/* ===== قهوجين وصبابين — السكربت ===== */

/* رقم الواتساب — غيّر هذا الرقم فقط لتغيير كل أرقام الواتساب في الموقع */
const WHATSAPP_NUMBER = '966502311695';

/* 1) قائمة الموبايل */
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.classList.remove('open');
    })
  );
}

/* 2) الهيدر عند التمرير */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* 3) ظهور العناصر عند التمرير */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

/* 4) نموذج الحجز → فتح واتساب برسالة جاهزة */
const form = document.getElementById('bookingForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const msg =
      `مرحبًا قهوجين وصبابين ☕\n` +
      `أود حجز خدمة لفعالية، تفاصيلها:\n\n` +
      `👤 الاسم: ${d.get('name')}\n` +
      `📱 الجوال: ${d.get('phone')}\n` +
      `🎉 نوع الفعالية: ${d.get('eventType')}\n` +
      `📅 التاريخ: ${d.get('date')}\n` +
      (d.get('guests') ? `👥 عدد الضيوف: ${d.get('guests')}\n` : '') +
      (d.get('city') ? `📍 الحي/المدينة: ${d.get('city')}\n` : '') +
      (d.get('notes') ? `📝 ملاحظات: ${d.get('notes')}\n` : '');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  });
}

/* 5) السنة في الفوتر */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
