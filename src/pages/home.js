import { visitSection } from '../utils/state.js';
import { prefersReducedMotion } from '../utils/motion.js';

export function renderHome(container) {
  visitSection('home');

  container.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative overflow-hidden" id="home-page">
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-4 h-4 rounded-full bg-white/80 shadow-[0_0_30px_10px_rgba(255,255,255,0.3)] anim-glow-pulse"></div>
      </div>

      <div class="text-center relative z-10 max-w-lg mx-auto space-y-8" id="home-content">
        <div class="anim-fade-in-up anim-delay-500">
          <div class="w-16 h-16 mx-auto mb-8 rounded-full border border-white/20 flex items-center justify-center" style="background: radial-gradient(circle, rgba(30,60,120,0.4), rgba(10,10,10,0.8));">
            <div class="w-8 h-8 rounded-full" style="background: radial-gradient(circle at 30% 30%, #4a90d9, #1a5c3a 40%, #c2a64e 60%, #8b6f47);"></div>
          </div>
        </div>

        <div class="anim-fade-in-up anim-delay-1000">
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">19 YEARS.</h1>
        </div>

        <div class="anim-fade-in-up anim-delay-1500">
          <p class="font-headline-md text-headline-md text-on-surface-variant">COUNTLESS MEMORIES.</p>
        </div>

        <div class="anim-fade-in-up anim-delay-2000">
          <p class="font-headline-md text-headline-md text-on-surface-variant">SO MANY PEOPLE CHEERING FOR YOU.</p>
        </div>

        <div class="anim-fade-in-up anim-delay-2500">
          <p class="font-body-lg text-body-lg text-on-surface-variant italic">AND THIS IS ONLY THE BEGINNING.</p>
        </div>

        <div class="pt-8 anim-fade-in-up anim-delay-3000">
          <div class="w-12 h-px bg-white/20 mx-auto mb-8"></div>
          <h2 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background text-shadow-glow mb-4">HAPPY 19TH BIRTHDAY, GIMA ❤️</h2>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">
            "From your family, your friends, and everyone lucky enough to know you."
          </p>
        </div>
      </div>
    </div>
  `;
}
