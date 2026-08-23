import { addStars, completeGame, isGameCompleted } from '../../utils/state.js';
import { prefersReducedMotion } from '../../utils/motion.js';

export function initBubblePop(area) {
  if (!area) return;
  const colors = ['#ffb3ad', '#d4af37', '#a882ff', '#82dca0', '#82b4ff', '#ff82a0'];
  let score = 0;
  const target = 15;

  area.innerHTML = `
    <div class="text-center mb-6">
      <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">POP ${target} BUBBLES</p>
      <p class="font-body-md text-body-md text-on-surface">Score: <span id="bp-score" class="text-tertiary font-bold">0</span> / ${target}</p>
    </div>
    <div id="bp-field" class="relative w-full h-80 md:h-96 rounded-xl overflow-hidden bg-surface-container border border-white/5"></div>
    <div id="bp-complete" class="hidden text-center mt-6 anim-fade-in-scale">
      <p class="text-4xl mb-4">🫧</p>
      <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
      <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
    </div>
  `;

  const field = document.getElementById('bp-field');
  const scoreEl = document.getElementById('bp-score');
  const completeEl = document.getElementById('bp-complete');

  function spawnBubble() {
    if (score >= target) return;
    const bubble = document.createElement('button');
    const size = Math.random() * 30 + 30;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const x = Math.random() * (field.offsetWidth - size);
    const dur = Math.random() * 3000 + 2000;

    bubble.className = 'absolute rounded-full cursor-pointer transition-transform hover:scale-110 active:scale-90';
    bubble.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${x}px; bottom: -${size}px;
      background: radial-gradient(circle at 30% 30%, ${color}cc, ${color}66);
      box-shadow: 0 0 ${size / 3}px ${color}40;
    `;
    bubble.setAttribute('aria-label', 'Pop bubble');

    bubble.addEventListener('click', () => {
      if (prefersReducedMotion()) {
        bubble.remove();
      } else {
        bubble.animate([
          { transform: 'scale(1)', opacity: 1 },
          { transform: 'scale(1.5)', opacity: 0 },
        ], { duration: 200, fill: 'forwards' }).finished.then(() => bubble.remove());
      }
      score++;
      scoreEl.textContent = score;
      if (score >= target) {
        if (!isGameCompleted('bubble-pop')) {
          addStars(5, 'bubble-pop');
          completeGame('bubble-pop');
        }
        completeEl.classList.remove('hidden');
      }
    });

    field.appendChild(bubble);

    if (prefersReducedMotion()) {
      bubble.style.transition = `bottom ${dur}ms linear`;
      requestAnimationFrame(() => { bubble.style.bottom = `${field.offsetHeight + size}px`; });
    } else {
      bubble.animate([
        { transform: `translateY(0)`, opacity: 0.8 },
        { transform: `translateY(-${field.offsetHeight + size * 2}px)`, opacity: 0.3 },
      ], { duration: dur, easing: 'linear', fill: 'forwards' });
    }

    setTimeout(() => bubble.remove(), dur + 100);
  }

  const spawnInterval = setInterval(() => {
    if (score >= target) { clearInterval(spawnInterval); return; }
    spawnBubble();
  }, prefersReducedMotion() ? 500 : 400);

  // Spawn initial bubbles
  for (let i = 0; i < 5; i++) setTimeout(spawnBubble, i * 200);
}
