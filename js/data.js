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
    id: 'store',
    title: 'Store',
    hero: {
      titlePrefix: 'Store.',
      titleEmphasis: 'The best way to buy the products you love.',
      aside: {
        title: 'Need shopping help?',
        text: 'Talk to an Apple Specialist and get expert advice about the right product for you.',
        link: { label: 'Ask an Apple Specialist', href: '#support' }
      }
    },
    shelf: [
      { label: 'Mac', icon: 'Mac' },
      { label: 'iPad', icon: 'iPad' },
      { label: 'iPhone', icon: 'iPhone' },
      { label: 'Watch', icon: 'Watch' },
      { label: 'Vision', icon: 'Vision' },
      { label: 'AirPods', icon: 'AirPods' },
      { label: 'TV & Home', icon: 'TV' },
      { label: 'Accessories', icon: 'Acc' },
      { label: 'Gift Card', icon: 'Card' },
      { label: 'Trade In', icon: 'Trade' }
    ],
    carousels: [
      {
        id: 'store-latest',
        title: 'The latest.',
        subtitle: 'Take a look at what’s new right now.',
        cards: [
          {
            mediaLabel: PH('iPhone 16 Pro'),
            title: 'iPhone 16 Pro',
            text: 'Titanium design. A18 Pro chip. The most advanced iPhone ever.',
            detail: {
              eyebrow: 'The latest',
              description: 'iPhone 16 Pro pushes the boundaries of what an iPhone can do, with a titanium design that’s remarkably light and incredibly strong, the blazing-fast A18 Pro chip, and a pro camera system that captures stunning detail in any light.',
              specs: [
                '6.3” or 6.9” Super Retina XDR display with ProMotion',
                'A18 Pro chip with 6-core GPU and 16-core Neural Engine',
                '48MP Fusion camera with 5x Telephoto and 48MP Ultra Wide',
                'Camera Control for fast, precise camera adjustments',
                'Up to 33 hours of video playback',
                'USB-C with USB 3 speeds up to 10Gb/s'
              ],
              ctaLabel: 'Buy iPhone 16 Pro',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('MacBook Pro M4'),
            title: 'MacBook Pro M4',
            text: 'The most advanced chips ever in a notebook. Available now.',
            detail: {
              eyebrow: 'The latest',
              description: 'The 14-inch and 16-inch MacBook Pro now feature the M4 family of chips — M4, M4 Pro, and M4 Max — delivering game-changing performance and efficiency for the most demanding workflows.',
              specs: [
                'M4, M4 Pro, or M4 Max chip',
                'Liquid Retina XDR display with up to 1600 nits peak HDR',
                'Up to 24 hours of battery life',
                '12MP Center Stage camera with Desk View',
                'Thunderbolt 5 on M4 Pro and M4 Max models',
                'Available in Space Black and Silver'
              ],
              ctaLabel: 'Buy MacBook Pro',
              ctaPage: 'mac'
            }
          },
          {
            mediaLabel: PH('iPad Pro M4'),
            title: 'iPad Pro M4',
            text: 'Impossibly thin. Incredibly powerful. The ultimate iPad experience.',
            detail: {
              eyebrow: 'The latest',
              description: 'The new iPad Pro is the thinnest Apple product ever — and the most powerful iPad. Featuring the Ultra Retina XDR display with Tandem OLED, the M4 chip, and support for Apple Pencil Pro.',
              specs: [
                '11” or 13” Ultra Retina XDR display with Tandem OLED',
                'M4 chip with 10-core CPU and 10-core GPU',
                'Only 5.1mm thin on the 13-inch model',
                'Supports Apple Pencil Pro and Magic Keyboard',
                '12MP Wide camera with LiDAR Scanner',
                'Available in Silver and Space Black'
              ],
              ctaLabel: 'Buy iPad Pro',
              ctaPage: 'ipad'
            }
          },
          {
            mediaLabel: PH('Apple Watch Series 10'),
            title: 'Apple Watch Series 10',
            text: 'Thinnest design. Biggest display. The future of health on your wrist.',
            detail: {
              eyebrow: 'The latest',
              description: 'Apple Watch Series 10 features the largest display ever on an Apple Watch, an even thinner design, and breakthrough health innovations like sleep apnea notifications.',
              specs: [
                'Largest display ever on an Apple Watch',
                'Up to 30% larger screen area than Series 9',
                'Sleep apnea notifications and ECG app',
                'Fast charging — 80% in just 30 minutes',
                'Water resistance to 50 meters and IP6X dust resistance',
                'Available in Jet Black, Rose Gold, and Silver'
              ],
              ctaLabel: 'Buy Apple Watch Series 10',
              ctaPage: 'watch'
            }
          },
          {
            mediaLabel: PH('AirPods 4'),
            title: 'AirPods 4',
            text: 'A completely redesigned audio experience with Active Noise Cancellation.',
            detail: {
              eyebrow: 'The latest',
              description: 'AirPods 4 deliver incredible audio quality in a completely redesigned, open-ear fit — now available with Active Noise Cancellation for the first time in this form factor.',
              specs: [
                'Redesigned for a more comfortable fit',
                'Personalized Spatial Audio with dynamic head tracking',
                'Up to 30 hours of total listening time with case',
                'USB-C charging case with Find My support',
                'Voice Isolation for clearer calls',
                'Available with or without Active Noise Cancellation'
              ],
              ctaLabel: 'Buy AirPods 4',
              ctaPage: 'airpods'
            }
          },
          {
            mediaLabel: PH('Mac mini M4'),
            title: 'Mac mini M4',
            text: 'The smallest, most capable Mac mini ever built.',
            detail: {
              eyebrow: 'The latest',
              description: 'The all-new Mac mini with M4 and M4 Pro delivers astonishing performance in an incredibly compact 5-inch by 5-inch design that fits in the palm of your hand.',
              specs: [
                'M4 or M4 Pro chip',
                'Only 5 x 5 inches — the most compact Mac desktop yet',
                'Front-facing USB-C and headphone jack',
                'Thunderbolt 5 on M4 Pro models',
                'Up to 64GB unified memory',
                'Carbon neutral options available'
              ],
              ctaLabel: 'Buy Mac mini',
              ctaPage: 'mac'
            }
          },
          {
            mediaLabel: PH('Apple Vision Pro'),
            title: 'Apple Vision Pro',
            text: 'Welcome to the era of spatial computing.',
            detail: {
              eyebrow: 'The latest',
              description: 'Apple Vision Pro is a revolutionary spatial computer that seamlessly blends digital content with your physical space. Work, watch, and connect in entirely new ways.',
              specs: [
                'Dual micro-OLED displays with 23 million pixels',
                'M2 and R1 chips for real-time sensor processing',
                'EyeSight and Optic ID for spatial awareness and security',
                'Spatial Audio with dual-driver audio pods',
                'visionOS with access to over 2 million apps',
                'Works seamlessly with Mac, iPhone, and iPad'
              ],
              ctaLabel: 'Buy Apple Vision Pro',
              ctaPage: 'vision'
            }
          },
          {
            mediaLabel: PH('Apple TV 4K'),
            title: 'Apple TV 4K',
            text: 'The Apple experience. On the biggest screen in your home.',
            detail: {
              eyebrow: 'The latest',
              description: 'Apple TV 4K brings cinematic quality to your living room with support for Dolby Vision, HDR10+, and Dolby Atmos — all powered by the A15 Bionic chip.',
              specs: [
                'A15 Bionic chip for fluid performance',
                '4K Dolby Vision and HDR10+ support',
                'Dolby Atmos for immersive sound',
                'Siri Remote with USB-C charging',
                'Works as a HomeKit hub',
                'Available in 64GB and 128GB'
              ],
              ctaLabel: 'Buy Apple TV 4K',
              ctaPage: 'tv-home'
            }
          },
          {
            mediaLabel: PH('HomePod mini'),
            title: 'HomePod mini',
            text: 'Big sound from a compact speaker.',
            detail: {
              eyebrow: 'The latest',
              description: 'HomePod mini delivers unexpectedly big sound from a speaker that fits in the palm of your hand — with Siri, smart home control, and Intercom built right in.',
              specs: [
                '360-degree audio with Apple-designed full-range driver',
                'Siri built in for music, smart home, and Intercom',
                'Works as a HomeKit hub with Thread support',
                'Pair two for stereo sound',
                'Available in five gorgeous colors',
                'Handoff support for seamless audio transfer'
              ],
              ctaLabel: 'Buy HomePod mini',
              ctaPage: 'tv-home'
            }
          }
        ]
      },
      {
        id: 'store-help',
        title: 'Help is here.',
        subtitle: 'Whenever and however you need it.',
        cards: [
          {
            mediaLabel: PH('Shop with a Specialist'),
            title: 'Shop with a Specialist',
            text: 'One-on-one guidance from an Apple Specialist over video.',
            detail: {
              eyebrow: 'Help is here',
              description: 'Connect with an Apple Specialist over a one-way video session to get personalized recommendations, compare products, and shop with confidence.',
              specs: [
                'Live one-on-one video sessions',
                'Available in multiple languages',
                'No appointment necessary',
                'Expert guidance on any Apple product',
                'Accessible from any device with a camera',
                'Available seven days a week'
              ],
              ctaLabel: 'Start a session',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('Apple Store App'),
            title: 'Apple Store App',
            text: 'Shop, compare, and get help — all in the palm of your hand.',
            detail: {
              eyebrow: 'Help is here',
              description: 'The Apple Store app gives you a personalized shopping experience with recommendations, order tracking, and easy access to support.',
              specs: [
                'Personalized product recommendations',
                'Real-time order tracking and updates',
                'Apple Trade In estimates in seconds',
                'Book in-store sessions and appointments',
                'Scan and go in-store checkout',
                'Available on iOS and iPadOS'
              ],
              ctaLabel: 'Download the app',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('Personal Setup'),
            title: 'Personal Setup',
            text: 'Let us help you set up your new device, online or in a store.',
            detail: {
              eyebrow: 'Help is here',
              description: 'Get your new Apple device up and running with a free Personal Setup session — available online or in an Apple Store near you.',
              specs: [
                'Free with every purchase',
                'Guided data transfer from your old device',
                'Account sign-in and configuration',
                'Learn the essentials of your new device',
                'Online or in-store options',
                'Available in multiple languages'
              ],
              ctaLabel: 'Book a session',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('Apple Trade In'),
            title: 'Apple Trade In',
            text: 'Trade in your current device and get credit toward a new one.',
            detail: {
              eyebrow: 'Help is here',
              description: 'Trade in an eligible device and get instant credit toward your next Apple purchase — or recycle it for free if it’s not eligible.',
              specs: [
                'Instant estimate online or in store',
                'Credit applied to your new purchase',
                'Free recycling for ineligible devices',
                'Supports iPhone, iPad, Mac, and Watch',
                'Data securely erased on trade-in',
                'Available in most countries'
              ],
              ctaLabel: 'Get an estimate',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('AppleCare+'),
            title: 'AppleCare+',
            text: 'Protection for your Apple products, so you can keep calm and carry on.',
            detail: {
              eyebrow: 'Help is here',
              description: 'AppleCare+ extends your coverage and adds protection for accidental damage, with expert technical support from Apple specialists.',
              specs: [
                'Unlimited repairs for accidental damage',
                '24/7 priority access to Apple experts',
                'Express Replacement Service for iPhone',
                'Coverage for battery and hardware issues',
                'Available for iPhone, iPad, Mac, Watch, and more',
                'Extendable beyond the standard coverage period'
              ],
              ctaLabel: 'Learn more',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('Shop Online, Pick Up in Store'),
            title: 'Shop Online, Pick Up in Store',
            text: 'Order online and pick up available items at your local Apple Store.',
            detail: {
              eyebrow: 'Help is here',
              description: 'Order online and choose free pickup at an Apple Store near you — with most orders ready within an hour.',
              specs: [
                'Free pickup at your local Apple Store',
                'Most orders ready within an hour',
                'Contactless pickup option available',
                'Real-time availability at your store',
                'Order tracking in the Apple Store app',
                'Available for most product categories'
              ],
              ctaLabel: 'Find a store',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('Chat with Us'),
            title: 'Chat with Us',
            text: 'Message an Apple Specialist for quick answers to your questions.',
            detail: {
              eyebrow: 'Help is here',
              description: 'Get help choosing a product or solving an issue through live chat with an Apple Specialist — available seven days a week.',
              specs: [
                'Available seven days a week',
                'Average response time under two minutes',
                'Connect from any device, anywhere',
                'Escalate to a phone call if needed',
                'Access to order and account information',
                'Available in multiple languages'
              ],
              ctaLabel: 'Start a chat',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('Today at Apple'),
            title: 'Today at Apple',
            text: 'Free sessions in every Apple Store to help you get more from your devices.',
            detail: {
              eyebrow: 'Help is here',
              description: 'Discover free Today at Apple sessions in your local store — from photography and music to coding and AR — led by Apple Creatives.',
              specs: [
                'Free sessions in every Apple Store',
                'Led by Apple Creatives',
                'Covers photography, music, coding, art, and more',
                'Group and individual session options',
                'Sessions for all skill levels',
                'Available in dozens of languages'
              ],
              ctaLabel: 'Explore sessions',
              ctaPage: 'store'
            }
          }
        ]
      },
      {
        id: 'store-difference',
        title: 'The Apple Store difference.',
        subtitle: 'Even more reasons to shop with us.',
        cards: [
          {
            mediaLabel: PH('Free Delivery'),
            title: 'Free Delivery',
            text: 'Free delivery on every order, and easy returns within 14 days.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Enjoy free delivery on every order — with options for next-day, two-hour courier delivery in select areas, and easy returns within 14 days.',
              specs: [
                'Free delivery on every order',
                'Two-hour courier delivery in select areas',
                'Next-day delivery available in most locations',
                'Free returns within 14 days',
                'Order tracking with real-time updates',
                'Carbon-neutral shipping options'
              ],
              ctaLabel: 'Learn more',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('Apple Card'),
            title: 'Apple Card',
            text: 'Get up to 3% Daily Cash back on every purchase with Apple Card.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Apple Card is a credit card designed by Apple — with no fees, up to 3% Daily Cash back on Apple purchases, and a beautifully simple experience in Wallet.',
              specs: [
                'Up to 3% Daily Cash back on Apple purchases',
                'No annual, over-the-limit, or foreign transaction fees',
                'Daily Cash back added to your Apple Cash card',
                'Titanium card with no visible numbers',
                'Advanced security and privacy protections',
                'Manage everything in the Wallet app'
              ],
              ctaLabel: 'Apply in Wallet',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('Expert Advice'),
            title: 'Expert Advice',
            text: 'Talk to a Specialist online or book an in-store session anytime.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Get expert advice from an Apple Specialist — online, over the phone, or in a store — to find exactly the right product for you.',
              specs: [
                'One-on-one video sessions online',
                'Phone, chat, and in-store options',
                'Product comparisons and recommendations',
                'Available seven days a week',
                'Multiple languages supported',
                'No appointment necessary online'
              ],
              ctaLabel: 'Get advice',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('AppleCare+'),
            title: 'AppleCare+',
            text: 'Protect your new device with coverage for accidents and more.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Add AppleCare+ at checkout for extra peace of mind — covering accidental damage, battery service, and more, with expert support from Apple.',
              specs: [
                'Unlimited accidental damage repairs',
                '24/7 priority access to Apple experts',
                'Express Replacement Service available',
                'Battery service coverage',
                'Add-on available at checkout',
                'Extendable for additional years'
              ],
              ctaLabel: 'Learn more',
              ctaPage: 'support'
            }
          },
          {
            mediaLabel: PH('Financing'),
            title: 'Financing',
            text: 'Pay monthly with Apple Card, or explore other financing options.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Choose the payment option that fits your budget — including Apple Card Monthly Installments, carrier financing, or your favorite credit card.',
              specs: [
                'Apple Card Monthly Installments with 0% APR',
                'Carrier financing options available',
                'No hidden fees',
                'Manage your plan in Wallet',
                'Available on most product categories',
                'Flexible terms from 6 to 24 months'
              ],
              ctaLabel: 'See financing options',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('Gift Wrap'),
            title: 'Gift Wrap',
            text: 'Make any Apple gift even more memorable with beautiful wrapping.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Add a personal touch with Apple’s signature gift wrap — available at checkout, with a handwritten message and premium materials.',
              specs: [
                'Signature Apple gift wrap',
                'Handwritten gift message included',
                'Premium kraft paper and ribbon',
                'Available at checkout',
                'Multiple wrapping options',
                'Perfect for any occasion'
              ],
              ctaLabel: 'Shop gifts',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('Two-Hour Courier Delivery'),
            title: 'Two-Hour Courier Delivery',
            text: 'Get eligible items delivered to your door in as little as two hours.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'In select areas, order eligible products and get them delivered by courier in as little as two hours — perfect for last-minute gifts and urgent upgrades.',
              specs: [
                'Available in select metro areas',
                'Two-hour delivery window',
                'Contactless delivery option',
                'Real-time tracking',
                'No additional fee for eligible items',
                'Available seven days a week'
              ],
              ctaLabel: 'Check availability',
              ctaPage: 'store'
            }
          },
          {
            mediaLabel: PH('Monthly Installments'),
            title: 'Monthly Installments',
            text: 'Spread the cost with interest-free monthly payments.',
            detail: {
              eyebrow: 'The Apple Store difference',
              description: 'Buy now and pay over time with 0% APR monthly installments when you use Apple Card — with no hidden fees and full transparency.',
              specs: [
                '0% APR with Apple Card Monthly Installments',
                'Terms from 6 to 24 months',
                'No hidden fees',
                'Approval decisions in seconds',
                'Available on most Apple products',
                'Manage your plan in the Wallet app'
              ],
              ctaLabel: 'Learn more',
              ctaPage: 'store'
            }
          }
        ]
      }
    ],
    quickLinks: [
      { label: 'Find a Store', page: 'store' },
      { label: 'Order Status', page: 'support' },
      { label: 'Shopping Help', page: 'support' },
      { label: 'Returns', page: 'support' },
      { label: 'Apple Trade In', page: 'store' },
      { label: 'Apple Card', page: 'store' }
    ]
  },

  // --------------------------------------------------------------------------
  // 2 · MAC
  // --------------------------------------------------------------------------
  mac: {
    id: 'mac',
    title: 'Mac',
    hero: {
      title: 'Mac',
      subtitle: 'If you can dream it, Mac can do it.',
      mediaLabel: PH('MacBook Pro M4 — Ambient Hero'),
      controls: { playLabel: 'Play ambient video', pauseLabel: 'Pause ambient video' }
    },
    getToKnow: {
      title: 'Get to know Mac.',
      cards: [
        {
          mediaLabel: PH('macOS Sequoia'),
          title: 'macOS Sequoia',
          text: 'A powerful new way to work, create, and play — with Continuity at the core.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'macOS Sequoia introduces a whole new way to arrange windows with window tiling, a dedicated Passwords app, and Apple Intelligence built right in.',
            specs: [
              'Window tiling for effortless multitasking',
              'Passwords app with end-to-end encryption',
              'Apple Intelligence across apps',
              'Safari with Highlights and Distraction Control',
              'iPhone Mirroring to control your iPhone from Mac',
              'Enhanced video conferencing features'
            ],
            ctaLabel: 'Explore macOS Sequoia',
            ctaPage: 'mac'
          }
        },
        {
          mediaLabel: PH('Apple Silicon M4'),
          title: 'Apple Silicon M4',
          text: 'The M4 family brings incredible performance and efficiency to every Mac.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'Built on second-generation 3-nanometer technology, Apple Silicon M4 delivers remarkable performance per watt — enabling thinner designs, longer battery life, and pro-level performance.',
            specs: [
              'Up to 10-core CPU with 4 performance and 6 efficiency cores',
              'Up to 10-core GPU with hardware-accelerated ray tracing',
              '16-core Neural Engine for AI workloads',
              'Unified memory architecture up to 128GB',
              'Media engine with AV1 decode',
              'Up to 2x faster than M1'
            ],
            ctaLabel: 'Learn about Apple Silicon',
            ctaPage: 'mac'
          }
        },
        {
          mediaLabel: PH('Continuity'),
          title: 'Continuity',
          text: 'Hand off tasks between Mac and iPhone, iPad, or Apple Watch seamlessly.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'Continuity features work across all your Apple devices — so you can start something on your iPhone and finish it on your Mac, or use your iPad as a second display.',
            specs: [
              'Handoff between devices',
              'Universal Clipboard',
              'AirDrop for instant file transfer',
              'Sidecar — use iPad as a second display',
              'Universal Control across Mac and iPad',
              'iPhone Mirroring from Mac'
            ],
            ctaLabel: 'Explore Continuity',
            ctaPage: 'mac'
          }
        },
        {
          mediaLabel: PH('Built for Privacy'),
          title: 'Built for Privacy',
          text: 'Advanced security and privacy features that work behind the scenes.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'Privacy is built into every layer of Mac — from the T2 Security Chip and Touch ID, to on-device processing and FileVault encryption.',
            specs: [
              'Apple Silicon Secure Enclave',
              'Touch ID for fast, secure authentication',
              'FileVault full-disk encryption',
              'Safari Intelligent Tracking Prevention',
              'App privacy reports',
              'On-device processing for Apple Intelligence'
            ],
            ctaLabel: 'Learn about privacy',
            ctaPage: 'support'
          }
        },
        {
          mediaLabel: PH('Apple Intelligence'),
          title: 'Apple Intelligence',
          text: 'Personal, private AI that helps you write, create, and get things done.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'Apple Intelligence is the personal intelligence system that puts powerful generative models right at the core of your Mac — with privacy built in.',
            specs: [
              'Writing Tools across apps',
              'Image Playground for generating images',
              'Genmoji for custom emoji',
              'Summarize notifications and emails',
              'Priority messages in Mail',
              'Private Cloud Compute for complex requests'
            ],
            ctaLabel: 'Explore Apple Intelligence',
            ctaPage: 'mac'
          }
        },
        {
          mediaLabel: PH('Pro Apps'),
          title: 'Final Cut Pro and Logic Pro',
          text: 'Pro apps built for Apple Silicon that push the limits of creativity.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'Final Cut Pro and Logic Pro are designed from the ground up for Apple Silicon — delivering blazing-fast rendering, incredible performance, and unmatched creative control.',
            specs: [
              'Native Apple Silicon performance',
              'Up to 10 streams of 8K ProRes video in Final Cut Pro',
              'Live multicam editing',
              'Spatial Audio in Logic Pro',
              'Optimized for M4 Max and M4 Ultra',
              'Metal-accelerated rendering'
            ],
            ctaLabel: 'Explore pro apps',
            ctaPage: 'mac'
          }
        },
        {
          mediaLabel: PH('All-Day Battery Life'),
          title: 'All-day battery life',
          text: 'Mac notebooks deliver up to 24 hours of battery life on a single charge.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'The M4 family of chips deliver extraordinary efficiency — enabling up to 24 hours of video playback on a single charge, so you can leave the charger at home.',
            specs: [
              'Up to 24 hours of video playback',
              'Up to 16 hours of wireless web browsing',
              'Fast charging with MagSafe 3',
              'Battery health management',
              'Optimized charging for longer battery lifespan',
              'No performance drop when unplugged'
            ],
            ctaLabel: 'Explore battery life',
            ctaPage: 'mac'
          }
        },
        {
          mediaLabel: PH('Touch ID & Security'),
          title: 'Touch ID and Security',
          text: 'Unlock, authenticate, and pay — with just your fingerprint.',
          detail: {
            eyebrow: 'Get to know Mac',
            description: 'Touch ID on Mac lets you unlock your Mac, authenticate password-protected apps, and use Apple Pay with just a touch — powered by the Secure Enclave in Apple Silicon.',
            specs: [
              'Built into the Magic Keyboard on MacBook Air and MacBook Pro',
              'Touch ID on iMac Magic Keyboard',
              'Secure Enclave processor isolated from the main system',
              'Apple Pay on the web',
              'Fast user switching with Touch ID',
              'Works with third-party apps'
            ],
            ctaLabel: 'Learn about security',
            ctaPage: 'support'
          }
        }
      ]
    },
    lineup: {
      title: 'Explore the lineup.',
      subtitle: 'Find the Mac that’s right for you.',
      tabs: [
        { id: 'laptops', label: 'Laptops' },
        { id: 'desktops', label: 'Desktops' },
        { id: 'displays', label: 'Displays' }
      ],
      products: [
        {
          tab: 'laptops',
          name: 'MacBook Air 13”',
          mediaLabel: PH('MacBook Air 13” M4'),
          price: 'From $999 or $83.25/mo. for 12 mo.',
          colors: [
            { name: 'Midnight', hex: '#2c2c2e' },
            { name: 'Starlight', hex: '#e6e2d8' },
            { name: 'Space Gray', hex: '#7d7e80' },
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'laptops',
          name: 'MacBook Air 15”',
          mediaLabel: PH('MacBook Air 15” M4'),
          price: 'From $1,199 or $99.91/mo. for 12 mo.',
          colors: [
            { name: 'Midnight', hex: '#2c2c2e' },
            { name: 'Starlight', hex: '#e6e2d8' },
            { name: 'Space Gray', hex: '#7d7e80' },
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'laptops',
          name: 'MacBook Pro 14”',
          mediaLabel: PH('MacBook Pro 14” M4 Pro/Max'),
          price: 'From $1,599 or $133.25/mo. for 12 mo.',
          colors: [
            { name: 'Space Black', hex: '#1d1d1f' },
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'laptops',
          name: 'MacBook Pro 16”',
          mediaLabel: PH('MacBook Pro 16” M4 Max'),
          price: 'From $2,499 or $208.25/mo. for 12 mo.',
          colors: [
            { name: 'Space Black', hex: '#1d1d1f' },
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'desktops',
          name: 'iMac 24”',
          mediaLabel: PH('iMac 24” M4'),
          price: 'From $1,299 or $108.25/mo. for 12 mo.',
          colors: [
            { name: 'Blue', hex: '#4671b4' },
            { name: 'Green', hex: '#5b8b5a' },
            { name: 'Pink', hex: '#e2a8b0' },
            { name: 'Silver', hex: '#e3e4e6' },
            { name: 'Yellow', hex: '#e9c965' },
            { name: 'Orange', hex: '#e1854b' },
            { name: 'Purple', hex: '#8a7bb9' }
          ]
        },
        {
          tab: 'desktops',
          name: 'Mac mini',
          mediaLabel: PH('Mac mini M4'),
          price: 'From $599 or $49.91/mo. for 12 mo.',
          colors: [
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'desktops',
          name: 'Mac Studio',
          mediaLabel: PH('Mac Studio M4 Max/Ultra'),
          price: 'From $1,999 or $166.58/mo. for 12 mo.',
          colors: [
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'desktops',
          name: 'Mac Pro',
          mediaLabel: PH('Mac Pro M4 Ultra'),
          price: 'From $6,999 or $583.25/mo. for 12 mo.',
          colors: [
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'displays',
          name: 'Studio Display',
          mediaLabel: PH('Studio Display 27”'),
          price: 'From $1,599 or $133.25/mo. for 12 mo.',
          colors: [
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        },
        {
          tab: 'displays',
          name: 'Pro Display XDR',
          mediaLabel: PH('Pro Display XDR 32”'),
          price: 'From $4,999 or $416.58/mo. for 12 mo.',
          colors: [
            { name: 'Silver', hex: '#e3e4e6' }
          ]
        }
      ]
    },
    significantOthers: {
      title: 'Significant others.',
      subtitle: 'Mac works even better with these.',
      items: [
        {
          title: 'Mac + iPhone',
          body: 'Answer calls and texts from your Mac, hand off Safari pages, and use Continuity Camera to turn your iPhone into a webcam. With iPhone Mirroring, you can even control your iPhone directly from your Mac.'
        },
        {
          title: 'Mac + iPad',
          body: 'Use Sidecar to extend or mirror your Mac desktop on iPad, then use Universal Control to move between devices with a single keyboard and mouse. Drag files across devices with just a gesture.'
        },
        {
          title: 'Mac + Apple Watch',
          body: 'Unlock your Mac automatically with Apple Watch, approve password requests, and pay for purchases with Apple Pay. Your Watch becomes a second factor for authentication — no password typing required.'
        },
        {
          title: 'Mac + AirPods',
          body: 'Seamlessly switch audio between Mac, iPhone, and iPad with automatic device switching — no pairing dance required. Personalized Spatial Audio and Adaptive Audio work across the entire ecosystem.'
        },
        {
          title: 'Mac + Vision Pro',
          body: 'Mirror your Mac display inside Apple Vision Pro and work on an infinite canvas of app windows. The Mac Virtual Display feature brings a 4K-equivalent experience to spatial computing.'
        },
        {
          title: 'Mac + Apple TV',
          body: 'Use your Mac to manage your Apple TV library, organize Home Sharing, and stream content. AirPlay lets you mirror your Mac screen to the big screen with a single click.'
        },
        {
          title: 'Mac + HomePod',
          body: 'Use HomePod as a speaker for your Mac via AirPlay 2, and control your smart home accessories directly from your Mac using the Home app. Siri works seamlessly across devices.'
        }
      ]
    }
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
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "iPadOS 18 introduces Math Notes, a redesigned tab bar, and Apple Intelligence — bringing powerful new ways to work, create, and communicate on iPad.",
            specs: [
              "Math Notes with handwritten equations",
              "Smart Script for more natural handwriting",
              "Redesigned tab bar for easier navigation",
              "Apple Intelligence across apps",
              "Customize your Home Screen further",
              "Enhanced SharePlay features",
            ],
            ctaLabel: "Explore iPadOS 18",
            ctaPage: "ipad",
          },
        },
        {
          mediaLabel: PH("Apple Pencil Pro"),
          title: "Apple Pencil Pro",
          text: "Squeeze, barrel roll, and haptic feedback — for a whole new level of precision.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "Apple Pencil Pro adds new interactions like squeeze and barrel roll, plus haptic feedback for a more intuitive and tactile drawing experience.",
            specs: [
              "Squeeze to bring up tool palettes",
              "Barrel roll for precise control",
              "Haptic feedback for confirmation",
              "Find My support",
              "Double-tap to switch tools",
              "Wireless pairing and charging",
            ],
            ctaLabel: "Explore Apple Pencil Pro",
            ctaPage: "ipad",
          },
        },
        {
          mediaLabel: PH("Magic Keyboard"),
          title: "Magic Keyboard",
          text: "A floating cantilever design with a full-size keyboard and a trackpad.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "The Magic Keyboard for iPad features a floating cantilever design, a full-size backlit keyboard, and a trackpad with Multi-Touch gestures.",
            specs: [
              "Floating cantilever design",
              "Full-size backlit keys",
              "Built-in trackpad with Multi-Touch",
              "USB-C charging port",
              "Front and back protection",
              "Available for iPad Pro and iPad Air",
            ],
            ctaLabel: "Explore Magic Keyboard",
            ctaPage: "accessories",
          },
        },
        {
          mediaLabel: PH("Apple Intelligence"),
          title: "Apple Intelligence",
          text: "Personal, private, and powerful AI built right into iPadOS.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "Apple Intelligence brings powerful AI features to iPad — with on-device processing for speed and privacy, and Private Cloud Compute for complex tasks.",
            specs: [
              "Writing Tools across apps",
              "Image Playground and Genmoji",
              "Notification summaries",
              "Priority messages in Mail",
              "Image Wand in Notes",
              "On-device processing with Private Cloud Compute",
            ],
            ctaLabel: "Learn about Apple Intelligence",
            ctaPage: "ipad",
          },
        },
        {
          mediaLabel: PH("Stage Manager"),
          title: "Stage Manager",
          text: "Multitask with overlapping windows and external displays.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "Stage Manager brings a new level of multitasking to iPad — with overlapping windows, external display support, and flexible workspace layouts.",
            specs: [
              "Overlapping windows on iPad",
              "External display support with up to 6K",
              "Resizable windows with intuitive controls",
              "Multiple apps in a single view",
              "Flexible workspace layouts",
              "Compatible with Apple Pencil and Magic Keyboard",
            ],
            ctaLabel: "Explore Stage Manager",
            ctaPage: "ipad",
          },
        },
        {
          mediaLabel: PH("Freeform"),
          title: "Freeform",
          text: "A flexible canvas for creative brainstorming, alone or with others.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "Freeform is a powerful collaborative canvas for brainstorming, sketching, and planning — with real-time collaboration and rich media support.",
            specs: [
              "Infinite canvas for creative work",
              "Real-time collaboration",
              "Draw, type, and add media anywhere",
              "Supports Apple Pencil",
              "Easy sharing via Messages and Mail",
              "Free on iPad, iPhone, and Mac",
            ],
            ctaLabel: "Explore Freeform",
            ctaPage: "ipad",
          },
        },
        {
          mediaLabel: PH("Center Stage Camera"),
          title: "Center Stage Camera",
          text: "The front camera follows you as you move, keeping you in frame.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "Center Stage automatically keeps you in frame during video calls — panning and zooming as you move around, or when others join you.",
            specs: [
              "Automatic framing during video calls",
              "Follows you as you move",
              "Widens when others join",
              "Works with FaceTime and other apps",
              "Landscape-oriented Ultra Wide camera",
              "Requires iPad with Center Stage support",
            ],
            ctaLabel: "Learn more",
            ctaPage: "ipad",
          },
        },
        {
          mediaLabel: PH("USB-C"),
          title: "USB-C",
          text: "Connect to displays, external drives, and a universe of accessories.",
          detail: {
            eyebrow: "Get to know iPad",
            description:
              "Every iPad now features USB-C — a universal connector for charging, external displays, cameras, external storage, and a world of accessories.",
            specs: [
              "Universal USB-C connector",
              "Supports external displays up to 6K",
              "Connect external drives and cameras",
              "Fast charging with high-wattage adapters",
              "Thunderbolt support on iPad Pro",
              "Works with millions of USB-C accessories",
            ],
            ctaLabel: "Explore USB-C",
            ctaPage: "ipad",
          },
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
    id: 'iphone',
    title: 'iPhone',
    hero: {
      title: 'iPhone',
      subtitle: 'Designed to be loved.',
      mediaLabel: PH('iPhone 16 Pro — Ambient Hero')
    },
    getToKnow: {
      title: 'Get to know iPhone.',
      cards: [
        {
          mediaLabel: PH('Camera Control'),
          title: 'Camera Control',
          text: 'A new tactile button for fast, precise control of your camera experience.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'Camera Control gives you fast, precise control of your camera — a tactile switch that lets you launch the camera, take photos, and adjust settings with a single finger.',
            specs: [
              'Instant camera launch with a single press',
              'Light press to preview autofocus and exposure',
              'Slide to adjust zoom, exposure, or depth',
              'Double light press for additional controls',
              'Works with third-party camera apps',
              'Available on iPhone 16 lineup'
            ],
            ctaLabel: 'Explore Camera Control',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('A18 Pro Chip'),
          title: 'A18 Pro chip',
          text: 'The fastest chip ever in a smartphone — built for Apple Intelligence.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'The A18 Pro chip delivers outrageous performance and efficiency, powering the most demanding games and Apple Intelligence features with ease.',
            specs: [
              '6-core CPU (2 performance + 4 efficiency cores)',
              '6-core GPU with hardware-accelerated ray tracing',
              '16-core Neural Engine for AI workloads',
              'Built on second-generation 3nm process',
              'Up to 20% faster than A17 Pro',
              'Dedicated media engine with AV1 decode'
            ],
            ctaLabel: 'Learn about A18 Pro',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('Apple Intelligence'),
          title: 'Apple Intelligence',
          text: 'Personal, private AI that helps you write, express yourself, and get things done.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'Apple Intelligence is the personal intelligence system that puts powerful generative models in the palm of your hand — with industry-leading privacy.',
            specs: [
              'Writing Tools for rewriting and proofreading',
              'Image Playground and Genmoji',
              'Summarize emails and notifications',
              'Priority messages in Mail',
              'Siri with on-screen awareness',
              'Private Cloud Compute for complex tasks'
            ],
            ctaLabel: 'Explore Apple Intelligence',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('Pro Camera System'),
          title: 'Pro Camera System',
          text: '48MP Fusion camera with a 5x Telephoto, plus Macro and Night mode.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'The Pro camera system on iPhone 16 Pro takes photography to the next level — with a 48MP Fusion camera, 5x Telephoto, and 48MP Ultra Wide.',
            specs: [
              '48MP Fusion camera with second-generation sensor-shift OIS',
              '5x Telephoto with 120mm focal length',
              '48MP Ultra Wide with autofocus',
              '4K 120 fps Dolby Vision recording',
              'Macro photography with Ultra Wide',
              'Photonic Engine for low-light performance'
            ],
            ctaLabel: 'Explore the camera',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('USB-C'),
          title: 'USB-C',
          text: 'One connector for charging, data, and a universe of accessories.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'USB-C on iPhone means you can use the same cable to charge your Mac, iPad, and iPhone — plus connect to external displays, drives, and accessories.',
            specs: [
              'Universal USB-C connector',
              'USB 3 speeds up to 10Gb/s on Pro models',
              'Charge other devices with your iPhone',
              'Connect external displays and drives',
              'Supports CarPlay over USB-C',
              'Works with millions of accessories'
            ],
            ctaLabel: 'Learn about USB-C',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('Action Button'),
          title: 'Action button',
          text: 'Customize it to launch your favorite feature with a single press.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'The Action button replaces the Ring/Silent switch and gives you a customizable physical button for launching your favorite feature.',
            specs: [
              'Customize to launch Camera, Flashlight, Voice Memo, or Translate',
              'Works with Shortcuts for custom actions',
              'Single press for quick access',
              'Available on iPhone 15 Pro and later',
              'Also on iPhone 16 lineup',
              'Physical button for tactile feedback'
            ],
            ctaLabel: 'Explore the Action button',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('Dynamic Island'),
          title: 'Dynamic Island',
          text: 'A magical way to interact with alerts, activities, and Live Activities.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'Dynamic Island turns the TrueDepth camera into a fluid, interactive interface that shows alerts, activities, and Live Activities in real time.',
            specs: [
              'Shows calls, messages, and Face ID status',
              'Displays Live Activities for sports, food delivery, and more',
              'Interactive tap and long-press gestures',
              'Seamlessly integrates with system and third-party apps',
              'Fits around the TrueDepth camera',
              'Available on iPhone 14 Pro and later'
            ],
            ctaLabel: 'Explore Dynamic Island',
            ctaPage: 'iphone'
          }
        },
        {
          mediaLabel: PH('Emergency SOS via Satellite'),
          title: 'Emergency SOS via satellite',
          text: 'Get help even when you don’t have cellular or Wi-Fi coverage.',
          detail: {
            eyebrow: 'Get to know iPhone',
            description: 'Emergency SOS via satellite lets you connect to emergency services when you’re off the grid — no cellular signal required.',
            specs: [
              'Text emergency services via satellite',
              'Works without cellular or Wi-Fi',
              'Share your location with emergency contacts',
              'Roadside Assistance via satellite',
              'Free for two years with iPhone 14 and later',
              'Available in supported regions'
            ],
            ctaLabel: 'Learn about Emergency SOS',
            ctaPage: 'support'
          }
        }
      ]
    },
    camera: {
      title: 'Camera. A whole new perspective.',
      text: 'From 0.5x Ultra Wide to 5x Telephoto, iPhone gives you a range of focal lengths to frame your world exactly the way you see it.',
      options: [
        { id: '0.5', label: '0.5x', zoom: 1.0, stageLabel: PH('Ultra Wide 13mm — Landscape') },
        { id: '1', label: '1x', zoom: 1.35, stageLabel: PH('Main 24mm — Landscape') },
        { id: '2', label: '2x', zoom: 1.85, stageLabel: PH('2x Telephoto 48mm — Landscape') },
        { id: '5', label: '5x', zoom: 2.8, stageLabel: PH('5x Telephoto 120mm — Landscape') }
      ]
    },
    lineup: {
      title: 'Explore the lineup.',
      subtitle: 'Find the iPhone that’s right for you.',
      products: [
        {
          name: 'iPhone 16 Pro',
          mediaLabel: PH('iPhone 16 Pro'),
          price: 'From $999 or $41.62/mo. for 24 mo.',
          colors: [
            { name: 'Black Titanium', hex: '#1d1d1f' },
            { name: 'White Titanium', hex: '#e6e2d8' },
            { name: 'Natural Titanium', hex: '#b7b0a4' },
            { name: 'Desert Titanium', hex: '#c7a88a' }
          ]
        },
        {
          name: 'iPhone 16 Plus',
          mediaLabel: PH('iPhone 16 Plus'),
          price: 'From $899 or $37.45/mo. for 24 mo.',
          colors: [
            { name: 'Black', hex: '#1d1d1f' },
            { name: 'White', hex: '#e3e4e6' },
            { name: 'Pink', hex: '#e2a8b0' },
            { name: 'Teal', hex: '#4d8f96' },
            { name: 'Ultramarine', hex: '#5167a4' }
          ]
        },
        {
          name: 'iPhone 16',
          mediaLabel: PH('iPhone 16'),
          price: 'From $799 or $33.29/mo. for 24 mo.',
          colors: [
            { name: 'Black', hex: '#1d1d1f' },
            { name: 'White', hex: '#e3e4e6' },
            { name: 'Pink', hex: '#e2a8b0' },
            { name: 'Teal', hex: '#4d8f96' },
            { name: 'Ultramarine', hex: '#5167a4' }
          ]
        },
        {
          name: 'iPhone 16e',
          mediaLabel: PH('iPhone 16e'),
          price: 'From $599 or $24.95/mo. for 24 mo.',
          colors: [
            { name: 'Black', hex: '#1d1d1f' },
            { name: 'White', hex: '#e3e4e6' }
          ]
        }
      ]
    },
    bento: [
      {
        mediaLabel: PH('MagSafe'),
        title: 'MagSafe.',
        text: 'A snap to attach. A snap to charge. A whole ecosystem of accessories that just click.'
      },
      {
        mediaLabel: PH('AirTag'),
        title: 'AirTag.',
        text: 'Lose your knack for losing things. Attach AirTag to your keys, wallet, and bag — then find them in Find My.'
      }
    ]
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
          detail: {
            eyebrow: "Health and fitness",
            description:
              "The ECG app on Apple Watch can generate an ECG similar to a single-lead electrocardiogram — right from your wrist, in about 30 seconds.",
            specs: [
              "Take an ECG in about 30 seconds",
              "Detects signs of atrial fibrillation",
              "Results saved in the Health app as PDF",
              "Share results with your doctor",
              "Available on Series 4 and later (excluding SE)",
              "Not intended for users under 22",
            ],
            ctaLabel: "Learn about ECG",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Sleep Apnea Notifications"),
          title: "Sleep Apnea notifications",
          text: "Get notified of possible signs of sleep apnea — a first for Apple Watch.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "Sleep Apnea notifications use the accelerometer to detect breathing disturbances during sleep — and alert you if signs of sleep apnea are detected over multiple nights.",
            specs: [
              "Detects breathing disturbances during sleep",
              "Alerts you to possible signs of sleep apnea",
              "Requires 30 days of data for a notification",
              "Detailed reports in the Health app",
              "Available on Series 9 and later, and Ultra 2",
              "Not a diagnosis — consult a healthcare provider",
            ],
            ctaLabel: "Learn about sleep apnea",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Workout App"),
          title: "Workout app",
          text: "Track everything from running and cycling to HIIT and yoga with precision.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "The Workout app supports dozens of workout types, with advanced metrics like heart rate zones, cadence, and power for serious athletes.",
            specs: [
              "Dozens of workout types supported",
              "Heart rate zones and custom alerts",
              "Running metrics like cadence and stride length",
              "Cycling metrics with power and cadence",
              "Swim tracking with automatic stroke detection",
              "Custom workouts and intervals",
            ],
            ctaLabel: "Explore workouts",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Mindfulness"),
          title: "Mindfulness",
          text: "Log your state of mind and reflect on what’s influencing your emotions.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "The Mindfulness app helps you log your emotions and daily moods, with reflections to build emotional awareness over time.",
            specs: [
              "Log your state of mind throughout the day",
              "Reflect on what’s influencing your emotions",
              "Guided breathing and meditation sessions",
              "Track patterns in the Health app",
              "Breathe app for short mindfulness moments",
              "Available on all Apple Watch models",
            ],
            ctaLabel: "Learn about mindfulness",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Blood Oxygen"),
          title: "Blood Oxygen",
          text: "Measure your blood oxygen level with a groundbreaking sensor.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "The Blood Oxygen app measures your blood oxygen saturation with a sophisticated sensor and algorithm — giving you insight into your overall wellness.",
            specs: [
              "Measure blood oxygen on demand",
              "Background measurements during the day",
              "Results visible in the Health app",
              "Uses red and infrared light sensors",
              "Available on Series 6 and later (excluding SE)",
              "Not intended for medical use",
            ],
            ctaLabel: "Learn about Blood Oxygen",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Cycle Tracking"),
          title: "Cycle Tracking",
          text: "Understand your menstrual cycle with retrospective ovulation estimates.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "Cycle Tracking on Apple Watch helps you understand your menstrual cycle with period predictions and retrospective ovulation estimates.",
            specs: [
              "Log cycle information on your wrist",
              "Period predictions based on history",
              "Retrospective ovulation estimates",
              "Irregular cycle notifications",
              "Data stored securely in the Health app",
              "Available on watchOS 6 and later",
            ],
            ctaLabel: "Learn about Cycle Tracking",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Fall Detection"),
          title: "Fall Detection",
          text: "Automatically connects you to emergency services if you take a hard fall.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "Fall Detection uses advanced sensors to detect hard falls — and can automatically call emergency services if you’re unresponsive.",
            specs: [
              "Detects hard falls using accelerometer and gyroscope",
              "Automatically calls emergency services",
              "Sends your location to emergency contacts",
              "Works with Medical ID",
              "On by default for users 55 and older",
              "Available on all Apple Watch models",
            ],
            ctaLabel: "Learn about Fall Detection",
            ctaPage: "watch",
          },
        },
        {
          mediaLabel: PH("Fitness+"),
          title: "Apple Fitness+",
          text: "Studio-style workouts with real-time metrics from your Apple Watch.",
          detail: {
            eyebrow: "Health and fitness",
            description:
              "Apple Fitness+ brings studio-style workouts to your Apple devices, with real-time metrics from your Apple Watch motivating you through every session.",
            specs: [
              "Thousands of workouts across 12 types",
              "Real-time metrics from Apple Watch",
              "Guided meditations and audio walks",
              "New workouts every week",
              "Works with iPhone, iPad, and Apple TV",
              "Available as part of Apple One",
            ],
            ctaLabel: "Explore Fitness+",
            ctaPage: "entertainment",
          },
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
          body: "Two postage-stamp-sized displays deliver more pixels than a 4K TV to each eye — that’s 23 million pixels total — for stunning clarity and color in a device that fits on your face.",
        },
        {
          title: "EyeSight",
          body: "A revolutionary front display that reveals your eyes to others — and signals when you’re busy or available. It’s a first-of-its-kind feature that keeps you connected to the people around you.",
        },
        {
          title: "Spatial Audio",
          body: "Audio that surrounds you. Powered by two Audio Straps with six microphones and dual-driver audio pods, Spatial Audio delivers rich, immersive sound that places you at the center of the experience.",
        },
        {
          title: "M2 + R1",
          body: "M2 drives the experience with incredible performance and efficiency. The all-new R1 chip streams content to the displays in real time — with virtually zero lag — so everything feels instant.",
        },
        {
          title: "Optic ID",
          body: "A secure authentication system that uses the uniqueness of your iris for privacy and convenience. Your iris data is encrypted and never leaves the device — the most secure biometric we’ve ever built.",
        },
        {
          title: "Digital Crown",
          body: "Turn the Digital Crown to adjust immersion, volume, or other settings. A familiar control from Apple Watch, reimagined for spatial computing — with haptic feedback so you can feel each adjustment.",
        },
        {
          title: "Audio Pods",
          body: "Two customizable Audio Pods deliver incredible audio quality with Spatial Audio. Powered by dual-driver audio — one for bass, one for treble — they place you in the center of the sound.",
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
          detail: {
            eyebrow: "Audio",
            description:
              "Personalized Spatial Audio with dynamic head tracking places sound all around you — and adjusts to your individual ear shape for a truly personal listening experience.",
            specs: [
              "Dynamic head tracking for spatial immersion",
              "Personalized profile tuned to your ears",
              "Works across iPhone, iPad, Mac, and Apple TV",
              "Automatic device switching",
              "Available on AirPods Pro, AirPods 3 and later, AirPods Max",
            ],
            ctaLabel: "Explore Spatial Audio",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Adaptive EQ"),
          title: "Adaptive EQ",
          text: "Tunes music to the shape of your ear, so every note sounds exactly right.",
          detail: {
            eyebrow: "Audio",
            description:
              "Adaptive EQ automatically tunes low- and mid-range frequencies to the unique shape of your ear — so every song sounds richer, fuller, and more detailed.",
            specs: [
              "Inward-facing microphone measures what you hear",
              "Real-time frequency adjustment",
              "Works with all music and audio content",
              "Available on AirPods Pro, AirPods 3 and later, AirPods Max",
              "Optimized for Apple Music and Lossless Audio",
            ],
            ctaLabel: "Learn about Adaptive EQ",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Conversation Awareness"),
          title: "Conversation Awareness",
          text: "AirPods Pro lower the volume when you start speaking to someone nearby.",
          detail: {
            eyebrow: "Audio",
            description:
              "Conversation Awareness automatically lowers the volume of your audio and enhances the voices in front of you — so you can hear and be heard without removing your AirPods.",
            specs: [
              "Detects when you start speaking",
              "Lowers media volume automatically",
              "Enhances voices in front of you",
              "Resumes volume when conversation ends",
              "Available on AirPods Pro (2nd generation)",
            ],
            ctaLabel: "Explore Conversation Awareness",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Voice Isolation"),
          title: "Voice Isolation",
          text: "Take calls in windy or noisy environments with crystal-clear voice.",
          detail: {
            eyebrow: "Audio",
            description:
              "Voice Isolation uses advanced computational audio to separate your voice from background noise — so you sound clear and natural, even on a windy street or in a crowded café.",
            specs: [
              "Separates voice from ambient noise",
              "Reduces wind noise during calls",
              "Works with cellular and FaceTime calls",
              "Available on AirPods Pro and AirPods 4",
              "Automatic activation during calls",
            ],
            ctaLabel: "Learn about Voice Isolation",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Active Noise Cancellation"),
          title: "Active Noise Cancellation",
          text: "Block out the world so you can focus on what you’re listening to.",
          detail: {
            eyebrow: "Audio",
            description:
              "Active Noise Cancellation uses advanced computational audio and outward-facing microphones to block out the world around you — so you can focus on what matters.",
            specs: [
              "Up to 2x more noise cancellation than previous generation",
              "Adaptive transparency mode available",
              "Works on airplanes, trains, and busy streets",
              "Automatic pressure equalization",
              "Available on AirPods Pro, AirPods 4 with ANC, AirPods Max",
            ],
            ctaLabel: "Learn about ANC",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Transparency Mode"),
          title: "Transparency mode",
          text: "Hear the world around you while still enjoying your audio.",
          detail: {
            eyebrow: "Audio",
            description:
              "Transparency mode lets outside sound in — so you can hear traffic, conversations, and the world around you while still listening to your favorite music.",
            specs: [
              "Lets ambient sound in",
              "Natural, comfortable listening",
              "Great for city walks and commuting",
              "Seamlessly switches with ANC",
              "Available on AirPods Pro, AirPods 4, AirPods Max",
            ],
            ctaLabel: "Explore Transparency",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Adaptive Audio"),
          title: "Adaptive Audio",
          text: "Dynamically blends ANC and Transparency to match your environment.",
          detail: {
            eyebrow: "Audio",
            description:
              "Adaptive Audio dynamically blends Active Noise Cancellation and Transparency — adjusting to your environment so you always hear what matters most.",
            specs: [
              "Blends ANC and Transparency in real time",
              "Adapts to changing environments",
              "Machine learning–driven audio processing",
              "Automatic activation in AirPods Pro (2nd generation)",
              "Works with all audio sources",
            ],
            ctaLabel: "Learn about Adaptive Audio",
            ctaPage: "airpods",
          },
        },
        {
          mediaLabel: PH("Hearing Protection"),
          title: "Hearing Protection",
          text: "Protect your hearing with automatic loud-noise reduction.",
          detail: {
            eyebrow: "Audio",
            description:
              "Hearing Protection automatically reduces loud environmental noise — like concerts, sporting events, or construction sites — so you can enjoy the moment while protecting your hearing.",
            specs: [
              "Automatic loud-noise reduction",
              "Works in all listening modes",
              "Available on AirPods Pro (2nd generation)",
              "Integrated Hearing Test and Hearing Aid features",
              "Clinically validated hearing support",
            ],
            ctaLabel: "Learn about Hearing Protection",
            ctaPage: "airpods",
          },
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
        {
          mediaLabel: PH("AirPods Max"),
          title: "AirPods Max",
          price: "From $549",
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
        detail: {
          eyebrow: "Apple TV 4K",
          description:
            "Apple TV 4K brings cinematic quality, the intuitive Apple experience, and access to the world’s best content — all on your biggest screen.",
          specs: [
            "A15 Bionic chip for fluid performance",
            "4K Dolby Vision and HDR10+",
            "Dolby Atmos for immersive sound",
            "Siri Remote with USB-C",
            "Works as a HomeKit hub",
            "Available in 64GB and 128GB",
          ],
          ctaLabel: "Buy Apple TV 4K",
          ctaPage: "tv-home",
        },
      },
      {
        theme: "light",
        eyebrow: "HomePod",
        title: "Profound sound. Home intelligence.",
        text: "A breakthrough speaker with room-filling sound and Siri built right in — the ultimate home companion.",
        mediaLabel: PH("HomePod — Hero"),
        detail: {
          eyebrow: "HomePod",
          description:
            "HomePod is a breakthrough speaker with room-filling, high-fidelity audio and Siri built right in — the ultimate home companion for music and smart home.",
          specs: [
            "High-excursion woofer and five tweeters",
            "Room sensing for optimized sound",
            "Siri for music, smart home, and more",
            "Works as a HomeKit hub",
            "Stereo pairing with another HomePod",
            "Available in Midnight and White",
          ],
          ctaLabel: "Buy HomePod",
          ctaPage: "tv-home",
        },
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
          detail: {
            eyebrow: "Smart Home",
            description:
              "The Home app is the central place to control all your HomeKit accessories — with rooms, scenes, automations, and beautiful new design in iOS 18.",
            specs: [
              "Control lights, locks, thermostats, and more",
              "Create rooms and zones",
              "Automations based on time, location, or sensors",
              "Share control with family members",
              "Works with Matter accessories",
              "Available on iPhone, iPad, and Mac",
            ],
            ctaLabel: "Explore the Home app",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("Matter & Thread"),
          title: "Matter & Thread.",
          text: "Open standards make every compatible accessory work together — seamlessly.",
          detail: {
            eyebrow: "Smart Home",
            description:
              "Matter and Thread are open standards that help smart home accessories work together — across brands, across platforms, without a proprietary hub.",
            specs: [
              "Matter protocol for cross-brand compatibility",
              "Thread mesh networking for reliability",
              "Requires a HomePod or Apple TV as hub",
              "Works with third-party accessories",
              "Automatic setup with HomeKit",
              "Local processing for privacy",
            ],
            ctaLabel: "Learn about Matter",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("HomeKit Secure Video"),
          title: "HomeKit Secure Video.",
          text: "See, hear, and speak to anyone at your door — privately and securely.",
          detail: {
            eyebrow: "Smart Home",
            description:
              "HomeKit Secure Video brings end-to-end encryption to your security cameras — with activity detection, person recognition, and secure iCloud storage.",
            specs: [
              "End-to-end encrypted video streaming",
              "Activity and person detection",
              "Secure recording storage in iCloud+",
              "Two-way audio",
              "Works with compatible HomeKit cameras",
              "No subscription fees beyond iCloud+",
            ],
            ctaLabel: "Learn about HomeKit Secure Video",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("HomePod mini"),
          title: "HomePod mini.",
          text: "A small speaker with a big personality — and the power of Siri.",
          detail: {
            eyebrow: "Smart Home",
            description:
              "HomePod mini delivers surprisingly big sound from a compact design — with Siri, Intercom, and smart home control built right in.",
            specs: [
              "360-degree audio",
              "Siri built in",
              "Works as a HomeKit hub",
              "Intercom with other HomePods",
              "Five gorgeous colors",
              "Pairs for stereo sound",
            ],
            ctaLabel: "Buy HomePod mini",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("Siri"),
          title: "Siri, at home.",
          text: "Ask Siri to set the mood, play music, or turn off the lights — no hands required.",
          detail: {
            eyebrow: "Smart Home",
            description:
              "Siri on HomePod is the easiest way to control your smart home — just ask to set scenes, play music, or get answers to everyday questions.",
            specs: [
              "Voice control for HomeKit accessories",
              "Music playback from Apple Music",
              "Intercom announcements",
              "Personal requests for calendar and reminders",
              "Multi-user voice recognition",
              "Works with Handoff from iPhone",
            ],
            ctaLabel: "Explore Siri at home",
            ctaPage: "tv-home",
          },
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
          detail: {
            eyebrow: "Complete your home",
            description: "A gorgeous compact speaker that fits in anywhere.",
            specs: ["360-degree audio", "Siri built in", "HomeKit hub"],
            ctaLabel: "Buy HomePod mini",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("Apple TV 4K — 128GB"),
          title: "Apple TV 4K",
          text: "The ultimate cinematic experience at home.",
          detail: {
            eyebrow: "Complete your home",
            description: "Cinematic quality, iconic design, on your biggest screen.",
            specs: ["4K Dolby Vision", "Dolby Atmos", "A15 Bionic"],
            ctaLabel: "Buy Apple TV 4K",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("Siri Remote"),
          title: "Siri Remote",
          text: "A seamless navigation experience with a clickpad.",
          detail: {
            eyebrow: "Complete your home",
            description:
              "A precision touch surface with a clickpad for intuitive control.",
            specs: ["USB-C charging", "Find My support", "Bluetooth 5.0"],
            ctaLabel: "Buy Siri Remote",
            ctaPage: "accessories",
          },
        },
        {
          mediaLabel: PH("HomePod Stereo Pair"),
          title: "Stereo Pair",
          text: "Pair two HomePods for incredible room-filling sound.",
          detail: {
            eyebrow: "Complete your home",
            description:
              "Pair two HomePods for a wider soundstage and more immersive listening.",
            specs: [
              "Wider soundstage",
              "Greater bass response",
              "Automatic pairing",
            ],
            ctaLabel: "Buy a pair",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("HomePod mini — Orange"),
          title: "HomePod mini — Orange",
          text: "A splash of color for any room.",
          detail: {
            eyebrow: "Complete your home",
            description: "A gorgeous compact speaker that fits in anywhere.",
            specs: ["360-degree audio", "Siri built in", "HomeKit hub"],
            ctaLabel: "Buy HomePod mini",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("Apple TV 4K — 64GB"),
          title: "Apple TV 4K — 64GB",
          text: "The Apple TV experience at an entry price.",
          detail: {
            eyebrow: "Complete your home",
            description: "Cinematic quality, iconic design, on your biggest screen.",
            specs: ["4K Dolby Vision", "HDR10+", "A15 Bionic"],
            ctaLabel: "Buy Apple TV 4K",
            ctaPage: "tv-home",
          },
        },
        {
          mediaLabel: PH("HomeKit Accessories"),
          title: "HomeKit accessories",
          text: "A world of accessories that work together.",
          detail: {
            eyebrow: "Complete your home",
            description:
              "From smart lights to locks, discover thousands of HomeKit accessories.",
            specs: [
              "Matter compatible",
              "Thread networking",
              "Works with Home app",
            ],
            ctaLabel: "Shop accessories",
            ctaPage: "accessories",
          },
        },
        {
          mediaLabel: PH("AirPlay 2"),
          title: "AirPlay 2",
          text: "Stream audio throughout your home with AirPlay 2.",
          detail: {
            eyebrow: "Complete your home",
            description:
              "Stream audio from your iPhone, iPad, or Mac to multiple HomePods and AirPlay 2 speakers.",
            specs: [
              "Multi-room audio",
              "Works with third-party speakers",
              "Available on all HomePods",
            ],
            ctaLabel: "Learn about AirPlay 2",
            ctaPage: "tv-home",
          },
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
        "The Morning Show",
        "Masters of the Air",
        "Lessons in Chemistry",
        "Black Bird",
        "Hijack",
        "The Family Plan",
        "Killers of the Flower Moon",
        "Napoleon",
        "CODA",
        "Greyhound",
        "The Gorge",
        "Fountain of Youth",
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
        category: "iPhone",
        title: "iPhone 16 Clear Case with MagSafe",
        price: "$49.00",
        mediaLabel: PH("iPhone 16 Clear Case"),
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
        category: "Mac",
        title: "Magic Mouse",
        price: "$79.00",
        mediaLabel: PH("Magic Mouse"),
        colors: [
          { name: "White", hex: "#e3e4e6" },
          { name: "Black", hex: "#1d1d1f" },
        ],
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
      {
        group: "category",
        category: "Keyboards",
        title: "All Keyboards",
        price: "From $99.00",
        mediaLabel: PH("Keyboards"),
        colors: [],
      },
      {
        group: "category",
        category: "Mice & Trackpads",
        title: "All Mice & Trackpads",
        price: "From $79.00",
        mediaLabel: PH("Mice & Trackpads"),
        colors: [],
      },
      {
        group: "category",
        category: "Cables",
        title: "All Cables",
        price: "From $19.00",
        mediaLabel: PH("Cables"),
        colors: [],
      },
      {
        group: "category",
        category: "Travel",
        title: "All Travel",
        price: "From $49.00",
        mediaLabel: PH("Travel"),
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
        "iPhone — Camera & Photos",
        "iPhone — Connectivity & Network",
        "Mac — Startup & Login",
        "Mac — Software Updates",
        "Mac — Storage & Performance",
        "iPad — Apple Pencil & Keyboards",
        "iPad — Multitasking & Stage Manager",
        "Watch — Pairing & Setup",
        "Watch — Fitness Tracking",
        "AirPods — Pairing & Connectivity",
        "AirPods — Noise Cancellation",
        "Vision Pro — Setup & Calibration",
        "Vision Pro — Spatial Audio & Immersion",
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
