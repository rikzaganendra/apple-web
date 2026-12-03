// ============================================================================
// JS/INTERACTIONS.JS — Page-scoped interactivity. Called by the SPA router
// after every render. Every setup function is defensive: it exits early if
// the relevant DOM is absent. Window/document listeners registered here are
// tracked and removed on the next render.
// ============================================================================

import { PAGES } from "./data.js";

const cleanups = [];
const addCleanup = (fn) => cleanups.push(fn);
const runCleanup = () => {
  while (cleanups.length) {
    const fn = cleanups.pop();
    try {
      fn();
    } catch (_e) {
      /* noop */
    }
  }
};

let revealObserver = null;

const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (m) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[m],
  );

// ----------------------------------------------------------------------------
// SCROLL REVEAL + STAGGER
// ----------------------------------------------------------------------------
function setupReveal() {
  const sections = document.querySelectorAll(
    ".page-section, .vision-curtain__content, .store-hero, .store-shelf",
  );
  sections.forEach((section) => {
    const reveals = section.querySelectorAll(".reveal");
    reveals.forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${i * 80}ms`);
    });
  });

  if (!("IntersectionObserver" in window)) {
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
  }

  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
    revealObserver.observe(el);
  });
}

// ----------------------------------------------------------------------------
// CAROUSELS
// ----------------------------------------------------------------------------
function setupCarousels() {
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const viewport = carousel.querySelector(".carousel__viewport");
    const prev = carousel.querySelector(".carousel__arrow--prev");
    const next = carousel.querySelector(".carousel__arrow--next");
    if (!viewport) return;

    const update = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      if (prev) prev.disabled = viewport.scrollLeft <= 1;
      if (next) next.disabled = viewport.scrollLeft >= max - 1;
    };

    const scrollBy = (dir) => {
      viewport.scrollBy({
        left: dir * viewport.clientWidth * 0.8,
        behavior: "smooth",
      });
    };

    if (prev) {
      const handler = () => scrollBy(-1);
      prev.addEventListener("click", handler);
      addCleanup(() => prev.removeEventListener("click", handler));
    }
    if (next) {
      const handler = () => scrollBy(1);
      next.addEventListener("click", handler);
      addCleanup(() => next.removeEventListener("click", handler));
    }

    viewport.addEventListener("scroll", update, { passive: true });
    addCleanup(() => viewport.removeEventListener("scroll", update));
    update();
  });
}

// ----------------------------------------------------------------------------
// QnA / FAQ ACCORDION
// ----------------------------------------------------------------------------
function setupAccordions() {
  document.querySelectorAll(".accordion").forEach((accordion) => {
    const items = accordion.querySelectorAll(".accordion__item");
    items.forEach((item) => {
      const trigger = item.querySelector(".accordion__trigger");
      const panel = item.querySelector(".accordion__panel");
      if (!trigger || !panel) return;

      const onClick = () => {
        const willOpen = !item.classList.contains("is-open");

        items.forEach((other) => {
          if (other === item) return;
          other.classList.remove("is-open");
          const ot = other.querySelector(".accordion__trigger");
          const op = other.querySelector(".accordion__panel");
          if (ot) ot.setAttribute("aria-expanded", "false");
          if (op) op.style.maxHeight = "0px";
        });

        item.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
        panel.style.maxHeight = willOpen ? panel.scrollHeight + "px" : "0px";
      };

      trigger.addEventListener("click", onClick);
      addCleanup(() => trigger.removeEventListener("click", onClick));
    });
  });
}

// ----------------------------------------------------------------------------
// LINEUP MATRIX TABS
// ----------------------------------------------------------------------------
function setupLineupTabs() {
  document.querySelectorAll(".product-lineup").forEach((lineup) => {
    const tabs = lineup.querySelectorAll(".product-lineup__tab");
    const cards = lineup.querySelectorAll(".lineup-card");
    if (!tabs.length) return;

    const apply = (tabId) => {
      tabs.forEach((tab) => {
        tab.classList.toggle("is-active", tab.dataset.tab === tabId);
        tab.setAttribute("aria-selected", String(tab.dataset.tab === tabId));
      });
      cards.forEach((card) => {
        const group = card.dataset.tabGroup;
        const visible = !group || group === tabId;
        card.classList.toggle("is-hidden", !visible);
      });
    };

    tabs.forEach((tab) => {
      const onClick = () => apply(tab.dataset.tab);
      tab.addEventListener("click", onClick);
      addCleanup(() => tab.removeEventListener("click", onClick));
    });

    apply(tabs[0].dataset.tab);
  });
}

// ----------------------------------------------------------------------------
// COLOR SWATCH PICKER
// ----------------------------------------------------------------------------
function setupColorSwatches() {
  document.querySelectorAll(".color-swatches").forEach((group) => {
    const swatches = group.querySelectorAll(".color-swatch");
    swatches.forEach((swatch) => {
      const onClick = () => {
        swatches.forEach((s) => s.classList.remove("is-active"));
        swatch.classList.add("is-active");
      };
      swatch.addEventListener("click", onClick);
      addCleanup(() => swatch.removeEventListener("click", onClick));
    });
  });
}

// ----------------------------------------------------------------------------
// HERO PLAY / PAUSE
// ----------------------------------------------------------------------------
function setupHeroControls() {
  document.querySelectorAll("[data-play-toggle]").forEach((btn) => {
    const onClick = () => {
      const playing = btn.classList.toggle("is-playing");
      btn.setAttribute("aria-pressed", String(playing));
      const targetId = btn.dataset.playToggle;
      const target = document.getElementById(targetId);
      if (!target) return;
      const label = playing
        ? "Playing ambient preview"
        : "Paused ambient preview";
      target.textContent = label;
    };
    btn.addEventListener("click", onClick);
    addCleanup(() => btn.removeEventListener("click", onClick));
  });
}

// ----------------------------------------------------------------------------
// CAMERA FOCAL LENGTH SIMULATOR (iPhone)
// ----------------------------------------------------------------------------
function setupCameraSim() {
  const sim = document.querySelector(".camera-sim");
  if (!sim) return;

  const options = sim.querySelectorAll(".camera-sim__opt");
  const zoom = sim.querySelector(".camera-sim__zoom");
  const camera = PAGES.iphone.camera;

  const apply = (optionId) => {
    const option = camera.options.find((o) => o.id === optionId);
    if (!option || !zoom) return;

    options.forEach((o) => {
      const active = o.dataset.optionId === optionId;
      o.classList.toggle("is-active", active);
      o.setAttribute("aria-pressed", String(active));
    });

    zoom.style.transform = `scale(${option.zoom})`;
    zoom.textContent = option.stageLabel;
  };

  options.forEach((opt) => {
    const onClick = () => apply(opt.dataset.optionId);
    opt.addEventListener("click", onClick);
    addCleanup(() => opt.removeEventListener("click", onClick));
  });

  apply(camera.options[0].id);
}

// ----------------------------------------------------------------------------
// WATCH STUDIO MIX & MATCH
// ----------------------------------------------------------------------------
function setupWatchStudio() {
  const studio = document.querySelector(".watch-studio");
  if (!studio) return;

  const stage = studio.querySelector(".watch-studio__stage");
  const caseGroup = studio.querySelector('[data-studio-group="case"]');
  const bandGroup = studio.querySelector('[data-studio-group="band"]');
  const data = PAGES.watch.studio;

  const state = {
    caseIdx: 0,
    bandIdx: 0,
  };

  const render = () => {
    if (!stage) return;
    const caseColor = data.cases[state.caseIdx];
    const bandColor = data.bands[state.bandIdx];
    stage.style.background = `linear-gradient(135deg, ${caseColor.hex} 0%, ${bandColor.hex} 100%)`;
    stage.style.color =
      state.caseIdx === 1 ? "rgba(245,245,247,0.85)" : "rgba(29,29,31,0.72)";
    stage.textContent = `${caseColor.name} · ${bandColor.name}`;

    if (caseGroup) {
      caseGroup.querySelectorAll(".watch-studio__swatch").forEach((sw, i) => {
        sw.classList.toggle("is-active", i === state.caseIdx);
      });
    }
    if (bandGroup) {
      bandGroup.querySelectorAll(".watch-studio__swatch").forEach((sw, i) => {
        sw.classList.toggle("is-active", i === state.bandIdx);
      });
    }
  };

  if (caseGroup) {
    caseGroup.querySelectorAll(".watch-studio__swatch").forEach((sw, i) => {
      const onClick = () => {
        state.caseIdx = i;
        render();
      };
      sw.addEventListener("click", onClick);
      addCleanup(() => sw.removeEventListener("click", onClick));
    });
  }
  if (bandGroup) {
    bandGroup.querySelectorAll(".watch-studio__swatch").forEach((sw, i) => {
      const onClick = () => {
        state.bandIdx = i;
        render();
      };
      sw.addEventListener("click", onClick);
      addCleanup(() => sw.removeEventListener("click", onClick));
    });
  }

  render();
}

// ----------------------------------------------------------------------------
// VISION — SCROLLYTELLING + PILL DRAWERS
// ----------------------------------------------------------------------------
function setupVision() {
  const scrolly = document.querySelector(".vision-scrolly");
  if (scrolly) {
    const chapters = scrolly.querySelectorAll(".vision-scrolly__chapter");
    const stage = scrolly.querySelector(".vision-scrolly__stage");
    const data = PAGES.vision.scrolly.chapters;

    const update = () => {
      const rect = scrolly.getBoundingClientRect();
      const total = scrolly.offsetHeight - window.innerHeight;
      if (total <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = scrolled / total;
      const idx = Math.min(
        Math.floor(progress * chapters.length),
        chapters.length - 1,
      );

      chapters.forEach((ch, i) => {
        ch.classList.toggle("is-active", i === idx);
      });

      if (stage) {
        stage.textContent = data[idx].stageLabel;
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    addCleanup(() => window.removeEventListener("scroll", update));
    addCleanup(() => window.removeEventListener("resize", update));
    update();
  }

  // Expandable + pill drawers
  document.querySelectorAll(".vision-pill").forEach((pill) => {
    const trigger = pill.querySelector(".vision-pill__trigger");
    const panel = pill.querySelector(".vision-pill__panel");
    if (!trigger || !panel) return;

    const onClick = () => {
      const willOpen = !pill.classList.contains("is-open");
      pill.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      panel.style.maxHeight = willOpen ? panel.scrollHeight + "px" : "0px";
    };
    trigger.addEventListener("click", onClick);
    addCleanup(() => trigger.removeEventListener("click", onClick));
  });
}

// ----------------------------------------------------------------------------
// AIRPODS — AUDIO CARDS + NOISE CONTROL
// ----------------------------------------------------------------------------
function setupAirPodsAudio() {
  document.querySelectorAll(".airpods-audio-card__play").forEach((btn) => {
    const onClick = () => {
      const playing = btn.classList.toggle("is-playing");
      btn.setAttribute("aria-pressed", String(playing));
      const card = btn.closest(".airpods-audio-card");
      if (!card) return;
      const media = card.querySelector(".airpods-audio-card__media");
      if (!media) return;
      const base = media.dataset.baseLabel || media.textContent;
      media.dataset.baseLabel = base;
      media.textContent = playing ? "Playing audio preview…" : base;
    };
    btn.addEventListener("click", onClick);
    addCleanup(() => btn.removeEventListener("click", onClick));
  });
}

function setupAirPodsNoise() {
  const root = document.querySelector(".noise-control");
  if (!root) return;

  const options = root.querySelectorAll(".noise-control__opt");
  const stage = root.querySelector(".noise-control__stage");
  const text = root.querySelector(".noise-control__text");
  const data = PAGES.airpods.noise.options;

  const apply = (optId) => {
    const option = data.find((o) => o.id === optId);
    if (!option) return;

    options.forEach((o) => {
      const active = o.dataset.noiseId === optId;
      o.classList.toggle("is-active", active);
      o.setAttribute("aria-pressed", String(active));
    });

    if (stage) stage.textContent = option.stageLabel;
    if (text) text.textContent = option.detail;
  };

  options.forEach((opt) => {
    const onClick = () => apply(opt.dataset.noiseId);
    opt.addEventListener("click", onClick);
    addCleanup(() => opt.removeEventListener("click", onClick));
  });

  apply(data[0].id);
}

// ----------------------------------------------------------------------------
// ACCESSORIES — FILTER + TAB SWITCHER
// ----------------------------------------------------------------------------
function setupAccessories() {
  const root = document.querySelector(".accessories-page");
  if (!root) return;

  const input = document.getElementById("accessories-search-input");
  const empty = document.getElementById("accessories-empty");
  const tabs = root.querySelectorAll(".accessories-tabs__btn");
  const items = root.querySelectorAll(".accessories-item");

  const state = { tab: "product", query: "" };

  const apply = () => {
    let visible = 0;
    items.forEach((item) => {
      const matchesTab = item.dataset.group === state.tab;
      const haystack = (item.dataset.search || "").toLowerCase();
      const matchesQuery = !state.query || haystack.includes(state.query);
      const visibleNow = matchesTab && matchesQuery;
      item.classList.toggle("is-hidden", !visibleNow);
      if (visibleNow) visible += 1;
    });
    if (empty) empty.classList.toggle("is-visible", visible === 0);
  };

  tabs.forEach((tab) => {
    const onClick = () => {
      state.tab = tab.dataset.accessoriesTab;
      tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      apply();
    };
    tab.addEventListener("click", onClick);
    addCleanup(() => tab.removeEventListener("click", onClick));
  });

  if (input) {
    const onInput = (event) => {
      state.query = event.target.value.trim().toLowerCase();
      apply();
    };
    input.addEventListener("input", onInput);
    addCleanup(() => input.removeEventListener("input", onInput));
  }

  apply();
}

// ----------------------------------------------------------------------------
// SUPPORT — TOPIC SEARCH
// ----------------------------------------------------------------------------
function setupSupport() {
  const input = document.getElementById("support-topics-input");
  if (!input) return;

  const items = document.querySelectorAll(".support-topics__item");
  const empty = document.getElementById("support-topics-empty");

  const onInput = (event) => {
    const query = event.target.value.trim().toLowerCase();
    let visible = 0;
    items.forEach((item) => {
      const text = (item.dataset.topic || "").toLowerCase();
      const match = !query || text.includes(query);
      item.hidden = !match;
      if (match) visible += 1;
    });
    if (empty) empty.classList.toggle("is-visible", visible === 0);
  };

  input.addEventListener("input", onInput);
  addCleanup(() => input.removeEventListener("input", onInput));
}

// ----------------------------------------------------------------------------
// SMOOTH ANCHOR SCROLL (respects sticky header offset)
// ----------------------------------------------------------------------------
function setupAnchorScroll() {
  const handler = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    // SPA route wins
    if (link.dataset.page) return;

    const hash = link.getAttribute("href");
    if (!hash || hash.length < 2) return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    const offset = 52 + (document.querySelector(".chapter-nav") ? 78 : 0);
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  document.addEventListener("click", handler);
  addCleanup(() => document.removeEventListener("click", handler));
}

// ----------------------------------------------------------------------------
// PUBLIC API
// ----------------------------------------------------------------------------
export function initPageInteractions() {
  runCleanup();
  setupReveal();
  setupCarousels();
  setupAccordions();
  setupLineupTabs();
  setupColorSwatches();
  setupHeroControls();
  setupCameraSim();
  setupWatchStudio();
  setupVision();
  setupAirPodsAudio();
  setupAirPodsNoise();
  setupAccessories();
  setupSupport();
  setupAnchorScroll();
}

// Silence an unused-import warning in strict toolchains (the esc helper is
// kept here for parity with app.js and future page-level interactions).
void esc;
