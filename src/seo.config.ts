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
    "summary": "",
    "notes": ""
  },
  "organization": {
    "name": "Twitch Cafe Monstarx · Cloud",
    "type": "Organization",
    "logo": null,
    "sameAs": [],
    "email": "",
    "phone": "",
    "address": ""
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
