// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "https://twitchcafepj.com",
  "siteName": "Twitch Cafe PJ",
  "defaultTitle": "Twitch Cafe PJ | Coffee, Work & Meet",
  "titleTemplate": "%s · Twitch Cafe PJ",
  "defaultDescription": "Discover coffee, food and bakes at Twitch Cafe PJ, a work-friendly cafe in Section 19, Petaling Jaya.",
  "keywords": [
    "Twitch Cafe PJ",
    "work-friendly cafe PJ",
    "work from cafe Petaling Jaya",
    "laptop-friendly cafe PJ",
    "cafe for meetings in PJ",
    "coffee meeting cafe Petaling Jaya",
    "small team meeting cafe PJ",
    "cafe Section 19",
    "cafe Seksyen 19",
    "cafe 3 Two Square"
  ],
  "locale": "en-MY",
  "themeColor": "#15291f",
  "image": "https://twitchcafepj.com/og/twitch-cafe.jpg?v=2",
  "imageAlt": "Twitch Cafe PJ — Good coffee. Better company. Explore the menu. Iced coffee in Section 19, Petaling Jaya.",
  "twitterSite": "",
  "twitterCard": "summary_large_image",
  "indexable": true,
  "robots": {
    "mode": "allow",
    "disallow": [
      "/account",
      "/login",
      "/signup",
      "/forgot-password",
      "/reset-password",
      "/api/"
    ],
    "aiCrawlers": "allow",
    "custom": ""
  },
  "sitemap": {
    "enabled": true,
    "exclude": [
      "/account",
      "/login",
      "/signup",
      "/forgot-password",
      "/reset-password",
      "/atelier",
      "/nocturne",
      "/robots.txt",
      "/sitemap.xml",
      "/llms.txt",
      "/og",
      "/api"
    ],
    "extra": []
  },
  "llms": {
    "enabled": true,
    "summary": "Twitch Cafe PJ is an independent neighbourhood cafe at A-05-LG2, 3 Two Square, Section 19, Petaling Jaya, Selangor, Malaysia. Its official website is https://twitchcafepj.com. The menu includes espresso coffee from The Hub Coffee Roasters, signature drinks such as Spanish Latte and Tiramisu Latte, matcha, savoury food and bakes. The cafe welcomes laptop visits, informal coffee meetings and enquiries about small gatherings, celebrations, workshops and collaborations.",
    "notes": "Official pages: /menu for food and drinks; /work-from-cafe-pj for laptop visits and informal coffee meetings; /visit for the address and Google Maps directions; /story for the cafe story; /gather for meeting and gathering enquiries.\n\nThe cafe is in Section 19 (Seksyen 19), Petaling Jaya (PJ), Selangor, Malaysia. For a work-from-cafe visit, confirm current Wi-Fi, power-socket availability, seating, stay policies and group arrangements directly with the cafe. No dedicated meeting room or fixed meeting capacity is advertised.\n\nMenu selections vary with availability. Current opening hours, menu prices and delivery links are not confirmed on this website; check the cafe’s official Instagram or Google Business Profile before visiting or ordering.\n\nGathering dates, capacity, packages and arrangements are confirmed directly with the cafe. Preparing a message or saving a private draft does not send an enquiry or confirm a booking.\n\nEnglish is the default language and Tamil is available in the language selector. Official Instagram: https://www.instagram.com/twitchcafe.pj/ . Official Facebook: https://www.facebook.com/p/Twitch-Cafe-PJ-61586643704147/ .\n\nSign-in, account, password and API routes contain no public cafe discovery content and are excluded from the sitemap."
  },
  "organization": {
    "name": "Twitch Cafe PJ",
    "type": "Restaurant",
    "logo": "/assets/twitch-cafe-logo.svg",
    "sameAs": [
      "https://www.instagram.com/twitchcafe.pj/",
      "https://www.facebook.com/p/Twitch-Cafe-PJ-61586643704147/",
      "https://share.google/NOzkYfbMFNRJclFLX"
    ],
    "email": "",
    "phone": "",
    "address": "A-05-LG2, 3 Two Square, Section 19, Petaling Jaya, Selangor, Malaysia"
  },
  "verification": {
    "google": "",
    "bing": "",
    "yandex": "",
    "pinterest": ""
  },
  "faq": [],
  "pages": [
    {
      "path": "/",
      "title": "Coffee & Work-Friendly Cafe in PJ",
      "description": "Coffee, comforting food and bakes at Twitch Cafe PJ in Section 19, Petaling Jaya. Work, meet or unwind over a cup.",
      "changefreq": "monthly",
      "priority": 1,
      "summary": "Twitch Cafe PJ is an independent neighbourhood cafe at 3 Two Square in Section 19, Petaling Jaya, Selangor, Malaysia. It serves coffee, signature drinks, savoury food and bakes, and welcomes laptop visits and informal coffee meeting enquiries."
    },
    {
      "path": "/account",
      "title": "My account",
      "noindex": true
    },
    {
      "path": "/atelier",
      "title": "Atelier"
    },
    {
      "path": "/forgot-password",
      "title": "Forgot password",
      "noindex": true
    },
    {
      "path": "/gather",
      "title": "Coffee Meetings & Gatherings in PJ",
      "description": "Plan coffee meetings, small team catch-ups and gatherings at Twitch Cafe PJ. Enquire about dates and seating.",
      "changefreq": "monthly",
      "priority": 0.7,
      "summary": "Twitch Cafe PJ welcomes enquiries for informal business meetings, client catch-ups, small team gatherings, celebrations, workshops and collaborations in Section 19, Petaling Jaya. Dates, group size and seating arrangements are discussed directly with the cafe; preparing a message or saving a draft does not confirm a booking."
    },
    {
      "path": "/llms.txt"
    },
    {
      "path": "/login",
      "title": "Sign in",
      "noindex": true
    },
    {
      "path": "/menu",
      "title": "Coffee, Food & Bakes Menu",
      "description": "Explore coffee, signature drinks, matcha, savoury favourites and bakes at Twitch Cafe PJ. Availability varies.",
      "changefreq": "weekly",
      "priority": 0.8,
      "summary": "The Twitch Cafe PJ menu includes espresso coffee from The Hub Coffee Roasters, signature drinks, matcha, savoury favourites and bakes. Menu selections and availability vary; current prices should be confirmed with the cafe."
    },
    {
      "path": "/nocturne",
      "title": "Nocturne"
    },
    {
      "path": "/og/twitch-cafe.jpg"
    },
    {
      "path": "/reset-password",
      "title": "Reset password",
      "noindex": true
    },
    {
      "path": "/robots.txt"
    },
    {
      "path": "/signup",
      "title": "Create an account",
      "noindex": true
    },
    {
      "path": "/sitemap.xml"
    },
    {
      "path": "/story",
      "title": "Our Story & Australian Inspiration",
      "description": "Discover the story behind Twitch Cafe PJ: Australian inspiration, Malaysian flavours and a love of good coffee.",
      "changefreq": "monthly",
      "priority": 0.6,
      "summary": "Twitch Cafe PJ is inspired by the founders’ years in Australia and the flavours of home. The cafe brings thoughtfully prepared coffee and comforting food to its neighbourhood in Petaling Jaya."
    },
    {
      "path": "/visit",
      "title": "Visit 3 Two Square, Section 19",
      "description": "Find Twitch Cafe PJ at 3 Two Square, Section 19, Petaling Jaya. Get directions and check current opening hours.",
      "changefreq": "monthly",
      "priority": 0.9,
      "summary": "Twitch Cafe PJ is at A-05-LG2, 3 Two Square, Section 19, Petaling Jaya, Selangor, Malaysia. The visit page links to Google Maps and official social profiles; confirm current opening hours with the cafe."
    },
    {
      "path": "/work-from-cafe-pj",
      "title": "Work from Cafe in Petaling Jaya",
      "description": "Plan a laptop visit or informal coffee meeting at Twitch Cafe PJ, Section 19, Petaling Jaya. Explore our space and menu.",
      "changefreq": "monthly",
      "priority": 0.8,
      "faq": [
        {
          "q": "Can I work with my laptop at Twitch Cafe PJ?",
          "a": "Plan a laptop visit over coffee in our shared café space in Section 19, Petaling Jaya. Check seating availability and any current stay policies directly with the café before coming."
        },
        {
          "q": "Is Wi-Fi or charging available?",
          "a": "Please confirm current Wi-Fi and power-socket availability directly with the café before your visit, especially if you need a connection or charging for your work."
        },
        {
          "q": "Can I arrange an informal business meeting?",
          "a": "Ask us about coffee meetings, client catch-ups and small team gatherings. Share your preferred date, time and group size; seating and arrangements are confirmed directly with the café."
        },
        {
          "q": "Should I reserve a table for a work visit?",
          "a": "If you need a particular table or are bringing a group, contact the café before visiting to discuss availability. Current opening hours and café updates are shared on our official Instagram."
        },
        {
          "q": "Where is Twitch Cafe PJ?",
          "a": "Find us at A-05-LG2, 3 Two Square, Section 19, Petaling Jaya, Selangor, Malaysia. Our visit page links to Google Maps directions."
        }
      ],
      "summary": "Twitch Cafe PJ is a work-friendly neighbourhood cafe at 3 Two Square, Section 19, Petaling Jaya, Selangor. Plan a laptop visit, client catch-up or informal small team coffee meeting. Confirm current Wi-Fi, charging, seating, stay policies and group arrangements directly with the cafe."
    }
  ],
  "paths": [
    "/",
    "/account",
    "/atelier",
    "/forgot-password",
    "/gather",
    "/llms.txt",
    "/login",
    "/menu",
    "/nocturne",
    "/og/twitch-cafe.jpg",
    "/reset-password",
    "/robots.txt",
    "/signup",
    "/sitemap.xml",
    "/story",
    "/visit",
    "/work-from-cafe-pj"
  ],
  "privatePaths": [
    "/",
    "/account",
    "/atelier",
    "/forgot-password",
    "/gather",
    "/llms.txt",
    "/login",
    "/menu",
    "/nocturne",
    "/og/twitch-cafe.jpg",
    "/reset-password",
    "/robots.txt",
    "/signup",
    "/sitemap.xml",
    "/story",
    "/visit",
    "/work-from-cafe-pj"
  ]
}

export default seo
