const ACCENT_COLORS = {
  warm: { bg: 'rgba(255, 179, 173, 0.08)', border: 'rgba(255, 179, 173, 0.2)', text: '#ffb3ad' },
  purple: { bg: 'rgba(168, 130, 255, 0.08)', border: 'rgba(168, 130, 255, 0.2)', text: '#a882ff' },
  blue: { bg: 'rgba(130, 180, 255, 0.08)', border: 'rgba(130, 180, 255, 0.2)', text: '#82b4ff' },
  green: { bg: 'rgba(130, 220, 160, 0.08)', border: 'rgba(130, 220, 160, 0.2)', text: '#82dca0' },
  gold: { bg: 'rgba(212, 175, 55, 0.08)', border: 'rgba(212, 175, 55, 0.2)', text: '#d4af37' },
  rose: { bg: 'rgba(255, 130, 160, 0.08)', border: 'rgba(255, 130, 160, 0.2)', text: '#ff82a0' },
  silver: { bg: 'rgba(192, 192, 192, 0.08)', border: 'rgba(192, 192, 192, 0.2)', text: '#c0c0c0' },
};

export function createMessageCard(wish) {
  const accent = ACCENT_COLORS[wish.accent] || ACCENT_COLORS.silver;
  const card = document.createElement('article');
  card.className = 'glass-card rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.02]';
  card.style.borderLeft = `3px solid ${accent.border}`;
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Message from ${wish.name}`);

  const initial = wish.name.charAt(0).toUpperCase();
  const categoryLabel = wish.category === 'family' ? 'FAMILY' : 'FRIEND';
  const roleText = wish.role || '';

  card.innerHTML = `
    <div class="p-5 flex items-start gap-4">
      <div class="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-lg font-bold" style="background: ${accent.bg}; border: 1px solid ${accent.border}; color: ${accent.text};">
        ${initial}
      </div>
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2 mb-1">
          <h3 class="font-headline-md text-base font-semibold text-on-background truncate">${wish.name}</h3>
          <span class="text-xs font-label-caps tracking-wider px-2 py-0.5 rounded-full" style="background: ${accent.bg}; color: ${accent.text};">${categoryLabel}</span>
        </div>
        ${roleText ? `<p class="font-label-caps text-label-caps text-on-surface-variant mb-1">${roleText}</p>` : ''}
        <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">${wish.message.split('\n')[0]}</p>
      </div>
      <span class="text-xl flex-shrink-0 opacity-40">${wish.icon || '✦'}</span>
    </div>
  `;

  return card;
}

export function createMessageModal(wish) {
  const accent = ACCENT_COLORS[wish.accent] || ACCENT_COLORS.silver;
  const modal = document.createElement('div');
  modal.id = 'message-modal';
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-label', `Message from ${wish.name}`);
  modal.setAttribute('aria-modal', 'true');

  const formattedMessage = wish.message.replace(/\n/g, '<br>');

  modal.innerHTML = `
    <div class="absolute inset-0 bg-black/80 backdrop-blur-sm" data-close="true"></div>
    <div class="relative z-10 glass-card rounded-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 anim-portal-open" style="border-top: 2px solid ${accent.border};">
      <button data-close class="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container-high/80 border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-sm" aria-label="Close">✕</button>
      <div class="flex items-center gap-3 mb-6">
        <div class="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold" style="background: ${accent.bg}; border: 1px solid ${accent.border}; color: ${accent.text};">
          ${wish.name.charAt(0)}
        </div>
        <div>
          <h2 class="font-headline-md text-headline-md text-on-background">${wish.name}</h2>
          ${wish.role ? `<p class="font-label-caps text-label-caps text-on-surface-variant">${wish.role}</p>` : ''}
        </div>
      </div>
      <div class="font-body-lg text-body-lg text-on-surface leading-relaxed whitespace-pre-line" style="color: ${accent.text}22;">
        <p class="text-on-surface-variant leading-relaxed">${formattedMessage}</p>
      </div>
      <div class="mt-6 pt-4 border-t border-white/5 text-center">
        <span class="text-2xl">${wish.icon || '✦'}</span>
      </div>
    </div>
  `;

  modal.querySelectorAll('[data-close]').forEach((el) => {
    el.addEventListener('click', () => modal.remove());
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.dataset.close !== undefined) {
      modal.remove();
    }
  });

  document.addEventListener('keydown', function handler(e) {
    if (e.key === 'Escape') {
      modal.remove();
      document.removeEventListener('keydown', handler);
    }
  });

  return modal;
}
