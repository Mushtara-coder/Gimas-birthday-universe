import { navigate } from '../utils/router.js';

const NAV_ITEMS = [
  { id: 'birthday', label: 'Birthday Core', icon: '🌟', angle: 0 },
  { id: 'memory', label: 'Memory Orbit', icon: '📸', angle: 45 },
  { id: 'manhua', label: 'Manhua Realm', icon: '📖', angle: 90 },
  { id: 'arcade', label: 'Arcade', icon: '🎮', angle: 135 },
  { id: 'fm', label: 'Gima FM', icon: '🎧', angle: 180 },
  { id: 'messages', label: 'Messages', icon: '💌', angle: 225 },
  { id: 'home', label: 'Home', icon: '🌍', angle: 315 },
];

export function renderConstellationNav(currentRoute) {
  const existing = document.getElementById('constellation-nav');
  if (existing) existing.remove();

  const nav = document.createElement('nav');
  nav.id = 'constellation-nav';
  nav.setAttribute('aria-label', 'Universe navigation');
  nav.className = 'fixed bottom-0 left-0 right-0 z-50 pointer-events-none';

  const innerWrapper = document.createElement('div');
  innerWrapper.className = 'pointer-events-auto pb-4 pt-2 md:pb-6 md:pt-4 max-w-full';
  innerWrapper.style.cssText = 'background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.6) 70%, transparent 100%);';

  const isMobile = window.innerWidth < 768;

  innerWrapper.innerHTML = isMobile ? renderMobileNav(currentRoute) : renderDesktopNav(currentRoute);

  nav.appendChild(innerWrapper);
  document.body.appendChild(nav);

  nav.querySelectorAll('[data-nav-btn]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.dataset.navBtn;
      navigate(target);
    });
  });
}

function isActiveRoute(currentRoute, itemId) {
  return currentRoute === itemId || currentRoute.startsWith(itemId + '/');
}

function renderMobileNav(currentRoute) {
  const items = NAV_ITEMS;
  const dots = items.map((item) => {
    const isActive = isActiveRoute(currentRoute, item.id);
    return `
      <button data-nav-btn="${item.id}" aria-label="${item.label}" aria-current="${isActive ? 'page' : 'false'}"
        class="flex flex-col items-center justify-center min-w-[3rem] px-1 py-1 transition-all duration-300 ${isActive ? 'scale-110' : 'opacity-60 hover:opacity-100'}">
        <span class="text-lg leading-none ${isActive ? 'drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]' : ''}">${item.icon}</span>
        <span class="text-[8px] leading-tight font-label-caps text-label-caps tracking-wider truncate mt-0.5">${item.label.split(' ')[0]}</span>
        ${isActive ? '<span class="w-1 h-1 rounded-full bg-gold shadow-[0_0_6px_rgba(212,175,55,0.8)] mt-0.5"></span>' : '<span class="h-[5px] mt-0.5"></span>'}
      </button>
    `;
  });

  return `
    <div class="flex items-start justify-start overflow-x-auto px-2 py-1 mx-auto gap-1 scrollbar-none" style="-ms-overflow-style:none; scrollbar-width:none;">
      ${dots.join('')}
    </div>
  `;
}

function renderDesktopNav(currentRoute) {
  const allItems = [
    ...NAV_ITEMS.slice(0, 6),
    { id: 'home', label: 'Home', icon: '🌍', angle: 315 },
  ];

  const navNodes = allItems.map((item) => {
    const isActive = isActiveRoute(currentRoute, item.id);
    return `
      <button data-nav-btn="${item.id}" aria-label="${item.label}" aria-current="${isActive ? 'page' : 'false'}"
        class="group flex items-center gap-3 px-4 py-2 rounded-full transition-all duration-300 ${
          isActive
            ? 'bg-surface-container-high/80 shadow-glow-gold'
            : 'hover:bg-surface-container/60'
        }">
        <span class="text-lg transition-transform duration-300 group-hover:scale-110 ${
          isActive ? 'drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]' : ''
        }">${item.icon}</span>
        <span class="font-label-caps text-label-caps tracking-wider ${
          isActive ? 'text-gold' : 'text-on-surface-variant group-hover:text-on-surface'
        }">${item.label}</span>
        ${isActive ? '<span class="w-1.5 h-1.5 rounded-full bg-gold shadow-glow-gold"></span>' : ''}
      </button>
    `;
  });

  return `
    <div class="flex items-center justify-center gap-2 px-6 max-w-4xl mx-auto">
      ${navNodes.join('<span class="w-px h-4 bg-white/10 mx-1"></span>')}
    </div>
  `;
}

export function removeConstellationNav() {
  const nav = document.getElementById('constellation-nav');
  if (nav) nav.remove();
}
