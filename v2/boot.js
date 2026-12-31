// start-up: runs after every module has registered its screens
document.documentElement.classList.toggle('dark', store.get('fin-mode') === 'dark');
setSize(+(store.get('size') || 0));
curView = location.hash.slice(1).split('/')[0] || store.get('fin-tab') || 'overview';
if (!tabInfo(curView)) curView = 'overview';
if (!location.hash) history.replaceState(null, '', '#' + curView);
paint(); route(); if (!drawn) { show(curView); drawn = true; }
if (window.onBooted) window.onBooted();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !/claude|anthropic/i.test(location.hostname)) navigator.serviceWorker.register('sw.js', {scope: './'}).catch(() => {});
