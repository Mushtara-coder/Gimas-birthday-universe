import { visitSection, addStars, hasSource } from '../utils/state.js';
import { prefersReducedMotion } from '../utils/motion.js';

const CHAPTERS = [
  {
    id: 'awakening',
    title: 'THE AWAKENING REALM',
    subtitle: 'Chapter 19 — The Birthday Quest',
    unlockText: 'CHAPTER UNLOCKED!',
    panels: [
      {
        bg: 'from-purple-900/30 via-surface to-surface',
        shape: 'sphere',
        shapeColor: 'rgba(168, 130, 255, 0.3)',
        text: 'In the vast cosmos of another year, a new light begins to stir...',
        speaker: null,
      },
      {
        bg: 'from-purple-900/20 via-tertiary-container/10 to-surface',
        shape: 'rings',
        shapeColor: 'rgba(168, 130, 255, 0.2)',
        text: 'The universe whispers: "Today, we celebrate a soul of kindness."',
        speaker: 'Narrator',
      },
      {
        bg: 'from-purple-900/20 via-surface to-surface',
        shape: 'burst',
        shapeColor: 'rgba(255, 179, 173, 0.3)',
        text: 'And so the Birthday Quest begins — a journey through 19 realms of wonder.',
        speaker: null,
        levelUp: true,
      },
    ],
  },
  {
    id: 'speed',
    title: 'THE SPEED REALM',
    subtitle: 'Racing Through Memories',
    unlockText: 'NEW CHAPTER!',
    panels: [
      {
        bg: 'from-green-900/30 via-surface to-surface',
        shape: 'lines',
        shapeColor: 'rgba(130, 220, 160, 0.3)',
        text: 'Through the corridors of time, memories flash like streaks of light.',
        speaker: 'Narrator',
      },
      {
        bg: 'from-green-900/20 via-surface to-surface',
        shape: 'particles',
        shapeColor: 'rgba(130, 220, 160, 0.2)',
        text: 'Games played, songs sung, pages turned, chapters read...',
        speaker: null,
      },
      {
        bg: 'from-green-900/20 via-tertiary-container/10 to-surface',
        shape: 'trail',
        shapeColor: 'rgba(212, 175, 55, 0.3)',
        text: 'Every moment a stepping stone, every challenge overcome with grace.',
        speaker: 'Narrator',
        levelUp: true,
      },
    ],
  },
  {
    id: 'fairytale',
    title: 'THE FAIRYTALE REALM',
    subtitle: 'Where Dreams Take Shape',
    unlockText: 'FINAL CHAPTER!',
    panels: [
      {
        bg: 'from-pink-900/30 via-surface to-surface',
        shape: 'stars',
        shapeColor: 'rgba(255, 179, 173, 0.3)',
        text: 'In this realm, kindness is the magic that opens every door.',
        speaker: 'Narrator',
      },
      {
        bg: 'from-pink-900/20 via-surface to-surface',
        shape: 'glow',
        shapeColor: 'rgba(255, 179, 173, 0.2)',
        text: '"You have taught me that strength does not necessarily lie in loudness."',
        speaker: 'The Stars',
      },
      {
        bg: 'from-pink-900/20 via-gold/10 to-surface',
        shape: 'crown',
        shapeColor: 'rgba(212, 175, 55, 0.4)',
        text: 'And with every year, the story grows more beautiful.',
        speaker: null,
        isFinal: true,
      },
    ],
  },
];

let currentChapter = 0;
let currentPanel = 0;
let claimed = false;
let viewedPanels = new Set();

function panelKey(ci, pi) {
  return `${ci}-${pi}`;
}

