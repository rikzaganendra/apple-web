// ============================================================================
// JS/DATA.JS
// Structured content data for all 11 Apple pages + mega menu + chapter navs
// + sticky product headers + footer directory. Pure data only (no DOM access,
// no side effects). Consumed by app.js, nav.js, and interactions.js.
// ============================================================================

export const SITE = {
  brand: "Apple",
  copyright: "Copyright © 2025 Apple Inc. All rights reserved.",
  locale: "United States",
  pageIds: [
    "store",
    "mac",
    "ipad",
    "iphone",
    "watch",
    "vision",
    "airpods",
    "tv-home",
    "entertainment",
    "accessories",
    "support",
  ],
};

// Helper to generate a consistent placeholder label from a short name.
export const PH = (label) => `[ ${label} Placeholder ]`;

// ============================================================================
// MEGA MENU (nav drawer content per top-level category)
// ============================================================================
export const MEGA_MENU = {
  store: {
    columns: [
      {
        heading: "Shop",
        items: [
          { label: "Shop the Latest", page: "store" },
          { label: "Mac", page: "mac" },
          { label: "iPad", page: "ipad" },
          { label: "iPhone", page: "iphone" },
          { label: "Apple Watch", page: "watch" },
          { label: "Apple Vision Pro", page: "vision" },
          { label: "AirPods", page: "airpods" },
          { label: "Accessories", page: "accessories" },
        ],
      },
      {
        heading: "Quick Links",
        items: [
          { label: "Find a Store", page: "store" },
          { label: "Order Status", page: "support" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
      {
        heading: "Shop Special Stores",
        items: [
          { label: "Certified Refurbished", page: "store" },
          { label: "Education", page: "store" },
          { label: "Business", page: "store" },
          { label: "Veterans and Military", page: "store" },
          { label: "Government", page: "store" },
        ],
      },
    ],
  },

  mac: {
    columns: [
      {
        heading: "Explore Mac",
        items: [
          { label: "Explore All Mac", page: "mac" },
          { label: "MacBook Air", page: "mac" },
          { label: "MacBook Pro", page: "mac" },
          { label: "iMac", page: "mac" },
          { label: "Mac mini", page: "mac" },
          { label: "Mac Studio", page: "mac" },
          { label: "Mac Pro", page: "mac" },
          { label: "Displays", page: "mac" },
        ],
      },
      {
        heading: "Shop Mac",
        items: [
          { label: "Shop Mac", page: "mac" },
          { label: "Mac Accessories", page: "accessories" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
      {
        heading: "More from Mac",
        items: [
          { label: "Mac Support", page: "support" },
          { label: "AppleCare+ for Mac", page: "support" },
          { label: "macOS", page: "mac" },
          { label: "Apps by Apple", page: "mac" },
          { label: "Continuity", page: "mac" },
        ],
      },
    ],
  },

  ipad: {
    columns: [
      {
        heading: "Explore iPad",
        items: [
          { label: "Explore All iPad", page: "ipad" },
          { label: "iPad Pro", page: "ipad" },
          { label: "iPad Air", page: "ipad" },
          { label: "iPad", page: "ipad" },
          { label: "iPad mini", page: "ipad" },
          { label: "Apple Pencil", page: "ipad" },
          { label: "Keyboards", page: "ipad" },
        ],
      },
      {
        heading: "Shop iPad",
        items: [
          { label: "Shop iPad", page: "ipad" },
          { label: "iPad Accessories", page: "accessories" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
      {
        heading: "More from iPad",
        items: [
          { label: "iPad Support", page: "support" },
          { label: "AppleCare+ for iPad", page: "support" },
          { label: "iPadOS", page: "ipad" },
          { label: "iCloud+", page: "support" },
          { label: "Apple One", page: "entertainment" },
        ],
      },
    ],
  },

  iphone: {
    columns: [
      {
        heading: "Explore iPhone",
        items: [
          { label: "Explore All iPhone", page: "iphone" },
          { label: "iPhone 16 Pro", page: "iphone" },
          { label: "iPhone 16", page: "iphone" },
          { label: "iPhone 16e", page: "iphone" },
          { label: "iPhone Accessories", page: "accessories" },
          { label: "MagSafe", page: "iphone" },
        ],
      },
      {
        heading: "Shop iPhone",
        items: [
          { label: "Shop iPhone", page: "iphone" },
          { label: "Apple Trade In", page: "store" },
          { label: "Carrier Deals at Apple", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
      {
        heading: "More from iPhone",
        items: [
          { label: "iPhone Support", page: "support" },
          { label: "AppleCare+ for iPhone", page: "support" },
          { label: "iOS 18", page: "iphone" },
          { label: "Apple Pay", page: "support" },
          { label: "iCloud+", page: "support" },
        ],
      },
    ],
  },

  watch: {
    columns: [
      {
        heading: "Explore Watch",
        items: [
          { label: "Explore All Apple Watch", page: "watch" },
          { label: "Apple Watch Series 10", page: "watch" },
          { label: "Apple Watch Ultra 2", page: "watch" },
          { label: "Apple Watch SE", page: "watch" },
          { label: "Bands", page: "watch" },
          { label: "Apple Watch Studio", page: "watch" },
        ],
      },
      {
        heading: "Shop Watch",
        items: [
          { label: "Shop Apple Watch", page: "watch" },
          { label: "Apple Watch Accessories", page: "accessories" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
      {
        heading: "More from Watch",
        items: [
          { label: "Apple Watch Support", page: "support" },
          { label: "AppleCare+ for Apple Watch", page: "support" },
          { label: "watchOS 11", page: "watch" },
          { label: "Apple Fitness+", page: "entertainment" },
          { label: "Apple Health", page: "watch" },
        ],
      },
    ],
  },

  vision: {
    columns: [
      {
        heading: "Explore Vision",
        items: [
          { label: "Explore Apple Vision Pro", page: "vision" },
          { label: "Guided Tour", page: "vision" },
          { label: "Apps and Games", page: "vision" },
          { label: "Accessories", page: "accessories" },
          { label: "visionOS", page: "vision" },
        ],
      },
      {
        heading: "Shop Vision",
        items: [
          { label: "Shop Apple Vision Pro", page: "vision" },
          { label: "Book a Demo", page: "store" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
      {
        heading: "More from Vision",
        items: [
          { label: "Apple Vision Pro Support", page: "support" },
          { label: "AppleCare+ for Vision Pro", page: "support" },
          { label: "Spatial Computing", page: "vision" },
          { label: "Apple Immersive Video", page: "entertainment" },
          { label: "Developer", page: "vision" },
        ],
      },
    ],
  },

  airpods: {
    columns: [
      {
        heading: "Explore AirPods",
        items: [
          { label: "Explore All AirPods", page: "airpods" },
          { label: "AirPods 4", page: "airpods" },
          { label: "AirPods Pro 2", page: "airpods" },
          { label: "AirPods Max", page: "airpods" },
          { label: "AirPods Accessories", page: "accessories" },
        ],
      },
      {
        heading: "Shop AirPods",
        items: [
          { label: "Shop AirPods", page: "airpods" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
          { label: "Engraving", page: "store" },
        ],
      },
      {
        heading: "More from AirPods",
        items: [
          { label: "AirPods Support", page: "support" },
          { label: "AppleCare+ for AirPods", page: "support" },
          { label: "Spatial Audio", page: "airpods" },
          { label: "Apple Music", page: "entertainment" },
          { label: "Find My", page: "support" },
        ],
      },
    ],
  },

  "tv-home": {
    columns: [
      {
        heading: "Explore TV & Home",
        items: [
          { label: "Explore TV & Home", page: "tv-home" },
          { label: "Apple TV 4K", page: "tv-home" },
          { label: "HomePod", page: "tv-home" },
          { label: "HomePod mini", page: "tv-home" },
          { label: "Home App", page: "tv-home" },
        ],
      },
      {
        heading: "Shop TV & Home",
        items: [
          { label: "Shop Apple TV 4K", page: "tv-home" },
          { label: "Shop HomePod", page: "tv-home" },
          { label: "Shop HomePod mini", page: "tv-home" },
          { label: "Siri Remote", page: "accessories" },
          { label: "Apple Trade In", page: "store" },
        ],
      },
      {
        heading: "More from TV & Home",
        items: [
          { label: "Apple TV Support", page: "support" },
          { label: "HomePod Support", page: "support" },
          { label: "AppleCare+", page: "support" },
          { label: "Apple TV app", page: "entertainment" },
          { label: "Apple Music", page: "entertainment" },
        ],
      },
    ],
  },

  entertainment: {
    columns: [
      {
        heading: "Explore Entertainment",
        items: [
          { label: "Explore Entertainment", page: "entertainment" },
          { label: "Apple One", page: "entertainment" },
          { label: "Apple TV+", page: "entertainment" },
          { label: "Apple Music", page: "entertainment" },
          { label: "Apple Arcade", page: "entertainment" },
          { label: "Apple Fitness+", page: "entertainment" },
          { label: "Apple News+", page: "entertainment" },
        ],
      },
      {
        heading: "Support",
        items: [
          { label: "Apple TV+ Support", page: "support" },
          { label: "Apple Music Support", page: "support" },
          { label: "Apple Arcade Support", page: "support" },
          { label: "Apple One Support", page: "support" },
          { label: "Billing & Subscriptions", page: "support" },
        ],
      },
      {
        heading: "Quick Links",
        items: [
          { label: "Redeem Gift Card", page: "store" },
          { label: "Apple Gift Card", page: "store" },
          { label: "Apple TV app", page: "entertainment" },
          { label: "Family Sharing", page: "support" },
          { label: "Apple Podcasts", page: "entertainment" },
        ],
      },
    ],
  },

  accessories: {
    columns: [
      {
        heading: "Shop Accessories",
        items: [
          { label: "Shop All Accessories", page: "accessories" },
          { label: "Mac", page: "accessories" },
          { label: "iPad", page: "accessories" },
          { label: "iPhone", page: "accessories" },
          { label: "Apple Watch", page: "accessories" },
          { label: "AirPods", page: "accessories" },
          { label: "TV & Home", page: "accessories" },
        ],
      },
      {
        heading: "Explore Accessories",
        items: [
          { label: "Made by Apple", page: "accessories" },
          { label: "Beats by Dr. Dre", page: "accessories" },
          { label: "AirTag", page: "accessories" },
          { label: "Cases & Protection", page: "accessories" },
          { label: "Charging", page: "accessories" },
        ],
      },
      {
        heading: "Quick Links",
        items: [
          { label: "Find a Store", page: "store" },
          { label: "Order Status", page: "support" },
          { label: "Apple Trade In", page: "store" },
          { label: "Financing", page: "store" },
          { label: "Personal Setup", page: "store" },
        ],
      },
    ],
  },

  support: {
    columns: [
      {
        heading: "Explore Support",
        items: [
          { label: "iPhone", page: "support" },
          { label: "Mac", page: "support" },
          { label: "iPad", page: "support" },
          { label: "Watch", page: "support" },
          { label: "AirPods", page: "support" },
          { label: "Music", page: "support" },
          { label: "TV", page: "support" },
        ],
      },
      {
        heading: "Get Help",
        items: [
          { label: "Community", page: "support" },
          { label: "Check Coverage", page: "support" },
          { label: "Repair", page: "support" },
          { label: "Contact Us", page: "support" },
          { label: "Apple Support Videos", page: "support" },
        ],
      },
      {
        heading: "Helpful Topics",
        items: [
          { label: "Apple ID & Password", page: "support" },
          { label: "Billing & Subscriptions", page: "support" },
          { label: "Find My", page: "support" },
          { label: "Accessibility", page: "support" },
          { label: "Safety & Security", page: "support" },
        ],
      },
    ],
  },
};

// ============================================================================
// CHAPTER NAVS (used by Mac, iPad, iPhone, Watch, AirPods)
// ============================================================================
export const CHAPTER_NAV = {
  mac: [
    { label: "MacBook Air", icon: "MBA", anchor: "#mac-lineup" },
    { label: "MacBook Pro", icon: "MBP", anchor: "#mac-lineup" },
    { label: "iMac", icon: "iMac", anchor: "#mac-lineup" },
    { label: "Mac mini", icon: "mini", anchor: "#mac-lineup" },
    { label: "Mac Studio", icon: "Std", anchor: "#mac-lineup" },
    { label: "Mac Pro", icon: "Pro", anchor: "#mac-lineup" },
    { label: "Compare", icon: "Cmp", anchor: "#mac-lineup" },
    { label: "Shop Mac", icon: "Shop", anchor: "#mac-hero" },
  ],
  ipad: [
    { label: "iPad Pro", icon: "Pro", anchor: "#ipad-lineup" },
    { label: "iPad Air", icon: "Air", anchor: "#ipad-lineup" },
    { label: "iPad", icon: "iPad", anchor: "#ipad-lineup" },
    { label: "iPad mini", icon: "mini", anchor: "#ipad-lineup" },
    { label: "Apple Pencil", icon: "Pncl", anchor: "#ipad-bento" },
    { label: "Keyboards", icon: "Keys", anchor: "#ipad-bento" },
    { label: "Compare", icon: "Cmp", anchor: "#ipad-lineup" },
  ],
  iphone: [
    { label: "iPhone 16 Pro", icon: "16P", anchor: "#iphone-lineup" },
    { label: "iPhone 16", icon: "16", anchor: "#iphone-lineup" },
    { label: "iPhone 16e", icon: "16e", anchor: "#iphone-lineup" },
    { label: "Compare", icon: "Cmp", anchor: "#iphone-lineup" },
    { label: "Accessories", icon: "Acc", anchor: "#iphone-bento" },
    { label: "AirTag", icon: "Tag", anchor: "#iphone-bento" },
    { label: "Shop iPhone", icon: "Shop", anchor: "#iphone-hero" },
  ],
  watch: [
    { label: "Series 10", icon: "S10", anchor: "#watch-lineup" },
    { label: "Ultra 2", icon: "Ultra", anchor: "#watch-lineup" },
    { label: "SE", icon: "SE", anchor: "#watch-lineup" },
    { label: "Bands", icon: "Band", anchor: "#watch-studio" },
    { label: "Apple Watch Studio", icon: "Studio", anchor: "#watch-studio" },
    { label: "Compare", icon: "Cmp", anchor: "#watch-lineup" },
  ],
  airpods: [
    { label: "AirPods 4", icon: "AP4", anchor: "#airpods-compare" },
    { label: "AirPods Pro 2", icon: "Pro", anchor: "#airpods-compare" },
    { label: "AirPods Max", icon: "Max", anchor: "#airpods-compare" },
    { label: "Compare", icon: "Cmp", anchor: "#airpods-compare" },
    { label: "Shop AirPods", icon: "Shop", anchor: "#airpods-hero" },
  ],
};

// ============================================================================
// STICKY PRODUCT HEADERS (local, per page)
// ============================================================================
export const STICKY_HEADERS = {
  store: {
    title: "Store",
    nav: [
      { label: "Shop", anchor: "#store-hero" },
      { label: "The Latest", anchor: "#store-latest" },
      { label: "Help", anchor: "#store-help" },
      { label: "Difference", anchor: "#store-difference" },
    ],
    buy: null,
  },
  mac: {
    title: "Mac",
    nav: [
      { label: "Overview", anchor: "#mac-hero" },
      { label: "Lineup", anchor: "#mac-lineup" },
      { label: "Compare", anchor: "#mac-lineup" },
      { label: "Accessories", anchor: "#mac-significant" },
    ],
    buy: "Buy Mac",
  },
  ipad: {
    title: "iPad",
    nav: [
      { label: "Overview", anchor: "#ipad-hero" },
      { label: "Lineup", anchor: "#ipad-lineup" },
      { label: "Accessories", anchor: "#ipad-bento" },
      { label: "Compare", anchor: "#ipad-lineup" },
    ],
    buy: "Buy iPad",
  },
  iphone: {
    title: "iPhone",
    nav: [
      { label: "Overview", anchor: "#iphone-hero" },
      { label: "Camera", anchor: "#iphone-camera" },
      { label: "Lineup", anchor: "#iphone-lineup" },
      { label: "Accessories", anchor: "#iphone-bento" },
    ],
    buy: "Buy iPhone",
  },
  watch: {
    title: "Watch",
    nav: [
      { label: "Overview", anchor: "#watch-hero" },
      { label: "Health", anchor: "#watch-health" },
      { label: "Studio", anchor: "#watch-studio" },
      { label: "Lineup", anchor: "#watch-lineup" },
    ],
    buy: "Buy Watch",
  },
  vision: {
    title: "Vision Pro",
    nav: [
      { label: "Overview", anchor: "#vision-curtain" },
      { label: "Experience", anchor: "#vision-scrolly" },
      { label: "Technology", anchor: "#vision-pills" },
      { label: "Buy", anchor: "#vision-curtain" },
    ],
    buy: "Buy Vision Pro",
  },
  airpods: {
    title: "AirPods",
    nav: [
      { label: "Overview", anchor: "#airpods-hero" },
      { label: "Audio", anchor: "#airpods-audio" },
      { label: "Noise Control", anchor: "#airpods-noise" },
      { label: "Compare", anchor: "#airpods-compare" },
    ],
    buy: "Buy AirPods",
  },
  "tv-home": {
    title: "TV & Home",
    nav: [
      { label: "Overview", anchor: "#tv-home-hero" },
      { label: "Apple TV 4K", anchor: "#tv-home-hero" },
      { label: "HomePod", anchor: "#tv-home-hero" },
      { label: "Smart Home", anchor: "#tv-home-bento" },
    ],
    buy: "Shop",
  },
  entertainment: {
    title: "Entertainment",
    nav: [
      { label: "Apple One", anchor: "#entertainment-bundle" },
      { label: "Services", anchor: "#entertainment-services" },
      { label: "Now Streaming", anchor: "#entertainment-marquee" },
    ],
    buy: null,
  },
  accessories: {
    title: "Accessories",
    nav: [
      { label: "Browse All", anchor: "#accessories-hero" },
      { label: "By Product", anchor: "#accessories-grid" },
      { label: "By Category", anchor: "#accessories-grid" },
    ],
    buy: null,
  },
  support: {
    title: "Support",
    nav: [
      { label: "Products", anchor: "#support-products" },
      { label: "Quick Help", anchor: "#support-actions" },
      { label: "Topics", anchor: "#support-topics" },
    ],
    buy: null,
  },
};

// ============================================================================
// PAGE DATA — 11 PAGES
// ============================================================================
export const PAGES = {
  // --------------------------------------------------------------------------
  // 1 · STORE
  // --------------------------------------------------------------------------
  store: {
    id: "store",
    title: "Store",
    hero: {
      titlePrefix: "Store.",
      titleEmphasis: "The best way to buy the products you love.",
      aside: {
        title: "Need shopping help?",
        text: "Talk to an Apple Specialist and get expert advice about the right product for you.",
        link: { label: "Ask an Apple Specialist", href: "#support" },
      },
    },
    shelf: [
      { label: "Mac", icon: "Mac" },
      { label: "iPad", icon: "iPad" },
      { label: "iPhone", icon: "iPhone" },
      { label: "Watch", icon: "Watch" },
      { label: "Vision", icon: "Vision" },
      { label: "AirPods", icon: "AirPods" },
      { label: "TV & Home", icon: "TV" },
      { label: "Accessories", icon: "Acc" },
      { label: "Gift Card", icon: "Card" },
      { label: "Trade In", icon: "Trade" },
    ],
    carousels: [
      {
        id: "store-latest",
        title: "The latest.",
        subtitle: "Take a look at what’s new right now.",
        cards: [
          {
            mediaLabel: PH("iPhone 16 Pro"),
            title: "iPhone 16 Pro",
            text: "Titanium design. A18 Pro chip. The most advanced iPhone ever.",
          },
          {
            mediaLabel: PH("MacBook Pro M4"),
            title: "MacBook Pro M4",
            text: "The most advanced chips ever in a notebook. Available now.",
          },
          {
            mediaLabel: PH("iPad Pro M4"),
            title: "iPad Pro M4",
            text: "Impossibly thin. Incredibly powerful. The ultimate iPad experience.",
          },
          {
            mediaLabel: PH("Apple Watch Series 10"),
            title: "Watch Series 10",
            text: "Thinnest design. Biggest display. The future of health on your wrist.",
          },
          {
            mediaLabel: PH("AirPods 4"),
            title: "AirPods 4",
            text: "A completely redesigned audio experience with Active Noise Cancellation.",
          },
        ],
      },
      {
        id: "store-help",
        title: "Help is here.",
        subtitle: "Whenever and however you need it.",
        cards: [
          {
            mediaLabel: PH("Shop with a Specialist"),
            title: "Shop with a Specialist",
            text: "One-on-one guidance from an Apple Specialist over video.",
          },
          {
            mediaLabel: PH("Apple Store App"),
            title: "Apple Store App",
            text: "Shop, compare, and get help — all in the palm of your hand.",
          },
          {
            mediaLabel: PH("Personal Setup"),
            title: "Personal Setup",
            text: "Let us help you set up your new device, online or in a store.",
          },
          {
            mediaLabel: PH("Apple Trade In"),
            title: "Apple Trade In",
            text: "Trade in your current device and get credit toward a new one.",
          },
        ],
      },
      {
        id: "store-difference",
        title: "The Apple Store difference.",
        subtitle: "Even more reasons to shop with us.",
        cards: [
          {
            mediaLabel: PH("Free Delivery"),
            title: "Free Delivery",
            text: "Free delivery on every order, and easy returns within 14 days.",
          },
          {
            mediaLabel: PH("Apple Card"),
            title: "Apple Card",
            text: "Get up to 3% Daily Cash back on every purchase with Apple Card.",
          },
          {
            mediaLabel: PH("Expert Advice"),
            title: "Expert Advice",
            text: "Talk to a Specialist online or book an in-store session anytime.",
          },
          {
            mediaLabel: PH("AppleCare+"),
            title: "AppleCare+",
            text: "Protect your new device with coverage for accidents and more.",
          },
        ],
      },
    ],
    quickLinks: [
      { label: "Find a Store", page: "store" },
      { label: "Order Status", page: "support" },
      { label: "Shopping Help", page: "support" },
      { label: "Returns", page: "support" },
    ],
  },

  // --------------------------------------------------------------------------
  // 2 · MAC
  // --------------------------------------------------------------------------
  mac: {
    id: "mac",
    title: "Mac",
    hero: {
      title: "Mac",
      subtitle: "If you can dream it, Mac can do it.",
      mediaLabel: PH("MacBook Pro M4 — Ambient Hero"),
      controls: {
        playLabel: "Play ambient video",
        pauseLabel: "Pause ambient video",
      },
    },
    getToKnow: {
      title: "Get to know Mac.",
      cards: [
        {
          mediaLabel: PH("macOS Sequoia"),
          title: "macOS Sequoia",
          text: "A powerful new way to work, create, and play — with Continuity at the core.",
        },
        {
          mediaLabel: PH("Apple Silicon M4"),
          title: "Apple Silicon M4",
          text: "The M4 family brings incredible performance and efficiency to every Mac.",
        },
        {
          mediaLabel: PH("Continuity"),
          title: "Continuity",
          text: "Hand off tasks between Mac and iPhone, iPad, or Apple Watch seamlessly.",
        },
        {
          mediaLabel: PH("Built for Privacy"),
          title: "Built for Privacy",
          text: "Advanced security and privacy features that work behind the scenes.",
        },
      ],
    },
    lineup: {
      title: "Explore the lineup.",
      subtitle: "Find the Mac that’s right for you.",
      tabs: [
        { id: "laptops", label: "Laptops" },
        { id: "desktops", label: "Desktops" },
        { id: "displays", label: "Displays" },
      ],
      products: [
        {
          tab: "laptops",
          name: "MacBook Air 13”",
          mediaLabel: PH("MacBook Air 13” M4"),
          price: "From $999 or $83.25/mo. for 12 mo.",
          colors: [
            { name: "Midnight", hex: "#2c2c2e" },
            { name: "Starlight", hex: "#e6e2d8" },
            { name: "Space Gray", hex: "#7d7e80" },
            { name: "Silver", hex: "#e3e4e6" },
          ],
        },
        {
          tab: "laptops",
          name: "MacBook Air 15”",
          mediaLabel: PH("MacBook Air 15” M4"),
          price: "From $1,199 or $99.91/mo. for 12 mo.",
          colors: [
            { name: "Midnight", hex: "#2c2c2e" },
            { name: "Starlight", hex: "#e6e2d8" },
            { name: "Space Gray", hex: "#7d7e80" },
            { name: "Silver", hex: "#e3e4e6" },
          ],
        },
        {
          tab: "laptops",
          name: "MacBook Pro 14”",
          mediaLabel: PH("MacBook Pro 14” M4 Pro/Max"),
          price: "From $1,599 or $133.25/mo. for 12 mo.",
          colors: [
            { name: "Space Black", hex: "#1d1d1f" },
            { name: "Silver", hex: "#e3e4e6" },
          ],
        },
        {
          tab: "laptops",
          name: "MacBook Pro 16”",
          mediaLabel: PH("MacBook Pro 16” M4 Max"),
          price: "From $2,499 or $208.25/mo. for 12 mo.",
          colors: [
            { name: "Space Black", hex: "#1d1d1f" },
            { name: "Silver", hex: "#e3e4e6" },
          ],
        },
        {
          tab: "desktops",
          name: "iMac 24”",
          mediaLabel: PH("iMac 24” M4"),
          price: "From $1,299 or $108.25/mo. for 12 mo.",
          colors: [
            { name: "Blue", hex: "#4671b4" },
            { name: "Green", hex: "#5b8b5a" },
            { name: "Pink", hex: "#e2a8b0" },
            { name: "Silver", hex: "#e3e4e6" },
            { name: "Yellow", hex: "#e9c965" },
            { name: "Orange", hex: "#e1854b" },
            { name: "Purple", hex: "#8a7bb9" },
          ],
        },
        {
          tab: "desktops",
          name: "Mac mini",
          mediaLabel: PH("Mac mini M4"),
          price: "From $599 or $49.91/mo. for 12 mo.",
          colors: [{ name: "Silver", hex: "#e3e4e6" }],
        },
        {
          tab: "desktops",
          name: "Mac Studio",
          mediaLabel: PH("Mac Studio M4 Max/Ultra"),
          price: "From $1,999 or $166.58/mo. for 12 mo.",
          colors: [{ name: "Silver", hex: "#e3e4e6" }],
        },
        {
          tab: "desktops",
          name: "Mac Pro",
          mediaLabel: PH("Mac Pro M4 Ultra"),
          price: "From $6,999 or $583.25/mo. for 12 mo.",
          colors: [{ name: "Silver", hex: "#e3e4e6" }],
        },
        {
          tab: "displays",
          name: "Studio Display",
          mediaLabel: PH("Studio Display 27”"),
          price: "From $1,599 or $133.25/mo. for 12 mo.",
          colors: [{ name: "Silver", hex: "#e3e4e6" }],
        },
        {
          tab: "displays",
          name: "Pro Display XDR",
          mediaLabel: PH("Pro Display XDR 32”"),
          price: "From $4,999 or $416.58/mo. for 12 mo.",
          colors: [{ name: "Silver", hex: "#e3e4e6" }],
        },
      ],
    },
    significantOthers: {
      title: "Significant others.",
      subtitle: "Mac works even better with these.",
      items: [
        {
          title: "Mac + iPhone",
          body: "Answer calls and texts from your Mac, hand off Safari pages, and use Continuity Camera to turn your iPhone into a webcam.",
        },
        {
          title: "Mac + iPad",
          body: "Use Sidecar to extend or mirror your Mac desktop on iPad, then use Universal Control to move between devices with a single keyboard and mouse.",
        },
        {
          title: "Mac + Apple Watch",
          body: "Unlock your Mac automatically with Apple Watch, approve password requests, and pay for purchases with Apple Pay.",
        },
        {
          title: "Mac + AirPods",
          body: "Seamlessly switch audio between Mac, iPhone, and iPad with automatic device switching — no pairing dance required.",
        },
        {
          title: "Mac + Vision Pro",
          body: "Mirror your Mac display inside Apple Vision Pro and work on an infinite canvas of app windows.",
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 3 · IPAD
  // --------------------------------------------------------------------------
  ipad: {
    id: "ipad",
    title: "iPad",
    hero: {
      title: "iPad",
      subtitle: "Touch, draw, and type on one magical device.",
      mediaLabel: PH("iPad Pro M4 — Ambient Hero"),
    },
    getToKnow: {
      title: "Get to know iPad.",
      cards: [
        {
          mediaLabel: PH("iPadOS 18"),
          title: "iPadOS 18",
          text: "A whole new way to work and create, with Math Notes and Apple Intelligence.",
        },
        {
          mediaLabel: PH("Apple Pencil Pro"),
          title: "Apple Pencil Pro",
          text: "Squeeze, barrel roll, and haptic feedback — for a whole new level of precision.",
        },
        {
          mediaLabel: PH("Magic Keyboard"),
          title: "Magic Keyboard",
          text: "A floating cantilever design with a full-size keyboard and a trackpad.",
        },
        {
          mediaLabel: PH("Apple Intelligence"),
          title: "Apple Intelligence",
          text: "Personal, private, and powerful AI built right into iPadOS.",
        },
      ],
    },
    lineup: {
      title: "Explore the lineup.",
      subtitle: "Find the iPad that’s right for you.",
      products: [
        {
          name: "iPad Pro",
          mediaLabel: PH("iPad Pro M4"),
          price: "From $999 or $83.25/mo. for 12 mo.",
          colors: [
            { name: "Silver", hex: "#e3e4e6" },
            { name: "Space Black", hex: "#1d1d1f" },
          ],
        },
        {
          name: "iPad Air",
          mediaLabel: PH("iPad Air M3"),
          price: "From $599 or $49.91/mo. for 12 mo.",
          colors: [
            { name: "Space Gray", hex: "#7d7e80" },
            { name: "Blue", hex: "#4671b4" },
            { name: "Purple", hex: "#8a7bb9" },
            { name: "Starlight", hex: "#e6e2d8" },
          ],
        },
        {
          name: "iPad",
          mediaLabel: PH("iPad (A16)"),
          price: "From $349 or $29.08/mo. for 12 mo.",
          colors: [
            { name: "Silver", hex: "#e3e4e6" },
            { name: "Blue", hex: "#4671b4" },
            { name: "Pink", hex: "#e2a8b0" },
            { name: "Yellow", hex: "#e9c965" },
          ],
        },
        {
          name: "iPad mini",
          mediaLabel: PH("iPad mini (A17 Pro)"),
          price: "From $499 or $41.58/mo. for 12 mo.",
          colors: [
            { name: "Space Gray", hex: "#7d7e80" },
            { name: "Blue", hex: "#4671b4" },
            { name: "Purple", hex: "#8a7bb9" },
            { name: "Starlight", hex: "#e6e2d8" },
          ],
        },
      ],
    },
    bento: [
      {
        mediaLabel: PH("Apple Pencil Pro"),
        title: "Apple Pencil Pro.",
        text: "A magical way to take notes, sketch, and mark up documents — with haptic feedback for a truly tactile feel.",
      },
      {
        mediaLabel: PH("Magic Keyboard for iPad"),
        title: "Magic Keyboard.",
        text: "A floating cantilever design with a full-size keyboard, a trackpad, and a USB-C charging port.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 4 · IPHONE
  // --------------------------------------------------------------------------
  iphone: {
    id: "iphone",
    title: "iPhone",
    hero: {
      title: "iPhone",
      subtitle: "Designed to be loved.",
      mediaLabel: PH("iPhone 16 Pro — Ambient Hero"),
    },
    getToKnow: {
      title: "Get to know iPhone.",
      cards: [
        {
          mediaLabel: PH("Camera Control"),
          title: "Camera Control",
          text: "A new tactile button for fast, precise control of your camera experience.",
        },
        {
          mediaLabel: PH("A18 Pro Chip"),
          title: "A18 Pro chip",
          text: "The fastest chip ever in a smartphone — built for Apple Intelligence.",
        },
        {
          mediaLabel: PH("Apple Intelligence"),
          title: "Apple Intelligence",
          text: "Personal, private AI that helps you write, express yourself, and get things done.",
        },
        {
          mediaLabel: PH("Pro Camera System"),
          title: "Pro Camera System",
          text: "48MP Fusion camera with a 5x Telephoto, plus Macro and Night mode.",
        },
      ],
    },
    camera: {
      title: "Camera. A whole new perspective.",
      text: "From 0.5x Ultra Wide to 5x Telephoto, iPhone gives you a range of focal lengths to frame your world exactly the way you see it.",
      options: [
        {
          id: "0.5",
          label: "0.5x",
          zoom: 1.0,
          stageLabel: PH("Ultra Wide 13mm — Landscape"),
        },
        {
          id: "1",
          label: "1x",
          zoom: 1.35,
          stageLabel: PH("Main 24mm — Landscape"),
        },
        {
          id: "2",
          label: "2x",
          zoom: 1.85,
          stageLabel: PH("2x Telephoto 48mm — Landscape"),
        },
        {
          id: "5",
          label: "5x",
          zoom: 2.8,
          stageLabel: PH("5x Telephoto 120mm — Landscape"),
        },
      ],
    },
    lineup: {
      title: "Explore the lineup.",
      subtitle: "Find the iPhone that’s right for you.",
      products: [
        {
          name: "iPhone 16 Pro",
          mediaLabel: PH("iPhone 16 Pro"),
          price: "From $999 or $41.62/mo. for 24 mo.",
          colors: [
            { name: "Black Titanium", hex: "#1d1d1f" },
            { name: "White Titanium", hex: "#e6e2d8" },
            { name: "Natural Titanium", hex: "#b7b0a4" },
            { name: "Desert Titanium", hex: "#c7a88a" },
          ],
        },
        {
          name: "iPhone 16 Plus",
          mediaLabel: PH("iPhone 16 Plus"),
          price: "From $899 or $37.45/mo. for 24 mo.",
          colors: [
            { name: "Black", hex: "#1d1d1f" },
            { name: "White", hex: "#e3e4e6" },
            { name: "Pink", hex: "#e2a8b0" },
            { name: "Teal", hex: "#4d8f96" },
            { name: "Ultramarine", hex: "#5167a4" },
          ],
        },
        {
          name: "iPhone 16",
          mediaLabel: PH("iPhone 16"),
          price: "From $799 or $33.29/mo. for 24 mo.",
          colors: [
            { name: "Black", hex: "#1d1d1f" },
            { name: "White", hex: "#e3e4e6" },
            { name: "Pink", hex: "#e2a8b0" },
            { name: "Teal", hex: "#4d8f96" },
            { name: "Ultramarine", hex: "#5167a4" },
          ],
        },
        {
          name: "iPhone 16e",
          mediaLabel: PH("iPhone 16e"),
          price: "From $599 or $24.95/mo. for 24 mo.",
          colors: [
            { name: "Black", hex: "#1d1d1f" },
            { name: "White", hex: "#e3e4e6" },
          ],
        },
      ],
    },
    bento: [
      {
        mediaLabel: PH("MagSafe"),
        title: "MagSafe.",
        text: "A snap to attach. A snap to charge. A whole ecosystem of accessories that just click.",
      },
      {
        mediaLabel: PH("AirTag"),
        title: "AirTag.",
        text: "Lose your knack for losing things. Attach AirTag to your keys, wallet, and bag — then find them in Find My.",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 5 · WATCH
  // --------------------------------------------------------------------------
  watch: {
    id: "watch",
    title: "Watch",
    hero: {
      title: "Watch",
      subtitle: "The future of health is on your wrist.",
      mediaLabel: PH("Apple Watch Series 10 — Ambient Hero"),
    },
    health: {
      title: "Health and fitness.",
      subtitle: "Everyday motivation, all day long.",
      cards: [
        {
          mediaLabel: PH("ECG App"),
          title: "ECG app",
          text: "Take an ECG anytime, anywhere — and share the results with your doctor.",
        },
        {
          mediaLabel: PH("Sleep Apnea"),
          title: "Sleep Apnea notifications",
          text: "Get notified of possible signs of sleep apnea — a first for Apple Watch.",
        },
        {
          mediaLabel: PH("Workout App"),
          title: "Workout app",
          text: "Track everything from running and cycling to HIIT and yoga with precision.",
        },
        {
          mediaLabel: PH("Mindfulness"),
          title: "Mindfulness",
          text: "Log your state of mind and reflect on what’s influencing your emotions.",
        },
      ],
    },
    studio: {
      title: "Watch Studio.",
      subtitle: "Mix and match to make it yours.",
      cases: [
        { name: "Silver Aluminum", hex: "#e3e4e6" },
        { name: "Jet Black Aluminum", hex: "#1d1d1f" },
        { name: "Rose Gold Aluminum", hex: "#e2b8b1" },
        { name: "Natural Titanium", hex: "#b7b0a4" },
        { name: "Gold Titanium", hex: "#c7a88a" },
        { name: "Slate Titanium", hex: "#3a3a3c" },
      ],
      bands: [
        { name: "Sport Band — Black", hex: "#1d1d1f" },
        { name: "Sport Band — Ocean Blue", hex: "#2f5a76" },
        { name: "Sport Loop — Pink", hex: "#e2a8b0" },
        { name: "Braided Solo Loop — Natural", hex: "#b7b0a4" },
        { name: "Milanese Loop — Silver", hex: "#d6d7d9" },
        { name: "Leather Link — Umber", hex: "#7d5a3c" },
      ],
      stageFallbackLabel: PH("Apple Watch Series 10 — Custom Studio Preview"),
    },
    lineup: {
      title: "Explore the lineup.",
      subtitle: "Find the Apple Watch that’s right for you.",
      products: [
        {
          name: "Apple Watch Series 10",
          mediaLabel: PH("Apple Watch Series 10"),
          price: "From $399 or $33.25/mo. for 12 mo.",
          colors: [
            { name: "Jet Black", hex: "#1d1d1f" },
            { name: "Rose Gold", hex: "#e2b8b1" },
            { name: "Silver", hex: "#e3e4e6" },
          ],
        },
        {
          name: "Apple Watch Ultra 2",
          mediaLabel: PH("Apple Watch Ultra 2"),
          price: "From $799 or $66.58/mo. for 12 mo.",
          colors: [
            { name: "Natural Titanium", hex: "#b7b0a4" },
            { name: "Black Titanium", hex: "#1d1d1f" },
          ],
        },
        {
          name: "Apple Watch SE",
          mediaLabel: PH("Apple Watch SE"),
          price: "From $249 or $20.75/mo. for 12 mo.",
          colors: [
            { name: "Midnight", hex: "#2c2c2e" },
            { name: "Starlight", hex: "#e6e2d8" },
            { name: "Silver", hex: "#e3e4e6" },
          ],
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 6 · VISION
  // --------------------------------------------------------------------------
  vision: {
    id: "vision",
    title: "Vision",
    curtain: {
      eyebrow: "Apple Vision Pro",
      title: "Welcome to spatial computing.",
      subtitle:
        "The era of spatial computing has arrived. Apple Vision Pro is the most advanced consumer electronics device ever created.",
      stageLabel: PH("Apple Vision Pro — Curtain Hero Stage"),
      nextSectionEyebrow: "The experience",
      nextSectionTitle: "Apps come to life around you.",
    },
    scrolly: {
      chapters: [
        {
          num: "01",
          title: "A boundless canvas.",
          text: "Arrange apps anywhere in your space, at any scale. Your workspace is no longer confined to a display — it surrounds you.",
          stageLabel: PH("Boundless Canvas — Spatial Workspace"),
        },
        {
          num: "02",
          title: "Your cinema. Everywhere.",
          text: "Turn any room into a private theater with a screen that feels up to 100 feet wide — with Spatial Audio that places you in the center.",
          stageLabel: PH("Immersive Cinema — Spatial Audio Preview"),
        },
        {
          num: "03",
          title: "Memories, in depth.",
          text: "Relive Spatial Photos and Videos — a new depth of feeling for the moments that matter most, captured right from iPhone.",
          stageLabel: PH("Spatial Memories — Depth Photo Preview"),
        },
      ],
    },
    pills: {
      title: "A breakthrough in every sense.",
      items: [
        {
          title: "Dual micro-OLED displays",
          body: "Two postage-stamp-sized displays deliver more pixels than a 4K TV to each eye for stunning clarity and color.",
        },
        {
          title: "EyeSight",
          body: "A revolutionary front display that reveals your eyes to others — and signals when you’re busy or available.",
        },
        {
          title: "Spatial Audio",
          body: "Audio that surrounds you. Powered by two Audio Straps with six microphones and dual-driver audio pods.",
        },
        {
          title: "M2 + R1",
          body: "M2 drives the experience. R1 streams content to the displays in real time with virtually zero lag.",
        },
        {
          title: "Optic ID",
          body: "A secure authentication system that uses the uniqueness of your iris for privacy and convenience.",
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 7 · AIRPODS
  // --------------------------------------------------------------------------
  airpods: {
    id: "airpods",
    title: "AirPods",
    hero: {
      title: "AirPods",
      subtitle: "A magical listening experience.",
      mediaLabel: PH("AirPods Pro 2 — Ambient Hero"),
    },
    audio: {
      title: "Sound that surrounds you.",
      cards: [
        {
          mediaLabel: PH("Personalized Spatial Audio"),
          title: "Personalized Spatial Audio",
          text: "Sound that adjusts to your ears — for an immersive, theater-like experience.",
        },
        {
          mediaLabel: PH("Adaptive EQ"),
          title: "Adaptive EQ",
          text: "Tunes music to the shape of your ear, so every note sounds exactly right.",
        },
        {
          mediaLabel: PH("Conversation Awareness"),
          title: "Conversation Awareness",
          text: "AirPods Pro lower the volume when you start speaking to someone nearby.",
        },
        {
          mediaLabel: PH("Voice Isolation"),
          title: "Voice Isolation",
          text: "Take calls in windy or noisy environments with crystal-clear voice.",
        },
      ],
    },
    noise: {
      title: "Noise control. On your terms.",
      text: "Choose how you want to hear the world with just a press and hold on the stem of your AirPods Pro.",
      options: [
        {
          id: "anc",
          label: "Active Noise Cancellation",
          detail:
            "Block out the world so you can focus on what you’re listening to.",
          stageLabel: PH("Active Noise Cancellation — Quiet Mode"),
        },
        {
          id: "transparency",
          label: "Transparency",
          detail: "Hear the world around you while still enjoying your audio.",
          stageLabel: PH("Transparency — Ambient Audio Mode"),
        },
        {
          id: "adaptive",
          label: "Adaptive Audio",
          detail:
            "Dynamically blends ANC and Transparency to match your environment.",
          stageLabel: PH("Adaptive Audio — Smart Blend Mode"),
        },
      ],
    },
    compare: {
      title: "Compare AirPods models.",
      cards: [
        { mediaLabel: PH("AirPods 4"), title: "AirPods 4", price: "From $129" },
        {
          mediaLabel: PH("AirPods 4 with ANC"),
          title: "AirPods 4 with ANC",
          price: "From $179",
        },
        {
          mediaLabel: PH("AirPods Pro 2"),
          title: "AirPods Pro 2",
          price: "From $249",
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 8 · TV & HOME
  // --------------------------------------------------------------------------
  "tv-home": {
    id: "tv-home",
    title: "TV & Home",
    dual: [
      {
        theme: "dark",
        eyebrow: "Apple TV 4K",
        title: "The Apple experience. Big screen.",
        text: "Cinematic quality, iconic design, and the intuitive Apple experience — all on your biggest screen.",
        mediaLabel: PH("Apple TV 4K — Hero"),
      },
      {
        theme: "light",
        eyebrow: "HomePod",
        title: "Profound sound. Home intelligence.",
        text: "A breakthrough speaker with room-filling sound and Siri built right in — the ultimate home companion.",
        mediaLabel: PH("HomePod — Hero"),
      },
    ],
    bento: {
      title: "A smarter home, made simple.",
      items: [
        {
          tall: true,
          mediaLabel: PH("Home App"),
          title: "The Home app.",
          text: "Control lights, locks, thermostats, and more — all from one beautifully simple app.",
        },
        {
          mediaLabel: PH("Matter & Thread"),
          title: "Matter & Thread.",
          text: "Open standards make every compatible accessory work together — seamlessly.",
        },
        {
          mediaLabel: PH("HomeKit Secure Video"),
          title: "HomeKit Secure Video.",
          text: "See, hear, and speak to anyone at your door — privately and securely.",
        },
        {
          mediaLabel: PH("HomePod mini"),
          title: "HomePod mini.",
          text: "A small speaker with a big personality — and the power of Siri.",
        },
        {
          mediaLabel: PH("Siri"),
          title: "Siri, at home.",
          text: "Ask Siri to set the mood, play music, or turn off the lights — no hands required.",
        },
      ],
    },
    carousel: {
      title: "Complete your home.",
      cards: [
        {
          mediaLabel: PH("HomePod mini — Yellow"),
          title: "HomePod mini",
          text: "Available in a range of gorgeous colors.",
        },
        {
          mediaLabel: PH("Apple TV 4K — 128GB"),
          title: "Apple TV 4K",
          text: "The ultimate cinematic experience at home.",
        },
        {
          mediaLabel: PH("Siri Remote"),
          title: "Siri Remote",
          text: "A seamless navigation experience with a clickpad.",
        },
        {
          mediaLabel: PH("HomePod pair"),
          title: "Stereo Pair",
          text: "Pair two HomePods for incredible room-filling sound.",
        },
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 9 · ENTERTAINMENT
  // --------------------------------------------------------------------------
  entertainment: {
    id: "entertainment",
    title: "Entertainment",
    bundle: {
      eyebrow: "Apple One",
      title: "The best of Apple. In one.",
      text: "Bundle up to six incredible services and save. Enjoy Apple TV+, Apple Music, Apple Arcade, iCloud+, and more — starting from just $19.95 per month.",
      price: "From $19.95/mo.",
    },
    services: [
      {
        glyph: "TV+",
        name: "Apple TV+",
        text: "Award-winning original series, films, and documentaries — from the world’s most creative minds.",
        cta: "Watch now",
      },
      {
        glyph: "Mu",
        name: "Apple Music",
        text: "Over 100 million songs, in Spatial Audio, with lyrics that let you sing along to every word.",
        cta: "Listen now",
      },
      {
        glyph: "Ar",
        name: "Apple Arcade",
        text: "An ever-expanding collection of premium games — no ads, no in-app purchases, always ad-free.",
        cta: "Play now",
      },
    ],
    marquee: {
      title: "Now streaming.",
      posters: [
        "Severance",
        "Silo",
        "Foundation",
        "Slow Horses",
        "Bad Sisters",
        "For All Mankind",
        "Presumed Innocent",
        "Disclaimer",
        "The Studio",
        "Shrinking",
        "Pachinko",
        "Ted Lasso",
      ],
    },
  },

  // --------------------------------------------------------------------------
  // 10 · ACCESSORIES
  // --------------------------------------------------------------------------
  accessories: {
    id: "accessories",
    title: "Accessories",
    hero: {
      title: "Accessories.",
      subtitle: "Made by Apple. Made for Apple.",
      placeholder: "Search accessories",
    },
    tabs: [
      { id: "product", label: "Browse by Product" },
      { id: "category", label: "Browse by Category" },
    ],
    products: [
      {
        group: "product",
        category: "iPhone",
        title: "iPhone 16 Pro Silicone Case",
        price: "$49.00",
        mediaLabel: PH("iPhone 16 Pro Silicone Case"),
        colors: [
          { name: "Lake Green", hex: "#4d8f96" },
          { name: "Denim", hex: "#4671b4" },
          { name: "Stone Gray", hex: "#7d7e80" },
          { name: "Black", hex: "#1d1d1f" },
        ],
      },
      {
        group: "product",
        category: "iPhone",
        title: "MagSafe Charger (1m)",
        price: "$39.00",
        mediaLabel: PH("MagSafe Charger"),
        colors: [],
      },
      {
        group: "product",
        category: "iPhone",
        title: "AirTag 4 Pack",
        price: "$99.00",
        mediaLabel: PH("AirTag 4 Pack"),
        colors: [],
      },
      {
        group: "product",
        category: "Mac",
        title: "Magic Keyboard with Touch ID",
        price: "$149.00",
        mediaLabel: PH("Magic Keyboard with Touch ID"),
        colors: [
          { name: "White", hex: "#e3e4e6" },
          { name: "Black", hex: "#1d1d1f" },
        ],
      },
      {
        group: "product",
        category: "Mac",
        title: "Studio Display",
        price: "$1,599.00",
        mediaLabel: PH("Studio Display"),
        colors: [],
      },
      {
        group: "product",
        category: "iPad",
        title: "Apple Pencil Pro",
        price: "$129.00",
        mediaLabel: PH("Apple Pencil Pro"),
        colors: [],
      },
      {
        group: "product",
        category: "iPad",
        title: "Magic Keyboard for iPad",
        price: "$299.00",
        mediaLabel: PH("Magic Keyboard for iPad"),
        colors: [
          { name: "Black", hex: "#1d1d1f" },
          { name: "White", hex: "#e3e4e6" },
        ],
      },
      {
        group: "product",
        category: "Watch",
        title: "Sport Loop — Ocean Blue",
        price: "$49.00",
        mediaLabel: PH("Sport Loop — Ocean Blue"),
        colors: [
          { name: "Ocean Blue", hex: "#2f5a76" },
          { name: "Pink", hex: "#e2a8b0" },
          { name: "Natural", hex: "#b7b0a4" },
        ],
      },
      {
        group: "product",
        category: "AirPods",
        title: "AirPods Pro 2 with MagSafe Case",
        price: "$249.00",
        mediaLabel: PH("AirPods Pro 2"),
        colors: [],
      },
      {
        group: "product",
        category: "TV & Home",
        title: "Siri Remote",
        price: "$59.00",
        mediaLabel: PH("Siri Remote"),
        colors: [],
      },
      {
        group: "category",
        category: "Cases & Protection",
        title: "All Cases & Protection",
        price: "From $29.00",
        mediaLabel: PH("Cases & Protection"),
        colors: [],
      },
      {
        group: "category",
        category: "Charging",
        title: "All Charging",
        price: "From $19.00",
        mediaLabel: PH("Charging"),
        colors: [],
      },
      {
        group: "category",
        category: "Audio",
        title: "All Audio",
        price: "From $129.00",
        mediaLabel: PH("Audio"),
        colors: [],
      },
      {
        group: "category",
        category: "Watches",
        title: "All Bands",
        price: "From $49.00",
        mediaLabel: PH("All Bands"),
        colors: [],
      },
      {
        group: "category",
        category: "Photography",
        title: "All Photography",
        price: "From $19.00",
        mediaLabel: PH("Photography"),
        colors: [],
      },
      {
        group: "category",
        category: "Home",
        title: "All Smart Home",
        price: "From $29.00",
        mediaLabel: PH("Smart Home"),
        colors: [],
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 11 · SUPPORT
  // --------------------------------------------------------------------------
  support: {
    id: "support",
    title: "Support",
    hero: {
      title: "Apple Support.",
      subtitle:
        "Get help, learn more, and make the most of your Apple products.",
    },
    products: [
      { label: "iPhone", icon: "iPhone" },
      { label: "Mac", icon: "Mac" },
      { label: "iPad", icon: "iPad" },
      { label: "Watch", icon: "Watch" },
      { label: "AirPods", icon: "AirPods" },
      { label: "Vision", icon: "Vision" },
      { label: "TV & Home", icon: "TV" },
    ],
    actions: [
      {
        icon: "🔑",
        title: "Password & Apple ID",
        text: "Reset your password, update your account, or regain access to your Apple ID.",
      },
      {
        icon: "🛠️",
        title: "Repair",
        text: "Schedule a repair for your device with an Apple Authorized Service Provider.",
      },
      {
        icon: "💳",
        title: "Billing & Subscriptions",
        text: "Manage your subscriptions, update billing, or view your purchase history.",
      },
    ],
    topics: {
      title: "Browse help topics.",
      searchPlaceholder: "Search help topics",
      items: [
        "iPhone — Battery & Charging",
        "iPhone — Screen & Display",
        "Mac — Startup & Login",
        "Mac — Software Updates",
        "iPad — Apple Pencil & Keyboards",
        "Watch — Pairing & Setup",
        "Watch — Fitness Tracking",
        "AirPods — Pairing & Connectivity",
        "AirPods — Noise Cancellation",
        "Vision Pro — Setup & Calibration",
        "Apple TV — Remote & Setup",
        "HomePod — Setup & Audio",
        "Apple ID — Sign In & Security",
        "Billing — Subscriptions & Purchases",
        "Find My — Setup & Use",
      ],
    },
  },
};

// ============================================================================
// FOOTER DIRECTORY (used by index.html markup, mirrored here for convenience)
// ============================================================================
export const FOOTER_DIRECTORY = [
  {
    title: "Shop and Learn",
    items: [
      { label: "Store", page: "store" },
      { label: "Mac", page: "mac" },
      { label: "iPad", page: "ipad" },
      { label: "iPhone", page: "iphone" },
      { label: "Watch", page: "watch" },
      { label: "Vision", page: "vision" },
      { label: "AirPods", page: "airpods" },
      { label: "TV & Home", page: "tv-home" },
      { label: "Accessories", page: "accessories" },
    ],
  },
  {
    title: "Services",
    items: [
      { label: "Apple One", page: "entertainment" },
      { label: "Apple TV+", page: "entertainment" },
      { label: "Apple Music", page: "entertainment" },
      { label: "Apple Arcade", page: "entertainment" },
      { label: "iCloud+", page: "support" },
      { label: "Apple Books", page: "support" },
      { label: "App Store", page: "accessories" },
    ],
  },
  {
    title: "Apple Store",
    items: [
      { label: "Find a Store", page: "store" },
      { label: "Genius Bar", page: "support" },
      { label: "Today at Apple", page: "store" },
      { label: "Apple Camp", page: "store" },
      { label: "Order Status", page: "support" },
      { label: "Shopping Help", page: "support" },
    ],
  },
  {
    title: "About Apple",
    items: [
      { label: "Newsroom", page: "store" },
      { label: "Apple Leadership", page: "store" },
      { label: "Career Opportunities", page: "store" },
      { label: "Investors", page: "store" },
      { label: "Ethics & Compliance", page: "store" },
      { label: "Contact Apple", page: "support" },
    ],
  },
];
