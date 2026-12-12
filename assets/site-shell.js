(function () {
  'use strict';
  var base = new URL('../', document.currentScript.src);
  function init() {
    var body = document.body;
    if (body.classList.contains('home')) return;
    var path = location.pathname;
    var name = path.split('/').pop() || 'index.html';
    var type = path.indexOf('/blog/') !== -1 ? 'article' : ({'blog.html':'blog','about.html':'about','privacy.html':'legal','terms.html':'legal','download.html':'download','how-it-works.html':'how','other-products.html':'products'}[name] || 'feature');
    body.classList.add('site-unified', 'site-' + type);
    if (!document.querySelector('link[href*="site-theme.css"]')) {
      var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('assets/site-theme.css', base).href; document.head.appendChild(css);
    }
    function absolute(markup) {
      return markup.replace(/(href|src)="(?!https?:|mailto:|#)([^"]+)"/g, function (_, attr, value) { return attr + '="' + new URL(value, base).href + '"'; });
    }
    var header = document.querySelector('body > header');
    if (header && !header.classList.contains('site-header')) header.outerHTML = absolute("<header class=\"site-header\">\n<a class=\"brand\" href=\"index.html\" aria-label=\"Fast Cleaner home\"><img src=\"assets/app-icon.webp\" width=\"34\" height=\"34\" alt=\"\"/><span>Fast Cleaner</span></a>\n<input class=\"menu-toggle\" type=\"checkbox\" id=\"menu-toggle\"/>\n<label class=\"menu-label\" for=\"menu-toggle\">Menu <span aria-hidden=\"true\">\u2630</span></label>\n<nav class=\"main-nav\" aria-label=\"Main navigation\"><a href=\"index.html#features\">Features</a><a href=\"how-it-works.html\">How It Works</a><a href=\"blog.html\">Blog</a><a href=\"index.html#faq\">FAQ</a><a href=\"other-products.html\">Other Products</a></nav>\n<a class=\"header-download\" href=\"download.html\" data-smart-download-link><svg viewBox=\"0 0 20 20\" width=\"16\" height=\"16\" fill=\"none\" aria-hidden=\"true\"><path d=\"M10 2v10m-4-4 4 4 4-4M4 13v4h12v-4\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>Download Free</a>\n</header>");
    var footer = document.querySelector('body > footer');
    if (footer && !footer.classList.contains('site-footer')) {
      // Keep the analytics preferences control if consent UI initialized first.
      var preferences = footer.querySelector('.analytics-settings');
      footer.outerHTML = absolute("<footer class=\"site-footer\"><div class=\"footer-grid\"><div class=\"footer-brand\"><a class=\"brand\" href=\"index.html\">Fast Cleaner</a><p>More room for your favorite moments.<br/>On-device photo cleanup for Android &amp; iPhone.</p><a href=\"mailto:tshank30@gmail.com\">tshank30@gmail.com</a></div><div><h2>Navigation</h2><a href=\"index.html#features\">Features</a><a href=\"how-it-works.html\">How It Works</a><a href=\"blog.html\">Blog &amp; Guides</a></div><div id=\"other-products\"><h2>Company &amp; More</h2><a href=\"index.html#faq\">FAQ</a><a href=\"other-products.html\">Other Products</a><a href=\"about.html\">About Fast Cleaner</a><a href=\"privacy.html\">Privacy Policy</a><a href=\"terms.html\">Terms of Use</a><a href=\"https://tshank30.github.io/PdfScanner/\" target=\"_blank\" rel=\"noopener noreferrer\">PaperVault PDF Tools <span aria-hidden=\"true\">\u2197</span></a></div><div><h2>Download</h2><a class=\"footer-store\" href=\"https://apps.apple.com/app/fast-cleaner-ai-photo-clean/id6446206167\" target=\"_blank\" rel=\"noopener\">App Store \u00b7 iPhone</a><a class=\"footer-store android\" href=\"https://play.google.com/store/apps/details?id=com.crocapps.fastphotocleaner\" target=\"_blank\" rel=\"noopener\">Google Play \u00b7 Android</a><p>Features vary by platform.</p></div></div><div class=\"container footer-bottom\"><small>\u00a9 2026 Fast Cleaner. All rights reserved.</small></div></footer>");
      if (preferences) document.querySelector('.site-footer .footer-bottom').appendChild(preferences);
    }
    var active = type === 'article' || type === 'blog' ? 'blog.html' : name;
    document.querySelectorAll('.main-nav a').forEach(function (link) {
      if (new URL(link.href).pathname.split('/').pop() === active) link.setAttribute('aria-current', 'page');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
