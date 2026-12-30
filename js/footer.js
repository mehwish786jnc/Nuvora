/* Shared footer injector for Nuvora inner pages */
(function () {
  var html = '' +
  '<footer class="footer">' +
    '<div class="container">' +
      '<div class="footer-grid">' +
        '<div>' +
          '<a href="index.html" class="brand"><span class="brand-mark"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10.5 3c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8Z"/><circle cx="19" cy="5" r="2"/></svg></span> Nuvora</a>' +
          '<p class="foot-about">We design and build premium websites, AI applications, and digital products that help ambitious businesses grow faster.</p>' +
        '</div>' +
        '<div><h4>Quick Links</h4><a href="index.html">Home</a><br><a href="about.html">About</a><br><a href="portfolio.html">Portfolio</a><br><a href="pricing.html">Pricing</a><br><a href="contact.html">Contact</a></div>' +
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