export function renderManhuaRealm(container) {
  visitSection('manhua');
  currentChapter = 0;
  currentPanel = 0;
  claimed = hasSource('manhua-realm');
  viewedPanels = new Set();

  container.innerHTML = `
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-2xl mx-auto">
        <div class="text-center mb-8 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">📖 MANHUA REALM</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">CHAPTER 19</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">THE BIRTHDAY QUEST</p>
        </div>

        <div id="chapter-selector" class="flex gap-2 justify-center mb-10 anim-fade-in-up anim-delay-200">
          ${CHAPTERS.map((ch, ci) => `
            <button data-chapter-btn="${ci}"
              class="chapter-tab px-4 py-2 rounded-full font-label-caps text-label-caps tracking-wider transition-all duration-300 border
              ${ci === currentChapter ? 'bg-tertiary/20 border-tertiary/40 text-tertiary scale-105' : 'bg-surface-container/40 border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:border-white/10'}">
              ${ch.title.replace('THE ', '').replace(' REALM', '')}
            </button>
          `).join('')}
        </div>

        <div id="chapter-header" class="mb-6 anim-fade-in-up anim-delay-300"></div>

        <div id="comic-viewport" class="relative overflow-hidden rounded-2xl border border-white/5 bg-surface-container/20 mb-8" style="min-height: 320px;">
          <div id="panel-container" class="transition-transform duration-500 ease-out"></div>
          <div id="unlock-overlay" class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-500 z-20">
            <div class="unlock-badge text-center">
              <p class="font-headline-md text-headline-md text-gold drop-shadow-[0_0_20px_rgba(212,175,55,0.6)] tracking-wider"></p>
            </div>
          </div>
        </div>

        <div id="panel-nav" class="flex items-center justify-between mb-6">
          <button id="prev-panel" class="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container/40 border border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-300 font-label-caps text-label-caps tracking-wider disabled:opacity-30 disabled:pointer-events-none">
            <span class="text-lg">←</span> PREV
          </button>
          <div id="panel-dots" class="flex gap-2"></div>
          <button id="next-panel" class="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container/40 border border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-300 font-label-caps text-label-caps tracking-wider disabled:opacity-30 disabled:pointer-events-none">
            NEXT <span class="text-lg">→</span>
          </button>
        </div>

        <div id="progress-bar" class="w-full h-1 bg-surface-container/40 rounded-full overflow-hidden mb-16">
          <div id="progress-fill" class="h-full bg-gradient-to-r from-tertiary to-gold rounded-full transition-all duration-500 ease-out" style="width: 0%"></div>
        </div>

        <div id="completion-banner" class="hidden"></div>
      </div>
    </div>
  `;

  renderChapterHeader();
  renderCurrentPanel();
  updateNavButtons();
  updateProgress();
  bindEvents();

  if (!claimed) {
    addStars(10, 'manhua-realm');
  }
}

function renderChapterHeader() {
  const ch = CHAPTERS[currentChapter];
  const el = document.getElementById('chapter-header');
  el.innerHTML = `
    <div class="flex items-center gap-3 mb-2">
      <span class="w-8 h-8 rounded-full bg-tertiary/10 border border-tertiary/20 flex items-center justify-center text-tertiary font-label-caps text-label-caps">${currentChapter + 1}</span>
      <div>
        <h2 class="font-headline-md text-headline-md text-on-background">${ch.title}</h2>
        <p class="font-label-caps text-label-caps text-on-surface-variant">${ch.subtitle}</p>
      </div>
    </div>
  `;
}

