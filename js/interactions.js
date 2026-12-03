// ============================================================================
// JS/INTERACTIONS.JS — Page-scoped interactivity called by the SPA router after
// every render. Registers document/window listeners and exposes cleanups for
// teardown on the next navigation. Adds the Detail Modal (card-action trigger),
// two-way keyboard support for carousels, and refined filters.
// ============================================================================

import { PAGES } from "./data.js";

const PLAY_SVG =
  '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5 L12 7 L3 12.5 Z" fill="currentColor"/></svg>';
const PAUSE_SVG =
  '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" fill="currentColor"/><rect x="8" y="2" width="3" height="10" fill="currentColor"/></svg>';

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

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let revealObserver = null;
let modalEl = null;
let modalFocusReturn = null;
let previousBodyOverflow = "";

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
// CAROUSELS — arrows + keyboard + smooth scroll guard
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
      const behavior = prefersReducedMotion() ? "auto" : "smooth";
      viewport.scrollBy({
        left: dir * viewport.clientWidth * 0.8,
        behavior,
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

    const onKey = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollBy(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollBy(1);
      }
    };
    viewport.setAttribute("tabindex", "0");
    viewport.addEventListener("keydown", onKey);
    addCleanup(() => viewport.removeEventListener("keydown", onKey));

    const onScroll = () => update();
    viewport.addEventListener("scroll", onScroll, { passive: true });
    addCleanup(() => viewport.removeEventListener("scroll", onScroll));

    const onResize = () => update();
    window.addEventListener("resize", onResize);
    addCleanup(() => window.removeEventListener("resize", onResize));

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
// HERO PLAY / PAUSE — toggles the button icon only, never the target's text
// ----------------------------------------------------------------------------
function setupHeroControls() {
  document.querySelectorAll("[data-play-toggle]").forEach((btn) => {
    const onClick = () => {
      const playing = btn.classList.toggle("is-playing");
      btn.setAttribute("aria-pressed", String(playing));
      btn.setAttribute(
        "aria-label",
        playing ? "Pause ambient video" : "Play ambient video",
      );
      btn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
    };
    btn.addEventListener("click", onClick);
    addCleanup(() => btn.removeEventListener("click", onClick));
  });
}

// ----------------------------------------------------------------------------
// CAMERA FOCAL LENGTH SIMULATOR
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

  const state = { caseIdx: 0, bandIdx: 0 };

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

      if (stage) stage.textContent = data[idx].stageLabel;
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    addCleanup(() => window.removeEventListener("scroll", update));
    addCleanup(() => window.removeEventListener("resize", update));
    update();
  }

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
      btn.setAttribute(
        "aria-label",
        playing ? "Pause audio preview" : "Play audio preview",
      );
      btn.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
      const card = btn.closest(".airpods-audio-card");
      if (!card) return;
      const media = card.querySelector(".airpods-audio-card__media");
      if (!media) return;
      if (!media.dataset.baseLabel) media.dataset.baseLabel = media.textContent;
      media.textContent = playing
        ? "Playing audio preview…"
        : media.dataset.baseLabel;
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
// ACCESSORIES — FILTER + TAB SWITCHER (debounced input)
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
      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      apply();
    };
    tab.addEventListener("click", onClick);
    addCleanup(() => tab.removeEventListener("click", onClick));
  });

  if (input) {
    let debounceTimer = null;
    const onInput = (event) => {
      const value = event.target.value.trim().toLowerCase();
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        state.query = value;
        apply();
      }, 120);
    };
    input.addEventListener("input", onInput);
    addCleanup(() => {
      window.clearTimeout(debounceTimer);
      input.removeEventListener("input", onInput);
    });
  }

  apply();
}

// ----------------------------------------------------------------------------
// SUPPORT — TOPIC SEARCH (debounced)
// ----------------------------------------------------------------------------
function setupSupport() {
  const input = document.getElementById("support-topics-input");
  if (!input) return;

  const items = document.querySelectorAll(".support-topics__item");
  const empty = document.getElementById("support-topics-empty");
  let debounceTimer = null;

  const onInput = (event) => {
    const query = event.target.value.trim().toLowerCase();
    window.clearTimeout(debounceTimer);
    debounceTimer = window.setTimeout(() => {
      let visible = 0;
      items.forEach((item) => {
        const text = (item.dataset.topic || "").toLowerCase();
        const match = !query || text.includes(query);
        item.hidden = !match;
        if (match) visible += 1;
      });
      if (empty) empty.classList.toggle("is-visible", visible === 0);
    }, 120);
  };

  input.addEventListener("input", onInput);
  addCleanup(() => {
    window.clearTimeout(debounceTimer);
    input.removeEventListener("input", onInput);
  });
}

