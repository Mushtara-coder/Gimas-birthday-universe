import { addStars, completeGame, isGameCompleted } from '../../utils/state.js';

// Simple 4x4 Sudoku with numbers 1-4
const PUZZLES = [
  { grid: [[1,0,0,4],[0,4,1,0],[0,1,4,0],[4,0,0,1]], solution: [[1,3,2,4],[2,4,1,3],[3,1,4,2],[4,2,3,1]] },
];

export function initSudoku(area) {
  if (!area) return;
  const puzzle = PUZZLES[0];
  const grid = puzzle.grid.map((row) => [...row]);
  const solution = puzzle.solution;

  area.innerHTML = `
    <div class="text-center mb-6">
      <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">FILL THE 4×4 GRID</p>
      <p class="font-body-sm text-sm text-on-surface-variant">Each row, column, and 2×2 box must contain 1-4 (no repeats)</p>
    </div>
    <div class="flex justify-center mb-6">
      <div class="grid grid-cols-4 gap-1 w-fit" id="sudoku-grid">
        ${grid.map((row, r) => row.map((val, c) => {
          const isPreset = puzzle.grid[r][c] !== 0;
          return `<input type="number" min="1" max="5" value="${val || ''}" 
            ${isPreset ? 'disabled' : ''} data-row="${r}" data-col="${c}"
            class="w-14 h-14 md:w-16 md:h-16 text-center font-headline-md text-lg rounded-lg border transition-colors
            ${isPreset 
              ? 'bg-surface-container-high border-white/10 text-on-background cursor-default' 
              : 'bg-surface-container border-white/5 text-tertiary focus:outline-none focus:border-tertiary/50'}" 
            aria-label="Row ${r + 1}, Column ${c + 1}" />`;
        }).join('')).join('')}
      </div>
    </div>
    <div class="text-center">
      <button id="sudoku-check" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary px-6 py-2">CHECK</button>
      <p id="sudoku-feedback" class="mt-4 font-body-md text-body-md h-6"></p>
    </div>
  `;

  document.getElementById('sudoku-check')?.addEventListener('click', () => {
    const inputs = area.querySelectorAll('input[type="number"]');
    let valid = true;
    const current = [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];

    inputs.forEach((input) => {
      const r = parseInt(input.dataset.row);
      const c = parseInt(input.dataset.col);
      const val = parseInt(input.value);
      if (!val || val < 1 || val > 4) { valid = false; return; }
      current[r][c] = val;
    });

    if (!valid) {
      document.getElementById('sudoku-feedback').textContent = 'Fill all cells with numbers 1-4.';
      document.getElementById('sudoku-feedback').className = 'mt-4 font-body-md text-body-md h-6 text-tertiary';
      return;
    }

    // Check solution
    let correct = true;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (current[r][c] !== solution[r][c]) correct = false;
      }
    }

    const feedback = document.getElementById('sudoku-feedback');
    if (correct) {
      feedback.textContent = '✅ Perfect!';
      feedback.className = 'mt-4 font-body-md text-body-md h-6 text-green-400';
      if (!isGameCompleted('sudoku')) {
        addStars(5, 'sudoku');
        completeGame('sudoku');
      }
      setTimeout(() => {
        area.innerHTML = `
          <div class="text-center anim-fade-in-scale">
            <p class="text-4xl mb-4">🔢</p>
            <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
            <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
          </div>
        `;
      }, 800);
    } else {
      feedback.textContent = '❌ Not quite right. Try again!';
      feedback.className = 'mt-4 font-body-md text-body-md h-6 text-tertiary';
    }
  });
}
