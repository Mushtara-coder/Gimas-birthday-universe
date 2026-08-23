const STORAGE_KEY = 'gima-universe-state';

const defaultState = {
  stars: 0,
  starSources: [],
  unlockedSections: ['welcome', 'hub'],
  secretPlanetDiscovered: false,
  visitedSections: [],
  gamesCompleted: [],
  milestones: [],
};

let state = null;
let listeners = [];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...defaultState, ...parsed };
    } else {
      state = { ...defaultState };
    }
  } catch {
    state = { ...defaultState };
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable
  }
}

function notify() {
  listeners.forEach((fn) => fn(state));
}

export function initState() {
  if (!state) loadState();
  return state;
}

export function getState() {
  if (!state) loadState();
  return state;
}

export function subscribe(fn) {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter((l) => l !== fn);
  };
}

export function addStars(amount, source) {
  if (!state) loadState();
  if (state.starSources.includes(source)) return false;
  state.stars += amount;
  state.starSources.push(source);
  saveState();
  notify();
  checkMilestones();
  return true;
}

export function hasSource(source) {
  if (!state) loadState();
  return state.starSources.includes(source);
}

export function unlockSection(id) {
  if (!state) loadState();
  if (!state.unlockedSections.includes(id)) {
    state.unlockedSections.push(id);
    saveState();
    notify();
  }
}

export function visitSection(id) {
  if (!state) loadState();
  if (!state.visitedSections.includes(id)) {
    state.visitedSections.push(id);
    saveState();
  }
}

export function completeGame(gameId) {
  if (!state) loadState();
  if (!state.gamesCompleted.includes(gameId)) {
    state.gamesCompleted.push(gameId);
    saveState();
    notify();
  }
}

export function discoverSecretPlanet() {
  if (!state) loadState();
  state.secretPlanetDiscovered = true;
  saveState();
  notify();
}

function checkMilestones() {
  const milestones = [
    { threshold: 10, id: 'milestone-10' },
    { threshold: 20, id: 'milestone-20' },
    { threshold: 30, id: 'milestone-30' },
  ];
  milestones.forEach(({ threshold, id }) => {
    if (state.stars >= threshold && !state.milestones.includes(id)) {
      state.milestones.push(id);
      saveState();
      notify();
    }
  });
}

export function getMilestones() {
  if (!state) loadState();
  return state.milestones;
}

export function isGameCompleted(gameId) {
  if (!state) loadState();
  return state.gamesCompleted.includes(gameId);
}

export function resetState() {
  state = { ...defaultState };
  saveState();
  notify();
}
