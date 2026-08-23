export function lazyLoadImage(img) {
  if (!img) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.dataset.src) {
          el.src = el.dataset.src;
          el.removeAttribute('data-src');
        }
        el.classList.add('loaded');
        observer.unobserve(el);
      }
    });
  }, { rootMargin: '200px' });
  observer.observe(img);
  return observer;
}

export function createImageWithFallback(src, alt) {
  const img = document.createElement('img');
  img.alt = alt || '';
  img.loading = 'lazy';
  img.src = src;
  img.onerror = function () {
    this.style.display = 'none';
    const placeholder = document.createElement('div');
    placeholder.className = 'flex items-center justify-center bg-surface-container rounded-lg';
    placeholder.innerHTML = '<span class="text-outline text-4xl">✦</span>';
    this.parentNode?.replaceChild(placeholder, this);
  };
  return img;
}

export function createVideoThumbnail(videoSrc) {
  const container = document.createElement('div');
  container.className = 'relative group cursor-pointer';
  container.innerHTML = `
    <div class="w-full aspect-video bg-surface-container rounded-lg flex items-center justify-center">
      <div class="text-center">
        <svg class="w-12 h-12 mx-auto text-tertiary/60 mb-2" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z"/>
        </svg>
        <span class="font-label-caps text-label-caps text-on-surface-variant">VIDEO</span>
      </div>
    </div>
  `;
  container.dataset.videoSrc = videoSrc;
  return container;
}
