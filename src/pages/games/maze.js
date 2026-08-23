import { addStars, completeGame, isGameCompleted } from '../../utils/state.js';
import { prefersReducedMotion } from '../../utils/motion.js';

const MAZE_SIZE = 7;

export function initMaze(area) {
  if (!area) return;

  const maze = generateMaze(MAZE_SIZE, MAZE_SIZE);
  let playerPos = { r: 0, c: 0 };
  const exitPos = { r: MAZE_SIZE - 1, c: MAZE_SIZE - 1 };
  let moves = 0;

  function render() {
    area.innerHTML = `
      <div class="text-center mb-6">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">FIND THE EXIT 🏁</p>
        <p class="font-body-md text-body-md text-on-surface">Moves: <span class="text-tertiary font-bold">${moves}</span></p>
      </div>
      <div class="flex justify-center mb-4">
        <div class="grid gap-0.5 w-fit" style="grid-template-columns: repeat(${MAZE_SIZE}, 1fr);" id="maze-grid">
          ${maze.map((row, r) => row.map((cell, c) => {
            const isPlayer = r === playerPos.r && c === playerPos.c;
            const isExit = r === exitPos.r && c === exitPos.c;
            const walls = cell;
            const borders = [
              walls.n ? 'border-t' : '',
              walls.s ? 'border-b' : '',
              walls.e ? 'border-r' : '',
              walls.w ? 'border-l' : '',
            ].filter(Boolean).join(' ');

            return `<div class="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center relative ${borders} border-white/20 bg-surface-container">
              ${isPlayer ? '<div class="w-6 h-6 md:w-7 md:h-7 rounded-full bg-tertiary shadow-glow-tertiary"></div>' : ''}
              ${isExit && !isPlayer ? '<span class="text-lg">🏁</span>' : ''}
            </div>`;
          }).join('')).join('')}
        </div>
      </div>
      <div class="flex justify-center gap-2 mt-4">
        <button id="maze-up" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move up">↑</button>
      </div>
      <div class="flex justify-center gap-2">
        <button id="maze-left" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move left">←</button>
        <button id="maze-down" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move down">↓</button>
        <button id="maze-right" class="w-12 h-12 rounded-lg bg-surface-container-high border border-white/10 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors" aria-label="Move right">→</button>
      </div>
    `;

    document.getElementById('maze-up')?.addEventListener('click', () => move('n'));
    document.getElementById('maze-left')?.addEventListener('click', () => move('w'));
    document.getElementById('maze-down')?.addEventListener('click', () => move('s'));
    document.getElementById('maze-right')?.addEventListener('click', () => move('e'));
  }

  function move(dir) {
    const cell = maze[playerPos.r][playerPos.c];
    const dirs = { n: 'n', s: 's', e: 'e', w: 'w' };
    const opposites = { n: 's', s: 'n', e: 'w', w: 'e' };

    if (!cell[dir]) {
      const nr = playerPos.r + (dir === 's' ? 1 : dir === 'n' ? -1 : 0);
      const nc = playerPos.c + (dir === 'e' ? 1 : dir === 'w' ? -1 : 0);
      if (nr >= 0 && nr < MAZE_SIZE && nc >= 0 && nc < MAZE_SIZE) {
        playerPos = { r: nr, c: nc };
        moves++;
        render();
        checkWin();
      }
    }
  }

  function checkWin() {
    if (playerPos.r === exitPos.r && playerPos.c === exitPos.c) {
      if (!isGameCompleted('maze')) {
        addStars(5, 'maze');
        completeGame('maze');
      }
      setTimeout(() => {
        area.innerHTML = `
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🏁</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">ESCAPED!</p>
            <p class="font-body-md text-body-md text-on-surface mb-2">Moves: ${moves}</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `;
      }, 300);
    }
  }

  // Keyboard support
  document.addEventListener('keydown', function handler(e) {
    if (!document.getElementById('maze-grid')) {
      document.removeEventListener('keydown', handler);
      return;
    }
    const map = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e' };
    if (map[e.key]) { e.preventDefault(); move(map[e.key]); }
  });

  render();
}

function generateMaze(rows, cols) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    grid[r] = [];
    for (let c = 0; c < cols; c++) {
      grid[r][c] = { n: true, s: true, e: true, w: true, visited: false };
    }
  }

  // Recursive backtracker
  const stack = [];
  const start = grid[0][0];
  start.visited = true;
  stack.push({ r: 0, c: 0 });

  while (stack.length > 0) {
    const { r, c } = stack[stack.length - 1];
    const neighbors = [];
    if (r > 0 && !grid[r - 1][c].visited) neighbors.push({ r: r - 1, c, dir: 'n' });
    if (r < rows - 1 && !grid[r + 1][c].visited) neighbors.push({ r: r + 1, c, dir: 's' });
    if (c < cols - 1 && !grid[r][c + 1].visited) neighbors.push({ r, c: c + 1, dir: 'e' });
    if (c > 0 && !grid[r][c - 1].visited) neighbors.push({ r, c: c - 1, dir: 'w' });

    if (neighbors.length === 0) {
      stack.pop();
    } else {
      const next = neighbors[Math.floor(Math.random() * neighbors.length)];
      const opposites = { n: 's', s: 'n', e: 'w', w: 'e' };
      grid[r][c][next.dir] = false;
      grid[next.r][next.c][opposites[next.dir]] = false;
      grid[next.r][next.c].visited = true;
      stack.push({ r: next.r, c: next.c });
    }
  }

  return grid;
}
