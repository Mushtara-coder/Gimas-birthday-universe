import { getState, discoverSecretPlanet, addStars, visitSection } from '../utils/state.js';

export function renderSecretPlanet(container) {
  visitSection('secret-planet');
  const discovered = getState().secretPlanetDiscovered;

  if (discovered) {
    renderRevealed(container);
  } else {
    renderHidden(container);
  }
}

function renderHidden(container) {
  container.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative" id="secret-planet-page">
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-64 h-64 rounded-full bg-tertiary/5 blur-[80px] anim-glow-pulse"></div>
      </div>

      <div class="glass-card rounded-xl p-8 md:p-12 flex flex-col items-center text-center max-w-sm w-full mx-auto relative overflow-hidden anim-portal-open">
        <div class="absolute -top-10 -right-10 w-32 h-32 bg-tertiary/10 rounded-full blur-2xl"></div>
        <div class="w-48 h-48 mb-8 relative flex items-center justify-center" id="planet-silhouette">
          <div class="w-32 h-32 rounded-full bg-surface-container-highest border border-white/5 flex items-center justify-center" style="filter: brightness(0.3) drop-shadow(0 0 20px rgba(255, 179, 173, 0.3));">
            <span class="text-4xl opacity-30">?</span>
          </div>
        </div>
        <h1 class="font-display-lg text-headline-lg-mobile tracking-tighter text-on-background mb-4">???</h1>
        <p class="font-label-caps text-label-caps text-tertiary mb-8 tracking-widest">REWARD: 30 STARS</p>
        <button id="investigate-btn" class="portal-btn bg-surface-container-highest text-tertiary border border-white/10 w-full" aria-label="Investigate the anomaly">
          <span class="flex items-center justify-center gap-2">
            🔍 INVESTIGATE ANOMALY
          </span>
        </button>
      </div>
    </div>
  `;

  document.getElementById('investigate-btn')?.addEventListener('click', () => {
    const silhouette = document.getElementById('planet-silhouette');
    if (silhouette) {
      const inner = silhouette.querySelector('div');
      if (inner) {
        inner.style.filter = 'brightness(1) drop-shadow(0 0 40px rgba(255, 179, 173, 0.8))';
        inner.style.transition = 'filter 1.5s ease-in-out';
      }
    }

    setTimeout(() => {
      discoverSecretPlanet();
      addStars(30, 'secret-planet');
      renderRevealed(container);
    }, 1500);
  });
}

function renderRevealed(container) {
  container.innerHTML = `
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-md mx-auto">
        <div class="text-center w-full mb-8 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary mb-2 anim-glow-pulse tracking-[0.3em]">YOU FOUND THE SECRET PLANET 👀</p>
          <h1 class="font-display-lg text-headline-lg-mobile tracking-tighter text-on-background text-shadow-glow">THE GREAT CAT & RAT ARCHIVES 🐱🐀</h1>
        </div>

        <!-- Header Image -->
        <div class="w-full h-48 md:h-64 rounded-xl overflow-hidden glass-card relative mb-8 anim-fade-in-scale anim-delay-300">
          <div class="absolute inset-0 bg-gradient-to-br from-tertiary/20 via-surface to-surface"></div>
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="flex items-center gap-6">
              <div class="text-5xl">🐱</div>
              <div class="text-2xl text-tertiary/40">❤️</div>
              <div class="text-5xl">🐀</div>
            </div>
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent"></div>
        </div>

        <!-- CAT VS RAT Section -->
        <div class="glass-card rounded-xl p-6 relative overflow-hidden mb-6 border-l-4 border-l-tertiary anim-fade-in-up anim-delay-500">
          <h2 class="font-headline-md text-headline-md text-on-background mb-4 flex items-center gap-3">
            <span class="text-tertiary">⚔️</span>
            CAT VS. RAT
          </h2>
          <p class="font-body-md text-body-md text-on-surface-variant mb-6">
            Initial diplomatic relations between the feline and rodent sectors were fraught with tension, tactical ambushes, and territorial disputes over the warmth of the central reactor core.
          </p>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-surface-container rounded-lg p-4 flex flex-col items-center justify-center text-center border border-white/5">
              <span class="text-2xl mb-2">🐾</span>
              <span class="font-label-caps text-label-caps text-on-surface">Tactical Superiority</span>
            </div>
            <div class="bg-surface-container rounded-lg p-4 flex flex-col items-center justify-center text-center border border-white/5">
              <span class="text-2xl mb-2">💨</span>
              <span class="font-label-caps text-label-caps text-on-surface">Evasive Maneuvers</span>
            </div>
          </div>
        </div>

        <!-- Transition -->
        <div class="flex justify-center py-4 anim-fade-in anim-delay-700">
          <div class="w-[1px] h-16 bg-gradient-to-b from-tertiary to-transparent relative">
            <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-tertiary shadow-glow-tertiary"></div>
          </div>
        </div>

        <!-- CLOSE SIBLINGS Section -->
        <div class="glass-card rounded-xl p-6 relative overflow-hidden mb-8 border-r-4 border-r-tertiary anim-fade-in-up anim-delay-1000">
          <div class="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl"></div>
          <h2 class="font-headline-md text-headline-md text-on-background mb-4 flex items-center gap-3 justify-end">
            CLOSE SIBLINGS ❤️
            <span class="text-tertiary">❤️</span>
          </h2>
          <p class="font-body-md text-body-md text-on-surface-variant mb-6 text-right">
            Archival records confirm a paradigm shift. Hostilities ceased, replaced by an unbreakable bond, shared rations, and synchronized sleep cycles in the zero-g habitation pods.
          </p>
          <div class="w-full h-40 rounded-lg overflow-hidden border border-white/10 relative">
            <div class="absolute inset-0 bg-gradient-to-tr from-tertiary/10 via-surface to-surface"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="flex items-center gap-4">
                <div class="text-3xl">🐱</div>
                <div class="w-16 h-px bg-gradient-to-r from-tertiary/50 to-tertiary/50"></div>
                <div class="text-3xl">❤️</div>
                <div class="w-16 h-px bg-gradient-to-r from-tertiary/50 to-tertiary/50"></div>
                <div class="text-3xl">🐀</div>
              </div>
            </div>
            <div class="absolute inset-0 bg-gradient-to-tr from-surface/80 to-transparent"></div>
            <div class="absolute bottom-3 left-4">
              <span class="font-label-caps text-label-caps text-tertiary">STATUS: INSEPARABLE</span>
            </div>
          </div>
        </div>

        <div class="text-center mt-8 anim-fade-in anim-delay-1500">
          <p class="font-body-md text-body-md text-on-surface-variant italic">
            "After years of unnecessary sibling warfare, a peace treaty was eventually signed."
          </p>
        </div>
      </div>
    </div>
  `;
}
