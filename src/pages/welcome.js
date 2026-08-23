import { navigate } from '../utils/router.js';
import { getState, unlockSection } from '../utils/state.js';

export function renderWelcome(container) {
  const state = getState();
  if (state.visitedSections.length > 0 && state.unlockedSections.includes('hub')) {
    navigate('hub');
    return;
  }

  container.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center px-5 relative overflow-hidden" id="welcome-page">
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-[600px] h-[600px] rounded-full bg-tertiary/5 blur-[100px]"></div>
      </div>

      <div class="text-center relative z-10 max-w-lg mx-auto" id="welcome-content" style="opacity:0; transform: scale(0.95);">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-6 anim-fade-in-up anim-delay-300">WELCOME TO</p>

        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-2 anim-fade-in-up anim-delay-500">
          GIMA'S
        </h1>
        <h1 class="font-display-lg text-headline-lg md:text-display-lg tracking-tighter text-on-background mb-8 anim-fade-in-up anim-delay-700 text-shadow-glow">
          UNIVERSE
        </h1>

        <p class="font-body-lg text-body-lg text-on-surface-variant mb-12 italic font-headline-md anim-fade-in-up anim-delay-1000">
          "A little corner of the internet created just for you."
        </p>

        <button id="enter-btn" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary hover:bg-tertiary/20 anim-fade-in-up anim-delay-1500 mx-auto" aria-label="Enter your universe">
          <span class="flex items-center gap-3">
            🚀 ENTER YOUR UNIVERSE
          </span>
        </button>
      </div>

      <div class="absolute bottom-8 left-0 right-0 text-center anim-fade-in anim-delay-2000">
        <p class="font-label-caps text-label-caps text-on-surface-variant/30 tracking-widest">HAPPY 19TH BIRTHDAY</p>
      </div>
    </div>
  `;

  const content = document.getElementById('welcome-content');
  requestAnimationFrame(() => {
    content.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    content.style.opacity = '1';
    content.style.transform = 'scale(1)';
  });

  const enterBtn = document.getElementById('enter-btn');
  enterBtn?.addEventListener('click', () => {
    unlockSection('hub');
    const page = document.getElementById('welcome-page');
    if (page) {
      page.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      page.style.opacity = '0';
      page.style.transform = 'scale(1.05)';
      setTimeout(() => navigate('hub'), 600);
    } else {
      navigate('hub');
    }
  });
}
