// One count per public HTML document. No remotely hosted script runs on OKAP.
(() => {
  'use strict'
  if (location.origin !== 'https://okap-protocol.github.io' || window.top !== window ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' || navigator.webdriver) return

  const page = location.pathname.replace(/\/index\.html$/, '/')
  if (!/^\/(en\/)?(demo\/|(whitepaper|case|erdos|architectures|foundations)\.html)?$/.test(page)) return
  if (/^#(register|local)(\/|$)/.test(location.hash)) return

  // Only published channel names and public referrer domains can leave the browser.
  // Do not forward a free-form campaign, URL, title, fragment or form data.
  const tags = ['x', 'mastodon', 'bluesky', 'blog', 'github', 'linkedin', 'reddit', 'email', 'substack', 'hn']
  const sites = ['x.com', 't.co', 'twitter.com', 'mathstodon.xyz', 'mastodon.social',
    'bsky.app', 'github.com', 'linkedin.com', 'reddit.com', 'news.ycombinator.com',
    'terrytao.wordpress.com', 'substack.com', 'magazine.sebastianraschka.com',
    'google.com', 'bing.com', 'duckduckgo.com', 'baidu.com', 'chatgpt.com']
  const query = new URLSearchParams({p: page})
  const tag = new URLSearchParams(location.search).get('utm_source')
  if (tags.includes(tag)) query.set('q', '?utm_campaign=okap&utm_source=' + tag)
  if (document.referrer) {
    const from = new URL(document.referrer)
    const host = from.hostname.replace(/^www\./, '')
    if (sites.includes(host)) query.set('r', 'https://' + host + '/')
    else if (from.origin !== location.origin) query.set('r', 'other')
  }
  function count() {
    if (document.visibilityState !== 'visible') return
    document.removeEventListener('visibilitychange', count)
    if (/^#(register|local)(\/|$)/.test(location.hash)) return
    fetch('https://okap-protocol.goatcounter.com/count?' + query, {
      mode: 'no-cors', credentials: 'omit', referrerPolicy: 'origin',
      cache: 'no-store', keepalive: true
    }).catch(() => {}) // Network failures and content blockers must not affect the site.
  }
  if (document.visibilityState === 'visible') count()
  else document.addEventListener('visibilitychange', count)
})()
