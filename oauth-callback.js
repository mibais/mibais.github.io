// Keep provider codes out of the SPA router, history and subsequent referrers.
(() => {
  const query = new URLSearchParams(location.search);
  history.replaceState(null, '', location.pathname);
  try {
    const flow = JSON.parse(sessionStorage.getItem('social.flow'));
    if (!flow || flow.provider !== query.get('provider') || flow.state !== query.get('state')
        || Date.now() - flow.at > 300000) throw new Error();
    const target = new URL(flow.returnPath, location.origin);
    if (target.origin !== location.origin) throw new Error();
    const code = query.get('code');
    sessionStorage.removeItem('social.flow');
    sessionStorage.setItem('social.reply', JSON.stringify({
      ...flow, code: query.has('error') ? null : code
    }));
    location.replace(target.href);
  } catch {
    document.querySelector('p').textContent = '授权无效或已过期，请在原浏览器重新操作。';
  }
})();
