/* ==========================================================================
   Siham Desta - Portfolio scripts
   Sections: CONFIG -> icons -> renderers -> navigation -> theme ->
             particles -> reveal animations -> contact form.
   Everything editable lives in CONFIG and PROJECTS below.
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   CONFIG - edit your personal links here.
   The GitHub and LinkedIn values are placeholders that point to the sites'
   home pages so the buttons still work. Replace them with your real profile
   URLs (for example https://github.com/your-username).
   -------------------------------------------------------------------------- */
const CONFIG = {
  name: "Siham Desta",
  email: "siham1433.2401@gmail.com",
  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/sihutina",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/",
      icon: "linkedin",
    },
  ],
};


const PROJECTS = [
  {
    title: "[Project One - add a real title]",
    description:
      "[Replace this with a short description: what the project does, which technologies you used, and what you learned while building it.]",
    tech: ["[Tech tags]"],
    image: "assets/img/project-1.svg",
    category: "frontend",
    repoUrl: "",
    demoUrl: ""
  },
  {
    title: "[Project Two - add a real title]",
    description:
      "[Replace this with a short description of the project, its main features and your role in building it.]",
    tech: ["[Tech tags]"],
    image: "assets/img/project-2.svg",
    category: "frontend",
    repoUrl: "",
    demoUrl: ""
  },
  {
    title: "[Project Three - add a real title]",
    description:
      "[Replace this with a short description of the project, its main features and your role in building it.]",
    tech: ["[Tech tags]"],
    image: "assets/img/project-3.svg",
    category: "backend",
    repoUrl: "",
    demoUrl: ""
  },
  {
    title: "[Project Four - add a real title]",
    description:
      "[Replace this with a short description of the project, its main features and your role in building it.]",
    tech: ["[Tech tags]"],
    image: "assets/img/project-4.svg",
    category: "frontend",
    repoUrl: "",
    demoUrl: ""
  },
  {
    title: "[Project Five - add a real title]",
    description:
      "[Replace this with a short description of the project, its main features and your role in building it.]",
    tech: ["[Tech tags]"],
    image: "assets/img/project-5.svg",
    category: "backend",
    repoUrl: "",
    demoUrl: ""
  },
  {
    title: "[Project Six - add a real title]",
    description:
      "[Replace this with a short description of the project, its main features and your role in building it.]",
    tech: ["[Tech tags]"],
    image: "assets/img/project-6.svg",
    category: "frontend",
    repoUrl: "",
    demoUrl: ""
  }
];

/* --------------------------------------------------------------------------
   Inline SVG icons (stroke style, no external dependencies)
   -------------------------------------------------------------------------- */
const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.09 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.42.36.79 1.08.79 2.18v3.23c0 .3.2.66.8.55A11.5 11.5 0 0 0 23.5 12A11.5 11.5 0 0 0 12 .5z"/></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
    '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21H9z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  link:
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
};

function iconSvg(id) {
  return ICONS[id] || ICONS.link;
}

/* --------------------------------------------------------------------------
   Small helpers
   -------------------------------------------------------------------------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function setLinkAttrs(anchor, url) {
  anchor.href = url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
}

/* --------------------------------------------------------------------------
   Social links (hero, contact cards, footer, mobile drawer)
   -------------------------------------------------------------------------- */
function renderSocials() {
  const mailSocial = { id: "mail", label: "Email", url: "mailto:" + CONFIG.email, icon: "mail" };
  const links = CONFIG.socials.concat([mailSocial]);

  const iconRow = (container) => {
    if (!container) return;
    links.forEach((s) => {
      const a = document.createElement("a");
      a.className = "social-icon";
      a.setAttribute("aria-label", s.label + " (opens in a new tab)");
      a.title = s.label;
      a.innerHTML = iconSvg(s.icon);
      if (s.url.startsWith("mailto:")) a.href = s.url;
      else setLinkAttrs(a, s.url);
      container.appendChild(a);
    });
  };

  iconRow($("#hero-socials"));
  iconRow($("#footer-socials"));
  iconRow($("#mobile-socials"));

}

/* --------------------------------------------------------------------------
   Projects
   -------------------------------------------------------------------------- */
