import { visitSection } from '../utils/state.js';
import { loadPlaylist, playTrack, showPlayer } from '../components/audio-player.js';

let tracks = null;

async function loadTracks() {
  try {
    const resp = await fetch('/data/music.json');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    tracks = await resp.json();
  } catch (err) {
    console.error('Failed to load music.json:', err);
    tracks = [];
  }
}

export async function renderFM(container) {
  visitSection('fm');

  if (!tracks) await loadTracks();
  loadPlaylist(tracks);

  container.innerHTML = `
    <div class="min-h-screen px-5 py-16 md:px-16 lg:px-32">
      <div class="max-w-lg mx-auto">
        <div class="text-center mb-12 anim-fade-in-up">
          <p class="font-label-caps text-label-caps text-tertiary tracking-[0.3em] mb-4">🎧 GIMA FM</p>
          <h1 class="font-display-lg text-headline-lg md:text-headline-lg tracking-tight text-on-background mb-2">PLAYLIST</h1>
          <p class="font-body-lg text-body-lg text-on-surface-variant italic font-headline-md">"Songs for your universe."</p>
        </div>

        <div class="space-y-3" id="fm-playlist">
          ${tracks.map((track, i) => `
            <button class="fm-track w-full glass-card rounded-xl p-4 flex items-center gap-4 text-left hover:bg-surface-container-high/50 transition-all duration-300 group anim-fade-in-up"
                    data-index="${i}" style="animation-delay: ${i * 100}ms;" aria-label="Play ${track.title} by ${track.artist}">
              <div class="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                <span class="text-xl opacity-60 group-hover:opacity-100 transition-opacity">🎵</span>
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div class="flex items-end gap-0.5 h-4">
                    <span class="w-0.5 bg-tertiary rounded-full anim-music-bar" style="animation-delay:0s;height:4px"></span>
                    <span class="w-0.5 bg-tertiary rounded-full anim-music-bar" style="animation-delay:0.2s;height:8px"></span>
                    <span class="w-0.5 bg-tertiary rounded-full anim-music-bar" style="animation-delay:0.4s;height:6px"></span>
                  </div>
                </div>
              </div>
              <div class="min-w-0 flex-1">
                <p class="font-body-md text-body-md text-on-surface truncate">${track.title}</p>
                <p class="font-label-caps text-label-caps text-on-surface-variant truncate">${track.artist}</p>
              </div>
              <span class="text-on-surface-variant/30 group-hover:text-tertiary transition-colors text-lg">▶</span>
            </button>
          `).join('')}
        </div>

        <div class="mt-12 text-center anim-fade-in anim-delay-1000">
          <p class="font-label-caps text-label-caps text-on-surface-variant/40 tracking-widest">${tracks.length} TRACKS</p>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('.fm-track').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      playTrack(idx);
      showPlayer();

      // Highlight active
      container.querySelectorAll('.fm-track').forEach((t) => t.classList.remove('ring-1', 'ring-tertiary/30'));
      btn.classList.add('ring-1', 'ring-tertiary/30');
    });
  });
}
