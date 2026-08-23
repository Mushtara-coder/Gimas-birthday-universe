import { navigate } from '../utils/router.js';
import { getState, visitSection } from '../utils/state.js';

function getDestinations() {
  const state = getState();
  const base = [
    { id: 'birthday', label: 'Birthday Core', icon: '🌟', desc: 'Celebrate!', color: '#ffb3ad' },
    { id: 'memory', label: 'Memory Orbit', icon: '📸', desc: 'Moments', color: '#c0c0c0' },
    { id: 'manhua', label: 'Manhua Realm', icon: '📖', desc: 'Read', color: '#a882ff' },
    { id: 'arcade', label: "Gima's Arcade", icon: '🎮', desc: 'Play', color: '#82dca0' },
    { id: 'fm', label: 'Gima FM', icon: '🎧', desc: 'Listen', color: '#82b4ff' },
    { id: 'messages', label: 'Messages From Home', icon: '💌', desc: 'Read', color: '#d4af37' },
  ];
  if (state.secretPlanetDiscovered) {
    base.push({ id: 'secret-planet', label: 'Secret Planet', icon: '👀', desc: 'Found!', color: '#ffb3ad' });
  } else {
    base.push({ id: 'secret-planet', label: '???', icon: '❓', desc: '??', color: '#444748' });
  }
  return base;
}

export function renderHub(container) {
  visitSection('hub');

  container.innerHTML = `
    <div class="min-h-screen flex flex-col items-center justify-center px-5 py-16 relative">
      <div class="text-center mb-16 anim-fade-in-up">
        <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🌟 HAPPY 19TH BIRTHDAY, GIMA 🎂</p>
        <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">YOUR UNIVERSE</h1>
        <p class="font-body-md text-body-md text-on-surface-variant">Choose a destination</p>
      </div>

      <div class="relative w-full max-w-3xl mx-auto" style="height: 400px;" id="constellation-container">
        <svg class="absolute inset-0 w-full h-full pointer-events-none opacity-10" aria-hidden="true" id="constellation-lines"></svg>
        <div class="relative w-full h-full" id="constellation-nodes"></div>
      </div>

      <div class="mt-12 text-center anim-fade-in anim-delay-1500">
        <button data-navigate="home" class="portal-btn bg-surface-container-high/50 border border-white/10 text-on-surface-variant hover:text-on-surface hover:border-white/20 text-xs">
          🌍 HOME
        </button>
      </div>
    </div>
  `;

  renderConstellation();
  bindNavigation(container);
}

function renderConstellation() {
  const container = document.getElementById('constellation-nodes');
  const svg = document.getElementById('constellation-lines');
  if (!container || !svg) return;

  const w = container.offsetWidth;
  const h = container.offsetHeight;
  const centerX = w / 2;
  const centerY = h / 2;
  const radius = Math.min(w, h) * 0.35;

  const destinations = getDestinations();
  const positions = destinations.map((dest, i) => {
    const angle = (i / destinations.length) * Math.PI * 2 - Math.PI / 2;
    return {
      ...dest,
      x: centerX + Math.cos(angle) * radius,
      y: centerY + Math.sin(angle) * radius,
      angle,
    };
  });

  // Draw constellation lines
  let linesHTML = '';
  positions.forEach((pos, i) => {
    const next = positions[(i + 1) % positions.length];
    linesHTML += `<line x1="${pos.x}" y1="${pos.y}" x2="${next.x}" y2="${next.y}" stroke="white" stroke-width="1" opacity="0.15" />`;
  });
  // Connect to center
  linesHTML += `<circle cx="${centerX}" cy="${centerY}" r="3" fill="white" opacity="0.3" />`;
  positions.forEach((pos) => {
    linesHTML += `<line x1="${centerX}" y1="${centerY}" x2="${pos.x}" y2="${pos.y}" stroke="white" stroke-width="0.5" opacity="0.08" />`;
  });
  svg.innerHTML = linesHTML;

  // Render nodes
  container.innerHTML = '';
  positions.forEach((pos) => {
    const node = document.createElement('button');
    node.dataset.navigate = pos.id;
    node.className = 'absolute flex flex-col items-center gap-2 group transition-all duration-300 hover:scale-110';
    node.style.cssText = `left: ${pos.x}px; top: ${pos.y}px; transform: translate(-50%, -50%);`;
    node.setAttribute('aria-label', pos.label);
    node.innerHTML = `
      <div class="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-2xl md:text-3xl glass-card border border-white/10 group-hover:border-white/20 transition-all duration-300" style="box-shadow: 0 0 20px ${pos.color}20;">
        ${pos.icon}
      </div>
      <span class="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors whitespace-nowrap">${pos.label}</span>
    `;
    container.appendChild(node);
  });

  // Mobile: grid fallback
  if (window.innerWidth < 768) {
    container.style.cssText = '';
    svg.style.display = 'none';
    container.innerHTML = `
      <div class="grid grid-cols-2 gap-4 w-full max-w-sm mx-auto">
        ${destinations.map((d) => `
          <button data-navigate="${d.id}" class="flex flex-col items-center gap-3 p-4 glass-card rounded-xl hover:scale-105 transition-all duration-300 group" aria-label="${d.label}">
            <span class="text-3xl">${d.icon}</span>
            <span class="font-label-caps text-label-caps text-on-surface-variant group-hover:text-on-surface transition-colors text-center">${d.label}</span>
          </button>
        `).join('')}
      </div>
    `;
  }
}

function bindNavigation(container) {
  container.querySelectorAll('[data-navigate]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.dataset.navigate;
      navigate(target);
    });
  });
}