// ----------------------------------------------------------------------------
// DETAIL MODAL — card-action trigger (+, ↗)
// Trigger markup expected in cards (added by the app renderer):
//   <button class="card-action" data-detail-trigger
//     data-detail-eyebrow="..." data-detail-title="..."
//     data-detail-description="..."
//     data-detail-specs='["spec 1","spec 2"]'
//     data-detail-cta-label="Learn more"
//     data-detail-cta-page="store">+</button>
// ----------------------------------------------------------------------------
function ensureModal() {
  if (modalEl) return;

  const root = document.createElement("div");
  root.className = "detail-modal";
  root.id = "detail-modal";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = `
    <div class="detail-modal__backdrop" data-modal-close></div>
    <div class="detail-modal__panel" role="document">
      <button class="detail-modal__close" type="button" aria-label="Close details" data-modal-close>×</button>
      <p class="detail-modal__eyebrow" data-modal-eyebrow></p>
      <h2 class="detail-modal__title" data-modal-title></h2>
      <p class="detail-modal__description" data-modal-description></p>
      <div class="detail-modal__specs" data-modal-specs></div>
      <a class="detail-modal__cta" href="#store" data-modal-cta data-page="store">Learn more</a>
    </div>
  `;
  document.body.appendChild(root);
  modalEl = root;

  root.addEventListener("click", (event) => {
    if (event.target.closest("[data-modal-close]")) {
      event.preventDefault();
      closeDetailModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      modalEl &&
      modalEl.classList.contains("is-open")
    ) {
      closeDetailModal();
    }
  });
}

function lockBodyScroll() {
  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
}

function unlockBodyScroll() {
  document.body.style.overflow = previousBodyOverflow || "";
  previousBodyOverflow = "";
}

function openDetailModal(payload) {
  ensureModal();
  if (!modalEl) return;

  const eyebrow = modalEl.querySelector("[data-modal-eyebrow]");
  const title = modalEl.querySelector("[data-modal-title]");
  const description = modalEl.querySelector("[data-modal-description]");
  const specsBox = modalEl.querySelector("[data-modal-specs]");
  const cta = modalEl.querySelector("[data-modal-cta]");

  eyebrow.textContent = payload.eyebrow || "";
  eyebrow.style.display = payload.eyebrow ? "block" : "none";

  title.textContent = payload.title || "";

  description.textContent = payload.description || "";
  description.style.display = payload.description ? "block" : "none";

  if (specsBox) {
    if (payload.specs && payload.specs.length) {
      specsBox.innerHTML = payload.specs
        .map(
          (s) =>
            `<div class="detail-modal__spec"><span class="detail-modal__spec-dot"></span><span>${esc(s)}</span></div>`,
        )
        .join("");
      specsBox.style.display = "flex";
    } else {
      specsBox.innerHTML = "";
      specsBox.style.display = "none";
    }
  }

  if (cta) {
    if (payload.ctaLabel && payload.ctaPage) {
      cta.textContent = payload.ctaLabel;
      cta.setAttribute("href", `#${payload.ctaPage}`);
      cta.setAttribute("data-page", payload.ctaPage);
      cta.style.display = "inline-flex";
    } else {
      cta.style.display = "none";
    }
  }

  modalFocusReturn = document.activeElement;
  lockBodyScroll();
  modalEl.classList.add("is-open");
  modalEl.setAttribute("aria-hidden", "false");

  const closeBtn = modalEl.querySelector(".detail-modal__close");
  if (closeBtn) closeBtn.focus();
}

function closeDetailModal() {
  if (!modalEl) return;
  if (!modalEl.classList.contains("is-open")) return;

  modalEl.classList.remove("is-open");
  modalEl.setAttribute("aria-hidden", "true");
  unlockBodyScroll();

  if (modalFocusReturn && typeof modalFocusReturn.focus === "function") {
    try {
      modalFocusReturn.focus();
    } catch (_e) {
      /* noop */
    }
  }
  modalFocusReturn = null;
}

function setupDetailTriggers() {
  const onClick = (event) => {
    const trigger = event.target.closest("[data-detail-trigger]");
    if (!trigger) return;
    event.preventDefault();

    let specs = [];
    const rawSpecs = trigger.dataset.detailSpecs;
    if (rawSpecs) {
      try {
        const parsed = JSON.parse(rawSpecs);
        if (Array.isArray(parsed)) specs = parsed;
      } catch (_e) {
        specs = [];
      }
    }

    openDetailModal({
      eyebrow: trigger.dataset.detailEyebrow || "",
      title: trigger.dataset.detailTitle || "",
      description: trigger.dataset.detailDescription || "",
      specs,
      ctaLabel: trigger.dataset.detailCtaLabel || "",
      ctaPage: trigger.dataset.detailCtaPage || "",
    });
  };

  document.addEventListener("click", onClick);
  addCleanup(() => document.removeEventListener("click", onClick));
  addCleanup(() => closeDetailModal());
}

// ----------------------------------------------------------------------------
// SMOOTH ANCHOR SCROLL (respects sticky header offset)
// ----------------------------------------------------------------------------
function setupAnchorScroll() {
  const handler = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    if (link.dataset.page) return;

    const hash = link.getAttribute("href");
    if (!hash || hash.length < 2) return;

    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    event.preventDefault();
    const offset = 52 + (document.querySelector(".chapter-nav") ? 78 : 0);
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: Math.max(0, y),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  document.addEventListener("click", handler);
  addCleanup(() => document.removeEventListener("click", handler));
}

// ----------------------------------------------------------------------------
// PUBLIC API
// ----------------------------------------------------------------------------
export function initPageInteractions() {
  runCleanup();
  ensureModal();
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
  setupDetailTriggers();
  setupAnchorScroll();
}
