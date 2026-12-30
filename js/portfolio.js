/* =========================================================
   Nuvora — Portfolio "Visit Project" modal
   Renders an interactive live-style UI preview per project.
   ========================================================= */
(function () {
  'use strict';

  var PROJECTS = {
    'Vertex Labs': {
      domain: 'vertexlabs.com', tag: 'Corporate', title: 'Vertex Labs Site', type: 'landing',
      desc: 'A complete corporate rebrand and website rebuild that modernized Vertex Labs\u2019 digital presence and lifted qualified leads by 60%.',
      tech: ['Next.js', 'Framer Motion', 'Headless CMS', 'Vercel'],
      metrics: [['+60%', 'More Leads'], ['0.5s', 'Load Time'], ['100', 'Lighthouse']]
    },
    'MediCare+': {
      domain: 'medicareplus.health', tag: 'Healthcare', title: 'MediCare+ Platform', type: 'landing',
      desc: 'A secure telehealth portal with appointment scheduling and video consultations, serving 50,000+ patients.',
      tech: ['React', 'Node.js', 'WebRTC', 'PostgreSQL'],
      metrics: [['50k+', 'Patients'], ['HIPAA', 'Compliant'], ['4.9\u2605', 'Rating']]
    },
    'EduSpark': {
      domain: 'eduspark.io', tag: 'Education', title: 'EduSpark LMS', type: 'landing',
      desc: 'A gamified learning platform with video courses and AI study recommendations that boosted course completion by 30%.',
      tech: ['Next.js', 'TypeScript', 'OpenAI', 'Stripe'],
      metrics: [['3\u00d7', 'User Growth'], ['+30%', 'Completion'], ['120k', 'Learners']]
    },
    'Nestly': {
      domain: 'nestly.homes', tag: 'Real Estate', title: 'Nestly Listings', type: 'map',
      desc: 'A property marketplace with map-based search, instant filters, and immersive 3D tours.',
      tech: ['React', 'Mapbox', 'Three.js', 'Algolia'],
      metrics: [['12k', 'Listings'], ['-40%', 'Search Time'], ['4.8\u2605', 'Rating']]
    },
    'Forkful': {
      domain: 'forkful.app', tag: 'Restaurant', title: 'Forkful Ordering', type: 'phone',
      desc: 'A progressive web app for online food ordering with payments and a loyalty program that tripled repeat orders.',
      tech: ['PWA', 'Stripe', 'Firebase', 'React'],
      metrics: [['3\u00d7', 'Repeat Orders'], ['+65%', 'Avg Order'], ['4.9\u2605', 'Rating']]
    },
    'Trendly': {
      domain: 'trendly.store', tag: 'E-commerce', title: 'Trendly Store', type: 'store',
      desc: 'A fashion e-commerce store on Shopify Plus with AI-powered search and personalized recommendations.',
      tech: ['Shopify Plus', 'Hydrogen', 'OpenAI', 'GraphQL'],
      metrics: [['+45%', 'Conversion'], ['2.1M', 'Revenue'], ['-30%', 'Bounce']]
    },
    'Orbital': {
      domain: 'orbital.io', tag: 'Corporate', title: 'Orbital Analytics', type: 'dash',
      desc: 'An enterprise data analytics platform with real-time dashboards, custom charts, and role-based access control.',
      tech: ['React', 'D3.js', 'Node.js', 'AWS'],
      metrics: [['1.2M', 'Events/day'], ['99.9%', 'Uptime'], ['12', 'Integrations']]
    },
    'Lumina Shop': {
      domain: 'luminashop.com', tag: 'E-commerce', title: 'Lumina Shop', type: 'store',
      desc: 'A headless commerce beauty store with a custom checkout experience that increased conversion by 45%.',
      tech: ['Next.js', 'Stripe', 'Sanity CMS', 'Vercel'],
      metrics: [['+45%', 'Conversion'], ['0.4s', 'Load'], ['4.9\u2605', 'Rating']]
    },
    'VitalTrack': {
      domain: 'vitaltrack.app', tag: 'Healthcare', title: 'VitalTrack App', type: 'phone',
      desc: 'A mobile health-monitoring app that syncs with wearables and delivers AI-driven wellness insights.',
      tech: ['React Native', 'OpenAI', 'HealthKit', 'Firebase'],
      metrics: [['80k', 'Users'], ['4.8\u2605', 'Rating'], ['+22%', 'Retention']]
    }
  };

  function bars(heights) {
    return heights.map(function (h) { return '<span style="height:' + h + '%"></span>'; }).join('');
  }

  function renderLanding(name, p) {
    return '' +
      '<div class="pw">' +
        '<div class="pw-nav"><div class="pw-logo">' + name + '</div>' +
          '<div class="pw-menu"><span></span><span></span><span></span><span></span></div></div>' +
        '<div class="pw-hero"><h4>' + p.title + '</h4>' +
          '<div class="pw-sub"></div><div class="pw-sub short"></div>' +
          '<div class="pw-cta"><span class="pw-btn"></span><span class="pw-btn ghost"></span></div></div>' +
        '<div class="pw-cards">' +
          '<div class="pw-card"><b></b><em></em><em></em></div>' +
          '<div class="pw-card"><b></b><em></em><em></em></div>' +
          '<div class="pw-card"><b></b><em></em><em></em></div>' +
        '</div>' +
      '</div>';
  }

  function renderDash(name, p) {
    var m = p.metrics;
    return '' +
      '<div class="pw-dash">' +
        '<div class="pw-side"><i></i><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="pw-content">' +
          '<div class="pw-stat-row">' +
            '<div class="pw-stat"><b>' + m[0][0] + '</b><em></em></div>' +
            '<div class="pw-stat"><b>' + m[1][0] + '</b><em></em></div>' +
            '<div class="pw-stat"><b>' + m[2][0] + '</b><em></em></div>' +
          '</div>' +
          '<div class="pw-bars">' + bars([45, 70, 55, 90, 65, 80, 60, 95]) + '</div>' +
        '</div>' +
      '</div>';
  }

  function renderStore(name, p) {
    var prod = '<div class="pw-prod"><div class="pw-img"></div><b></b><em></em></div>';
    return '<div class="pw-store">' + new Array(9).join(prod) + '</div>';
  }

  function renderMap(name, p) {
    var listing = '<div style="background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.25);border-radius:12px;padding:12px;">' +
      '<div style="width:70%;height:9px;border-radius:100px;background:rgba(255,255,255,0.7);margin-bottom:8px;"></div>' +
      '<div style="width:45%;height:7px;border-radius:100px;background:rgba(255,255,255,0.4);"></div></div>';
    var pin = '<span style="position:absolute;width:16px;height:16px;border-radius:50% 50% 50% 0;background:#fff;transform:rotate(-45deg);box-shadow:0 4px 10px rgba(0,0,0,0.25);"></span>';
    return '' +
      '<div style="display:grid;grid-template-columns:0.9fr 1.3fr;min-height:340px;">' +
        '<div style="padding:20px;display:flex;flex-direction:column;gap:12px;">' + listing + listing + listing + '</div>' +
        '<div style="position:relative;margin:14px 14px 0 0;border-radius:14px;overflow:hidden;background:' +
          'linear-gradient(rgba(255,255,255,0.25) 0 0) 0 60px/100% 2px no-repeat,' +
          'linear-gradient(rgba(255,255,255,0.25) 0 0) 0 140px/100% 2px no-repeat,' +
          'linear-gradient(rgba(255,255,255,0.25) 0 0) 0 220px/100% 2px no-repeat,' +
          'linear-gradient(rgba(255,255,255,0.25) 0 0) 90px 0/2px 100% no-repeat,' +
          'linear-gradient(rgba(255,255,255,0.25) 0 0) 220px 0/2px 100% no-repeat,' +
          'rgba(255,255,255,0.1);">' +
          '<div style="position:absolute;top:70px;left:110px;">' + pin + '</div>' +
          '<div style="position:absolute;top:160px;left:230px;">' + pin + '</div>' +
          '<div style="position:absolute;top:230px;left:130px;">' + pin + '</div>' +
        '</div>' +
      '</div>';
  }

  function renderPhone(name, p) {
    return '' +
      '<div class="pw-phone-wrap">' +
        '<div class="pw-phone"><div class="pw-notch"></div>' +
          '<div class="pw-app">' +
            '<div class="pw-ava" style="background:var(--gradient-blue)"></div>' +
            '<div class="pw-l w70"></div><div class="pw-l w50"></div>' +
            '<div class="pw-chart">' +
              '<span style="height:50%;background:var(--gradient-blue)"></span>' +
              '<span style="height:80%;background:var(--gradient-blue)"></span>' +
              '<span style="height:60%;background:var(--gradient-blue)"></span>' +
              '<span style="height:95%;background:var(--gradient-blue)"></span>' +
              '<span style="height:70%;background:var(--gradient-blue)"></span>' +
            '</div>' +
            '<div class="pw-pill" style="background:var(--gradient-blue)"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  var RENDERERS = { landing: renderLanding, dash: renderDash, store: renderStore, map: renderMap, phone: renderPhone };

  document.addEventListener('DOMContentLoaded', function () {
    var modal = document.getElementById('projectModal');
    if (!modal) return;

    var canvas = document.getElementById('pmCanvas');
    var urlEl = document.getElementById('pmUrl').querySelector('span');
    var tagEl = document.getElementById('pmTag');
    var titleEl = document.getElementById('pmTitle');
    var descEl = document.getElementById('pmDesc');
    var techEl = document.getElementById('pmTech');
    var metricsEl = document.getElementById('pmMetrics');
    var lastFocused = null;

    function openModal(name, gradClass) {
      var p = PROJECTS[name];
      if (!p) return;

      canvas.className = 'preview-canvas ' + (gradClass || 'p-grad-1');
      canvas.innerHTML = (RENDERERS[p.type] || renderLanding)(name, p);
      urlEl.textContent = 'https://' + p.domain;
      tagEl.textContent = p.tag;
      titleEl.textContent = p.title;
      descEl.textContent = p.desc;
      techEl.innerHTML = p.tech.map(function (t) { return '<span>' + t + '</span>'; }).join('');
      metricsEl.innerHTML = p.metrics.map(function (m) {
        return '<div class="pm"><strong>' + m[0] + '</strong><span>' + m[1] + '</span></div>';
      }).join('');

      lastFocused = document.activeElement;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.getElementById('projectModalClose').focus();
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    // Bind every "Visit Project" button
    document.querySelectorAll('.portfolio-item .portfolio-overlay .btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var item = btn.closest('.portfolio-item');
        var label = item.querySelector('.thumb-label');
        var thumb = item.querySelector('.portfolio-thumb');
        var grad = (thumb.className.match(/p-grad-\d/) || ['p-grad-1'])[0];
        if (label) openModal(label.textContent.trim(), grad);
      });
    });

    document.getElementById('projectModalClose').addEventListener('click', closeModal);
    var close2 = document.getElementById('pmClose2');
    if (close2) close2.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  });
})();
