/* Shared footer injector for Nuvora inner pages */
(function () {
  var html = '' +
  '<footer class="footer">' +
    '<div class="container">' +
      '<div class="footer-grid">' +
        '<div>' +
          '<a href="index.html" class="brand"><span class="brand-mark"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.5 3c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8Z"/><circle cx="19" cy="5" r="2"/></svg></span> Nuvora</a>' +
          '<p class="foot-about">We design and build premium websites, AI applications, and digital products that help ambitious businesses grow faster.</p>' +
          '<div class="social-icons">' +
            '<a href="#" aria-label="Twitter"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.8 3.6A11.3 11.3 0 0 1 3.9 4.6a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5a4 4 0 0 0 3.2 3.9c-.5.1-1.1.2-1.7.1a4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.1 11.3 11.3 0 0 0 8.1 20c7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2-2.1z"/></svg></a>' +
            '<a href="#" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.5H3.6V21h3.3V8.5zM5.2 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM21 21h-3.3v-6.1c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H10V8.5h3.1v1.7h.1c.5-.8 1.6-1.7 3.2-1.7 3.4 0 4.6 2.2 4.6 5.2V21z"/></svg></a>' +
            '<a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>' +
            '<a href="#" aria-label="GitHub"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg></a>' +
          '</div>' +
        '</div>' +
        '<div><h4>Quick Links</h4><a href="index.html">Home</a><br><a href="about.html">About</a><br><a href="portfolio.html">Portfolio</a><br><a href="services.html#pricing">Pricing</a><br><a href="contact.html">Contact</a></div>' +
        '<div><h4>Services</h4><a href="services.html">Web Development</a><br><a href="services.html">AI Solutions</a><br><a href="services.html">UI/UX Design</a><br><a href="services.html">E-commerce</a><br><a href="services.html">Cloud Deployment</a></div>' +
        '<div><h4>Newsletter</h4><p class="foot-about">Get product tips and insights, once a month. No spam.</p>' +
          '<form class="newsletter-form" data-ajax><input type="email" placeholder="you@company.com" required aria-label="Email address" /><button type="submit" class="btn btn-primary">Join</button></form></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© 2026 Nuvora. All rights reserved.</span><span>Privacy Policy · Terms of Service</span></div>' +
    '</div>' +
  '</footer>';

  var mount = document.getElementById('footer-placeholder');
  if (mount) {
    mount.outerHTML = html;
    // Re-bind newsletter ajax handler since footer injected after main.js DOMContentLoaded
    document.querySelectorAll('.footer form[data-ajax]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.reset();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) { var o = btn.textContent; btn.textContent = 'Joined ✓'; setTimeout(function(){ btn.textContent = o; }, 2500); }
      });
    });
  }
})();
