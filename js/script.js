/**
 * PREM BARASKAR — PORTFOLIO INTERACTION ENGINE
 * Vanilla ES6+ JavaScript • Zero external libraries or trackers
 */

const CONFIG = {
  COUNTER_WORKSPACE: "premb2907-portfolio-hub",
  COUNTER_KEY: "bandya"
};

const PROJECTS = {
  memorybridge: {
    badge: "Research paper accepted (2026)",
    title: "MemoryBridge",
    sub: "Emotionally Adaptive AI · 2026",
    img: "assets/images/voice-chat.webp",
    width: 1200,
    height: 654,
    desc: "Research-grade voice interaction system combining LLMs, semantic memory, emotion detection, multilingual TTS and 3D avatar visualization; implements privacy-preserving local inference with Ollama.",
    tags: ["Python", "Ollama", "FAISS", "Sentence Transformers", "Coqui XTTS v2", "DistilRoBERTa", "OpenGL"],
    url: "https://github.com/PremB2907/voice_chat",
    cta: "View repository ↗"
  },
  lawlens: {
    badge: "Neural Nexus Hackathon",
    title: "LawLens-X",
    sub: "Multi-Agent Contract Risk Analysis · 2026",
    img: "assets/images/lawlens-x.webp",
    width: 1200,
    height: 800,
    desc: "Contract analysis system combining deterministic pattern detection with LLM reasoning; generates risk scores, negotiation suggestions and scenario simulations.",
    tags: ["Python", "LLMs", "Multi-Agent AI", "NLP"],
    url: "https://github.com/PremB2907",
    cta: "GitHub profile ↗"
  },
  healthcrypt: {
    badge: "Patent project",
    title: "HealthCrypt Nexus",
    sub: "Unified Hospital & Cryptographic Orchestration · 2026",
    img: "assets/images/port-scan.webp",
    width: 1200,
    height: 654,
    desc: "Unified hospital management, TCP network security scanning and Katapayadi cryptography under a single orchestration platform with RBAC and SHA-256 authentication.",
    tags: ["Python", "Flask", "C", "MySQL", "TypeScript", "React", "Node.js"],
    url: "https://github.com/PremB2907",
    cta: "GitHub profile ↗"
  },
  asl: {
    badge: "Research foundation",
    title: "ASL Recognition System",
    sub: "Real-Time Hand Landmark Vision · 2025–2026",
    img: "assets/images/asl-recognition.webp",
    width: 1200,
    height: 654,
    desc: "Real-time ASL A–Z recognition using CNN classification and MediaPipe hand tracking; experimental foundation for the Sign Language research paper.",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "MediaPipe"],
    url: "https://github.com/PremB2907/ASL-recognition",
    cta: "View repository ↗"
  },
  neonglyph: {
    badge: "Creative systems",
    title: "NeonGlyph",
    sub: "Terminal Visual Synthesizer · 2026",
    img: "assets/images/neon-glyph.webp",
    width: 1200,
    height: 654,
    desc: "Terminal-native ASCII/Braille image and video renderer with glitch, decay and memory shaders; real-time webcam rendering and custom .nglyph session recording.",
    tags: ["Python", "NumPy", "OpenCV", "Typer", "Rich", "Colorama"],
    url: "https://github.com/PremB2907/NeonGlyph",
    cta: "View repository ↗"
  },
  intellicare: {
    badge: "Systems",
    title: "IntelliCare",
    sub: "Smart Hospital Information System · 2025",
    img: "assets/images/intelli-care.webp",
    width: 1200,
    height: 654,
    desc: "Hospital information system using priority queues, BFS and linked lists; scaled to Flask/MySQL with OPD/IPD allocation and operational dashboard.",
    tags: ["C", "Python", "Flask", "MySQL", "HTML/CSS", "Bootstrap"],
    url: "https://github.com/PremB2907",
    cta: "GitHub profile ↗"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initThemeToggle();
  initMobileNav();
  initScrollReveal();
  initActiveNavSpy();
  initHeroVariableName();
  initMumbaiClock();
  initCountUpStats();
  initFilters();
  initCertifications();
  initProjectDialog();
  initCopyEmail();
  initVisitorCounter();
});

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0}%`;
      ticking = false;
    });
  }, { passive: true });
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors in private browsing
    }
  });
}

function initMobileNav() {
  const burger = document.querySelector(".nav-burger");
  const sheet = document.getElementById("mobile-sheet");
  const closeBtn = document.getElementById("mobile-close");
  if (!burger || !sheet) return;

  const setOpen = (open) => {
    sheet.classList.toggle("open", open);
    sheet.setAttribute("aria-hidden", String(!open));
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
  };

  burger.addEventListener("click", () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener("click", () => { setOpen(false); burger.focus(); });

  sheet.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet.classList.contains("open")) {
      setOpen(false);
      burger.focus();
    }
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal-init");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

  items.forEach((el) => io.observe(el));
}

function initActiveNavSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-link");
  if (!sections.length || !links.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach((sec) => io.observe(sec));
}

/**
 * Pointer-reactive Fraunces variable-weight hero name.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
function initHeroVariableName() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.getElementById("hero");
  const letters = document.querySelectorAll(".hero-title .ch");
  if (!fine || reduce || !hero || !letters.length) return;

  const state = [...letters].map(() => 350);
  let targetX = -9999;
  let targetY = -9999;
  let active = false;
  let visible = true;

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(hero);

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    targetX = e.clientX;
    targetY = e.clientY;
    active = true;
  }, { passive: true });

  document.addEventListener("pointerleave", () => { active = false; });

  function tick() {
    if (visible) {
      const reach = Math.max(160, window.innerWidth * 0.12);
      letters.forEach((el, i) => {
        let targetWeight = 350;
        if (active) {
          const r = el.getBoundingClientRect();
          const d = Math.hypot(targetX - (r.left + r.width / 2), (targetY - (r.top + r.height / 2)) * 0.6);
          const k = Math.exp(-((d / reach) ** 2));
          targetWeight = 350 + 420 * k;
        }
        state[i] += (targetWeight - state[i]) * 0.14;
        el.style.fontVariationSettings = `"opsz" 144, "wght" ${state[i].toFixed(0)}, "SOFT" 100, "WONK" 0`;
      });
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initMumbaiClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const update = () => {
    if (clock.firstChild) clock.firstChild.nodeValue = fmt.format(new Date());
  };
  update();
  setInterval(update, 10000);
}

function initCountUpStats() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll("[data-count]");
  if (!targets.length || reduce) return;

  const animate = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const t0 = performance.now();
    const dur = 1100;

    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * ease).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach(animate);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  targets.forEach((el) => io.observe(el));
}

function initFilters() {
  const paperButtons = document.querySelectorAll("[data-f]");
  const paperRows = document.querySelectorAll(".paper-row[data-st]");

  paperButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.f;
      paperButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      paperRows.forEach((row) => {
        row.hidden = filter !== "all" && row.dataset.st !== filter;
      });
    });
  });

  const projButtons = document.querySelectorAll("[data-pf]");
  const projCards = document.querySelectorAll(".pin-card[data-cat]");

  projButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.pf;
      projButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      projCards.forEach((card) => {
        const cats = card.dataset.cat.split(" ");
        card.hidden = filter !== "all" && !cats.includes(filter);
      });
    });
  });
}

function initCertifications() {
  const groupsWrap = document.getElementById("cert-groups");
  const searchInput = document.getElementById("cert-search");
  const toggleBtn = document.getElementById("cert-toggle-btn");
  const emptyState = document.getElementById("cert-no-matches");
  const countNote = document.getElementById("cert-count-note");
  if (!groupsWrap || !searchInput || !toggleBtn) return;

  const cards = [...groupsWrap.querySelectorAll(".cert-group-card")];
  const INITIAL_VISIBLE = 6;
  let expanded = false;

  const render = () => {
    const query = searchInput.value.trim().toLowerCase();
    const isSearching = query.length > 0;
    let visibleGroups = 0;

    cards.forEach((card, idx) => {
      const issuer = (card.dataset.issuer || "").toLowerCase();
      const chips = [...card.querySelectorAll(".cert-chip")];

      if (!isSearching) {
        chips.forEach((chip) => { chip.hidden = false; });
        const show = expanded || idx < INITIAL_VISIBLE;
        card.hidden = !show;
        if (show) visibleGroups += 1;
        return;
      }

      const issuerMatches = issuer.includes(query);
      let chipMatches = 0;
      chips.forEach((chip) => {
        const match = issuerMatches || chip.textContent.toLowerCase().includes(query);
        chip.hidden = !match;
        if (match) chipMatches += 1;
      });

      const show = issuerMatches || chipMatches > 0;
      card.hidden = !show;
      if (show) visibleGroups += 1;
    });

    if (emptyState) {
      emptyState.hidden = visibleGroups > 0;
    }

    toggleBtn.hidden = isSearching || cards.length <= INITIAL_VISIBLE;
    toggleBtn.setAttribute("aria-expanded", String(expanded));
    toggleBtn.textContent = expanded
      ? "Show fewer issuers"
      : `Show all issuers (${cards.length})`;

    if (countNote) {
      countNote.textContent = isSearching
        ? `${visibleGroups} of ${cards.length} issuers`
        : `${cards.length} issuers`;
    }
  };

  toggleBtn.addEventListener("click", () => {
    expanded = !expanded;
    render();
  });

  searchInput.addEventListener("input", render);
  render();
}

function initProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  const closeBtn = document.getElementById("dialog-close");
  if (!dialog || !dialog.showModal) return;

  const badgeEl = document.getElementById("dialog-badge");
  const titleEl = document.getElementById("dialog-title");
  const subEl = document.getElementById("dialog-sub");
  const imgEl = document.getElementById("dialog-img");
  const descEl = document.getElementById("dialog-desc");
  const tagsEl = document.getElementById("dialog-tags");
  const linkEl = document.getElementById("dialog-link");

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECTS[btn.dataset.project];
      if (!data) return;

      badgeEl.textContent = data.badge;
      titleEl.textContent = data.title;
      subEl.textContent = data.sub;
      imgEl.src = data.img;
      imgEl.width = data.width;
      imgEl.height = data.height;
      imgEl.alt = `${data.title} preview`;
      descEl.textContent = data.desc;
      tagsEl.innerHTML = "";
      data.tags.forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag-pill";
        span.textContent = t;
        tagsEl.appendChild(span);
      });
      linkEl.href = data.url;
      linkEl.textContent = data.cta;

      document.body.style.overflow = "hidden";
      dialog.showModal();
    });
  });

  const close = () => {
    dialog.close();
  };

  if (closeBtn) closeBtn.addEventListener("click", close);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) close();
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
}

function initCopyEmail() {
  const toast = document.getElementById("toast");
  const buttons = document.querySelectorAll("[data-copy]");
  if (!toast || !buttons.length) return;

  let timer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("on"), 2200);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email copied");
      } catch {
        showToast(text);
      }
    });
  });
}

/**
 * Visitor counter via counterapi.dev v2 REST API.
 * Increments at most once per browser per day; skips increment on localhost/127.0.0.1.
 * Fails silently and keeps counters hidden on error or 4s timeout.
 */
async function initVisitorCounter() {
  const containers = [
    document.getElementById("visitor-hero"),
    document.getElementById("visitor-footer")
  ].filter(Boolean);
  if (!containers.length) return;

  const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  const today = new Date().toISOString().slice(0, 10);
  let alreadyCountedToday = false;
  try {
    alreadyCountedToday = localStorage.getItem("pb_visit_date") === today;
  } catch {
    alreadyCountedToday = false;
  }

  const shouldIncrement = !isLocal && !alreadyCountedToday;
  const baseUrl = `https://api.counterapi.dev/v2/${CONFIG.COUNTER_WORKSPACE}/${CONFIG.COUNTER_KEY}`;
  const endpoint = shouldIncrement ? `${baseUrl}/up` : baseUrl;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return;

    const json = await res.json();
    const rawCount = json?.data?.up_count ?? json?.data?.count ?? json?.count;
    const count = Number(rawCount);
    if (!Number.isFinite(count) || count < 0) return;

    if (shouldIncrement) {
      try {
        localStorage.setItem("pb_visit_date", today);
      } catch {
        // Ignore storage errors
      }
    }

    const fmt = new Intl.NumberFormat("en-IN");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    containers.forEach((box) => {
      box.hidden = false;
      const numEl = box.querySelector("[data-visitor-count]");
      if (!numEl) return;

      if (reduce) {
        numEl.textContent = fmt.format(count);
        return;
      }

      const t0 = performance.now();
      const dur = 900;
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        numEl.textContent = fmt.format(Math.round(count * ease));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  } catch {
    clearTimeout(timeoutId);
    // Keep counters hidden silently without logging errors
  }
}
