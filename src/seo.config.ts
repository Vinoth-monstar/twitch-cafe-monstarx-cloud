// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "https://twitchcafepj.com",
  "siteName": "Twitch Cafe PJ",
  "defaultTitle": "Twitch Cafe PJ | Coffee & Bakes in Section 19",
  "titleTemplate": "%s · Twitch Cafe PJ",
  "defaultDescription": "Discover Twitch Cafe in Section 19, Petaling Jaya. Enjoy thoughtfully prepared coffee, comforting food and bakes at 3 Two Square. Explore our menu and visit.",
  "keywords": [
    "Twitch Cafe PJ",
    "cafe Petaling Jaya",
    "coffee Section 19",
    "cafe 3 Two Square"
  ],
  "locale": "en-MY",
  "themeColor": "#15291f",
  "image": "https://twitchcafepj.com/og/twitch-cafe.jpg",
  "imageAlt": "Twitch Cafe PJ — Good coffee. Better company. Iced coffee at 3 Two Square, Section 19, Petaling Jaya.",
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
    "summary": "Twitch Cafe PJ is an independent neighbourhood cafe at A-05-LG2, 3 Two Square, Section 19, Petaling Jaya, Selangor, Malaysia. Its official website is https://twitchcafepj.com. The menu includes espresso coffee from The Hub Coffee Roasters, signature drinks such as Spanish Latte and Tiramisu Latte, matcha, savoury food and bakes. The cafe also welcomes enquiries about small gatherings, private celebrations, workshops and collaborations.",
    "notes": "Official pages: /menu for food and drinks; /visit for the address and Google Maps directions; /story for the cafe story; /gather for gathering enquiries.\n\nMenu selections vary with availability. Current opening hours, menu prices and delivery links are not confirmed on this website; check the cafe’s official Instagram or Google Business Profile before visiting or ordering.\n\nGathering dates, capacity, packages and arrangements are confirmed directly with the cafe. Preparing a message or saving a private draft does not send an enquiry or confirm a booking.\n\nEnglish is the default language and Tamil is available in the language selector. Official Instagram: https://www.instagram.com/twitchcafe.pj/ . Official Facebook: https://www.facebook.com/p/Twitch-Cafe-PJ-61586643704147/ .\n\nSign-in, account, password and API routes contain no public cafe discovery content and are excluded from the sitemap."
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
      "title": "Coffee & Bakes in Section 19, Petaling Jaya",
      "description": "Discover Twitch Cafe in Section 19, Petaling Jaya. Enjoy thoughtfully prepared coffee, comforting food and bakes at 3 Two Square. Explore our menu and visit.",
      "changefreq": "monthly",
      "priority": 1,
      "summary": "Twitch Cafe PJ is an independent neighbourhood cafe at 3 Two Square in Section 19, Petaling Jaya, Selangor, Malaysia. It serves coffee, signature drinks, savoury food and bakes."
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
      "title": "Small Gatherings & Workshops in Petaling Jaya",
      "description": "Plan a small gathering, private celebration, workshop or collaboration at Twitch Cafe PJ. Share your idea and confirm dates and arrangements directly with us.",
      "changefreq": "monthly",
      "priority": 0.7,
      "summary": "Twitch Cafe PJ welcomes enquiries for small group gatherings, private events, workshops, bulk drinks and collaborations. Details are discussed directly with the cafe; preparing a message or saving a draft does not confirm a booking."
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
      "description": "Explore espresso coffee, Spanish Latte, Tiramisu Latte, matcha, savoury favourites and bakes at Twitch Cafe PJ. Selections vary with availability.",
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
      "title": "Our Story: From Brisbane to Petaling Jaya",
      "description": "Meet Twitch Cafe PJ: a neighbourhood cafe inspired by years in Australia, comforting Malaysian flavours and the people who make every coffee stop feel like home.",
      "changefreq": "monthly",
      "priority": 0.6,
      "summary": "Twitch Cafe PJ is inspired by the founders’ years in Australia and the flavours of home. The cafe brings thoughtfully prepared coffee and comforting food to its neighbourhood in Petaling Jaya."
    },
    {
      "path": "/visit",
      "title": "Visit Us at 3 Two Square, Section 19",
      "description": "Find Twitch Cafe PJ at A-05-LG2, 3 Two Square, Section 19, Petaling Jaya. Get Google Maps directions and connect with the cafe for current opening hours.",
      "changefreq": "monthly",
      "priority": 0.9,
      "summary": "Twitch Cafe PJ is at A-05-LG2, 3 Two Square, Section 19, Petaling Jaya, Selangor, Malaysia. The visit page links to Google Maps and official social profiles; confirm current opening hours with the cafe."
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
    "/visit"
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
    "/visit"
  ]
}

export default seo
