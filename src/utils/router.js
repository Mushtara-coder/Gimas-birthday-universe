let currentRoute = '';
let listeners = [];

export function initRouter(onRouteChange) {
  listeners.push(onRouteChange);
  window.addEventListener('hashchange', handleHashChange);
  handleHashChange();
}

function handleHashChange() {
  const hash = window.location.hash.slice(1) || 'welcome';
  if (hash !== currentRoute) {
    currentRoute = hash;
    listeners.forEach((fn) => fn(hash));
  }
}

export function navigate(route) {
  window.location.hash = route;
}

export function getCurrentRoute() {
  return currentRoute || (window.location.hash.slice(1) || 'welcome');
}
