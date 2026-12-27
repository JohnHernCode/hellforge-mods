(() => {
  // Ignore previews, opt-outs, and subscription confirmation or removal links.
  if (location.origin !== 'https://mods.writecode.ninja' || navigator.globalPrivacyControl ||
      navigator.doNotTrack === '1' || navigator.webdriver || document.prerendering) return;
  const page = location.pathname.slice(1).replace(/\.html$/, '') || 'index';
  if (page === 'updates' && location.hash) return;

  // Keep navigation independent of analytics. Never send query strings or referrers.
  // Only send a fixed label. Carry the entry source through internal links in this tab.
  function channel() {
    const tag = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase();
    if ('discord nexus google github reddit youtube bing email steam'.split(' ').includes(tag)) return tag;
    if (tag === 'nexusmods') return 'nexus';
    if (!document.referrer) return 'direct';
    const url = new URL(document.referrer);
    if (url.origin === location.origin) {
      try { return sessionStorage.getItem('modSource') || 'internal'; } catch { return 'internal'; }
    }
    const hosts = {discord:['discord.com','discord.gg','discordapp.com'], nexus:['nexusmods.com'],
      github:['github.com'], reddit:['reddit.com','redd.it'], youtube:['youtube.com','youtu.be'],
      bing:['bing.com'], steam:['steamcommunity.com','steampowered.com']};
    if (/(^|\.)google\.(com?|[a-z]{2})(\.[a-z]{2})?$/.test(url.hostname)) return 'google';
    for (const [key,domains] of Object.entries(hosts)) {
      if (domains.some(d => url.hostname === d || url.hostname.endsWith('.' + d))) return key;
    }
    return 'other';
  }
  let source = 'direct';
  try { source = channel(); sessionStorage.setItem('modSource', source); } catch {}
  function record(body) {
    fetch('https://workflows.codereadme.com/webhook/wc-mods-count-v1', {
      method: 'POST', body: body + '|' + source, keepalive: true, credentials: 'omit',
      referrerPolicy: 'no-referrer', mode: 'no-cors'
    }).catch(() => {});
  }
  record('view|' + page + '|');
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
