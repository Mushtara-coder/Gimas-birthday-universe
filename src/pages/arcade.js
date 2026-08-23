import { visitSection } from '../utils/state.js';
import { navigate } from '../utils/router.js';

const GAMES = [
  { id: 'bubble-pop', label: 'Birthday Bubble Pop', icon: '🫧', desc: 'Pop the bubbles!' },
  { id: 'word-challenge', label: 'Word Challenge', icon: '🔤', desc: 'Unscramble the word' },
  { id: 'sudoku', label: 'Birthday Sudoku', icon: '🔢', desc: 'Fill the grid' },
  { id: 'ball-sort', label: 'Ball Sort', icon: '🎱', desc: 'Sort the colors' },
  { id: 'pics-word', label: '4 Pics 1 Word', icon: '🖼️', desc: 'Guess the word' },
  { id: 'maze', label: 'Birthday Maze', icon: '🏁', desc: 'Find the exit' },
];

export function renderArcade(container) {
  visitSection('arcade');

  container.innerHTML = `
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🎮 GIMA'S ARCADE</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">CHOOSE A GAME</h1>
          <p class="font-body-md text-body-md text-on-surface-variant">Earn Birthday Stars by completing games!</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          ${GAMES.map((game, i) => `
            <button class="arcade-card glass-card rounded-xl p-6 text-center hover:scale-105 transition-all duration-300 group anim-fade-in-up"
                    data-game="${game.id}" style="animation-delay: ${i * 100}ms;" aria-label="Play ${game.label}">
              <span class="text-4xl mb-3 block group-hover:scale-110 transition-transform">${game.icon}</span>
              <h3 class="font-body-md text-body-md text-on-surface mb-1">${game.label}</h3>
              <p class="font-label-caps text-label-caps text-on-surface-variant">${game.desc}</p>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('.arcade-card').forEach((card) => {
    card.addEventListener('click', () => {
      navigate(`arcade/${card.dataset.game}`);
    });
  });
}

export function renderGame(container, gameId) {
  const game = GAMES.find((g) => g.id === gameId);
  if (!game) {
    navigate('arcade');
    return;
  }

  container.innerHTML = `
    <div class="min-h-screen px-5 py-8 md:px-16 lg:px-32" id="game-container">
      <div class="max-w-lg mx-auto">
        <div class="flex items-center justify-between mb-8">
          <button id="back-btn" class="portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface-variant text-xs px-4 py-2">← BACK</button>
          <div class="text-center">
            <span class="text-2xl">${game.icon}</span>
            <h2 class="font-label-caps text-label-caps text-on-surface">${game.label}</h2>
          </div>
          <div class="w-20"></div>
        </div>
        <div id="game-area"></div>
      </div>
    </div>
  `;

  document.getElementById('back-btn')?.addEventListener('click', () => navigate('arcade'));

  return document.getElementById('game-area');
}
