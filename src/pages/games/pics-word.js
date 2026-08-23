import { addStars, completeGame, isGameCompleted } from '../../utils/state.js';

const PUZZLES = [
  {
    images: ['🎵', '🎂', '🎁', '🌟'],
    answer: 'BIRTHDAY',
    options: ['BIRTHDAY', 'CELEBRATE', 'PARTY', 'GIFT'],
  },
  {
    images: ['🎮', '🎯', '🏆', '⭐'],
    answer: 'ARCADE',
    options: ['GAMES', 'ARCADE', 'PLAY', 'SPORT'],
  },
  {
    images: ['📖', '✨', '🐉', '⚔️'],
    answer: 'MANHUA',
    options: ['NOVEL', 'COMIC', 'MANHUA', 'STORY'],
  },
  {
    images: ['🎵', '🎧', '🎤', '🎶'],
    answer: 'MUSIC',
    options: ['SOUND', 'MUSIC', 'SING', 'BEAT'],
  },
];

export function initPicsWord(area) {
  if (!area) return;
  let currentIdx = 0;
  let score = 0;

  function renderPuzzle() {
    const puzzle = PUZZLES[currentIdx];

    area.innerHTML = `
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">PUZZLE ${currentIdx + 1} OF ${PUZZLES.length}</p>
        <p class="font-body-md text-body-md text-on-surface">Score: <span class="text-tertiary font-bold">${score}</span></p>
      </div>

      <div class="grid grid-cols-2 gap-3 mb-6 max-w-xs mx-auto">
        ${puzzle.images.map((img) => `
          <div class="glass-card rounded-xl aspect-square flex items-center justify-center text-4xl md:text-5xl border border-white/5">
            ${img}
          </div>
        `).join('')}
      </div>

      <div class="flex flex-wrap justify-center gap-3" id="pw-options">
        ${puzzle.options.map((opt) => `
          <button class="pw-option portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface px-4 py-2 text-sm" data-option="${opt}">${opt}</button>
        `).join('')}
      </div>

      <p id="pw-feedback" class="mt-4 font-body-md text-body-md text-center h-6"></p>
    `;

    area.querySelectorAll('.pw-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        const answer = btn.dataset.option;
        const feedback = document.getElementById('pw-feedback');

        if (answer === puzzle.answer) {
          score++;
          feedback.textContent = '✅ Correct!';
          feedback.className = 'mt-4 font-body-md text-body-md text-center h-6 text-green-400';

          area.querySelectorAll('.pw-option').forEach((b) => b.classList.add('opacity-30', 'pointer-events-none'));
          btn.classList.remove('opacity-30');
          btn.classList.add('ring-2', 'ring-green-400');

          setTimeout(() => {
            currentIdx++;
            if (currentIdx >= PUZZLES.length) {
              if (!isGameCompleted('pics-word')) {
                addStars(5, 'pics-word');
                completeGame('pics-word');
              }
              area.innerHTML = `
                <div class="text-center anim-fade-in-scale">
                  <p class="text-4xl mb-4">🖼️</p>
                  <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
                  <p class="font-body-md text-body-md text-on-surface mb-2">Score: ${score} / ${PUZZLES.length}</p>
                  <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
                </div>
              `;
            } else {
              renderPuzzle();
            }
          }, 800);
        } else {
          feedback.textContent = '❌ Try again!';
          feedback.className = 'mt-4 font-body-md text-body-md text-center h-6 text-tertiary';
          btn.classList.add('opacity-30', 'pointer-events-none');
        }
      });
    });
  }

  renderPuzzle();
}