function renderCurrentPanel() {
  const ch = CHAPTERS[currentChapter];
  const panel = ch.panels[currentPanel];
  const container = document.getElementById('panel-container');
  const key = panelKey(currentChapter, currentPanel);
  const isNew = !viewedPanels.has(key);

  if (isNew) {
    viewedPanels.add(key);
  }

  container.innerHTML = `
    <div class="manhua-panel relative overflow-hidden cursor-pointer group active:scale-[0.98] transition-transform duration-200"
         id="active-panel" style="min-height: 320px;">
      <div class="absolute inset-0 bg-gradient-to-br ${panel.bg} pointer-events-none"></div>
      <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
           style="background: radial-gradient(circle at center, rgba(212,175,55,0.06) 0%, transparent 70%);"></div>
      <div class="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gold/20 transition-all duration-500 pointer-events-none"></div>
      <div class="relative p-8 md:p-10 min-h-[320px] flex flex-col justify-between">
        <div class="absolute top-6 right-6 w-28 h-28 pointer-events-none opacity-60 group-hover:opacity-80 transition-opacity duration-300">
          ${renderShape(panel.shape, panel.shapeColor)}
        </div>
        <div class="relative z-10 max-w-lg">
          ${panel.speaker ? `<p class="font-label-caps text-label-caps text-tertiary mb-3 tracking-wider">${panel.speaker.toUpperCase()}</p>` : ''}
          <p class="font-body-lg text-body-lg text-on-surface leading-relaxed ${isNew ? 'anim-text-reveal' : ''}">${panel.text}</p>
        </div>
        ${panel.levelUp ? `
          <div class="absolute bottom-6 right-6 z-10 pointer-events-none">
            <span class="floating-text font-headline-md text-headline-sm text-gold drop-shadow-[0_0_12px_rgba(212,175,55,0.5)] anim-float tracking-wider">LEVEL UP!</span>
          </div>
        ` : ''}
        ${panel.isFinal ? `
          <div class="absolute bottom-6 right-6 z-10 pointer-events-none">
            <span class="floating-text font-headline-md text-headline-sm text-gold drop-shadow-[0_0_12px_rgba(212,175,55,0.5)] anim-float tracking-wider">✦ COMPLETE ✦</span>
          </div>
        ` : ''}
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      ${isNew ? `<div class="absolute top-4 left-4 z-10">
        <span class="inline-block px-2 py-0.5 rounded-full bg-gold/20 border border-gold/30 text-gold text-[9px] font-label-caps tracking-wider anim-fade-in">NEW</span>
      </div>` : ''}
    </div>
  `;

  updatePanelDots();
  triggerHoverEffects();
}

function triggerHoverEffects() {
  const panel = document.getElementById('active-panel');
  if (!panel) return;

  panel.addEventListener('click', (e) => {
    if (e.target.closest('#next-panel') || e.target.closest('#prev-panel') || e.target.closest('[data-chapter-btn]')) return;
    const rect = panel.getBoundingClientRect();
    const sparkle = document.createElement('div');
    sparkle.className = 'absolute pointer-events-none z-30';
    sparkle.style.cssText = `left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;`;
    sparkle.innerHTML = `<span class="absolute -translate-x-1/2 -translate-y-1/2 text-gold text-lg anim-fade-in-scale" style="animation-duration:0.4s;">✦</span>`;
    panel.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 500);
  });
}

function updatePanelDots() {
  const ch = CHAPTERS[currentChapter];
  const dotsEl = document.getElementById('panel-dots');
  dotsEl.innerHTML = ch.panels.map((_, pi) => `
    <button data-goto-panel="${pi}" class="w-2 h-2 rounded-full transition-all duration-300
      ${pi === currentPanel ? 'bg-gold w-6 shadow-[0_0_8px_rgba(212,175,55,0.5)]' : 'bg-white/20 hover:bg-white/40'}"></button>
  `).join('');
}

function updateNavButtons() {
  const ch = CHAPTERS[currentChapter];
  const prevBtn = document.getElementById('prev-panel');
  const nextBtn = document.getElementById('next-panel');

  const atFirst = currentChapter === 0 && currentPanel === 0;
  const atLast = currentChapter === CHAPTERS.length - 1 && currentPanel === ch.panels.length - 1;

  prevBtn.disabled = atFirst;
  nextBtn.disabled = atLast;

  if (atLast) {
    nextBtn.innerHTML = 'DONE <span class="text-lg">✦</span>';
  } else if (currentPanel === ch.panels.length - 1 && currentChapter < CHAPTERS.length - 1) {
    nextBtn.innerHTML = 'NEXT CH <span class="text-lg">→</span>';
  } else {
    nextBtn.innerHTML = 'NEXT <span class="text-lg">→</span>';
  }
}

