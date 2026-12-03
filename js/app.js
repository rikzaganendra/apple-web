// ============================================================================
// JS/APP.JS — SPA router + all 11 page renderers. Boots nav + interactions,
// resolves the initial hash, and intercepts `[data-page]` links globally.
// ============================================================================

import { PAGES, STICKY_HEADERS, CHAPTER_NAV, MEGA_MENU } from "./data.js";
import { initNavigation, closeAllDrawers } from "./nav.js";
import { initPageInteractions } from "./interactions.js";

// ----------------------------------------------------------------------------
// CONSTANTS
// ----------------------------------------------------------------------------
const PLAY_SVG =
  '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5 L12 7 L3 12.5 Z" fill="currentColor"/></svg>';
const PAUSE_SVG =
  '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" fill="currentColor"/><rect x="8" y="2" width="3" height="10" fill="currentColor"/></svg>';
const ARROW_LEFT_SVG =
  '<svg viewBox="0 0 12 12"><path d="M8 2 L4 6 L8 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW_RIGHT_SVG =
  '<svg viewBox="0 0 12 12"><path d="M4 2 L8 6 L4 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SEARCH_SVG =
  '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.8 1.6a5.2 5.2 0 0 0-4.09 8.41A5.2 5.2 0 0 0 10.08 10.84l3.02 3.02a.8.8 0 1 0 1.13-1.13l-3.02-3.02A5.2 5.2 0 0 0 6.8 1.6zm0 1.6a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2z" fill="currentColor"/></svg>';

// ----------------------------------------------------------------------------
// HELPERS
// ----------------------------------------------------------------------------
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

const ph = (label) =>
  `<div class="ph"><span class="ph__label">${esc(label)}</span></div>`;
const phDark = (label) =>
  `<div class="ph ph--dark"><span class="ph__label">${esc(label)}</span></div>`;

