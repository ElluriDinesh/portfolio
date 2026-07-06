/* ==========================================================================
   Elluri Dinesh — Portfolio
   Vanilla JS: preloader, cursor, theme, nav, reveal, typing, copy-email
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initTheme();
    initCustomCursor();
    initNavbarScroll();
    initMobileMenu();
    initActiveNavHighlight();
    initScrollReveal();
    initTypingEffect();
    initCopyEmail();
    initFooterYear();
    initJourneyTimeline();
    initCounters();
    initHeroBackground();
    initAboutMonogram();
  });

  /* ---- Preloader ---- */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;
    const minDelay = 500;
    const start = Date.now();

    window.addEventListener("load", () => {
      const elapsed = Date.now() - start;
      const wait = Math.max(0, minDelay - elapsed);
      setTimeout(() => {
        preloader.classList.add("done");
        setTimeout(() => preloader.remove(), 700);
      }, wait);
    });
  }

  /* ---- Theme toggle (persisted) ---- */
  function initTheme() {
    const body = document.body;
    const toggle = document.getElementById("themeToggle");
    const stored = localStorage.getItem("ed-theme");

    if (stored === "light" || stored === "dark") {
      body.setAttribute("data-theme", stored);
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      body.setAttribute("data-theme", prefersLight ? "light" : "dark");
    }

    toggle?.addEventListener("click", () => {
      const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
      body.setAttribute("data-theme", next);
      localStorage.setItem("ed-theme", next);
    });
  }

  /* ---- Custom cursor (desktop only) ---- */
  function initCustomCursor() {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const ring = document.getElementById("cursorRing");
    const dot = document.getElementById("cursorDot");
    if (!ring || !dot) return;

    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    let started = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
      if (!started) {
        started = true;
        document.body.classList.add("cursor-ready");
      }
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = document.querySelectorAll("a, button, .skill-card, .project-card");
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });
  }

  /* ---- Navbar blur on scroll ---- */
  function initNavbarScroll() {
    const navbar = document.getElementById("navbar");
    if (!navbar) return;
    const onScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Mobile menu ---- */
  function initMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (!menuToggle || !mobileMenu) return;

    function closeMenu() {
      menuToggle.classList.remove("open");
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ---- Active nav link highlight on scroll ---- */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("[data-nav]");
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ---- Scroll reveal (fade + slide up) ---- */
  function initScrollReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ---- Hero typing effect ---- */
  function initTypingEffect() {
    const el = document.getElementById("typeLine");
    if (!el) return;

    const lines = [
      "training_model(goal='AI Engineer')",
      "status: learning Machine Learning",
      "building: AI Second Brain",
      "stack: Python \u00b7 Prompt Engineering",
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let phase = "typing"; // typing | pausing | deleting

    function tick() {
      const current = lines[lineIndex];
      let delay = 38;

      if (phase === "typing") {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          phase = "pausing";
          delay = 1400;
        }
      } else if (phase === "pausing") {
        phase = "deleting";
        delay = 200;
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        delay = 18;
        if (charIndex <= 0) {
          phase = "typing";
          lineIndex = (lineIndex + 1) % lines.length;
        }
      }

      setTimeout(tick, delay);
    }

    tick();
  }

  /* ---- Copy email ---- */
  function initCopyEmail() {
    const btn = document.getElementById("copyEmailBtn");
    const label = document.getElementById("copyBtnText");
    const email = document.getElementById("contactEmail")?.textContent.trim();
    if (!btn || !label || !email) return;

    btn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = email;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand("copy");
          document.body.removeChild(textarea);
        }
        label.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          label.textContent = "Copy Email";
          btn.classList.remove("copied");
        }, 2000);
      } catch (err) {
        label.textContent = "Press Ctrl+C";
      }
    });
  }

  /* ---- Footer year ---- */
  function initFooterYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     Journey Timeline — Apple-style interactive storytelling
     ========================================================================== */
  function initJourneyTimeline() {
    const track = document.getElementById("timelineTrack");
    const fill = document.getElementById("timelineFill");
    const dot = document.getElementById("timelineDot");
    const section = document.querySelector(".journey-section");
    if (!track || !fill || !dot || !section) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* -- Scroll-driven progress line + traveling dot -- */
    let scrollTicking = false;

    function updateProgress() {
      const rect = track.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const scrolled = window.innerHeight - rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / total));

      fill.style.transform = `scaleY(${progress})`;
      dot.style.top = progress * 100 + "%";
      dot.style.opacity = progress > 0.01 ? "1" : "0";

      scrollTicking = false;
    }

    function onScroll() {
      if (!scrollTicking) {
        requestAnimationFrame(updateProgress);
        scrollTicking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateProgress();

    /* -- Node glow relies on the shared .in-view class already applied
       by the generic scroll-reveal observer (every .tl-card carries
       [data-reveal]), so no separate observer is needed here. -- */

    /* -- Click / keyboard toggle for extra detail -- */
    const cards = document.querySelectorAll(".tl-card");
    cards.forEach((card) => {
      function toggle() {
        const isOpen = card.classList.toggle("expanded");
        card.setAttribute("aria-expanded", String(isOpen));
      }
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    /* -- Vision-Pro-style tilt on hover (desktop only) -- */
    if (isFinePointer && !reduceMotion) {
      document.querySelectorAll(".tl-card-inner").forEach((inner) => {
        inner.addEventListener("mousemove", (e) => {
          const r = inner.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          inner.style.transform =
            `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) ` +
            `rotateY(${(px * 8).toFixed(2)}deg) scale(1.015)`;
        });
        inner.addEventListener("mouseleave", () => {
          inner.style.transform = "";
        });
      });
    }

    /* -- Floating gradient orbs: scroll + mouse parallax -- */
    const orbWraps = document.querySelectorAll(".journey-orb-wrap");
    if (orbWraps.length && !reduceMotion) {
      function onOrbScroll() {
        const rect = section.getBoundingClientRect();
        orbWraps.forEach((wrap) => {
          const depth = parseFloat(wrap.dataset.depth || "0.08");
          wrap.style.setProperty("--py", (rect.top * depth).toFixed(1) + "px");
        });
      }
      window.addEventListener("scroll", onOrbScroll, { passive: true });
      onOrbScroll();

      if (isFinePointer) {
        section.addEventListener("mousemove", (e) => {
          const r = section.getBoundingClientRect();
          const mx = (e.clientX - r.left) / r.width - 0.5;
          const my = (e.clientY - r.top) / r.height - 0.5;
          orbWraps.forEach((wrap) => {
            const depth = parseFloat(wrap.dataset.mouseDepth || "16");
            wrap.style.setProperty("--mx", (mx * depth).toFixed(1) + "px");
            wrap.style.setProperty("--my", (my * depth).toFixed(1) + "px");
          });
        });
      }
    }
  }

  /* ---- Animated stat counters ---- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function animateCounter(el) {
      const target = parseFloat(el.dataset.target || "0");
      const suffix = el.dataset.suffix || "";

      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      function frame(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* ==========================================================================
     Hero background — mouse + scroll parallax on gradient blobs
     ========================================================================== */
  function initHeroBackground() {
    const hero = document.getElementById("hero");
    const blobWraps = document.querySelectorAll(".hero-blob-wrap");
    if (!hero || !blobWraps.length) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    /* Scroll parallax — blobs drift as the hero scrolls out of view */
    let scrollTicking = false;
    function updateScrollParallax() {
      const rect = hero.getBoundingClientRect();
      blobWraps.forEach((wrap) => {
        const depth = parseFloat(wrap.dataset.depth || "0.05");
        wrap.style.setProperty("--py", (rect.top * depth).toFixed(1) + "px");
      });
      scrollTicking = false;
    }
    function onScroll() {
      if (!scrollTicking) {
        requestAnimationFrame(updateScrollParallax);
        scrollTicking = true;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateScrollParallax();

    /* Mouse parallax — blobs subtly follow cursor (desktop only) */
    if (isFinePointer) {
      hero.addEventListener("mousemove", (e) => {
        const r = hero.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        blobWraps.forEach((wrap) => {
          const depth = parseFloat(wrap.dataset.mouseDepth || "14");
          wrap.style.setProperty("--mx", (mx * depth).toFixed(1) + "px");
          wrap.style.setProperty("--my", (my * depth).toFixed(1) + "px");
        });
      });
      hero.addEventListener("mouseleave", () => {
        blobWraps.forEach((wrap) => {
          wrap.style.setProperty("--mx", "0px");
          wrap.style.setProperty("--my", "0px");
        });
      });
    }
  }

  /* ==========================================================================
     About monogram — gentle 3D tilt toward the cursor (desktop only)
     ========================================================================== */
  function initAboutMonogram() {
    const card = document.getElementById("monogramCard");
    const shape = card?.querySelector(".monogram-shape");
    if (!card || !shape) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduceMotion) return;

    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      shape.style.transform =
        `perspective(700px) rotateX(${(-py * 10).toFixed(2)}deg) ` +
        `rotateY(${(px * 12).toFixed(2)}deg) scale(1.03)`;
    });
    card.addEventListener("mouseleave", () => {
      shape.style.transform = "";
    });
  }
})();