function updateProgress() {
  let totalPanels = 0;
  let completedPanels = 0;
  CHAPTERS.forEach((ch, ci) => {
    totalPanels += ch.panels.length;
    if (ci < currentChapter) {
      completedPanels += ch.panels.length;
    } else if (ci === currentChapter) {
      completedPanels += currentPanel + 1;
    }
  });
  const pct = totalPanels > 0 ? (completedPanels / totalPanels) * 100 : 0;
  document.getElementById('progress-fill').style.width = `${pct}%`;
}

function showUnlockOverlay(text) {
  if (prefersReducedMotion()) return;
  const overlay = document.getElementById('unlock-overlay');
  overlay.querySelector('p').textContent = text;
  overlay.classList.remove('opacity-0');
  overlay.classList.add('opacity-100');
  setTimeout(() => {
    overlay.classList.remove('opacity-100');
    overlay.classList.add('opacity-0');
  }, 1200);
}

function goToPanel(ci, pi) {
  currentChapter = ci;
  currentPanel = pi;
  renderChapterHeader();
  renderCurrentPanel();
  updateNavButtons();
  updateProgress();
  updateChapterTabs();

  const viewport = document.getElementById('comic-viewport');
  viewport.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  const ch = CHAPTERS[currentChapter];
  if (currentPanel === 0 && currentChapter > 0) {
    showUnlockOverlay(ch.unlockText);
  }

  if (currentChapter === CHAPTERS.length - 1 && currentPanel === ch.panels.length - 1) {
    showCompletionBanner();
  } else {
    hideCompletionBanner();
  }
}

function showCompletionBanner() {
  const banner = document.getElementById('completion-banner');
  banner.classList.remove('hidden');
  banner.innerHTML = `
    <div class="glass-card rounded-xl p-8 text-center border border-gold/20 anim-fade-in-scale relative overflow-hidden">
      <div class="absolute inset-0 pointer-events-none" style="background: radial-gradient(circle at 50% 30%, rgba(212,175,55,0.08) 0%, transparent 60%);"></div>
      <div class="relative z-10">
        <div class="text-5xl mb-4 anim-float">🎉</div>
        <p class="font-label-caps text-label-caps text-gold tracking-[0.3em] mb-3">CHAPTER COMPLETE</p>
        <p class="font-headline-md text-headline-md text-on-background mb-2">+19 YEARS UNLOCKED</p>
        <p class="text-on-surface-variant text-sm mb-6">You have traversed all realms of the Birthday Quest.</p>
        ${claimed ? `
          <div class="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold/10 border border-gold/20">
            <span class="text-gold font-label-caps text-label-caps tracking-wider">✦ BONUS CLAIMED ✦</span>
          </div>
        ` : `
          <button id="claim-bonus-btn" class="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gold/20 border border-gold/40 text-gold font-label-caps text-label-caps tracking-wider hover:bg-gold/30 hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            <span class="text-lg">🌟</span> CLAIM BONUS STARS
          </button>
        `}
      </div>
    </div>
  `;

  const claimBtn = document.getElementById('claim-bonus-btn');
  if (claimBtn) {
    claimBtn.addEventListener('click', () => {
      const success = addStars(19, 'manhua-realm');
      if (success) {
        claimed = true;
        showCompletionBanner();
      }
    });
  }
}

function hideCompletionBanner() {
  const banner = document.getElementById('completion-banner');
  banner.classList.add('hidden');
  banner.innerHTML = '';
}

function updateChapterTabs() {
  document.querySelectorAll('[data-chapter-btn]').forEach((btn) => {
    const ci = parseInt(btn.dataset.chapterBtn, 10);
    if (ci === currentChapter) {
      btn.className = btn.className.replace(
        'bg-surface-container/40 border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:border-white/10',
        'bg-tertiary/20 border-tertiary/40 text-tertiary scale-105'
      );
    } else {
      btn.className = btn.className.replace(
        'bg-tertiary/20 border-tertiary/40 text-tertiary scale-105',
        'bg-surface-container/40 border-white/5 text-on-surface-variant hover:bg-surface-container/60 hover:border-white/10'
      );
    }
  });
}

