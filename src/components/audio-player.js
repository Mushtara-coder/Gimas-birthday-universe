let audioCtx = null;
let analyser = null;
let source = null;
let audioEl = null;
let playlist = [];
let currentIndex = 0;
let isPlaying = false;
let visualizerInterval = null;
let playerEl = null;

export function initAudioPlayer() {
  playerEl = document.getElementById('audio-player-root');
  if (!playerEl) return;
  renderPlayer();
}

export function loadPlaylist(tracks) {
  playlist = tracks;
}

function renderPlayer() {
  if (!playerEl) return;
  playerEl.innerHTML = `
    <div id="audio-player" class="fixed bottom-16 md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-lg glass-card rounded-xl px-4 py-3 transition-all duration-500 opacity-0 translate-y-4 pointer-events-none" role="region" aria-label="Audio player">
      <div class="flex items-center gap-3 mb-2">
        <div id="ap-art" class="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-lg flex-shrink-0">🎧</div>
        <div class="min-w-0 flex-1">
          <p id="ap-title" class="font-body-md text-body-md text-on-surface truncate">--</p>
          <p id="ap-artist" class="font-label-caps text-label-caps text-on-surface-variant truncate">--</p>
        </div>
        <div id="ap-visualizer" class="flex items-end gap-0.5 h-4 mx-2">
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.2s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.4s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.1s"></span>
          <span class="w-0.5 bg-tertiary/60 rounded-full anim-music-bar" style="animation-delay:0.3s"></span>
        </div>
      </div>
      <div class="flex items-center gap-2 mb-2">
        <span id="ap-current" class="font-label-caps text-label-caps text-on-surface-variant w-10 text-right">0:00</span>
        <div id="ap-progress-wrap" class="flex-1 h-1 bg-surface-container-highest rounded-full cursor-pointer relative group" role="progressbar" aria-label="Seek">
          <div id="ap-progress" class="h-full bg-tertiary rounded-full relative" style="width:0%">
            <span class="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-tertiary opacity-0 group-hover:opacity-100 transition-opacity shadow-glow-tertiary"></span>
          </div>
        </div>
        <span id="ap-duration" class="font-label-caps text-label-caps text-on-surface-variant w-10">0:00</span>
      </div>
      <div class="flex items-center justify-center gap-4">
        <button id="ap-prev" aria-label="Previous track" class="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-sm">⏮</button>
        <button id="ap-play" aria-label="Play" class="w-10 h-10 rounded-full bg-tertiary/20 border border-tertiary/30 flex items-center justify-center text-tertiary hover:bg-tertiary/30 transition-colors text-lg">▶</button>
        <button id="ap-next" aria-label="Next track" class="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors text-sm">⏭</button>
      </div>
    </div>
  `;
}

export function showPlayer() {
  const el = document.getElementById('audio-player');
  if (el) {
    el.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
    el.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
  }
}

export function hidePlayer() {
  const el = document.getElementById('audio-player');
  if (el) {
    el.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
    el.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
  }
}

export function playTrack(index) {
  if (!playlist.length || !playerEl) return;
  currentIndex = index;
  const track = playlist[currentIndex];
  updateUI(track);
  startAudio(track.src);
  showPlayer();
}

function updateUI(track) {
  const title = document.getElementById('ap-title');
  const artist = document.getElementById('ap-artist');
  if (title) title.textContent = track.title;
  if (artist) artist.textContent = track.artist;
}

function startAudio(src) {
  if (audioEl) {
    audioEl.pause();
    if (visualizerInterval) clearInterval(visualizerInterval);
  }

  audioEl = new Audio();
  audioEl.src = src;
  audioEl.preload = 'metadata';

  audioEl.addEventListener('loadedmetadata', () => {
    const dur = document.getElementById('ap-duration');
    if (dur) dur.textContent = formatTime(audioEl.duration);
  });

  audioEl.addEventListener('timeupdate', () => {
    const progress = document.getElementById('ap-progress');
    const current = document.getElementById('ap-current');
    if (progress && audioEl.duration) {
      progress.style.width = `${(audioEl.currentTime / audioEl.duration) * 100}%`;
    }
    if (current) current.textContent = formatTime(audioEl.currentTime);
  });

  audioEl.addEventListener('ended', () => {
    if (currentIndex < playlist.length - 1) {
      playTrack(currentIndex + 1);
    } else {
      isPlaying = false;
      updatePlayButton();
    }
  });

  audioEl.addEventListener('error', () => {
    // Track failed to load, skip to next
    if (currentIndex < playlist.length - 1) {
      playTrack(currentIndex + 1);
    }
  });

  audioEl.play().then(() => {
    isPlaying = true;
    updatePlayButton();
    startVisualizer();
  }).catch(() => {
    isPlaying = false;
    updatePlayButton();
  });

  // Bind controls
  document.getElementById('ap-play')?.addEventListener('click', togglePlay);
  document.getElementById('ap-prev')?.addEventListener('click', prevTrack);
  document.getElementById('ap-next')?.addEventListener('click', nextTrack);

  // Seek
  const progressWrap = document.getElementById('ap-progress-wrap');
  progressWrap?.addEventListener('click', (e) => {
    if (!audioEl.duration) return;
    const rect = progressWrap.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audioEl.currentTime = ratio * audioEl.duration;
  });
}

function togglePlay() {
  if (!audioEl) return;
  if (isPlaying) {
    audioEl.pause();
    isPlaying = false;
    if (visualizerInterval) clearInterval(visualizerInterval);
  } else {
    audioEl.play().then(() => {
      isPlaying = true;
      startVisualizer();
    }).catch(() => {});
  }
  updatePlayButton();
}

function prevTrack() {
  if (currentIndex > 0) playTrack(currentIndex - 1);
}

function nextTrack() {
  if (currentIndex < playlist.length - 1) playTrack(currentIndex + 1);
}

function updatePlayButton() {
  const btn = document.getElementById('ap-play');
  if (btn) btn.textContent = isPlaying ? '⏸' : '▶';
}

function startVisualizer() {
  if (visualizerInterval) clearInterval(visualizerInterval);
  const bars = document.querySelectorAll('#ap-visualizer span');
  visualizerInterval = setInterval(() => {
    bars.forEach((bar) => {
      const h = Math.random() * 14 + 2;
      bar.style.height = `${h}px`;
    });
  }, 200);
}

function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export function getIsPlaying() {
  return isPlaying;
}

export function stopAudio() {
  if (audioEl) {
    audioEl.pause();
    audioEl = null;
  }
  if (visualizerInterval) clearInterval(visualizerInterval);
  isPlaying = false;
}
