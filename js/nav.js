// ============================================================================
// JS/NAV.JS — Global navbar, mega drawer (two-way open/close timers), search,
// bag, mobile drill-down, footer accordion, and shell-level state.
// Exports `initNavigation` (idempotent boot), `closeAllDrawers` (called by the
// SPA router on every navigation), and re-exports of drawer controllers.
// ============================================================================

import { MEGA_MENU } from "./data.js";

const MENU_TITLES = {
  store: "Store",
  mac: "Mac",
  ipad: "iPad",
  iphone: "iPhone",
  watch: "Watch",
  vision: "Vision",
  airpods: "AirPods",
  "tv-home": "TV & Home",
  entertainment: "Entertainment",
  accessories: "Accessories",
  support: "Support",
};

const OPEN_DELAY = 120;
const CLOSE_DELAY = 180;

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

let megaOpenTimer = null;
let megaCloseTimer = null;
let activeMegaMenu = null;
let bound = false;

// ----------------------------------------------------------------------------
// BODY STATE
// ----------------------------------------------------------------------------
function syncBodyState() {
  const anyOpen =
    !!document.querySelector(".mega-drawer.is-open") ||
    !!document.querySelector(".search-drawer.is-open") ||
    !!document.querySelector(".bag-drawer.is-open") ||
    document.body.classList.contains("is-menu-open");
  document.body.classList.toggle("is-drawer-open", anyOpen);
}

// ----------------------------------------------------------------------------
// TIMER UTILITIES
// ----------------------------------------------------------------------------
function clearMegaOpenTimer() {
  if (megaOpenTimer !== null) {
    window.clearTimeout(megaOpenTimer);
    megaOpenTimer = null;
  }
}

function clearMegaCloseTimer() {
  if (megaCloseTimer !== null) {
    window.clearTimeout(megaCloseTimer);
    megaCloseTimer = null;
  }
}

// ----------------------------------------------------------------------------
// MEGA DRAWER · RENDER
// ----------------------------------------------------------------------------
function renderMegaColumns(columns) {
  let idx = 0;
  return columns
    .map((col) => {
      const heading = `<p class="mega-col__heading">${esc(col.heading)}</p>`;
      const items = col.items
        .map((item) => {
          const stagger = idx++;
          return `<li class="mega-item" style="--stagger:${stagger}">
            <a class="mega-link" href="#${esc(item.page)}" data-page="${esc(item.page)}">${esc(item.label)}</a>
          </li>`;
        })
        .join("");
      return `<div class="mega-col">${heading}<ul class="mega-col__list">${items}</ul></div>`;
    })
    .join("");
}

// ----------------------------------------------------------------------------
// MEGA DRAWER · OPEN / SWITCH / CLOSE
// ----------------------------------------------------------------------------
function openMegaDrawer(menuId) {
  if (window.innerWidth <= 833) return;
  if (!MEGA_MENU[menuId]) return;

  clearMegaOpenTimer();
  clearMegaCloseTimer();

  closeSearchImmediate();
  closeBagImmediate();

  const drawer = document.getElementById("mega-drawer");
  const body = document.getElementById("mega-drawer-body");
  if (!drawer || !body) return;

  body.innerHTML = renderMegaColumns(MEGA_MENU[menuId].columns);

  drawer.style.height = "auto";
  void drawer.offsetHeight;
  const targetH = drawer.scrollHeight;

  drawer.style.height = "0px";
  void drawer.offsetHeight;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.style.height = targetH + "px";

  activeMegaMenu = menuId;
  syncBodyState();

  document.querySelectorAll(".nav-link[data-menu]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.menu === menuId);
  });
}

function switchMegaContent(menuId) {
  if (!MEGA_MENU[menuId] || menuId === activeMegaMenu) return;

  const drawer = document.getElementById("mega-drawer");
  const body = document.getElementById("mega-drawer-body");
  if (!drawer || !body) return;

  const currentH = drawer.getBoundingClientRect().height;
  body.innerHTML = renderMegaColumns(MEGA_MENU[menuId].columns);

  drawer.style.height = "auto";
  const newH = drawer.scrollHeight;

  drawer.style.height = currentH + "px";
  void drawer.offsetHeight;
  drawer.style.height = newH + "px";

  activeMegaMenu = menuId;

  document.querySelectorAll(".nav-link[data-menu]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.menu === menuId);
  });
}