function bindEvents() {
  document.getElementById('prev-panel').addEventListener('click', () => {
    if (currentPanel > 0) {
      goToPanel(currentChapter, currentPanel - 1);
    } else if (currentChapter > 0) {
      const prevCh = CHAPTERS[currentChapter - 1];
      goToPanel(currentChapter - 1, prevCh.panels.length - 1);
    }
  });

  document.getElementById('next-panel').addEventListener('click', () => {
    const ch = CHAPTERS[currentChapter];
    if (currentPanel < ch.panels.length - 1) {
      goToPanel(currentChapter, currentPanel + 1);
    } else if (currentChapter < CHAPTERS.length - 1) {
      goToPanel(currentChapter + 1, 0);
    }
  });

  document.getElementById('panel-dots').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-goto-panel]');
    if (btn) {
      goToPanel(currentChapter, parseInt(btn.dataset.gotoPanel, 10));
    }
  });

  document.querySelectorAll('[data-chapter-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToPanel(parseInt(btn.dataset.chapterBtn, 10), 0);
    });
  });

  document.getElementById('comic-viewport').addEventListener('click', (e) => {
    if (e.target.closest('#next-panel') || e.target.closest('#prev-panel') || e.target.closest('[data-chapter-btn]') || e.target.closest('[data-goto-panel]')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX > rect.width * 0.6) {
      document.getElementById('next-panel').click();
    } else if (clickX < rect.width * 0.4) {
      document.getElementById('prev-panel').click();
    }
  });

  let touchStartX = 0;
  const viewport = document.getElementById('comic-viewport');
  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  viewport.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        document.getElementById('next-panel').click();
      } else {
        document.getElementById('prev-panel').click();
      }
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('comic-viewport')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      document.getElementById('next-panel').click();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      document.getElementById('prev-panel').click();
    }
  });
}

function renderShape(shape, color) {
  switch (shape) {
    case 'sphere':
      return `<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${color}, transparent); filter: blur(8px);"></div>`;
    case 'rings':
      return `
        <div class="w-full h-full flex items-center justify-center">
          <div class="w-20 h-20 rounded-full border-2 opacity-40" style="border-color: ${color};"></div>
          <div class="absolute w-16 h-16 rounded-full border opacity-30" style="border-color: ${color}; transform: rotateX(60deg);"></div>
        </div>
      `;
    case 'burst':
      return `<div class="w-full h-full" style="background: radial-gradient(circle, ${color}, transparent 70%); filter: blur(12px);"></div>`;
    case 'lines':
      return `
        <div class="w-full h-full flex flex-col justify-center gap-2">
          ${[...Array(5)].map((_, i) => `<div class="h-0.5 rounded-full" style="background: ${color}; width: ${60 + Math.random() * 40}%; opacity: ${0.2 + i * 0.1};"></div>`).join('')}
        </div>
      `;
    case 'particles':
      return `
        <div class="w-full h-full relative">
          ${[...Array(8)].map((_, i) => `<div class="absolute w-1 h-1 rounded-full anim-star-twinkle" style="background: ${color}; left: ${Math.random() * 100}%; top: ${Math.random() * 100}%; animation-delay: ${i * 0.3}s;"></div>`).join('')}
        </div>
      `;
    case 'trail':
      return `<div class="w-full h-full" style="background: linear-gradient(90deg, transparent, ${color}); filter: blur(6px);"></div>`;
    case 'stars':
      return `
        <div class="w-full h-full relative">
          ${[...Array(6)].map((_, i) => `<div class="absolute text-sm" style="left: ${Math.random() * 100}%; top: ${Math.random() * 100}%; opacity: 0.5;">✦</div>`).join('')}
        </div>
      `;
    case 'glow':
      return `<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${color}, transparent 60%); filter: blur(16px);"></div>`;
    case 'crown':
      return `
        <div class="w-full h-full flex items-center justify-center">
          <div class="text-4xl opacity-50">👑</div>
        </div>
      `;
    default:
      return `<div class="w-full h-full rounded-full" style="background: radial-gradient(circle, ${color}, transparent);"></div>`;
  }
}
