// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  ring.style.left   = e.clientX + 'px';
  ring.style.top    = e.clientY + 'px';
});

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── SCROLL REVEAL ──
const reveals  = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));


// ══════════════════════════════════════════
//  PROJECT MODAL
// ══════════════════════════════════════════
const backdrop      = document.getElementById('modalBackdrop');
const modalClose    = document.getElementById('modalClose');
const modalNum      = document.getElementById('modalNum');
const modalTitle    = document.getElementById('modalTitle');
const modalDesc     = document.getElementById('modalDesc');
const modalTagsEl   = document.getElementById('modalTags');
const modalFeatsEl  = document.getElementById('modalFeatures');
const modalGithub   = document.getElementById('modalGithub');
const modalImg      = document.getElementById('modalImg');
const modalImgPH    = document.getElementById('modalImgPlaceholder');
const modalThumbs   = document.getElementById('modalThumbs');
const modalPrev     = document.getElementById('modalPrev');
const modalNext     = document.getElementById('modalNext');
const modalCounter  = document.getElementById('modalCounter');

let images       = [];
let currentIndex = 0;

// ── Open modal ──
function openModal(btn) {
  const card = btn.closest('.project-card');

  // Populate text fields
  modalNum.textContent   = card.dataset.num   || '';
  modalTitle.textContent = card.dataset.title || '';
  modalDesc.textContent  = card.dataset.desc  || '';

  // Tags
  modalTagsEl.innerHTML = '';
  (card.dataset.tags || '').split(',').forEach(tag => {
    const span = document.createElement('span');
    span.className   = 'tag';
    span.textContent = tag.trim();
    modalTagsEl.appendChild(span);
  });

  // Features
  modalFeatsEl.innerHTML = '';
  (card.dataset.features || '').split('|').forEach(feat => {
    const li = document.createElement('li');
    li.innerHTML = feat.trim();
    modalFeatsEl.appendChild(li);
  });

  // GitHub link
  const ghUrl = card.dataset.github || '#';
  modalGithub.href = ghUrl;
  modalGithub.style.display = (ghUrl === '#') ? 'none' : 'inline-block';

  // Images
  images = (card.dataset.images || '').split(',').map(s => s.trim()).filter(Boolean);
  currentIndex = 0;
  buildThumbs();
  showImage(0);

  // Open
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ── Build thumbnail strip ──
function buildThumbs() {
  modalThumbs.innerHTML = '';
  images.forEach((src, i) => {
    const img = document.createElement('img');
    img.src       = src;
    img.alt       = `Screenshot ${i + 1}`;
    img.className = 'modal-thumb' + (i === 0 ? ' active' : '');
    img.addEventListener('click', () => showImage(i));
    // Hide thumb if image fails to load
    img.addEventListener('error', () => img.style.display = 'none');
    modalThumbs.appendChild(img);
  });
}

// ── Show a specific image ──
function showImage(index) {
  if (images.length === 0) {
    modalImg.style.display     = 'none';
    modalImgPH.style.display   = 'flex';
    modalCounter.textContent   = '— / —';
    return;
  }

  currentIndex = (index + images.length) % images.length;
  const src    = images[currentIndex];

  // Show placeholder while loading
  modalImg.style.opacity = '0';
  const tempImg = new Image();
  tempImg.onload = () => {
    modalImg.src             = src;
    modalImg.style.display   = 'block';
    modalImgPH.style.display = 'none';
    modalImg.style.opacity   = '1';
  };
  tempImg.onerror = () => {
    modalImg.style.display   = 'none';
    modalImgPH.style.display = 'flex';
  };
  tempImg.src = src;

  // Update counter
  modalCounter.textContent = `${currentIndex + 1} / ${images.length}`;

  // Update active thumb
  document.querySelectorAll('.modal-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === currentIndex);
  });
}

// ── Prev / Next ──
modalPrev.addEventListener('click', () => showImage(currentIndex - 1));
modalNext.addEventListener('click', () => showImage(currentIndex + 1));

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (!backdrop.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  showImage(currentIndex - 1);
  if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  if (e.key === 'Escape')     closeModal();
});

// ── Close modal ──
function closeModal() {
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
backdrop.addEventListener('click', e => {
  if (e.target === backdrop) closeModal();
});