function closeMegaDrawer() {
  clearMegaOpenTimer();
  clearMegaCloseTimer();

  const drawer = document.getElementById("mega-drawer");
  if (!drawer || !drawer.classList.contains("is-open")) {
    activeMegaMenu = null;
    return;
  }

  const currentH = drawer.getBoundingClientRect().height;
  drawer.style.height = currentH + "px";
  void drawer.offsetHeight;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.style.height = "0px";

  activeMegaMenu = null;
  document.querySelectorAll(".nav-link[data-menu]").forEach((el) => {
    el.classList.remove("is-active");
  });
  syncBodyState();
}

function closeMegaImmediate() {
  clearMegaOpenTimer();
  clearMegaCloseTimer();

  const drawer = document.getElementById("mega-drawer");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.style.height = "0px";
  activeMegaMenu = null;
  document.querySelectorAll(".nav-link[data-menu]").forEach((el) => {
    el.classList.remove("is-active");
  });
}

// ----------------------------------------------------------------------------
// MEGA DRAWER · SCHEDULED OPEN / CLOSE (TWO-WAY TIMERS)
// ----------------------------------------------------------------------------
function scheduleMegaOpen(menuId) {
  if (window.innerWidth <= 833) return;
  if (!menuId || !MEGA_MENU[menuId]) return;

  clearMegaCloseTimer();

  // Drawer already open with a different category → switch instantly.
  if (activeMegaMenu && activeMegaMenu !== menuId) {
    clearMegaOpenTimer();
    switchMegaContent(menuId);
    return;
  }

  // Drawer already open with same category → no-op, cancel any pending close.
  if (activeMegaMenu === menuId) {
    clearMegaOpenTimer();
    return;
  }

  // Drawer closed → arm open timer (120ms hover-intent).
  clearMegaOpenTimer();
  megaOpenTimer = window.setTimeout(() => {
    megaOpenTimer = null;
    openMegaDrawer(menuId);
  }, OPEN_DELAY);
}

function scheduleMegaClose() {
  clearMegaOpenTimer();
  clearMegaCloseTimer();

  if (!activeMegaMenu) return;

  megaCloseTimer = window.setTimeout(() => {
    megaCloseTimer = null;
    closeMegaDrawer();
  }, CLOSE_DELAY);
}

function cancelMegaClose() {
  clearMegaCloseTimer();
}

// ----------------------------------------------------------------------------
// SEARCH DRAWER
// ----------------------------------------------------------------------------
function openSearchDrawer() {
  clearMegaOpenTimer();
  closeMegaDrawer();
  closeBagImmediate();

  const drawer = document.getElementById("search-drawer");
  const button = document.getElementById("nav-search-button");
  const input = document.getElementById("search-input");
  if (!drawer || !button) return;

  drawer.style.height = "auto";
  void drawer.offsetHeight;
  const targetH = drawer.scrollHeight;

  drawer.style.height = "0px";
  void drawer.offsetHeight;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.style.height = targetH + "px";

  button.setAttribute("aria-expanded", "true");
  syncBodyState();

  window.setTimeout(() => {
    if (input) input.focus({ preventScroll: true });
  }, 220);
}

function closeSearchDrawer() {
  const drawer = document.getElementById("search-drawer");
  const button = document.getElementById("nav-search-button");
  const input = document.getElementById("search-input");
  if (!drawer || !drawer.classList.contains("is-open")) return;

  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.style.height = "0px";
  if (button) button.setAttribute("aria-expanded", "false");
  if (input) input.value = "";
  resetSearchFilter();
  syncBodyState();
}

function closeSearchImmediate() {
  const drawer = document.getElementById("search-drawer");
  const button = document.getElementById("nav-search-button");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.style.height = "0px";
  if (button) button.setAttribute("aria-expanded", "false");
}

function toggleSearchDrawer() {
  const drawer = document.getElementById("search-drawer");
  if (drawer && drawer.classList.contains("is-open")) {
    closeSearchDrawer();
  } else {
    openSearchDrawer();
  }
}

function resetSearchFilter() {
  document.querySelectorAll(".search-drawer__link-item").forEach((item) => {
    item.hidden = false;
  });
  const empty = document.getElementById("search-empty");
  if (empty) empty.classList.remove("is-visible");
}

function initSearchFilter() {
  const input = document.getElementById("search-input");
  const empty = document.getElementById("search-empty");
  const items = document.querySelectorAll(".search-drawer__link-item");
  if (!input) return;

  input.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    let visible = 0;
    items.forEach((item) => {
      const haystack = item.dataset.searchText || "";
      const match = !query || haystack.includes(query);
      item.hidden = !match;
      if (match) visible += 1;
    });
    if (empty) empty.classList.toggle("is-visible", visible === 0);
  });
}