function renderColorSwatches(colors) {
  if (!colors || !colors.length) return "";
  return `
    <div class="color-swatches lineup-card__swatches" aria-label="Available colors">
      ${colors
        .map(
          (c, i) =>
            `<button type="button" class="color-swatch${i === 0 ? " is-active" : ""}" style="background:${esc(c.hex)}" data-color="${esc(c.name)}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`,
        )
        .join("")}
    </div>
  `;
}

function renderCardAction(card) {
  if (!card || !card.detail) return "";
  const detail = card.detail;
  const specsJson = JSON.stringify(detail.specs || []);
  return `<button class="card-action" type="button" data-detail-trigger data-detail-eyebrow="${esc(detail.eyebrow || "")}" data-detail-title="${esc(card.title || "")}" data-detail-description="${esc(detail.description || "")}" data-detail-specs="${esc(specsJson)}" data-detail-cta-label="${esc(detail.ctaLabel || "")}" data-detail-cta-page="${esc(detail.ctaPage || "")}" aria-label="View details for ${esc(card.title || "this item")}">+</button>`;
}

function renderStickyHeader(pageId) {
  const cfg = STICKY_HEADERS[pageId];
  if (!cfg) return "";
  const nav = cfg.nav
    .map(
      (n) =>
        `<a class="sticky-product-header__link" href="${esc(n.anchor)}">${esc(n.label)}</a>`,
    )
    .join("");
  const buy = cfg.buy
    ? `<a class="sticky-product-header__buy" href="#store" data-page="store">${esc(cfg.buy)}</a>`
    : "";
  return `
    <div class="sticky-product-header">
      <div class="sticky-product-header__inner">
        <span class="sticky-product-header__title">
          ${esc(cfg.title)}
          <span class="sticky-product-header__chevron" aria-hidden="true"></span>
        </span>
        <div class="sticky-product-header__nav">
          ${nav}
          ${buy}
        </div>
      </div>
    </div>
  `;
}

function renderChapterNav(pageId) {
  const items = CHAPTER_NAV[pageId];
  if (!items) return "";
  return `
    <div class="chapter-nav">
      <div class="chapter-nav__inner">
        ${items
          .map(
            (item) => `
          <a class="chapter-nav__link" href="${esc(item.anchor)}">
            <span class="chapter-nav__icon">${esc(item.icon)}</span>
            <span>${esc(item.label)}</span>
          </a>`,
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderCarousel(id, title, subtitle, cards, cardRenderer) {
  const render =
    cardRenderer ||
    ((card) => `
      <article class="carousel__card store-card reveal">
        <div class="store-card__media">${esc(card.mediaLabel)}</div>
        <h3 class="store-card__title">${esc(card.title)}</h3>
        <p class="store-card__text">${esc(card.text)}</p>
        ${renderCardAction(card)}
      </article>
    `);

  return `
    <section class="page-section page-section--tight" id="${esc(id)}">
      <div class="page-container">
        <h2 class="section-heading section-heading--inline reveal">
          ${esc(title)}
          ${subtitle ? `<span class="section-heading__sub">${esc(subtitle)}</span>` : ""}
        </h2>
      </div>
      <div class="carousel">
        <button class="carousel__arrow carousel__arrow--prev" aria-label="Previous" type="button">${ARROW_LEFT_SVG}</button>
        <button class="carousel__arrow carousel__arrow--next" aria-label="Next" type="button">${ARROW_RIGHT_SVG}</button>
        <div class="carousel__viewport">
          <div class="carousel__track">${cards.map(render).join("")}</div>
        </div>
      </div>
    </section>
  `;
}

function renderLineup(lineup, tabs, containerId) {
  const tabBar = tabs
    ? `
      <div class="product-lineup__tabs reveal" role="tablist">
        ${tabs
          .map(
            (t, i) =>
              `<button type="button" class="product-lineup__tab${i === 0 ? " is-active" : ""}" data-tab="${esc(t.id)}" role="tab" aria-selected="${i === 0}">${esc(t.label)}</button>`,
          )
          .join("")}
      </div>`
    : "";

  return `
    <section class="page-section" id="${esc(containerId)}">
      <div class="page-container">
        <div class="product-lineup">
          <div class="product-lineup__head">
            <h2 class="section-heading reveal">${esc(lineup.title)}</h2>
            ${lineup.subtitle ? `<p class="page-subheading reveal" style="margin-top:0">${esc(lineup.subtitle)}</p>` : ""}
            ${tabBar}
          </div>
          <div class="product-lineup__grid">
            ${lineup.products
              .map(
                (p) => `
              <article class="lineup-card reveal"${p.tab ? ` data-tab-group="${esc(p.tab)}"` : ""}>
                <div class="lineup-card__media">${esc(p.mediaLabel)}</div>
                <h3 class="lineup-card__title">${esc(p.name)}</h3>
                ${renderColorSwatches(p.colors)}
                <p class="lineup-card__price">${esc(p.price)}</p>
                <div class="lineup-card__cta">
                  <a class="btn btn--primary" href="#store" data-page="store">Buy</a>
                  <a class="btn btn--link" href="#support" data-page="support">Learn more</a>
                </div>
              </article>`,
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

// ----------------------------------------------------------------------------
// PAGE RENDERERS
// ----------------------------------------------------------------------------
function renderStore(page) {
  const carousels = page.carousels
    .map((c) => renderCarousel(c.id, c.title, c.subtitle, c.cards))
    .join("");

  return `
    ${renderStickyHeader("store")}
    <section class="page-section page-section--tight page-container store-hero">
      <div class="reveal">
        <h1 class="store-hero__title">${esc(page.hero.titlePrefix)} <em>${esc(page.hero.titleEmphasis)}</em></h1>
      </div>
      <aside class="store-hero__aside reveal">
        <h2 class="store-hero__aside-title">${esc(page.hero.aside.title)}</h2>
        <p class="store-hero__aside-text">${esc(page.hero.aside.text)}</p>
        <a class="store-hero__aside-link" href="#support" data-page="support">${esc(page.hero.aside.link.label)}</a>
      </aside>
    </section>

    <section class="page-section page-section--tight">
      <div class="page-container">
        <div class="store-shelf">
          ${page.shelf
            .map(
              (s) => `
            <a class="store-shelf__item reveal" href="#store" data-page="store">
              <span class="store-shelf__icon">${esc(s.icon)}</span>
              <span class="store-shelf__label">${esc(s.label)}</span>
            </a>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    ${carousels}

    <section class="page-section page-section--tight">
      <div class="page-container">
        <div class="quick-links store-quick-links">
          ${page.quickLinks
            .map(
              (l) =>
                `<a class="pill" href="#${esc(l.page)}" data-page="${esc(l.page)}">${esc(l.label)}</a>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderMac(page) {
  const getToKnow = {
    title: page.getToKnow.title,
    subtitle: "",
    cards: page.getToKnow.cards,
  };

  return `
    ${renderStickyHeader("mac")}
    ${renderChapterNav("mac")}

    <section class="page-section page-section--tight page-container mac-hero" id="mac-hero">
      <div class="mac-hero__media reveal" id="mac-hero-media">
        ${esc(page.hero.mediaLabel)}
        <div class="mac-hero__overlay">
          <h1 class="mac-hero__title">${esc(page.hero.title)}</h1>
          <p class="mac-hero__subtitle">${esc(page.hero.subtitle)}</p>
        </div>
        <div class="mac-hero__controls">
          <button class="mac-hero__control" type="button" data-play-toggle="mac-hero-media" aria-label="${esc(page.hero.controls.playLabel)}" aria-pressed="false">${PLAY_SVG}</button>
        </div>
      </div>
    </section>

    ${renderCarousel(
      "mac-get-to-know",
      getToKnow.title,
      "",
      getToKnow.cards,
      (card) => `
      <article class="carousel__card mac-get-to-know__card reveal">
        <div class="mac-get-to-know__media">${esc(card.mediaLabel)}</div>
        <h3 class="mac-get-to-know__title">${esc(card.title)}</h3>
        <p class="mac-get-to-know__text">${esc(card.text)}</p>
        ${renderCardAction(card)}
      </article>
    `,
    )}

    ${renderLineup(page.lineup, page.lineup.tabs, "mac-lineup")}

    <section class="page-section" id="mac-significant">
      <div class="page-container--narrow">
        <h2 class="section-heading reveal">${esc(page.significantOthers.title)}</h2>
        <p class="page-subheading reveal" style="margin-top:0; margin-bottom:var(--space-6)">${esc(page.significantOthers.subtitle)}</p>
        <div class="accordion">
          ${page.significantOthers.items
            .map(
              (item) => `
            <div class="accordion__item">
              <button class="accordion__trigger" type="button" aria-expanded="false">
                <span>${esc(item.title)}</span>
                <span class="accordion__chevron" aria-hidden="true"><svg viewBox="0 0 14 14"><path d="M2 4.5 L7 9.5 L12 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              </button>
              <div class="accordion__panel">
                <div class="accordion__panel-inner">${esc(item.body)}</div>
              </div>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderIpad(page) {
  return `
    ${renderStickyHeader("ipad")}
    ${renderChapterNav("ipad")}

    <section class="page-section page-section--tight page-container ipad-hero" id="ipad-hero">
      <h1 class="page-heading reveal">${esc(page.hero.title)}</h1>
      <p class="page-subheading reveal">${esc(page.hero.subtitle)}</p>
      <div class="ipad-hero__media reveal" style="margin-top:var(--space-6)">${esc(page.hero.mediaLabel)}</div>
    </section>

    ${renderCarousel(
      "ipad-get-to-know",
      page.getToKnow.title,
      "",
      page.getToKnow.cards,
      (card) => `
      <article class="carousel__card ipad-get-to-know__card reveal">
        <div class="ipad-get-to-know__media">${esc(card.mediaLabel)}</div>
        <h3 class="ipad-get-to-know__title">${esc(card.title)}</h3>
        <p class="ipad-get-to-know__text">${esc(card.text)}</p>
        ${renderCardAction(card)}
      </article>
    `,
    )}

    ${renderLineup(page.lineup, null, "ipad-lineup")}

    <section class="page-section" id="ipad-bento">
      <div class="page-container">
        <div class="bento-2col">
          ${page.bento
            .map(
              (b) => `
            <article class="ipad-bento__item reveal">
              <div class="ipad-bento__media">${esc(b.mediaLabel)}</div>
              <h3 class="ipad-bento__title">${esc(b.title)}</h3>
              <p class="ipad-bento__text">${esc(b.text)}</p>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderIphone(page) {
  const camera = page.camera;
  return `
    ${renderStickyHeader("iphone")}
    ${renderChapterNav("iphone")}

    <section class="page-section page-section--tight page-container iphone-hero" id="iphone-hero">
      <h1 class="page-heading reveal">${esc(page.hero.title)}</h1>
      <p class="page-subheading reveal">${esc(page.hero.subtitle)}</p>
      <div class="iphone-hero__media reveal" style="margin-top:var(--space-6)">${esc(page.hero.mediaLabel)}</div>
    </section>

    ${renderCarousel(
      "iphone-get-to-know",
      page.getToKnow.title,
      "",
      page.getToKnow.cards,
      (card) => `
      <article class="carousel__card iphone-get-to-know__card reveal">
        <div class="iphone-get-to-know__media">${esc(card.mediaLabel)}</div>
        <h3 class="iphone-get-to-know__title">${esc(card.title)}</h3>
        <p class="iphone-get-to-know__text">${esc(card.text)}</p>
        ${renderCardAction(card)}
      </article>
    `,
    )}

    <section class="page-section" id="iphone-camera">
      <div class="page-container">
        <div class="camera-sim">
          <div class="camera-sim__stage reveal">
            <div class="camera-sim__zoom">${esc(camera.options[0].stageLabel)}</div>
          </div>
          <div class="camera-sim__controls reveal">
            <h2 class="camera-sim__title">${esc(camera.title)}</h2>
            <p class="camera-sim__text">${esc(camera.text)}</p>
            <div class="camera-sim__options" role="group" aria-label="Focal length">
              ${camera.options
                .map(
                  (o, i) =>
                    `<button type="button" class="camera-sim__opt${i === 0 ? " is-active" : ""}" data-option-id="${esc(o.id)}" aria-pressed="${i === 0}">${esc(o.label)}</button>`,
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderLineup(page.lineup, null, "iphone-lineup")}

    <section class="page-section" id="iphone-bento">
      <div class="page-container">
        <div class="bento-2col">
          ${page.bento
            .map(
              (b) => `
            <article class="iphone-bento__item reveal">
              <div class="iphone-bento__media">${esc(b.mediaLabel)}</div>
              <h3 class="iphone-bento__title">${esc(b.title)}</h3>
              <p class="iphone-bento__text">${esc(b.text)}</p>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderWatch(page) {
  return `
    ${renderStickyHeader("watch")}
    ${renderChapterNav("watch")}

    <section class="page-section page-section--tight page-container watch-hero" id="watch-hero">
      <h1 class="page-heading reveal">${esc(page.hero.title)}</h1>
      <p class="page-subheading reveal">${esc(page.hero.subtitle)}</p>
      <div class="watch-hero__media reveal" style="margin-top:var(--space-6)">${esc(page.hero.mediaLabel)}</div>
    </section>

    ${renderCarousel(
      "watch-health",
      page.health.title,
      page.health.subtitle,
      page.health.cards,
      (card) => `
      <article class="carousel__card watch-health__card reveal">
        <div class="watch-health__media">${esc(card.mediaLabel)}</div>
        <h3 class="watch-health__title">${esc(card.title)}</h3>
        <p class="watch-health__text">${esc(card.text)}</p>
        ${renderCardAction(card)}
      </article>
    `,
    )}

    <section class="page-section" id="watch-studio">
      <div class="page-container">
        <div class="watch-studio">
          <div class="watch-studio__stage reveal">${esc(page.studio.stageFallbackLabel)}</div>
          <div class="watch-studio__controls reveal">
            <h2 class="watch-studio__title">${esc(page.studio.title)}</h2>
            <p class="page-subheading" style="margin-top:0">${esc(page.studio.subtitle)}</p>

            <div class="watch-studio__group" data-studio-group="case">
              <p class="watch-studio__label">Case</p>
              <div class="color-swatches watch-studio__swatches">
                ${page.studio.cases
                  .map(
                    (c, i) =>
                      `<button type="button" class="watch-studio__swatch${i === 0 ? " is-active" : ""}" style="background:${esc(c.hex)}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`,
                  )
                  .join("")}
              </div>
            </div>

            <div class="watch-studio__group" data-studio-group="band">
              <p class="watch-studio__label">Band</p>
              <div class="color-swatches watch-studio__swatches">
                ${page.studio.bands
                  .map(
                    (c, i) =>
                      `<button type="button" class="watch-studio__swatch${i === 0 ? " is-active" : ""}" style="background:${esc(c.hex)}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`,
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderLineup(page.lineup, null, "watch-lineup")}
  `;
}

function renderVision(page) {
  const chapters = page.scrolly.chapters;
  return `
    ${renderStickyHeader("vision")}

    <section class="vision-curtain" id="vision-curtain">
      <div class="vision-curtain__panel">
        <div class="vision-curtain__content">
          <p class="page-eyebrow">${esc(page.curtain.eyebrow)}</p>
          <h1 class="vision-curtain__title reveal">${esc(page.curtain.title)}</h1>
          <p class="vision-curtain__subtitle reveal">${esc(page.curtain.subtitle)}</p>
          <div class="vision-curtain__stage reveal">${esc(page.curtain.stageLabel)}</div>
        </div>
      </div>
    </section>

    <section class="vision-curtain__next page-section">
      <div class="page-container--narrow">
        <p class="page-eyebrow reveal">${esc(page.curtain.nextSectionEyebrow)}</p>
        <h2 class="page-heading reveal">${esc(page.curtain.nextSectionTitle)}</h2>
      </div>
    </section>

    <section class="vision-scrolly" id="vision-scrolly" style="min-height: 300vh;">
      <div class="vision-scrolly__pin">
        <div class="vision-scrolly__stage">${esc(chapters[0].stageLabel)}</div>
        <div class="vision-scrolly__captions">
          ${chapters
            .map(
              (ch, i) => `
            <div class="vision-scrolly__chapter${i === 0 ? " is-active" : ""}">
              <p class="vision-scrolly__chapter-num">${esc(ch.num)}</p>
              <h3 class="vision-scrolly__chapter-title">${esc(ch.title)}</h3>
              <p class="vision-scrolly__chapter-text">${esc(ch.text)}</p>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="page-section page-section--dark" id="vision-pills">
      <div class="page-container--narrow">
        <h2 class="section-heading reveal" style="color: var(--color-text-on-dark); text-align:center; margin-bottom: var(--space-10);">${esc(page.pills.title)}</h2>
        <div class="vision-pills">
          ${page.pills.items
            .map(
              (item) => `
            <div class="vision-pill reveal">
              <button class="vision-pill__trigger" type="button" aria-expanded="false">
                <span class="vision-pill__plus" aria-hidden="true">+</span>
                <span>${esc(item.title)}</span>
              </button>
              <div class="vision-pill__panel">
                <div class="vision-pill__panel-inner">${esc(item.body)}</div>
              </div>
            </div>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderAirPods(page) {
  return `
    ${renderStickyHeader("airpods")}
    ${renderChapterNav("airpods")}

    <section class="page-section page-section--tight page-container airpods-hero" id="airpods-hero">
      <h1 class="page-heading reveal">${esc(page.hero.title)}</h1>
      <p class="page-subheading reveal">${esc(page.hero.subtitle)}</p>
      <div class="airpods-hero__media reveal" style="margin-top:var(--space-6)">${esc(page.hero.mediaLabel)}</div>
    </section>

    <section class="page-section" id="airpods-audio">
      <div class="page-container">
        <h2 class="section-heading reveal">${esc(page.audio.title)}</h2>
        <div class="airpods-audio-grid">
          ${page.audio.cards
            .map(
              (card) => `
            <article class="airpods-audio-card reveal">
              <div class="airpods-audio-card__head">
                <h3 class="airpods-audio-card__title">${esc(card.title)}</h3>
                <button class="airpods-audio-card__play" type="button" aria-pressed="false" aria-label="Play audio preview">${PLAY_SVG}</button>
              </div>
              <div class="airpods-audio-card__media">${esc(card.mediaLabel)}</div>
              <p class="airpods-audio-card__text">${esc(card.text)}</p>
              ${renderCardAction(card)}
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="page-section" id="airpods-noise">
      <div class="page-container">
        <div class="noise-control">
          <div class="noise-control__stage reveal">${esc(page.noise.options[0].stageLabel)}</div>
          <div class="noise-control__panel reveal">
            <h2 class="noise-control__title">${esc(page.noise.title)}</h2>
            <p class="noise-control__text">${esc(page.noise.text)}</p>
            <div class="noise-control__options">
              ${page.noise.options
                .map(
                  (o, i) => `
                <button type="button" class="noise-control__opt${i === 0 ? " is-active" : ""}" data-noise-id="${esc(o.id)}" aria-pressed="${i === 0}">
                  <span>${esc(o.label)}</span>
                  <span class="noise-control__dot" aria-hidden="true"></span>
                </button>`,
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="page-section" id="airpods-compare">
      <div class="page-container">
        <h2 class="section-heading reveal">${esc(page.compare.title)}</h2>
        <div class="airpods-compare">
          ${page.compare.cards
            .map(
              (c) => `
            <article class="airpods-compare__card reveal">
              <div class="airpods-compare__media">${esc(c.mediaLabel)}</div>
              <h3 class="airpods-compare__title">${esc(c.title)}</h3>
              <p class="airpods-compare__price">${esc(c.price)}</p>
              <a class="btn btn--primary" href="#store" data-page="store">Buy</a>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderTvHome(page) {
  return `
    ${renderStickyHeader("tv-home")}

    <section class="page-section page-section--tight page-container tv-home-dual" id="tv-home-hero">
      ${page.dual
        .map(
          (card) => `
        <article class="tv-home-dual__card${card.theme === "light" ? " tv-home-dual__card--light" : ""} reveal">
          <div>
            <p class="tv-home-dual__eyebrow">${esc(card.eyebrow)}</p>
            <h2 class="tv-home-dual__title">${esc(card.title)}</h2>
            <p class="tv-home-dual__text">${esc(card.text)}</p>
          </div>
          <div class="tv-home-dual__media">${esc(card.mediaLabel)}</div>
          ${renderCardAction(card)}
        </article>`,
        )
        .join("")}
    </section>

    <section class="page-section" id="tv-home-bento">
      <div class="page-container">
        <h2 class="section-heading reveal">${esc(page.bento.title)}</h2>
        <div class="tv-home-bento">
          ${page.bento.items
            .map(
              (item) => `
            <article class="tv-home-bento__item${item.tall ? " tv-home-bento__item--tall" : ""} reveal">
              <div class="tv-home-bento__media">${esc(item.mediaLabel)}</div>
              <h3 class="tv-home-bento__title">${esc(item.title)}</h3>
              <p class="tv-home-bento__text">${esc(item.text)}</p>
              ${renderCardAction(item)}
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    ${renderCarousel("tv-home-carousel", page.carousel.title, "", page.carousel.cards)}
  `;
}

function renderEntertainment(page) {
  return `
    ${renderStickyHeader("entertainment")}

    <section class="page-section" id="entertainment-bundle">
      <div class="page-container--narrow">
        <div class="entertainment-bundle">
          <p class="entertainment-bundle__eyebrow reveal">${esc(page.bundle.eyebrow)}</p>
          <h1 class="entertainment-bundle__title reveal">${esc(page.bundle.title)}</h1>
          <p class="entertainment-bundle__text reveal">${esc(page.bundle.text)}</p>
          <p class="entertainment-bundle__price reveal">${esc(page.bundle.price)}</p>
          <a class="btn btn--primary btn--lg reveal" href="#store" data-page="store">Try Apple One free</a>
        </div>
      </div>
    </section>

    <section class="page-section" id="entertainment-services">
      <div class="page-container">
        <h2 class="section-heading reveal">Explore the services.</h2>
        <div class="entertainment-services">
          ${page.services
            .map(
              (s) => `
            <article class="entertainment-service reveal">
              <div class="entertainment-service__mark">
                <span class="entertainment-service__glyph" aria-hidden="true">${esc(s.glyph)}</span>
                <span>${esc(s.name)}</span>
              </div>
              <p class="entertainment-service__text">${esc(s.text)}</p>
              <a class="entertainment-service__cta" href="#entertainment" data-page="entertainment">${esc(s.cta)}</a>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="page-section" id="entertainment-marquee">
      <div class="page-container">
        <h2 class="section-heading reveal">${esc(page.marquee.title)}</h2>
      </div>
      <div class="entertainment-marquee">
        <div class="entertainment-marquee__track">
          ${[...page.marquee.posters, ...page.marquee.posters]
            .map(
              (title) =>
                `<div class="entertainment-poster">${esc(title)}</div>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderAccessories(page) {
  return `
    ${renderStickyHeader("accessories")}

    <section class="page-section page-section--tight accessories-hero" id="accessories-hero">
      <div class="page-container--narrow">
        <h1 class="accessories-hero__title reveal">${esc(page.hero.title)}</h1>
        <p class="page-subheading reveal" style="margin-top:0">${esc(page.hero.subtitle)}</p>

        <form class="accessories-search reveal" role="search" onsubmit="return false">
          <span class="accessories-search__icon">${SEARCH_SVG}</span>
          <input class="accessories-search__input" id="accessories-search-input" type="search" placeholder="${esc(page.hero.placeholder)}" aria-label="${esc(page.hero.placeholder)}" autocomplete="off">
        </form>

        <div class="accessories-tabs reveal" role="tablist">
          ${page.tabs
            .map(
              (t, i) =>
                `<button type="button" class="accessories-tabs__btn${i === 0 ? " is-active" : ""}" data-accessories-tab="${esc(t.id)}" role="tab" aria-selected="${i === 0}">${esc(t.label)}</button>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="page-section page-section--tight" id="accessories-grid">
      <div class="page-container">
        <div class="accessories-grid">
          ${page.products
            .map(
              (p) => `
            <article class="accessories-item reveal" data-group="${esc(p.group)}" data-search="${esc(p.title + " " + p.category)}">
              <div class="accessories-item__media">${esc(p.mediaLabel)}</div>
              <h3 class="accessories-item__title">${esc(p.title)}</h3>
              <p class="accessories-item__price">${esc(p.price)}</p>
              ${p.colors && p.colors.length ? renderColorSwatches(p.colors) : ""}
            </article>`,
            )
            .join("")}
        </div>
        <p class="accessories-empty" id="accessories-empty">No accessories match your search.</p>
      </div>
    </section>
  `;
}

function renderSupport(page) {
  return `
    ${renderStickyHeader("support")}

    <section class="page-section page-section--tight support-hero" id="support-hero">
      <div class="page-container--narrow">
        <h1 class="support-hero__title reveal">${esc(page.hero.title)}</h1>
        <p class="support-hero__subtitle reveal">${esc(page.hero.subtitle)}</p>
      </div>
    </section>

    <section class="page-section page-section--tight" id="support-products">
      <div class="page-container">
        <div class="support-products">
          ${page.products
            .map(
              (p) => `
            <a class="support-product reveal" href="#support" data-page="support">
              <span class="support-product__icon">${esc(p.icon)}</span>
              <span class="support-product__label">${esc(p.label)}</span>
            </a>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="page-section page-section--tight" id="support-actions">
      <div class="page-container">
        <div class="support-actions">
          ${page.actions
            .map(
              (a) => `
            <article class="support-action reveal">
              <div class="support-action__icon" aria-hidden="true">${esc(a.icon)}</div>
              <h3 class="support-action__title">${esc(a.title)}</h3>
              <p class="support-action__text">${esc(a.text)}</p>
            </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="page-section" id="support-topics">
      <div class="page-container--narrow">
        <div class="support-topics">
          <h2 class="support-topics__title reveal">${esc(page.topics.title)}</h2>
          <form class="support-topics__search reveal" role="search" onsubmit="return false">
            <span class="support-topics__icon">${SEARCH_SVG}</span>
            <input class="support-topics__input" id="support-topics-input" type="search" placeholder="${esc(page.topics.searchPlaceholder)}" aria-label="${esc(page.topics.searchPlaceholder)}" autocomplete="off">
          </form>
          <div class="support-topics__list">
            ${page.topics.items
              .map(
                (t) => `
              <div class="support-topics__item" data-topic="${esc(t)}">
                <a class="support-topics__link" href="#support" data-page="support">
                  <span>${esc(t)}</span>
                  <span class="support-topics__arrow" aria-hidden="true">→</span>
                </a>
              </div>`,
              )
              .join("")}
          </div>
          <p class="support-topics__empty" id="support-topics-empty">No topics match your search.</p>
        </div>
      </div>
    </section>
  `;
}

const RENDERERS = {
  store: renderStore,
  mac: renderMac,
  ipad: renderIpad,
  iphone: renderIphone,
  watch: renderWatch,
  vision: renderVision,
  airpods: renderAirPods,
  "tv-home": renderTvHome,
  entertainment: renderEntertainment,
  accessories: renderAccessories,
  support: renderSupport,
};

// ----------------------------------------------------------------------------
// ROUTER
// ----------------------------------------------------------------------------
let currentPage = null;

function renderPage(pageId) {
  const app = document.getElementById("app");
  const page = PAGES[pageId];
  const renderer = RENDERERS[pageId];
  if (!app || !page || !renderer) return;

  const html = `
    <div class="page ${pageId}-page">
      ${renderer(page)}
    </div>
  `;
  app.innerHTML = html;
}

function navigate(pageId, options = {}) {
  const safe = PAGES[pageId] ? pageId : "store";
  if (safe === currentPage && !options.force) return;

  closeAllDrawers();
  renderPage(safe);
  currentPage = safe;

  if (!options.skipHash && location.hash !== `#${safe}`) {
    history.replaceState(null, "", `#${safe}`);
  }

  // Smooth-scroll to top after new page mounts
  window.scrollTo({ top: 0, behavior: options.instant ? "auto" : "smooth" });

  // Re-bind page-scoped interactions
  initPageInteractions();
}

// ----------------------------------------------------------------------------
// GLOBAL CLICK DELEGATION FOR SPA ROUTES
// ----------------------------------------------------------------------------
function bindGlobalNavigation() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-page]");
    if (!link) return;

    const pageId = link.dataset.page;
    if (!PAGES[pageId]) return;

    event.preventDefault();
    navigate(pageId);
  });

  window.addEventListener("hashchange", () => {
    const pageId = location.hash.replace(/^#/, "");
    if (PAGES[pageId] && pageId !== currentPage) {
      navigate(pageId, { skipHash: true, instant: true });
    }
  });
}

// ----------------------------------------------------------------------------
// BOOT
// ----------------------------------------------------------------------------
function boot() {
  initNavigation();
  bindGlobalNavigation();

  const initialHash = location.hash.replace(/^#/, "");
  const initialPage = PAGES[initialHash] ? initialHash : "store";
  navigate(initialPage, { instant: true, force: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

// Export for potential external integration
export { navigate };
