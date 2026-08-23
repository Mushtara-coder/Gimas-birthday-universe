import { addStars, completeGame, isGameCompleted } from '../../utils/state.js';

const WORDS = [
  { word: 'BIRTHDAY', hint: 'Today we celebrate this!' },
  { word: 'GIMA', hint: 'The birthday girl!' },
  { word: 'UNIVERSE', hint: 'This is GIMA\'s ___' },
  { word: 'CELEBRATE', hint: 'What we\'re doing right now' },
  { word: 'NINETEEN', hint: 'The magic number' },
  { word: 'KINDNESS', hint: 'One of GIMA\'s defining traits' },
];

export function initWordChallenge(area) {
  if (!area) return;
  let currentIdx = 0;
  let score = 0;

  function shuffle(str) {
    const arr = str.split('');
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Make sure it's actually scrambled
    if (arr.join('') === str && str.length > 1) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr.join('');
  }

  function renderWord() {
    const wordObj = WORDS[currentIdx];
    const scrambled = shuffle(wordObj.word);

    area.innerHTML = `
      <div class="text-center mb-8">
        <p class="font-label-caps text-label-caps text-on-surface-variant mb-2">WORD ${currentIdx + 1} OF ${WORDS.length}</p>
        <p class="font-body-md text-body-md text-on-surface">Score: <span class="text-tertiary font-bold">${score}</span></p>
      </div>

      <div class="glass-card rounded-xl p-6 mb-6">
        <p class="font-label-caps text-label-caps text-tertiary mb-4">HINT: ${wordObj.hint}</p>
        <div class="flex flex-wrap justify-center gap-2 mb-6">
          ${scrambled.split('').map((letter, i) => `
            <span class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-surface-container-highest border border-white/10 flex items-center justify-center font-headline-md text-lg text-on-background">${letter}</span>
          `).join('')}
        </div>
        <div class="flex flex-col items-center gap-4">
          <input id="wc-input" type="text" maxlength="${wordObj.word.length}" autocomplete="off" autocapitalize="characters" placeholder="Type your answer..."
                 class="w-full max-w-xs bg-surface-container border border-white/10 rounded-lg px-4 py-3 text-center font-headline-md text-lg text-on-background placeholder:text-on-surface-variant/30 focus:outline-none focus:border-tertiary/50 transition-colors" aria-label="Your answer" />
          <button id="wc-submit" class="portal-btn bg-tertiary/10 border border-tertiary/30 text-tertiary px-6 py-2">SUBMIT</button>
        </div>
        <p id="wc-feedback" class="mt-4 font-body-md text-body-md text-center h-6"></p>
      </div>
    `;

    const input = document.getElementById('wc-input');
    const submitBtn = document.getElementById('wc-submit');
    const feedback = document.getElementById('wc-feedback');

    function check() {
      const answer = input.value.trim().toUpperCase();
      if (answer === wordObj.word) {
        score++;
        feedback.textContent = '✅ Correct!';
        feedback.className = 'mt-4 font-body-md text-body-md text-center h-6 text-green-400';
        setTimeout(() => {
          currentIdx++;
          if (currentIdx >= WORDS.length) {
            if (!isGameCompleted('word-challenge')) {
              addStars(5, 'word-challenge');
              completeGame('word-challenge');
            }
            area.innerHTML = `
              <div class="text-center anim-fade-in-scale">
                <p class="text-4xl mb-4">🔤</p>
                <p class="font-headline-md text-headline-md text-on-background mb-2">COMPLETE!</p>
                <p class="font-body-md text-body-md text-on-surface mb-2">Score: ${score} / ${WORDS.length}</p>
                <p class="font-label-caps text-label-caps text-tertiary">+5 STARS EARNED</p>
              </div>
            `;
          } else {
            renderWord();
          }
        }, 800);
      } else {
        feedback.textContent = '❌ Try again!';
        feedback.className = 'mt-4 font-body-md text-body-md text-center h-6 text-tertiary';
        input.value = '';
        input.focus();
      }
    }

    submitBtn.addEventListener('click', check);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  }

  renderWord();
}
