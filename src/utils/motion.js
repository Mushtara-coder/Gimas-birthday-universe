let _reducedMotion = null;

export function prefersReducedMotion() {
  if (_reducedMotion === null) {
    _reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
      _reducedMotion = e.matches;
    });
  }
  return _reducedMotion;
}

export function safeAnimate(element, animation, duration) {
  if (prefersReducedMotion()) {
    element.style.opacity = '1';
    element.style.transform = 'none';
    return Promise.resolve();
  }
  return element.animate(animation, { duration, fill: 'forwards' }).finished;
}

export function createParticles(container, count, colors) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * 2 + 2;
    Object.assign(particle.style, {
      position: 'absolute',
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      backgroundColor: color,
      left: `${x}%`,
      bottom: '0',
      opacity: '0.6',
      pointerEvents: 'none',
    });
    container.appendChild(particle);
    particle.animate([
      { transform: 'translateY(0) scale(1)', opacity: 0.6 },
      { transform: `translateY(-${Math.random() * 200 + 100}px) scale(0)`, opacity: 0 },
    ], {
      duration: duration * 1000,
      delay: delay * 1000,
      fill: 'forwards',
    }).finished.then(() => particle.remove());
  }
}
