import { getState, subscribe } from '../utils/state.js';

let badgeEl = null;
let milestoneTimeout = null;

export function initStarBadge() {
  const root = document.getElementById('star-badge-root');
  if (!root) return;

  root.innerHTML = `
    <div id="star-badge" class="fixed top-4 right-4 z-50 flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/80 backdrop-blur-sm border border-white/10 transition-all duration-300 opacity-0 pointer-events-none" aria-live="polite" aria-label="Birthday stars">
      <span class="text-gold text-sm">⭐</span>
      <span id="star-count" class="font-label-caps text-label-caps text-gold">0</span>
    </div>
    <div id="star-milestone" class="fixed inset-0 z-[110] flex items-center justify-center pointer-events-none opacity-0 transition-opacity duration-500">
      <div class="glass-card rounded-xl p-8 text-center max-w-sm mx-4 pointer-events-auto">
        <div class="text-4xl mb-4" id="milestone-icon">⭐</div>
        <h3 class="font-headline-md text-headline-md text-on-background mb-2" id="milestone-title"></h3>
        <p class="font-body-md text-body-md text-on-surface-variant mb-6" id="milestone-desc"></p>
        <button onclick="document.getElementById('star-milestone').style.opacity='0'" class="portal-btn bg-tertiary text-on-tertiary px-6 py-3">COLLECT</button>
      </div>
    </div>
  `;

  badgeEl = document.getElementById('star-badge');
  updateBadge();

  subscribe(() => updateBadge());
}

function updateBadge() {
  const state = getState();
  if (!badgeEl) return;

  const countEl = document.getElementById('star-count');
  if (countEl) countEl.textContent = state.stars;

  if (state.stars > 0) {
    badgeEl.classList.remove('opacity-0', 'pointer-events-none');
    badgeEl.classList.add('opacity-100');
  }
}

export function showMilestone(milestoneId) {
  const state = getState();
  const milestones = {
    'milestone-10': {
      icon: '🌟',
      title: '10 STARS!',
      desc: 'A special memory has been unlocked in Memory Orbit.',
    },
    'milestone-20': {
      icon: '💫',
      title: '20 STARS!',
      desc: 'A hidden message has been revealed.',
    },
    'milestone-30': {
      icon: '👑',
      title: '30 STARS!',
      desc: 'You unlocked the final surprise!',
    },
  };

  const milestone = milestones[milestoneId];
  if (!milestone) return;

  const milestoneEl = document.getElementById('star-milestone');
  const iconEl = document.getElementById('milestone-icon');
  const titleEl = document.getElementById('milestone-title');
  const descEl = document.getElementById('milestone-desc');

  if (milestoneEl && iconEl && titleEl && descEl) {
    iconEl.textContent = milestone.icon;
    titleEl.textContent = milestone.title;
    descEl.textContent = milestone.desc;
    milestoneEl.style.opacity = '1';
    milestoneEl.style.pointerEvents = 'auto';

    clearTimeout(milestoneTimeout);
    milestoneTimeout = setTimeout(() => {
      milestoneEl.style.opacity = '0';
      milestoneEl.style.pointerEvents = 'none';
    }, 5000);
  }
}
