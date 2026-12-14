import { seoConfig } from '@/lib/monstarx/seo'

// These routes serve public café content without an account. MonstarX currently
// derives every route as private, and regenerates that list during sync/build.
// The owner approved correcting this classification on 14 December 2026.
// Correct the shared config at router startup so the managed head, sitemap and
// llms.txt use one policy. Owner noindex settings and real server guards remain.
const publicCafePaths = new Set(['/', '/menu', '/story', '/gather', '/visit', '/work-from-cafe-pj'])

if (seoConfig.privatePaths?.length) {
  seoConfig.privatePaths = seoConfig.privatePaths.filter((path) => !publicCafePaths.has(path))
}
