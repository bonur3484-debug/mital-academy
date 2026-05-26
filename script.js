// ============================================================
//  📌 РАСМЛАР QO'SHISH UCHUN SHU YERGA QO'SHING
//  Har bir mahsulot uchun quyidagi formatda yozing:
//
//  {
//    title:    "Mahsulot nomi",
//    desc:     "Qisqacha tavsif",
//    price:    "450 000 so'm",        // yoki "" bo'sh qoldiring
//    category: "Kategoriya",           // filtrlash uchun
//    img:      "images/rasm1.jpg"      // images/ papkasidagi fayl
//  },
//
//  ✅ Cheklov yo'q — xohlagancha mahsulot qo'shing!
// ============================================================

const products = [
  {
    title:    "Mahsulot 1",
    desc:     "Bu yerga mahsulot tavsifini yozing.",
    price:    "150 000 so'm",
    category: "Kategoriya A",
    img:      "images/1.jpg"
  },
  {
    title:    "Mahsulot 2",
    desc:     "Bu yerga mahsulot tavsifini yozing.",
    price:    "220 000 so'm",
    category: "Kategoriya B",
    img:      "images/2.jpg"
  },
  {
    title:    "Mahsulot 3",
    desc:     "Bu yerga mahsulot tavsifini yozing.",
    price:    "380 000 so'm",
    category: "Kategoriya A",
    img:      "images/3.jpg"
  },
  {
    title:    "Mahsulot 4",
    desc:     "Bu yerga mahsulot tavsifini yozing.",
    price:    "95 000 so'm",
    category: "Kategoriya C",
    img:      "images/4.jpg"
  },
  {
    title:    "Mahsulot 5",
    desc:     "Bu yerga mahsulot tavsifini yozing.",
    price:    "510 000 so'm",
    category: "Kategoriya B",
    img:      "images/5.jpg"
  },
  {
    title:    "Mahsulot 6",
    desc:     "Bu yerga mahsulot tavsifini yozing.",
    price:    "175 000 so'm",
    category: "Kategoriya C",
    img:      "images/6.jpg"
  },
  // 👇 YANGI MAHSULOT QO'SHISH UCHUN SHU YERDAN DAVOM ETING:
  // {
  //   title:    "Yangi mahsulot",
  //   desc:     "Tavsif",
  //   price:    "... so'm",
  //   category: "Kategoriya",
  //   img:      "images/yangi.jpg"
  // },
];

// ============================================================
//  QUYIDAGI KODNI O'ZGARTIRMANG — Avtomatik ishlaydi
// ============================================================

const gallery   = document.getElementById('gallery');
const filtersEl = document.getElementById('filters');
const modal     = document.getElementById('modal');
const overlay   = document.getElementById('overlay');
const modalImg  = document.getElementById('modalImg');
const modalTitle= document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice= document.getElementById('modalPrice');
const modalClose= document.getElementById('modalClose');

// Kategoriyalarni avtomatik topish
const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))];

// Filter tugmalarini yaratish
categories.forEach(cat => {
  if (cat === 'all') return; // "Barchasi" allaqachon HTML da bor
  const btn = document.createElement('button');
  btn.className = 'filter-btn';
  btn.dataset.filter = cat;
  btn.textContent = cat;
  filtersEl.appendChild(btn);
});

// Kartochkalarni yaratish
products.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.category = p.category || '';
  card.style.animationDelay = `${i * 0.06}s`;

  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${p.img}" alt="${p.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/1a1a1a/888?text=Rasm+yo%27q'" />
      <div class="card-overlay">
        <div class="card-zoom-icon">⛶</div>
      </div>
    </div>
    <div class="card-body">
      ${p.category ? `<div class="card-category">${p.category}</div>` : ''}
      <div class="card-title">${p.title}</div>
      ${p.desc  ? `<div class="card-desc">${p.desc}</div>` : ''}
      ${p.price ? `<div class="card-price">${p.price}</div>` : ''}
    </div>
  `;

  // Modal ochish
  card.addEventListener('click', () => openModal(p));
  gallery.appendChild(card);
});

// Filtrlash
filtersEl.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const filter = btn.dataset.filter;
  document.querySelectorAll('.card').forEach(card => {
    if (filter === 'all' || card.dataset.category === filter) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
});

// Modal funksiyalari
function openModal(p) {
  modalImg.src   = p.img;
  modalImg.alt   = p.title;
  modalTitle.textContent = p.title;
  modalDesc.textContent  = p.desc  || '';
  modalPrice.textContent = p.price || '';
  modal.classList.add('open');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
