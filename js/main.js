/* =========================================================
   NITIN UPADHYAY — PORTFOLIO
   main.js
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(pointer:coarse)").matches;

  /* ---------------------------------------------------------
     1. FRAME PRELOADER
  --------------------------------------------------------- */
  var FRAME_COUNT = 96;
  var FRAME_PATH = function (i) {
    return "assets/frames/f" + String(i).padStart(3, "0") + ".webp";
  };

  var frames = new Array(FRAME_COUNT);
  var loadedCount = 0;

  var preloaderEl = document.getElementById("preloader");
  var fillEl = document.getElementById("preloaderFill");
  var pctEl = document.getElementById("preloaderPct");

  function updatePreloader() {
    var pct = Math.round((loadedCount / FRAME_COUNT) * 100);
    fillEl.style.width = pct + "%";
    pctEl.textContent = pct + "%";
  }

  function loadFrames(onDone) {
    var settled = 0;
    for (var i = 0; i < FRAME_COUNT; i++) {
      (function (idx) {
        var img = new Image();
        img.onload = img.onerror = function () {
          loadedCount++;
          settled++;
          updatePreloader();
          if (settled === FRAME_COUNT) onDone();
        };
        img.src = FRAME_PATH(idx);
        frames[idx] = img;
      })(i);
    }
  }

  /* ---------------------------------------------------------
     2. HERO CANVAS SCROLL-SCRUB
  --------------------------------------------------------- */
  var canvas = document.getElementById("heroCanvas");
  var ctx = canvas.getContext("2d");
  var heroSection = document.getElementById("hero");
  var heroVisual = document.querySelector(".hero-visual");
  var stages = document.querySelectorAll(".hero-stage");
  var eyebrowEl = document.getElementById("heroEyebrow");
  var scrollCue = document.getElementById("scrollCue");
  var progressFill = document.getElementById("heroProgressFill");
  var railItems = document.querySelectorAll(".rail-item");
  var railFill = document.getElementById("railFill");

  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    var w = heroVisual.clientWidth || window.innerWidth;
    var h = heroVisual.clientHeight || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    drawFrame(currentFrameIndex);
  }

  var currentFrameIndex = 0;

  function drawFrame(index) {
    index = Math.max(0, Math.min(FRAME_COUNT - 1, index));
    var img = frames[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    currentFrameIndex = index;

    var cw = canvas.width, ch = canvas.height;
    var iw = img.naturalWidth, ih = img.naturalHeight;
    var canvasRatio = cw / ch;
    var imgRatio = iw / ih;

    var sx, sy, sw, sh;
    if (imgRatio > canvasRatio) {
      sh = ih;
      sw = ih * canvasRatio;
      sx = (iw - sw) / 2;
      sy = 0;
    } else {
      sw = iw;
      sh = iw / canvasRatio;
      sx = 0;
      sy = (ih - sh) / 2;
    }
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
  }

  /* Stage boundaries (0..1 progress) */
  var STAGE_ORDER = ["name", "dob", "birthplace", "location"];
  var STAGE_RANGES = {
    name:       [0.00, 0.22],
    dob:        [0.22, 0.46],
    birthplace: [0.46, 0.72],
    location:   [0.72, 0.96]
  };

  function updateStages(progress) {
    var active = null;
    for (var i = 0; i < STAGE_ORDER.length; i++) {
      var key = STAGE_ORDER[i];
      var r = STAGE_RANGES[key];
      if (progress >= r[0] && progress < r[1]) { active = key; break; }
    }
    if (progress >= 0.96) active = "location";

    stages.forEach(function (el) {
      var isActive = el.getAttribute("data-stage") === active;
      el.classList.toggle("is-active", isActive);
    });

    railItems.forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-rail") === active);
    });
    if (railFill) railFill.style.width = (progress * 100) + "%";
  }

  function initHeroScroll() {
    if (!window.gsap || !window.ScrollTrigger) {
      // Fallback: simple manual scroll handler if CDN failed
      window.addEventListener("scroll", manualHeroFallback, { passive: true });
      manualHeroFallback();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.create({
      trigger: heroSection,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.35,
      onUpdate: function (self) {
        var p = self.progress;
        var idx = Math.round(p * (FRAME_COUNT - 1));
        drawFrame(idx);
        updateStages(p);
        progressFill.style.width = (p * 100) + "%";
        if (p > 0.02) {
          scrollCue.classList.add("is-hidden");
        } else {
          scrollCue.classList.remove("is-hidden");
        }
      }
    });
  }

  function manualHeroFallback() {
    var rect = heroSection.getBoundingClientRect();
    var total = heroSection.offsetHeight - window.innerHeight;
    var scrolled = -rect.top;
    var p = Math.max(0, Math.min(1, scrolled / total));
    var idx = Math.round(p * (FRAME_COUNT - 1));
    drawFrame(idx);
    updateStages(p);
    progressFill.style.width = (p * 100) + "%";
    scrollCue.classList.toggle("is-hidden", p > 0.02);
  }

  /* ---------------------------------------------------------
     3. SMOOTH SCROLL (Lenis) + GSAP TICKER
  --------------------------------------------------------- */
  function initSmoothScroll() {
    if (reduceMotion || typeof Lenis === "undefined" || !window.gsap) return;

    var lenis = new Lenis({
      duration: 1.1,
      easing: function (t) { return 1 - Math.pow(1 - t, 3); },
      smoothWheel: true,
      touchMultiplier: 1.1
    });

    lenis.on("scroll", ScrollTrigger ? ScrollTrigger.update : function () {});

    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------------------------------------------------------
     4. NAV — show after hero, scrolled state
  --------------------------------------------------------- */
  var navEl = document.getElementById("mainNav");

  function initNav() {
    window.addEventListener("scroll", function () {
      var y = window.scrollY || window.pageYOffset;
      navEl.classList.toggle("is-visible", y > window.innerHeight * 0.6);
      navEl.classList.toggle("is-scrolled", y > window.innerHeight * 0.9);
    }, { passive: true });

    document.querySelectorAll('[data-tab-link]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var target = document.getElementById("chapters");
        target.scrollIntoView({ behavior: "smooth" });
        var tabKey = link.getAttribute("data-tab-link");
        setTimeout(function () { activateTab(tabKey); }, 350);
      });
    });
  }

  /* ---------------------------------------------------------
     5. TABS / PANELS
  --------------------------------------------------------- */
  var tabBtns = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".panel");
  var indicator = document.getElementById("tabIndicator");
  var tabsRow = document.getElementById("tabsRow");

  function moveIndicator(btn) {
    if (!btn) return;
    var rowRect = tabsRow.getBoundingClientRect();
    var btnRect = btn.getBoundingClientRect();
    indicator.style.left = (btnRect.left - rowRect.left) + "px";
    indicator.style.width = btnRect.width + "px";
  }

  function activateTab(key) {
    var targetBtn = null;
    tabBtns.forEach(function (b) {
      var match = b.getAttribute("data-tab") === key;
      b.classList.toggle("is-active", match);
      if (match) targetBtn = b;
    });
    panels.forEach(function (p) {
      p.classList.toggle("is-active", p.getAttribute("data-panel") === key);
    });
    moveIndicator(targetBtn);
  }

  function initTabs() {
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activateTab(btn.getAttribute("data-tab"));
      });
    });
    // position indicator initially + on resize
    var activeBtn = document.querySelector(".tab-btn.is-active");
    requestAnimationFrame(function () { moveIndicator(activeBtn); });
    window.addEventListener("resize", function () {
      var current = document.querySelector(".tab-btn.is-active");
      moveIndicator(current);
    });
  }

  /* ---------------------------------------------------------
     6. SCROLL REVEALS (IntersectionObserver)
  --------------------------------------------------------- */
  function initReveals() {
    var revealEls = document.querySelectorAll(".reveal-up, .reveal-line");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25, rootMargin: "0px 0px -8% 0px" });

    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     7. CUSTOM CURSOR
  --------------------------------------------------------- */
  function initCursor() {
    if (isTouch || reduceMotion) return;
    var dot = document.querySelector(".cursor-dot");
    var ring = document.querySelector(".cursor-ring");
    var mx = 0, my = 0, rx = 0, ry = 0;

    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px) translate(-50%,-50%)";
    });

    function raf() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = "translate(" + rx + "px," + ry + "px) translate(-50%,-50%)";
      requestAnimationFrame(raf);
    }
    raf();

    var hoverables = document.querySelectorAll("a, button, .tab-btn");
    hoverables.forEach(function (el) {
      el.addEventListener("mouseenter", function () { ring.classList.add("is-hover"); });
      el.addEventListener("mouseleave", function () { ring.classList.remove("is-hover"); });
    });
  }

  /* ---------------------------------------------------------
     8. COPY EMAIL
  --------------------------------------------------------- */
  function initCopyEmail() {
    var btn = document.getElementById("copyEmailBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var email = "nitinu399@gmail.com";
      var done = function () {
        var span = btn.querySelector("span");
        var original = span.textContent;
        span.textContent = "Copied";
        btn.classList.add("is-copied");
        setTimeout(function () {
          span.textContent = original;
          btn.classList.remove("is-copied");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  /* ---------------------------------------------------------
     9. BACK TO TOP
  --------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.getElementById("backToTop");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------------------------------------------------
     BOOT
  --------------------------------------------------------- */
  function boot() {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    initHeroScroll();
    initSmoothScroll();
    initNav();
    initTabs();
    initReveals();
    initCursor();
    initCopyEmail();
    initBackToTop();

    // refresh ScrollTrigger after everything is laid out
    if (window.ScrollTrigger) {
      setTimeout(function () { ScrollTrigger.refresh(); }, 300);
    }
  }

  loadFrames(function () {
    drawFrame(0);
    boot();
    setTimeout(function () {
      preloaderEl.classList.add("is-done");
    }, 250);
  });

  // Safety net: if something stalls loading, don't trap the user forever
  setTimeout(function () {
    if (!preloaderEl.classList.contains("is-done")) {
      boot();
      preloaderEl.classList.add("is-done");
    }
  }, 8000);

})();
