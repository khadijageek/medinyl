/* ═══════════════════════════════════════════
   MEDINYL — main.js
   GSAP + ScrollTrigger animations
═══════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger, CustomEase);

CustomEase.create("power", "0.16, 1, 0.3, 1");

/* ─── Loader ─── */
function initLoader() {
  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.6,
      delay: 2,
      ease: "power2.inOut",
      onComplete: () => {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
        initHeroEntrance();
      },
    });
  });

  // Fallback if load event already fired
  if (document.readyState === "complete") {
    setTimeout(() => {
      gsap.to(loader, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete: () => {
          loader.classList.add("hidden");
          document.body.classList.remove("loading");
          initHeroEntrance();
        },
      });
    }, 2000);
  }
}

/* ─── Hero entrance ─── */
function initHeroEntrance() {
  const tl = gsap.timeline({ defaults: { ease: "power" } });
  const revealEls = document.querySelectorAll(".hero .reveal-up");

  tl.fromTo(
    revealEls,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
    }
  );
}

/* ─── Custom cursor ─── */
function initCursor() {
  if (window.matchMedia("(hover: none)").matches) return;

  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursor-follower");

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    gsap.to(cursor, {
      x: mouseX,
      y: mouseY,
      duration: 0.1,
      ease: "none",
    });
  });

  // Smooth follower
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    gsap.set(follower, { x: followerX, y: followerY });
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover states
  const hoverEls = document.querySelectorAll(
    "a, button, .service-card, .testimonial-card, .why-card, .result-card"
  );
  hoverEls.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("cursor-hover");
      follower.classList.add("cursor-hover");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("cursor-hover");
      follower.classList.remove("cursor-hover");
    });
  });
}

/* ─── Navbar ─── */
function initNavbar() {
  const navbar = document.getElementById("navbar");

  ScrollTrigger.create({
    start: "top -80",
    onEnter: () => navbar.classList.add("scrolled"),
    onLeaveBack: () => navbar.classList.remove("scrolled"),
  });
}

/* ─── Mobile menu ─── */
function initMenu() {
  const toggle = document.getElementById("menuToggle");
  const overlay = document.getElementById("menuOverlay");
  const overlayLinks = document.querySelectorAll(".overlay-link");

  toggle.addEventListener("click", () => {
    const isOpen = overlay.classList.contains("open");
    overlay.classList.toggle("open");
    toggle.classList.toggle("open");
    document.body.classList.toggle("menu-open");
  });

  overlayLinks.forEach((link) => {
    link.addEventListener("click", () => {
      overlay.classList.remove("open");
      toggle.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });
}

/* ─── Scroll reveal ─── */
function initScrollReveal() {
  // reveal-up
  document.querySelectorAll(".reveal-up").forEach((el) => {
    const delay = parseFloat(el.dataset.delay || 0) * 0.12;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: "power",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      }
    );
  });

  // reveal-left
  document.querySelectorAll(".reveal-left").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      }
    );
  });

  // reveal-right
  document.querySelectorAll(".reveal-right").forEach((el) => {
    const delay = parseFloat(el.dataset.delay || 0) * 0.15;
    gsap.fromTo(
      el,
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        delay,
        ease: "power",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      }
    );
  });
}

/* ─── Hero parallax ─── */
function initHeroParallax() {
  const orb1 = document.querySelector(".hero-orb-1");
  const orb2 = document.querySelector(".hero-orb-2");
  const heroGrid = document.querySelector(".hero-grid");

  gsap.to(orb1, {
    y: -120,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.5,
    },
  });

  gsap.to(orb2, {
    y: -80,
    x: 30,
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: 2,
    },
  });

  if (heroGrid) {
    gsap.to(heroGrid, {
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }
}

/* ─── Hero headline stagger (word split) ─── */
function initHeadlineAnimation() {
  const lines = document.querySelectorAll(".hero-headline .line");
  lines.forEach((line, i) => {
    gsap.fromTo(
      line,
      { opacity: 0, y: 30, rotateX: -15 },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1,
        delay: i * 0.1,
        ease: "power",
        scrollTrigger: {
          trigger: ".hero-headline",
          start: "top 90%",
          once: true,
        },
      }
    );
  });
}

/* ─── Process step reveal ─── */
function initProcessAnimation() {
  const steps = document.querySelectorAll(".process-step");
  steps.forEach((step, i) => {
    gsap.fromTo(
      step,
      { opacity: 0, x: i % 2 === 0 ? -30 : 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: "power",
        scrollTrigger: {
          trigger: step,
          start: "top 88%",
          once: true,
        },
      }
    );
  });
}

/* ─── Founder section parallax ─── */
function initFounderParallax() {
  const img = document.querySelector(".founder-img");
  if (!img) return;

  gsap.to(img, {
    y: -30,
    ease: "none",
    scrollTrigger: {
      trigger: "#founder",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
    },
  });
}