// ----------------------------------------------------------------------------
// BAG DRAWER
// ----------------------------------------------------------------------------
function openBagDrawer() {
  clearMegaOpenTimer();
  closeMegaDrawer();
  closeSearchImmediate();

  const drawer = document.getElementById("bag-drawer");
  const button = document.getElementById("nav-bag-button");
  if (!drawer || !button) return;

  drawer.style.height = "auto";
  void drawer.offsetHeight;
  const targetH = drawer.scrollHeight;

  drawer.style.height = "0px";
  void drawer.offsetHeight;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.style.height = targetH + "px";

  button.setAttribute("aria-expanded", "true");
  syncBodyState();
}

function closeBagDrawer() {
  const drawer = document.getElementById("bag-drawer");
  const button = document.getElementById("nav-bag-button");
  if (!drawer || !drawer.classList.contains("is-open")) return;

  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.style.height = "0px";
  if (button) button.setAttribute("aria-expanded", "false");
  syncBodyState();
}

function closeBagImmediate() {
  const drawer = document.getElementById("bag-drawer");
  const button = document.getElementById("nav-bag-button");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.style.height = "0px";
  if (button) button.setAttribute("aria-expanded", "false");
}

function toggleBagDrawer() {
  const drawer = document.getElementById("bag-drawer");
  if (drawer && drawer.classList.contains("is-open")) {
    closeBagDrawer();
  } else {
    openBagDrawer();
  }
}

// ----------------------------------------------------------------------------
// MOBILE OVERLAY & DRILL-DOWN
// ----------------------------------------------------------------------------
function openMobileOverlay() {
  clearMegaOpenTimer();
  clearMegaCloseTimer();
  document.body.classList.add("is-menu-open");
  syncBodyState();
  const burger = document.getElementById("hamburger");
  const overlay = document.getElementById("mobile-overlay");
  if (burger) {
    burger.classList.add("is-open");
    burger.setAttribute("aria-expanded", "true");
  }
  if (overlay) overlay.setAttribute("aria-hidden", "false");
}

function closeMobileOverlay() {
  document.body.classList.remove("is-menu-open");
  syncBodyState();
  const burger = document.getElementById("hamburger");
  const overlay = document.getElementById("mobile-overlay");
  const drill = document.getElementById("mobile-drill");
  if (burger) {
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
  if (overlay) overlay.setAttribute("aria-hidden", "true");
  if (drill) drill.classList.remove("is-drilled");
}

function toggleMobileOverlay() {
  if (document.body.classList.contains("is-menu-open")) {
    closeMobileOverlay();
  } else {
    openMobileOverlay();
  }
}

function openMobilePanel(menuId) {
  const data = MEGA_MENU[menuId];
  if (!data) return;

  const drill = document.getElementById("mobile-drill");
  const title = document.getElementById("mobile-drill-title");
  const list = document.getElementById("mobile-drill-list");
  if (!drill || !title || !list) return;

  title.textContent = MENU_TITLES[menuId] || menuId;

  const flat = data.columns.flatMap((col) => col.items);
  const seen = new Set();
  const unique = flat.filter((item) => {
    if (seen.has(item.label)) return false;
    seen.add(item.label);
    return true;
  });

  list.innerHTML = unique
    .map(
      (item) =>
        `<li class="mobile-drill__item"><a class="mobile-drill__link" href="#${esc(item.page)}" data-page="${esc(item.page)}">${esc(item.label)}</a></li>`,
    )
    .join("");

  drill.classList.add("is-drilled");
}

function closeMobilePanel() {
  const drill = document.getElementById("mobile-drill");
  if (drill) drill.classList.remove("is-drilled");
}

// ----------------------------------------------------------------------------
// FOOTER ACCORDION (mobile only)
// ----------------------------------------------------------------------------
function initFooterAccordion() {
  const mq = window.matchMedia("(max-width: 833px)");

  const setOpen = (col, open) => {
    const toggle = col.querySelector(".footer-col__toggle");
    const list = col.querySelector(".footer-col__list");
    col.classList.toggle("is-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
    if (list) {
      if (mq.matches) {
        list.style.maxHeight = open ? list.scrollHeight + "px" : "0px";
      } else {
        list.style.maxHeight = "";
      }
    }
  };

  const collapseAll = () => {
    document
      .querySelectorAll(".footer-col")
      .forEach((col) => setOpen(col, false));
  };

  document.querySelectorAll(".footer-col__toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      if (!mq.matches) return;
      const col = toggle.closest(".footer-col");
      if (!col) return;
      const willOpen = !col.classList.contains("is-open");
      document.querySelectorAll(".footer-col").forEach((other) => {
        if (other !== col) setOpen(other, false);
      });
      setOpen(col, willOpen);
    });
  });

  const syncViewport = () => {
    if (!mq.matches) {
      collapseAll();
    } else {
      document.querySelectorAll(".footer-col").forEach((col) => {
        const list = col.querySelector(".footer-col__list");
        if (list) {
          list.style.maxHeight = col.classList.contains("is-open")
            ? list.scrollHeight + "px"
            : "0px";
        }
      });
    }
  };

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", syncViewport);
  } else if (typeof mq.addListener === "function") {
    mq.addListener(syncViewport);
  }
  syncViewport();
}

