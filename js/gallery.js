/* ==========================================================================
   HAYAT TRAVEL AGENCY — MASONRY GALLERY & LIGHTBOX
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGalleryLightbox();
});

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop", title: "Burj Khalifa & Downtown Dubai", category: "destinations" },
  { src: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?q=80&w=1200&auto=format&fit=crop", title: "Masjid al-Haram Makkah", category: "umrah" },
  { src: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1200&auto=format&fit=crop", title: "Hot Air Balloons Cappadocia", category: "destinations" },
  { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop", title: "Maldives Overwater Villas", category: "resorts" },
  { src: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1200&auto=format&fit=crop", title: "Masjid an-Nabawi Madinah", category: "umrah" },
  { src: "https://images.unsplash.com/photo-1506665531195-3566af294710?q=80&w=1200&auto=format&fit=crop", title: "Phi Phi Islands Thailand", category: "destinations" },
  { src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200&auto=format&fit=crop", title: "Petronas Twin Towers Malaysia", category: "destinations" },
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop", title: "5-Star Luxury Resort Pool", category: "resorts" }
];

let currentImageIndex = 0;

function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const filter = e.target.getAttribute('data-gallery-filter');

      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

function openLightbox(index) {
  currentImageIndex = index;
  const imgData = galleryImages[index] || galleryImages[0];

  const lightboxHtml = `
    <div class="modal-overlay active" id="lightbox-modal">
      <div style="position: relative; max-width: 1000px; width: 90%; max-height: 90vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <button class="modal-close-btn" style="position: absolute; top: -40px; right: 0; color: #ffffff; font-size: 2rem;" onclick="closeModal('lightbox-modal')">&times;</button>

        <img id="lightbox-img" src="${imgData.src}" alt="${imgData.title}" style="max-width: 100%; max-height: 75vh; object-fit: contain; border-radius: var(--radius-md); box-shadow: var(--shadow-lg);">

        <div style="display: flex; align-items: center; justify-content: space-between; width: 100%; margin-top: 1rem; color: #ffffff;">
          <h4 id="lightbox-caption" style="font-size: 1.2rem; font-weight: 600;">${imgData.title}</h4>
          <span id="lightbox-counter" style="font-size: 0.9rem; color: var(--gold-primary); font-weight: 700;">${index + 1} / ${galleryImages.length}</span>
        </div>

        <button class="slider-btn" style="position: absolute; left: -25px; top: 50%; transform: translateY(-50%); background: rgba(10, 25, 47, 0.8); color: #ffffff; border: none;" onclick="navigateLightbox(-1)">
          <i class="fa-solid fa-chevron-left"></i>
        </button>

        <button class="slider-btn" style="position: absolute; right: -25px; top: 50%; transform: translateY(-50%); background: rgba(10, 25, 47, 0.8); color: #ffffff; border: none;" onclick="navigateLightbox(1)">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    </div>
  `;

  const existing = document.getElementById('lightbox-modal');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', lightboxHtml);

  // Keyboard navigation
  document.onkeydown = function(e) {
    if (!document.getElementById('lightbox-modal')) return;
    if (e.key === "Escape") closeModal('lightbox-modal');
    if (e.key === "ArrowLeft") navigateLightbox(-1);
    if (e.key === "ArrowRight") navigateLightbox(1);
  };
}

function navigateLightbox(direction) {
  currentImageIndex += direction;
  if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
  if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;

  const imgData = galleryImages[currentImageIndex];
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');

  if (imgEl && imgData) {
    imgEl.src = imgData.src;
    captionEl.textContent = imgData.title;
    counterEl.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
  }
}
