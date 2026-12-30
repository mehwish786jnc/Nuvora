/* =========================================================
   Nuvora — Interactions & Animations
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Preloader ---------- */
  function hidePreloader() {
    var pre = document.querySelector('.preloader');
    if (pre) pre.classList.add('hidden');
  }
  window.addEventListener('load', function () {
    setTimeout(hidePreloader, 300);
  });
  // Fallback: force-hide after 2s in case a resource stalls
  setTimeout(hidePreloader, 2000);

  document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Sticky navbar glass on scroll ---------- */
    var navbar = document.querySelector('.navbar');
    var backTop = document.querySelector('.back-to-top');

    function onScroll() {
      var y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 30);
      if (backTop) backTop.classList.toggle('show', y > 500);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- Mobile nav toggle ---------- */
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', function () {
        toggle.classList.toggle('open');
        links.classList.toggle('open');
      });
      links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          toggle.classList.remove('open');
          links.classList.remove('open');
        });
      });
    }

    /* ---------- Scroll reveal (IntersectionObserver) ---------- */
    var revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('revealed'); });
    }

    /* ---------- Animated counters ---------- */
    var counters = document.querySelectorAll('[data-count]');
    if (counters.length && 'IntersectionObserver' in window) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseFloat(el.getAttribute('data-count'));
          var suffix = el.getAttribute('data-suffix') || '';
          var dur = 1600, start = null;
          function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var val = target * eased;
            el.textContent = (target % 1 === 0 ? Math.floor(val) : val.toFixed(1)) + suffix;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          cio.unobserve(el);
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { cio.observe(c); });
    }

    /* ---------- Portfolio filters ---------- */
    var filterBtns = document.querySelectorAll('.filter-btn');
    var portfolioItems = document.querySelectorAll('[data-category]');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        portfolioItems.forEach(function (item) {
          var cat = item.getAttribute('data-category');
          var show = filter === 'all' || cat === filter;
          item.style.display = show ? '' : 'none';
          if (show) {
            item.classList.remove('revealed');
            void item.offsetWidth;
            item.classList.add('revealed');
          }
        });
      });
    });

    /* ---------- Testimonial carousel ---------- */
    var slides = document.querySelectorAll('.testimonial-slide');
    var dots = document.querySelectorAll('.testimonial-dots button');
    if (slides.length) {
      var current = 0, timer;
      function go(i) {
        slides[current].classList.remove('active');
        if (dots[current]) dots[current].classList.remove('active');
        current = (i + slides.length) % slides.length;
        slides[current].classList.add('active');
        if (dots[current]) dots[current].classList.add('active');
      }
      function auto() { timer = setInterval(function () { go(current + 1); }, 5500); }
      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () {
          clearInterval(timer);
          go(i);
          auto();
        });
      });
      auto();
    }

    /* ---------- FAQ accordion ---------- */
    var faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
      var q = item.querySelector('.faq-q');
      var a = item.querySelector('.faq-a');
      q.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        faqItems.forEach(function (other) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('open');
          a.style.maxHeight = a.scrollHeight + 'px';
        }
      });
    });

    /* ---------- Contact / newsletter form ---------- */
    document.querySelectorAll('form[data-ajax]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var success = form.querySelector('.form-success');
        if (success) {
          success.classList.add('show');
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        form.reset();
        var btn = form.querySelector('button[type="submit"]');
        if (btn) {
          var orig = btn.textContent;
          btn.textContent = 'Sent ✓';
          setTimeout(function () { btn.textContent = orig; }, 2500);
        }
      });
    });

    /* ---------- Back to top ---------- */
    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* ---------- Live chat widget ---------- */
    var chatToggle = document.querySelector('.chat-toggle');
    var chatPanel = document.querySelector('.chat-panel');
    if (chatToggle && chatPanel) {
      var chatBody = chatPanel.querySelector('.chat-body');
      var chatInput = chatPanel.querySelector('.chat-input input');
      var chatSend = chatPanel.querySelector('.chat-input button');
      var quickRepliesEl = chatPanel.querySelector('.chat-quick-replies');

      var BOT_RESPONSES = [
        {
          match: /price|pricing|cost|how much|plan|starter|business|premium/i,
          reply: "Our pricing is flexible and starts small: <b>Starter ₹10k–₹15k</b> (landing page), <b>Business ₹20k–₹50k</b> (5–8 pages + CMS), and <b>Premium ₹70k–₹1.5L</b> (custom web app). You only pay for what you need — <a href=\"pricing.html\">see full pricing</a>.",
          quick: ["How long does it take?", "What's included?", "Talk to someone"]
        },
        {
          match: /how long|timeline|time|week|days|duration/i,
          reply: "A landing page takes <b>1–2 weeks</b>, a business site <b>3–5 weeks</b>, and a custom web app <b>6–12 weeks</b>. We'll give you a clear timeline after a quick call.",
          quick: ["What are your prices?", "Can we start soon?", "Talk to someone"]
        },
        {
          match: /service|what do you|offer|build|make|develop/i,
          reply: "We build <b>custom websites</b>, <b>e-commerce stores</b> (Shopify/WooCommerce), and <b>web applications</b> with login, database, and admin panels. <a href=\"services.html\">See all services →</a>",
          quick: ["What are your prices?", "How long does it take?", "Talk to someone"]
        },
        {
          match: /team|who|founder|mehwish|shruthi|people/i,
          reply: "Nuvora is an independent studio founded and run by <b>Mehwish Sultana</b>, who handles everything from design and development to delivery and support. Every project gets personal, senior attention.",
          quick: ["What do you build?", "What are your prices?", "Talk to someone"]
        },
        {
          match: /start|begin|kick.?off|available|book|consult/i,
          reply: "Most projects kick off within a week of our first call. The initial consultation is completely free — <a href=\"contact.html\">get in touch here</a> and we'll set something up.",
          quick: ["What are your prices?", "How long does it take?", "Talk to someone"]
        },
        {
          match: /contact|email|phone|whatsapp|reach|talk|speak|call/i,
          reply: "You can reach us at <b>nuvoradigital.blr@gmail.com</b> or call <b>+91 99019 56907</b>. We typically respond within a few hours on working days.",
          quick: ["What do you build?", "What are your prices?", "Book a consultation"]
        },
        {
          match: /portfolio|work|project|example|past|previous/i,
          reply: "We're a fresh 2026 studio, so our portfolio is growing! Check out <a href=\"portfolio.html\">our work here</a>. Every project is crafted with the same care regardless of size.",
          quick: ["What do you build?", "What are your prices?", "Talk to someone"]
        },
        {
          match: /ecommerce|e-commerce|shopify|woocommerce|store|shop/i,
          reply: "We build clean, conversion-focused online stores on <b>Shopify</b> or <b>WooCommerce</b> — product pages, secure checkout, mobile-optimised, ready to sell from day one.",
          quick: ["What does it cost?", "How long does it take?", "Talk to someone"]
        },
        {
          match: /hi|hello|hey|good morning|good afternoon|sup/i,
          reply: "Hi there! 👋 I'm the Nuvora assistant. I can answer questions about our services, pricing, and timeline. What would you like to know?",
          quick: ["What do you build?", "What are your prices?", "How long does it take?"]
        }
      ];

      var DEFAULT_REPLY = {
        reply: "Good question! For anything specific, it's best to <a href=\"contact.html\">drop us a message</a> or email <b>nuvoradigital.blr@gmail.com</b> — we'll get back to you within one business day.",
        quick: ["What do you build?", "What are your prices?", "How long does it take?"]
      };

      function scrollBottom() {
        if (chatBody) chatBody.scrollTop = chatBody.scrollHeight;
      }

      function addMsg(text, role) {
        var msg = document.createElement('div');
        msg.className = 'chat-msg ' + role;
        var bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.innerHTML = text;
        msg.appendChild(bubble);
        chatBody.appendChild(msg);
        scrollBottom();
        return msg;
      }

      function setQuickReplies(replies) {
        if (!quickRepliesEl) return;
        quickRepliesEl.innerHTML = '';
        (replies || []).forEach(function (r) {
          var btn = document.createElement('button');
          btn.className = 'chat-qr-btn';
          btn.textContent = r;
          btn.addEventListener('click', function () {
            handleUserMessage(r);
          });
          quickRepliesEl.appendChild(btn);
        });
      }

      function botReply(userText) {
        var typing = document.createElement('div');
        typing.className = 'chat-msg bot';
        typing.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
        chatBody.appendChild(typing);
        scrollBottom();

        var matched = DEFAULT_REPLY;
        for (var i = 0; i < BOT_RESPONSES.length; i++) {
          if (BOT_RESPONSES[i].match.test(userText)) {
            matched = BOT_RESPONSES[i];
            break;
          }
        }

        setTimeout(function () {
          chatBody.removeChild(typing);
          addMsg(matched.reply, 'bot');
          setQuickReplies(matched.quick);
        }, 400 + Math.random() * 200);
      }

      function handleUserMessage(text) {
        if (!text.trim()) return;
        setQuickReplies([]);
        addMsg(text, 'user');
        if (chatInput) chatInput.value = '';
        botReply(text);
      }

      chatToggle.addEventListener('click', function () {
        var isOpen = chatPanel.classList.toggle('open');
        if (isOpen) {
          chatBody.innerHTML = '';
          quickRepliesEl.innerHTML = '';
          setTimeout(function () {
            addMsg('Hi there! 👋 I\'m the Nuvora assistant. Ask me anything about our services, pricing, or timeline.', 'bot');
            setQuickReplies(['What do you build?', 'What are your prices?', 'How long does it take?']);
          }, 350);
        }
      });

      if (chatSend) chatSend.addEventListener('click', function () { handleUserMessage(chatInput ? chatInput.value : ''); });
      if (chatInput) chatInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') handleUserMessage(chatInput.value); });
    }

    /* ---------- Cookie consent ---------- */
    var cookie = document.querySelector('.cookie-banner');
    if (cookie && !localStorage.getItem('nf_cookie_ok')) {
      setTimeout(function () { cookie.classList.add('show'); }, 1400);
      cookie.querySelectorAll('[data-cookie]').forEach(function (b) {
        b.addEventListener('click', function () {
          localStorage.setItem('nf_cookie_ok', '1');
          cookie.classList.remove('show');
        });
      });
    }

    /* ---------- Parallax on hero blobs ---------- */
    var blobs = document.querySelectorAll('.blob');
    if (blobs.length && window.matchMedia('(pointer:fine)').matches) {
      window.addEventListener('mousemove', function (e) {
        var x = (e.clientX / window.innerWidth - 0.5);
        var y = (e.clientY / window.innerHeight - 0.5);
        blobs.forEach(function (b, i) {
          var depth = (i + 1) * 14;
          b.style.transform = 'translate(' + (x * depth) + 'px,' + (y * depth) + 'px)';
        });
      }, { passive: true });
    }

  });
})();
