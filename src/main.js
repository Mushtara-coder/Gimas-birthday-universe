import './styles/base.css';
import './styles/animations.css';

import { initState, subscribe, getMilestones, visitSection } from './utils/state.js';
import { initRouter, navigate, getCurrentRoute } from './utils/router.js';
import { renderConstellationNav } from './components/constellation-nav.js';
import { initStarBadge, showMilestone } from './components/star-badge.js';
import { initAudioPlayer } from './components/audio-player.js';

import { renderWelcome } from './pages/welcome.js';
import { renderHub } from './pages/hub.js';
import { renderBirthdayCore } from './pages/birthday-core.js';
import { renderMemoryOrbit } from './pages/memory-orbit.js';
import { renderManhuaRealm } from './pages/manhua-realm.js';
import { renderFM } from './pages/fm.js';
import { renderMessages } from './pages/messages.js';
import { renderSecretPlanet } from './pages/secret-planet.js';
import { renderHome } from './pages/home.js';
import { renderArcade, renderGame } from './pages/arcade.js';
import { initBubblePop } from './pages/games/bubble-pop.js';
import { initWordChallenge } from './pages/games/word-challenge.js';
import { initSudoku } from './pages/games/sudoku.js';
import { initBallSort } from './pages/games/ball-sort.js';
import { initPicsWord } from './pages/games/pics-word.js';
import { initMaze } from './pages/games/maze.js';

const mainContent = document.getElementById('main-content');

// Initialize state
initState();

// Initialize UI components
initStarBadge();
initAudioPlayer();

// Milestone listener
let previousMilestones = [];
subscribe((state) => {
  const newMilestones = state.milestones.filter((m) => !previousMilestones.includes(m));
  if (newMilestones.length > 0) {
    newMilestones.forEach((m) => showMilestone(m));
  }
  previousMilestones = [...state.milestones];
});

// Game init map
const gameInits = {
  'bubble-pop': initBubblePop,
  'word-challenge': initWordChallenge,
  'sudoku': initSudoku,
  'ball-sort': initBallSort,
  'pics-word': initPicsWord,
  'maze': initMaze,
};

// Route handler
function handleRoute(route) {
  mainContent.style.opacity = '0';
  mainContent.style.transform = 'scale(0.98)';
  mainContent.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

  setTimeout(() => {
    mainContent.innerHTML = '';

    if (route === 'welcome') {
      renderWelcome(mainContent);
      renderConstellationNav(route);
    } else if (route === 'hub') {
      renderHub(mainContent);
      renderConstellationNav(route);
    } else if (route === 'birthday') {
      renderBirthdayCore(mainContent);
      renderConstellationNav(route);
    } else if (route === 'memory') {
      renderMemoryOrbit(mainContent);
      renderConstellationNav(route);
    } else if (route === 'manhua') {
      renderManhuaRealm(mainContent);
      renderConstellationNav(route);
    } else if (route === 'fm') {
      renderFM(mainContent);
      renderConstellationNav(route);
    } else if (route === 'messages') {
      renderMessages(mainContent);
      renderConstellationNav(route);
    } else if (route === 'secret-planet') {
      renderSecretPlanet(mainContent);
      renderConstellationNav(route);
    } else if (route === 'home') {
      renderHome(mainContent);
      renderConstellationNav(route);
    } else if (route === 'arcade') {
      renderArcade(mainContent);
      renderConstellationNav(route);
    } else if (route.startsWith('arcade/')) {
      const gameId = route.split('/')[1];
      const gameArea = renderGame(mainContent, gameId);
      renderConstellationNav('arcade');
      if (gameArea && gameInits[gameId]) {
        gameInits[gameId](gameArea);
      }
    } else {
      renderWelcome(mainContent);
    }

    // Animate in
    requestAnimationFrame(() => {
      mainContent.style.opacity = '1';
      mainContent.style.transform = 'scale(1)';
    });

    // Scroll to top
    window.scrollTo(0, 0);
  }, 150);
}

// Initialize router
initRouter(handleRoute);

// Handle resize for nav
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    const route = getCurrentRoute();
    renderConstellationNav(route);
  }, 250);
});

// Add click handler for secret planet from hub constellation
// (secret planet isn't in main nav, accessible via ?secret or long-press)
document.addEventListener('keydown', (e) => {
  if (e.key === 's' && e.shiftKey && e.ctrlKey) {
    navigate('secret-planet');
  }
});