function projectCardHtml(p) {
  const tags = (p.tech && p.tech.length
    ? p.tech.map((t) => '<span class="tag">' + escapeHtml(t) + "</span>").join("")
    : '<span class="tag">[Tech tags]</span>');

  let links = "";
  if (p.repoUrl) {
    links +=
      '<a class="project-link primary" href="' + escapeAttr(p.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">' + ICONS.github + " GitHub Repo</a>";
  }
  if (p.demoUrl) {
    links +=
      '<a class="project-link" href="' + escapeAttr(p.demoUrl) +
      '" target="_blank" rel="noopener noreferrer">' + ICONS.link + " Live Demo</a>";
  }
  if (!links) {
    links =
      '<p class="project-missing">Add the GitHub repository and live demo links in js/main.js.</p>';
  }

  return (
    '<article class="project-card glass-card reveal" data-category="' + escapeAttr(p.category) + '">' +
      '<div class="project-media">' +
        '<img src="' + escapeAttr(p.image) + '" alt="Cover illustration for ' +
          escapeAttr(p.title) + '" loading="lazy" width="600" height="380" />' +
        '<span class="tag project-category">' + escapeHtml(p.category) + "</span>" +
      "</div>" +
      '<div class="project-body">' +
        '<h3 class="project-title">' + escapeHtml(p.title) + "</h3>" +
        '<p class="project-desc">' + escapeHtml(p.description) + "</p>" +
        '<div class="tag-row">' + tags + "</div>" +
        '<div class="project-links">' + links + "</div>" +
      "</div>" +
    "</article>"
  );
}

function renderProjects() {
  const grid = $("#projects-grid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(projectCardHtml).join("");
}

function initProjectFilters() {
  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      $$(".project-card").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])
  );
}
function escapeAttr(value) {
  return escapeHtml(value);
}

/* --------------------------------------------------------------------------
   Loader, progress bar, sticky nav, active link highlighting
   -------------------------------------------------------------------------- */
function initLoader() {
  const loader = $("#loader");
  if (!loader) return;
  const hide = () => loader.classList.add("hidden");
  if (document.readyState === "complete") {
    window.setTimeout(hide, 700);
  } else {
    window.addEventListener("load", () => window.setTimeout(hide, 700));
    window.setTimeout(hide, 3500); // safety net
  }
}

function initScrollEffects() {
  const bar = $("#progress-bar");
  const nav = $("#navbar");
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (bar) bar.style.width = (ratio * 100).toFixed(2) + "%";
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initActiveNav() {
  const ids = ["hero", "about", "skills", "projects", "experience", "services", "contact"];
  const links = $$(".nav-link");
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const current = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + current);
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   Mobile drawer menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const menu = $("#mobile-menu");
  const burger = $("#hamburger");
  const closeBtn = $("#menu-close");
  const overlay = $("#menu-overlay");
  if (!menu || !burger || !overlay) return;

  const open = () => {
    menu.classList.add("open");
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("visible"));
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  };
  const close = () => {
    menu.classList.remove("open");
    overlay.classList.remove("visible");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    window.setTimeout(() => { overlay.hidden = true; }, 350);
  };

  burger.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);
  $$(".mobile-link", menu).forEach((link) => link.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) close();
  });
}

/* --------------------------------------------------------------------------
   Theme toggle (dark by default, light mode persisted)
   -------------------------------------------------------------------------- */
function initTheme() {
  const html = document.documentElement;
  const stored = localStorage.getItem("siham-theme");
  if (stored === "light") html.classList.add("light-mode");
  else if (stored === "dark") html.classList.remove("light-mode");

  const btn = $("#theme-toggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const light = html.classList.toggle("light-mode");
    localStorage.setItem("siham-theme", light ? "light" : "dark");
  });
}

/* --------------------------------------------------------------------------
   Reveal-on-scroll animations, skill bars, counters
   -------------------------------------------------------------------------- */
function initReveal() {
  const revealables = $$(".reveal");
  const fills = $$(".skill-fill");
  const counters = $$(".counter");

  const animateSkillBars = () => {
    fills.forEach((fill) => {
      const level = parseInt(fill.dataset.level || "0", 10);
      fill.style.setProperty("--w", level + "%");
      fill.style.width = level + "%";
    });
  };

  const animateCounters = () => {
    counters.forEach((counter) => {
      const target = parseInt(counter.dataset.target || "0", 10);
      const duration = 1200;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        counter.textContent = Math.round(target * progress).toString();
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    });
  };

  if (!("IntersectionObserver" in window)) {
    revealables.forEach((el) => el.classList.add("visible"));
    animateSkillBars();
    animateCounters();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);

        if (entry.target.id === "skills" || entry.target.closest("#skills")) {
          animateSkillBars();
          animateCounters();
        }
      });
    },
    { threshold: 0.15 }
  );

  revealables.forEach((el) => observer.observe(el));

  // Stats counters live in the About section; animate once it is visible.
  const about = $("#about");
  if (about) {
    const aboutObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounters();
          obs.disconnect();
        });
      },
      { threshold: 0.2 }
    );
    aboutObs.observe(about);
  }
}

/* --------------------------------------------------------------------------
   Particle background (lightweight replacement for the reference tsParticles)
   -------------------------------------------------------------------------- */
