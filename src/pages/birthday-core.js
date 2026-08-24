import { getState, addStars, visitSection } from '../utils/state.js';
import { prefersReducedMotion, createParticles } from '../utils/motion.js';

export function renderBirthdayCore(container) {
  visitSection('birthday');

  container.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden" id="birthday-page">
      <div id="fireworks-container" class="absolute inset-0 pointer-events-none overflow-hidden"></div>
      <div id="confetti-container" class="absolute inset-0 pointer-events-none overflow-hidden"></div>

      <div class="text-center relative z-10 max-w-lg mx-auto" id="birthday-content">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-6 anim-fade-in-up">CELEBRATION MODE</p>

        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-4 anim-fade-in-up anim-delay-200 text-shadow-glow">
          HAPPY 21ST
        </h1>
        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-4 anim-fade-in-up anim-delay-400 text-shadow-glow">
          BIRTHDAY, GIMA!
        </h1>

        <img src="/gima-hero.jpg" alt="Gima" class="max-w-xs md:max-w-sm rounded-2xl border-2 border-amber-300/40 shadow-lg shadow-amber-500/20 mx-auto my-4 object-cover anim-fade-in-scale anim-delay-500" />

        <p class="text-6xl mb-8 anim-fade-in-scale anim-delay-600">🎉</p>

        <div class="glass-card rounded-xl p-6 md:p-8 mb-8 anim-fade-in-up anim-delay-700">
          <p class="font-body-lg text-body-lg text-on-surface-variant leading-relaxed italic">
            21 years of being <span class="text-tertiary">kind to a fault</span>,
            <span class="text-tertiary">playful</span>,
            <span class="text-tertiary">caring</span>,
            <span class="text-tertiary">gentle</span>,
            <span class="text-tertiary">patient</span>,
            <span class="text-tertiary">warm</span>,
            and <span class="text-tertiary">fun-loving</span>.
          </p>
        </div>

        <div class="flex flex-wrap justify-center gap-3 mb-8 anim-fade-in-up anim-delay-1000">
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">🎵 Music</span>
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">🎮 Games</span>
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">📚 Reading</span>
          <span class="px-4 py-2 rounded-full bg-surface-container-high/50 border border-white/10 font-label-caps text-label-caps text-on-surface-variant">📖 Manhua</span>
        </div>

        <p class="font-body-md text-body-md text-on-surface-variant anim-fade-in anim-delay-1500">
          Here's to you and everything that makes you <span class="text-gold font-semibold">GIMA</span>. ✨
        </p>
      </div>
    </div>
  `;

  if (!getState().starSources.includes('birthday-core')) {
    addStars(5, 'birthday-core');
  }

  if (!prefersReducedMotion()) {
    launchFireworks();
    launchConfetti();
    createParticles(document.getElementById('fireworks-container'), 20, ['#ffb3ad', '#d4af37', '#c0c0c0', '#a882ff']);
  }
}

function launchFireworks() {
  const container = document.getElementById('fireworks-container');
  if (!container) return;

  const colors = ['#ffb3ad', '#d4af37', '#c0c0c0', '#a882ff', '#82dca0'];

  function createFirework() {
    const x = Math.random() * 100;
    const y = Math.random() * 40 + 10;
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < 12; i++) {
      const spark = document.createElement('div');
      const angle = (i / 12) * Math.PI * 2;
      const distance = Math.random() * 60 + 30;
      spark.style.cssText = `
        position: absolute;
        left: ${x}%;
        top: ${y}%;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 0 6px ${color};
        pointer-events: none;
      `;
      container.appendChild(spark);

      spark.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 },
      ], {
        duration: 1000 + Math.random() * 500,
        easing: 'ease-out',
        fill: 'forwards',
      }).finished.then(() => spark.remove());
    }
  }

  createFirework();
  const interval = setInterval(createFirework, 800);
  setTimeout(() => clearInterval(interval), 6000);
}

function launchConfetti() {
  const container = document.getElementById('confetti-container');
  if (!container) return;

  const colors = ['#ffb3ad', '#d4af37', '#c0c0c0', '#a882ff', '#82dca0', '#ff82a0'];

  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const w = Math.random() * 8 + 4;
    const h = Math.random() * 4 + 2;
    confetti.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: -10px;
      width: ${w}px;
      height: ${h}px;
      background: ${color};
      border-radius: 1px;
      pointer-events: none;
    `;
    container.appendChild(confetti);

    const duration = Math.random() * 3000 + 2000;
    const delay = Math.random() * 2000;
    const drift = (Math.random() - 0.5) * 200;

    confetti.animate([
      { transform: `translateY(0) translateX(0) rotate(0deg)`, opacity: 1 },
      { transform: `translateY(${window.innerHeight + 20}px) translateX(${drift}px) rotate(${Math.random() * 720}deg)`, opacity: 0 },
    ], {
      duration,
      delay,
      easing: 'ease-in',
      fill: 'forwards',
    }).finished.then(() => confetti.remove());
  }
}
