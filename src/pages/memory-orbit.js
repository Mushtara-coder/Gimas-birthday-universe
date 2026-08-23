import { visitSection, addStars, hasSource } from '../utils/state.js';
import { openLightbox } from '../components/lightbox.js';

let mediaData = null;

async function loadMedia() {
  try {
    const resp = await fetch('/data/media.json');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    mediaData = await resp.json();
  } catch (err) {
    console.error('Failed to load media.json:', err);
    mediaData = { photos: [], videos: [] };
  }
}

export async function renderMemoryOrbit(container) {
  visitSection('memory');

  if (!mediaData) await loadMedia();

  const allItems = [
    ...mediaData.photos.map((p) => ({ ...p, type: 'photo' })),
    ...mediaData.videos.map((v) => ({ ...v, type: 'video' })),
  ];

  container.innerHTML = `
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-container mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">📸 MEMORY ORBIT</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">MOMENTS</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md max-w-md mx-auto">"A few moments that make GIMA... GIMA."</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4" id="memory-grid">
          ${allItems.map((item, i) => `
            <div class="memory-item relative overflow-hidden rounded-lg glass-card cursor-pointer group aspect-square anim-fade-in-up" 
                 data-index="${i}" data-type="${item.type}" data-src="${item.src}" 
                 style="animation-delay: ${Math.min(i * 50, 1000)}ms;">
              ${item.type === 'video' ? `
                <div class="w-full h-full flex items-center justify-center bg-surface-container">
                  <div class="text-center">
                    <svg class="w-10 h-10 mx-auto text-tertiary/50 mb-1 group-hover:text-tertiary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    <span class="font-label-caps text-label-caps text-on-surface-variant/50">VIDEO</span>
                  </div>
                </div>
              ` : `
                <img src="${item.src}" alt="" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                     onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                <div class="w-full h-full items-center justify-center bg-surface-container hidden">
                  <span class="text-outline text-3xl">✦</span>
                </div>
              `}
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span class="font-label-caps text-label-caps text-on-surface/80">${item.type === 'video' ? '▶ PLAY' : '✦ VIEW'}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="text-center mt-12 anim-fade-in anim-delay-1500">
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${allItems.length} MOMENTS CAPTURED</p>
        </div>
      </div>
    </div>
  `;

  if (!hasSource('memory-orbit')) {
    addStars(10, 'memory-orbit');
  }

  container.querySelectorAll('.memory-item').forEach((item) => {
    item.addEventListener('click', () => {
      const idx = parseInt(item.dataset.index);
      const lightboxItems = allItems.map((i) => ({ src: i.src, type: i.type }));
      openLightbox(lightboxItems, idx);
    });
  });
}