function initParticles() {
  const canvas = $("#tsparticles");
  if (!canvas) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const COLORS = ["108, 99, 255", "0, 212, 255", "168, 85, 247"];
  let particles = [];
  let width = 0;
  let height = 0;
  let raf = null;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = Math.min(Math.round((width * height) / 16000), 90);
    particles = [];
    for (let i = 0; i < target; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + p.color + ", 0.55)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = "rgba(108, 99, 255, " + (0.12 * (1 - dist / 130)).toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    raf = window.requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (raf) window.cancelAnimationFrame(raf);
      raf = null;
    } else if (!raf) {
      raf = window.requestAnimationFrame(draw);
    }
  });

  draw();
}

/* --------------------------------------------------------------------------
   Contact form: validation + mailto delivery (no backend required)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = $("#contact-form");
  const status = $("#form-status");
  if (!form || !status) return;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setError = (inputId, message) => {
    const input = document.getElementById(inputId);
    const error = $('.form-error[data-error-for="' + inputId + '"]');
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message || "";
  };

  const validators = {
    "cf-name": (v) => (v.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
    "cf-email": (v) => (EMAIL_RE.test(v.trim()) ? "" : "Please enter a valid email address."),
    "cf-subject": (v) => (v.trim().length >= 3 ? "" : "Please add a short subject."),
    "cf-message": (v) => (v.trim().length >= 10 ? "" : "Please write a message of at least 10 characters.")
  };

  Object.keys(validators).forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener("input", () => setError(id, validators[id](input.value)));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    Object.keys(validators).forEach((id) => {
      const input = document.getElementById(id);
      if (!input) return;
      const message = validators[id](input.value);
      setError(id, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      status.className = "form-status error";
      status.textContent = "Please fix the highlighted fields and try again.";
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const subject = "Portfolio contact: " + data.get("subject").trim();
    const body =
      "Name: " + data.get("name").trim() +
      "\nEmail: " + data.get("email").trim() +
      "\n\n" + data.get("message").trim();

    status.className = "form-status";
    status.textContent = "Sending...";

    const mailto =
      "mailto:" + encodeURIComponent(CONFIG.email) +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.setTimeout(() => {
      window.location.href = mailto;
      status.className = "form-status success";
      status.textContent = "Message Sent! Your email app should open with the message ready.";
      form.reset();
    }, 600);
  });
}

/* --------------------------------------------------------------------------
   Footer year
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const el = $("#footer-year");
  if (el) el.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   Hero title – TypeAnimation-style typewriter (type → pause → erase → next)
   Titles: Software Engineer · Full Stack Developer · Frontend Developer · UI/UX Designer
   -------------------------------------------------------------------------- */
function initTitleCycler() {
  const el = document.getElementById("hero-typewriter");
  if (!el) return;

  const titles = [
    "Software Engineer",
    "Full Stack Developer",
    "Frontend Developer",
    "UI/UX Designer"
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    el.textContent = titles[0];
    return;
  }

  const TYPE_SPEED  = 60;   // ms per character typed
  const ERASE_SPEED = 35;   // ms per character erased
  const PAUSE_AFTER = 2000; // ms pause when fully typed
  const PAUSE_BEFORE = 400; // ms pause before typing next

  let titleIdx = 0;
  let charIdx  = 0;
  let erasing  = false;

  function tick() {
    const current = titles[titleIdx];

    if (!erasing) {
      // typing forward
      charIdx++;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === current.length) {
        // fully typed — pause then start erasing
        erasing = true;
        window.setTimeout(tick, PAUSE_AFTER);
        return;
      }
      window.setTimeout(tick, TYPE_SPEED);
    } else {
      // erasing backward
      charIdx--;
      el.textContent = current.substring(0, charIdx);
      if (charIdx === 0) {
        // fully erased — move to next title
        erasing  = false;
        titleIdx = (titleIdx + 1) % titles.length;
        window.setTimeout(tick, PAUSE_BEFORE);
        return;
      }
      window.setTimeout(tick, ERASE_SPEED);
    }
  }

  // Start after a short initial delay
  window.setTimeout(tick, 800);
}

/* --------------------------------------------------------------------------
   About – Learn More / Show Less smooth toggle
   -------------------------------------------------------------------------- */
function initLearnMore() {
  const btn   = document.getElementById("about-toggle");
  const extra = document.getElementById("about-extra");
  if (!btn || !extra) return;

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    if (expanded) {
      extra.classList.remove("expanded");
      btn.setAttribute("aria-expanded", "false");
      btn.querySelector("span").textContent = "Learn More";
    } else {
      extra.classList.add("expanded");
      btn.setAttribute("aria-expanded", "true");
      btn.querySelector("span").textContent = "Show Less";
    }
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderSocials();
  renderProjects();
  initProjectFilters();
  initLoader();
  initScrollEffects();
  initActiveNav();
  initMobileMenu();
  initTheme();
  initReveal();
  initParticles();
  initContactForm();
  initFooterYear();
  initTitleCycler();
  initLearnMore();
});
