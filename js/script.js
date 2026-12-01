/**
 * PREM BARASKAR - CREATIVE PORTFOLIO INTERACTION ENGINE
 * Lightweight ES6+ Vanilla JavaScript — Zero dependencies
 */

const CONFIG = {
  LINKEDIN_URL: "https://www.linkedin.com/in/prem-baraskar-a155b2327/",
  GITHUB_URL: "https://github.com/PremB2907",
  INSTAGRAM_URL: "https://www.instagram.com/bandu_scribbles",
  X_URL: "https://x.com/PremB2907",
  YOUTUBE_URL: "https://www.youtube.com/@Khodkarbandya",
  SUBSTACK_URL: "https://premb2907.substack.com/",
  BLOGSPOT_URL: "https://banduscribblesreviews.blogspot.com/",
  BOOK_INDIA_URL: "https://store.pothi.com/book/prem-sudesh-baraskar-after-all-we%E2%80%99re-here-only-once/",
  BOOK_INTL_URL: "https://www.amazon.sg/After-were-here-Only-Once/dp/B0H6M52M8S",
  EMAIL: "prem.baraskar24@sakec.ac.in",
  PHONE: "+91-8692070513"
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollProgress();
  initPointerEffects();
  initMagneticButtons();
  initMobileNav();
  initScrollReveal();
  initActiveNavSpy();
  initSmoothScroll();
  initMumbaiClock();
  initCountUpStats();
  initFilters();
  initCopyEmail();
});

/**
 * 1. Scroll Progress Bar
 */
function initScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      progressBar.style.width = `${progress}%`;
      ticking = false;
    });
  }, { passive: true });
}

/**
 * 2. Pointer Spotlight (dot-grid + ambient glow + card radial glow)
 */
function initPointerEffects() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const root = document.documentElement;
  const glow = document.querySelector(".cursor-glow");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    mouseX = e.clientX;
    mouseY = e.clientY;
    root.style.setProperty("--mx", `${e.clientX}px`);
    root.style.setProperty("--my", `${e.clientY}px`);
  }, { passive: true });

  if (glow) {
    function renderGlow() {
      currentX += (mouseX - currentX) * 0.14;
      currentY += (mouseY - currentY) * 0.14;
      glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderGlow);
    }
    requestAnimationFrame(renderGlow);
  }

  document.querySelectorAll(".bento-card, .project-card, .presence-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--px", `${e.clientX - rect.left}px`);
      card.style.setProperty("--py", `${e.clientY - rect.top}px`);
    }, { passive: true });
  });
}

/**
 * 3. Magnetic Buttons
 */
function initMagneticButtons() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduce) return;

  document.querySelectorAll("[data-mag]").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.12;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

/**
 * 4. Mobile Navigation Drawer (with Escape key support)
 */
function initMobileNav() {
  const burger = document.querySelector(".nav-burger");
  const overlay = document.querySelector(".mobile-nav-overlay");
  const closeLinks = document.querySelectorAll(".mobile-nav-overlay a");

  if (!burger || !overlay) return;

  const setMenuState = (open) => {
    overlay.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  };

  burger.addEventListener("click", () => {
    setMenuState(!overlay.classList.contains("open"));
  });

  closeLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) {
      setMenuState(false);
      burger.focus();
    }
  });
}

/**
 * 5. IntersectionObserver Scroll Reveal
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-init");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -30px 0px"
  });

  elements.forEach((el) => observer.observe(el));
}

/**
 * 6. Active Navigation Scroll Spy
 */
function initActiveNavSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }, { passive: true });
}

/**
 * 7. Smooth Scroll with Fixed Header Offset
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 92;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });
}

/**
 * 8. Live Mumbai IST Clock
 */
function initMumbaiClock() {
  const clock = document.getElementById("clock");
  if (!clock) return;

  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const tick = () => {
    if (clock.firstChild) {
      clock.firstChild.nodeValue = fmt.format(new Date());
    }
  };
  tick();
  setInterval(tick, 5000);
}

/**
 * 9. Count-Up Hero Stats
 */
function initCountUpStats() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll("[data-count]");
  if (!targets.length || reduce) return;

  const animateCount = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const t0 = performance.now();
    const dur = 1300;

    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      el.textContent = (end * ease).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    targets.forEach(animateCount);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  targets.forEach((el) => io.observe(el));
}

/**
 * 10. Research Paper & Project Filters
 */
function initFilters() {
  // Research paper status filter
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

  // Project category filter
  const projButtons = document.querySelectorAll("[data-pf]");
  const projCards = document.querySelectorAll(".project-card[data-cat]");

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

/**
 * 11. Copy Email with Toast Feedback
 */
function initCopyEmail() {
  const toast = document.getElementById("toast");
  const copyButtons = document.querySelectorAll("[data-copy]");
  if (!toast || !copyButtons.length) return;

  let timer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("on"), 2200);
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email copied to clipboard!");
      } catch {
        showToast(text);
      }
    });
  });
}
