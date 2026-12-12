(function () {
  'use strict';
  if (window.fastCleanerAnalytics) return;
  var ID = 'G-YTQ00D8BE2';
  var KEY = 'fast-cleaner-analytics-consent';
  var allowed = false;
  var loaded = false;
  var panel;
  var scriptURL = document.currentScript.src;
  function choice() {
    try { return localStorage.getItem(KEY); } catch (_) { return null; }
  }
  function enable() {
    allowed = true;
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, {allow_google_signals: false, allow_ad_personalization_signals: false});
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(tag);
  }
  function storeFor(url) {
    if (url.hostname === 'apps.apple.com' && /\/id6446206167(?:\/|$)/.test(url.pathname)) return 'app_store';
    if (url.hostname === 'play.google.com' && url.searchParams.get('id') === 'com.crocapps.fastphotocleaner') return 'google_play';
    return null;
  }
  function track(link) {
    if (!allowed || typeof window.gtag !== 'function') return;
    var url;
    try { url = new URL(link.href, location.href); } catch (_) { return; }
    var store = storeFor(url);
    if (!store) return;
    var placement = link.closest('header') ? 'header' : link.closest('footer') ? 'footer' : 'content';
    var section = link.closest('section[id]');
    window.gtag('event', 'store_link_click', {
      send_to: ID,
      store: store,
      cta_location: section ? section.id : placement,
      link_url: url.origin + url.pathname + (store === 'google_play' ? '?id=com.crocapps.fastphotocleaner' : ''),
      link_domain: url.hostname,
      page_path: location.pathname,
      page_location: location.href,
      transport_type: 'beacon'
    });
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (_) {}
    if (value === 'accepted') enable();
    else {
      allowed = false;
      window['ga-disable-' + ID] = true;
      // Clear GA cookies on both host-only and parent-domain scopes on withdrawal.
      document.cookie.split(';').forEach(function (cookie) {
        var name = cookie.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) return;
        document.cookie = name + '=; Max-Age=0; path=/';
        var parts = location.hostname.split('.');
        while (parts.length > 1) {
          document.cookie = name + '=; Max-Age=0; path=/; domain=' + parts.join('.');
          parts.shift();
        }
      });
    }
    panel.hidden = true;
  }
  function init() {
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = new URL('assets/analytics.css?v=20261213-consent', scriptURL).href;
    document.head.appendChild(css);
    panel = document.createElement('aside');
    panel.id = 'analytics-choice';
    panel.setAttribute('aria-labelledby', 'analytics-choice-title');
    panel.setAttribute('aria-describedby', 'analytics-choice-description');
    panel.innerHTML = '<div class="analytics-heading"><span class="analytics-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v5c0 5 8 10 8 10s8-5 8-10V6l-8-3Z"/><path d="m8.5 11.5 2.5 2.5 4.5-5"/></svg></span><div><span class="analytics-kicker">A little feedback goes a long way</span><h2 id="analytics-choice-title">Help us make this website better.</h2></div></div><p id="analytics-choice-description">Allow optional Google Analytics to measure page visits and app-store clicks. It does not access your photos or files.</p><div class="analytics-actions"><button type="button" data-choice="accepted">Allow analytics <span aria-hidden="true">↗</span></button><button type="button" data-choice="declined">No thanks</button></div><div class="analytics-footnote"><span>You can change your choice anytime.</span><a href="' + new URL('privacy.html#website-analytics', scriptURL).href + '">Privacy details</a></div>';
    panel.hidden = choice() !== null;
    panel.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-choice]');
      if (button) save(button.getAttribute('data-choice'));
    });
    document.body.appendChild(panel);
    var settings = document.createElement('button');
    settings.type = 'button';
    settings.className = 'analytics-settings';
    settings.textContent = 'Analytics preferences';
    settings.addEventListener('click', function () {
      panel.hidden = false;
      panel.querySelector('button').focus();
    });
    (document.querySelector('footer .container') || document.body).appendChild(settings);
    if (choice() === 'accepted') enable();
  }
  window.fastCleanerAnalytics = {trackStoreLink: track};
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (link) track(link);
  }, true);
  // Middle-click opens a new tab without firing a normal click.
  document.addEventListener('auxclick', function (event) {
    if (event.button !== 1) return;
    var link = event.target.closest && event.target.closest('a[href]');
    if (link) track(link);
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
