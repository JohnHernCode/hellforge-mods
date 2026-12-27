(() => {
  // Ignore previews, opt-outs, and subscription confirmation or removal links.
  if (location.origin !== 'https://mods.writecode.ninja' || navigator.globalPrivacyControl ||
      navigator.doNotTrack === '1' || navigator.webdriver || document.prerendering) return;
  const page = location.pathname.slice(1).replace(/\.html$/, '') || 'index';
  if (page === 'updates' && location.hash) return;

  // Keep navigation independent of analytics. Never send query strings or referrers.
  function record(body) {
    fetch('https://workflows.codereadme.com/webhook/wc-mods-count-v1', {
      method: 'POST', body, keepalive: true, credentials: 'omit',
      referrerPolicy: 'no-referrer', mode: 'no-cors'
    }).catch(() => {});
  }
  record('view|' + page);
  function track(event) {
    if (!event.isTrusted || event.button > 1 || event.defaultPrevented) return;
    const link = event.target.closest('a[href]');
    if (!link || link.origin !== 'https://github.com') return;
    const match = link.pathname.match(/^\/JohnHernCode\/hellforge-mods\/releases\/download\/([a-z]+)-v[^/]+\/[^/]+\.zip$/i);
    if (match) record('download|' + page + '|' + match[1]);
  }
  document.addEventListener('click', track);
  document.addEventListener('auxclick', track);
})();
