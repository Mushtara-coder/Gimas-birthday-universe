let lightboxEl = null;

export function openLightbox(items, startIndex = 0) {
  closeLightbox();

  lightboxEl = document.createElement('div');
  lightboxEl.id = 'lightbox';
  lightboxEl.className = 'fixed inset-0 z-[100] flex items-center justify-center';
  lightboxEl.setAttribute('role', 'dialog');
  lightboxEl.setAttribute('aria-label', 'Media viewer');
  lightboxEl.setAttribute('aria-modal', 'true');

  let currentIndex = startIndex;

  function render() {
    const item = items[currentIndex];
    const isVideo = item.type === 'video';

    lightboxEl.innerHTML = `
      <div class="absolute inset-0 bg-black/95 backdrop-blur-sm" data-close="true"></div>
      <div class="relative z-10 w-full h-full flex flex-col items-center justify-center p-4 md:p-8">
        <div class="relative max-w-4xl w-full max-h-[80vh] flex items-center justify-center">
          ${isVideo ? `
            <video class="max-w-full max-h-[75vh] rounded-lg" controls playsinline preload="metadata">
              <source src="${item.src}" type="video/mp4" />
              Your browser does not support video.
            </video>
          ` : `
            <img src="${item.src}" alt="" class="max-w-full max-h-[75vh] object-contain rounded-lg" />
          `}
        </div>

        <div class="flex items-center gap-6 mt-4">
          <button data-prev class="portal-btn bg-surface-container-high/80 text-on-surface border border-white/10 px-4 py-2 text-sm tracking-wider ${currentIndex === 0 ? 'opacity-30 pointer-events-none' : ''}" aria-label="Previous">
            ← PREV
          </button>
          <span class="font-label-caps text-label-caps text-on-surface-variant">${currentIndex + 1} / ${items.length}</span>
          <button data-next class="portal-btn bg-surface-container-high/80 text-on-surface border border-white/10 px-4 py-2 text-sm tracking-wider ${currentIndex === items.length - 1 ? 'opacity-30 pointer-events-none' : ''}" aria-label="Next">
            NEXT →
          </button>
        </div>

        <button data-close class="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-high/80 border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-lg" aria-label="Close">
          ✕
        </button>
      </div>
    `;

    lightboxEl.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    const prevBtn = lightboxEl.querySelector('[data-prev]');
    const nextBtn = lightboxEl.querySelector('[data-next]');
    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); if (currentIndex > 0) { currentIndex--; render(); } });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); if (currentIndex < items.length - 1) { currentIndex++; render(); } });
  }

  render();
  document.body.appendChild(lightboxEl);
  document.body.style.overflow = 'hidden';

  const handleKey = (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && currentIndex > 0) { currentIndex--; render(); }
    if (e.key === 'ArrowRight' && currentIndex < items.length - 1) { currentIndex++; render(); }
  };
  document.addEventListener('keydown', handleKey);
  lightboxEl._handleKey = handleKey;

  // Touch swipe
  let touchStartX = 0;
  lightboxEl.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lightboxEl.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentIndex < items.length - 1) { currentIndex++; render(); }
      if (diff < 0 && currentIndex > 0) { currentIndex--; render(); }
    }
  }, { passive: true });
}

export function closeLightbox() {
  if (lightboxEl) {
    if (lightboxEl._handleKey) document.removeEventListener('keydown', lightboxEl._handleKey);
    lightboxEl.remove();
    lightboxEl = null;
    document.body.style.overflow = '';
  }
}
