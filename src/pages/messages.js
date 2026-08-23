import { visitSection } from '../utils/state.js';
import { createMessageCard, createMessageModal } from '../components/message-card.js';

let wishesData = null;

async function loadWishes() {
  try {
    const resp = await fetch('/data/wishes.json');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    wishesData = await resp.json();
  } catch (err) {
    console.error('Failed to load wishes.json:', err);
    wishesData = [];
  }
}

export async function renderMessages(container) {
  visitSection('messages');

  if (!wishesData) await loadWishes();

  const family = wishesData.filter((w) => w.category === 'family');
  const friends = wishesData.filter((w) => w.category === 'friends');

  container.innerHTML = `
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-3xl mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">💌 MESSAGES FROM HOME</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-4">WISHES</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md max-w-md mx-auto">"Words from the people who love you most."</p>
        </div>

        <!-- Constellation Visual -->
        <div class="relative mb-12 h-32 md:h-48 overflow-hidden anim-fade-in anim-delay-300">
          <svg class="w-full h-full" viewBox="0 0 600 200" aria-hidden="true">
            <line x1="100" y1="100" x2="200" y2="60" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="200" y1="60" x2="300" y2="120" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="300" y1="120" x2="400" y2="50" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="400" y1="50" x2="500" y2="100" stroke="white" stroke-width="0.5" opacity="0.15" />
            <line x1="300" y1="120" x2="500" y2="100" stroke="white" stroke-width="0.5" opacity="0.15" />
            <circle cx="100" cy="100" r="4" fill="#d4af37" opacity="0.6" />
            <circle cx="200" cy="60" r="3" fill="#a882ff" opacity="0.5" />
            <circle cx="300" cy="120" r="5" fill="#ffb3ad" opacity="0.6" />
            <circle cx="400" cy="50" r="3" fill="#82dca0" opacity="0.5" />
            <circle cx="500" cy="100" r="4" fill="#82b4ff" opacity="0.6" />
            <text x="100" y="125" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Mom</text>
            <text x="200" y="85" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Kentara</text>
            <text x="300" y="145" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Mushtara</text>
            <text x="400" y="75" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Tutu</text>
            <text x="500" y="125" fill="white" opacity="0.4" font-size="8" text-anchor="middle" font-family="Inter">Friends</text>
          </svg>
        </div>

        <!-- Family Section -->
        <div class="mb-12 anim-fade-in-up anim-delay-500">
          <h2 class="font-label-caps text-label-caps text-on-surface-variant tracking-[0.2em] mb-6 flex items-center gap-3">
            <span class="w-8 h-px bg-white/10"></span>
            FAMILY CONSTELLATION
            <span class="w-8 h-px bg-white/10"></span>
          </h2>
          <div class="space-y-4" id="family-messages">
            ${family.map((wish) => `<div data-wish-id="${wish.id}" class="wish-trigger"></div>`).join('')}
          </div>
        </div>

        <!-- Friends Section -->
        <div class="mb-12 anim-fade-in-up anim-delay-700">
          <h2 class="font-label-caps text-label-caps text-on-surface-variant tracking-[0.2em] mb-6 flex items-center gap-3">
            <span class="w-8 h-px bg-white/10"></span>
            FRIENDS CLUSTER
            <span class="w-8 h-px bg-white/10"></span>
          </h2>
          <div class="space-y-4" id="friends-messages">
            ${friends.map((wish) => `<div data-wish-id="${wish.id}" class="wish-trigger"></div>`).join('')}
          </div>
        </div>

        <div class="text-center mt-8 anim-fade-in anim-delay-1000">
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${wishesData.length} WISHES COLLECTED</p>
        </div>
      </div>
    </div>
  `;

  // Render wish cards
  document.querySelectorAll('.wish-trigger').forEach((el) => {
    const wish = wishesData.find((w) => w.id === el.dataset.wishId);
    if (!wish) return;
    const card = createMessageCard(wish);
    el.replaceWith(card);
    card.addEventListener('click', () => {
      document.body.appendChild(createMessageModal(wish));
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        document.body.appendChild(createMessageModal(wish));
      }
    });
  });
}