/* ─── Counter animation ─── */
function initCounters() {
  const counters = document.querySelectorAll(".proof-num, .f-stat-num");

  counters.forEach((counter) => {
    const text = counter.textContent.trim();
    const numMatch = text.match(/[\d.]+/);
    if (!numMatch) return;

    const target = parseFloat(numMatch[0]);
    const prefix = text.replace(/[\d.]+.*/, "");
    const suffix = text.replace(/^[^0-9]*[\d.]+/, "");
    const isDecimal = text.includes(".");

    ScrollTrigger.create({
      trigger: counter,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.fromTo(
          { val: 0 },
          { val: target },
          {
            duration: 1.8,
            ease: "power2.out",
            onUpdate: function () {
              const v = this.targets()[0].val;
              counter.textContent =
                prefix +
                (isDecimal ? v.toFixed(1) : Math.round(v)) +
                suffix;
            },
          }
        );
      },
    });
  });
}

/* ─── Service card hover tilt ─── */
function initCardTilt() {
  if (window.matchMedia("(hover: none)").matches) return;

  const cards = document.querySelectorAll(".service-card, .why-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(card, {
        rotateY: x * 8,
        rotateX: -y * 8,
        transformPerspective: 600,
        duration: 0.4,
        ease: "power",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: "power",
      });
    });
  });
}

/* ─── Smooth scroll for nav links ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      gsap.to(window, {
        scrollTo: { y: target, offsetY: 80 },
        duration: 1,
        ease: "power",
      });
    });
  });
}

/* ─── Contact form ─── */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.classList.add("submitting");

    // Simulate submission — replace with real endpoint
    setTimeout(() => {
      form.classList.remove("submitting");
      form.innerHTML = `
        <div style="text-align:center; padding: 60px 20px;">
          <div style="font-size:2.5rem; margin-bottom:20px;">✓</div>
          <h3 style="font-family:var(--font-head); font-size:1.6rem; color:var(--white); margin-bottom:12px;">Message Received</h3>
          <p style="color:var(--muted); font-size:0.95rem; line-height:1.7;">Abdul will review your inquiry personally and get back to you within 24 hours.</p>
        </div>
      `;
    }, 1500);
  });
}

/* ─── Floating badge animation ─── */
function initFloatingBadge() {
  const badge = document.querySelector(".founder-badge-float");
  if (!badge) return;

  gsap.to(badge, {
    y: -8,
    duration: 2.5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
}

/* ─── Nav link hover underline ─── */
function initNavHover() {
  const links = document.querySelectorAll(".nav-link");
  links.forEach((link) => {
    const underline = link.querySelector("::after");
    link.addEventListener("mouseenter", () => {
      gsap.to(link, { color: "#fff", duration: 0.3 });
    });
    link.addEventListener("mouseleave", () => {
      gsap.to(link, { color: "#6b6b85", duration: 0.3 });
    });
  });
}

/* ─── Scroll-triggered background color shift ─── */
function initSectionColors() {
  const sections = [
    { el: "#services", bg: "#080810" },
    { el: "#process", bg: "#0d0d1a" },
    { el: "#why", bg: "#080810" },
    { el: "#founder", bg: "#0d0d1a" },
    { el: "#results", bg: "#080810" },
    { el: "#testimonials", bg: "#0d0d1a" },
  ];

  sections.forEach(({ el, bg }) => {
    const section = document.querySelector(el);
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "bottom 40%",
      onEnter: () => gsap.to("body", { backgroundColor: bg, duration: 0.8, ease: "power2.out" }),
      onEnterBack: () => gsap.to("body", { backgroundColor: bg, duration: 0.8, ease: "power2.out" }),
    });
  });
}

/* ─── Testimonial cards stagger ─── */
function initTestimonialReveal() {
  const cards = document.querySelectorAll(".testimonial-card");
  gsap.fromTo(
    cards,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power",
      scrollTrigger: {
        trigger: ".testimonials-track",
        start: "top 85%",
        once: true,
      },
    }
  );
}

/* ─── Results cards stagger ─── */
function initResultsReveal() {
  const cards = document.querySelectorAll(".result-card");
  gsap.fromTo(
    cards,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power",
      scrollTrigger: {
        trigger: ".results-grid",
        start: "top 85%",
        once: true,
      },
    }
  );
}

/* ─── Founder bg text parallax ─── */
function initFounderBgText() {
  const text = document.querySelector(".founder-bg-text");
  if (!text) return;

  gsap.to(text, {
    x: -80,
    ease: "none",
    scrollTrigger: {
      trigger: "#founder",
      start: "top bottom",
      end: "bottom top",
      scrub: 2,
    },
  });
}

/* ─── GSAP ScrollTo plugin fallback ─── */
if (!gsap.plugins || !gsap.plugins.scrollTo) {
  // Manual smooth scroll fallback
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ─── Init all ─── */
function init() {
  initLoader();
  initCursor();
  initNavbar();
  initMenu();
  initHeroParallax();
  initScrollReveal();
  initHeadlineAnimation();
  initProcessAnimation();
  initFounderParallax();
  initFounderBgText();
  initCounters();
  initCardTilt();
  initFloatingBadge();
  initTestimonialReveal();
  initResultsReveal();
  initContactForm();

  ScrollTrigger.refresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
