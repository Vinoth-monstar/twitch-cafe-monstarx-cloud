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
  "image": null,
  "imageAlt": "",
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
      "title": "Twitch Cafe"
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
      "title": "Gather here"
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
      "title": "The menu"
    },
    {
      "path": "/nocturne",
      "title": "Nocturne"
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
      "title": "Our story"
    },
    {
      "path": "/visit",
      "title": "Visit us"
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
    "/reset-password",
    "/robots.txt",
    "/signup",
    "/sitemap.xml",
    "/story",
    "/visit"
  ]
}

export default seo