// ----------------------------------------------------------------------------
// PUBLIC API
// ----------------------------------------------------------------------------
export function closeAllDrawers() {
  closeMegaImmediate();
  closeSearchImmediate();
  closeBagImmediate();
  closeMobileOverlay();
  syncBodyState();
}

export function initNavigation() {
  if (bound) return;
  bound = true;

  // Hamburger
  const burger = document.getElementById("hamburger");
  if (burger) burger.addEventListener("click", toggleMobileOverlay);

  // Category hover-intent (desktop)
  document.querySelectorAll(".nav-link[data-menu]").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      if (window.innerWidth <= 833) return;
      scheduleMegaOpen(link.dataset.menu);
    });

    link.addEventListener("mouseleave", () => {
      if (window.innerWidth <= 833) return;
      if (!activeMegaMenu) clearMegaOpenTimer();
    });

    link.addEventListener("focus", () => {
      if (window.innerWidth <= 833) return;
      clearMegaCloseTimer();
      openMegaDrawer(link.dataset.menu);
    });

    link.addEventListener("click", () => {
      clearMegaOpenTimer();
      clearMegaCloseTimer();
    });
  });

  // Header owns both nav and mega drawer — leaving the header schedules close.
  const header = document.getElementById("global-header");
  if (header) {
    header.addEventListener("mouseenter", () => {
      cancelMegaClose();
    });
    header.addEventListener("mouseleave", () => {
      scheduleMegaClose();
    });
  }

  // Mega drawer itself — explicit cancel in case it extends outside header bounds.
  const megaDrawer = document.getElementById("mega-drawer");
  if (megaDrawer) {
    megaDrawer.addEventListener("mouseenter", () => {
      cancelMegaClose();
    });
    megaDrawer.addEventListener("mouseleave", () => {
      if (window.innerWidth > 833) scheduleMegaClose();
    });
  }

  // Search button
  const searchBtn = document.getElementById("nav-search-button");
  if (searchBtn) {
    searchBtn.addEventListener("mouseenter", () => cancelMegaClose());
    searchBtn.addEventListener("click", toggleSearchDrawer);
  }

  // Bag button
  const bagBtn = document.getElementById("nav-bag-button");
  if (bagBtn) {
    bagBtn.addEventListener("mouseenter", () => cancelMegaClose());
    bagBtn.addEventListener("click", toggleBagDrawer);
  }

  // Mobile utility triggers
  document
    .querySelectorAll(
      '[data-action="search"][data-source="mobile"], [data-action="bag"][data-source="mobile"]',
    )
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.action;
        closeMobileOverlay();
        window.setTimeout(() => {
          if (action === "search") openSearchDrawer();
          else openBagDrawer();
        }, 120);
      });
    });

  // Mobile drill-down openers
  document
    .querySelectorAll(".mobile-drill__link[data-panel-target]")
    .forEach((btn) => {
      btn.addEventListener("click", () =>
        openMobilePanel(btn.dataset.panelTarget),
      );
    });

  // Mobile drill-down back
  const back = document.getElementById("mobile-drill-back");
  if (back) back.addEventListener("click", closeMobilePanel);

  // Scrim closes any open drawer
  const scrim = document.getElementById("global-scrim");
  if (scrim) {
    scrim.addEventListener("click", () => {
      closeMegaDrawer();
      closeSearchDrawer();
      closeBagDrawer();
      closeMobileOverlay();
    });
  }

  // Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMegaDrawer();
      closeSearchDrawer();
      closeBagDrawer();
      closeMobileOverlay();
    }
  });

  // Search filter
  initSearchFilter();

  // Footer accordion
  initFooterAccordion();

  // Resize: normalize state
  window.addEventListener("resize", () => {
    if (window.innerWidth > 833) {
      closeMobileOverlay();
    } else {
      closeMegaImmediate();
      closeSearchImmediate();
      closeBagImmediate();
      syncBodyState();
    }
  });
}

export { closeMobileOverlay, openBagDrawer, openSearchDrawer };
