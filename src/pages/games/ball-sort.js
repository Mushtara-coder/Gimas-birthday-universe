import { addStars, completeGame, isGameCompleted } from '../../utils/state.js';

const COLORS = ['#ffb3ad', '#a882ff', '#82dca0', '#d4af37'];

export function initBallSort(area) {
  if (!area) return;

  let tubes = createPuzzle();
  let selected = null;
  let moves = 0;

  function createPuzzle() {
    const balls = [...COLORS, ...COLORS]; // 2 of each
    for (let i = balls.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [balls[i], balls[j]] = [balls[j], balls[i]];
    }
    // Split into 3 tubes (2 with 3 balls each, 1 empty for sorting... but need more space)
    // Actually: 3 tubes with balls, 1 empty. 4 balls each.
    return [
      balls.slice(0, 3), // tube 0: 3 balls
      balls.slice(3, 6), // tube 1: 3 balls
      balls.slice(6, 8), // tube 2: 2 balls
      [],                 // tube 3: empty (4th tube)
    ];
  }

  function isSolved() {
    return tubes.every((tube) => {
      if (tube.length === 0) return true;
      if (tube.length !== 4) return false;
      return tube.every((b) => b === tube[0]);
    });
  }

  function render() {
    area.innerHTML = `
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">SORT THE BALLS BY COLOR</p>
        <p class="font-body-md text-body-md text-on-surface">Moves: <span class="text-tertiary font-bold">${moves}</span></p>
      </div>
      <div class="flex justify-center gap-3 md:gap-4 mb-6" id="bs-tubes">
        ${tubes.map((tube, ti) => `
          <div class="flex flex-col items-center gap-0 cursor-pointer" data-tube="${ti}" aria-label="Tube ${ti + 1}">
            <div class="w-16 md:w-20 h-48 md:h-56 rounded-b-xl border border-white/10 bg-surface-container flex flex-col-reverse items-center justify-start p-1 gap-1 ${selected === ti ? 'border-tertiary/50 shadow-glow-tertiary' : ''}">
              ${tube.map((color, bi) => `
                <div class="w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer transition-all duration-200 hover:scale-110" 
                     style="background: radial-gradient(circle at 30% 30%, ${color}, ${color}99); box-shadow: 0 0 8px ${color}40;"
                     data-ball="${bi}" aria-label="Ball"></div>
              `).join('')}
            </div>
            <span class="font-label-caps text-label-caps text-on-surface-variant/40 mt-2">${ti + 1}</span>
          </div>
        `).join('')}
      </div>
    `;

    area.querySelectorAll('[data-tube]').forEach((el) => {
      el.addEventListener('click', () => handleTubeClick(parseInt(el.dataset.tube)));
    });

    if (isSolved()) {
      if (!isGameCompleted('ball-sort')) {
        addStars(5, 'ball-sort');
        completeGame('ball-sort');
      }
      setTimeout(() => {
        area.innerHTML = `
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🎱</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">SORTED!</p>
            <p class="font-body-md text-body-md text-on-surface mb-2">Moves: ${moves}</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `;
      }, 300);
    }
  }

  function handleTubeClick(ti) {
    if (selected === null) {
      if (tubes[ti].length > 0) {
        selected = ti;
        render();
      }
    } else {
      if (selected === ti) {
        selected = null;
        render();
        return;
      }
      const selectedTube = tubes[selected];
      const targetTube = tubes[ti];
      const topBall = selectedTube[selectedTube.length - 1];

      if (targetTube.length === 0 || targetTube[targetTube.length - 1] === topBall) {
        if (targetTube.length < 4) {
          targetTube.push(selectedTube.pop());
          moves++;
          selected = null;
          render();
        } else {
          selected = null;
          render();
        }
      } else {
        // Can't place here, select this tube instead if it has balls
        if (tubes[ti].length > 0) {
          selected = ti;
        } else {
          selected = null;
        }
        render();
      }
    }
  }

  render();
}
