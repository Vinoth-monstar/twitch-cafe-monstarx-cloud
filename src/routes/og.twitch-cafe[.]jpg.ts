import { createFileRoute } from '@tanstack/react-router'
import { socialImageBase64, socialImageEtag } from '@/data/social-image'

const bytes = Uint8Array.from(atob(socialImageBase64), (character) => character.charCodeAt(0))

function socialImage(request: Request, head = false) {
  const headers = {
    'Content-Type': 'image/jpeg',
    'Cache-Control': 'public, max-age=3600',
    ETag: socialImageEtag,
    'X-Content-Type-Options': 'nosniff',
  }
  if (request.headers.get('if-none-match') === socialImageEtag) {
    return new Response(null, { status: 304, headers })
  }
  return new Response(head ? null : bytes, {
    headers: { ...headers, 'Content-Length': String(bytes.byteLength) },
  })
}

// Serve real JPEG bytes from text source. SVG is not a reliable social-card format.
export const Route = createFileRoute('/og/twitch-cafe.jpg')({
  server: {
    handlers: {
      GET: ({ request }) => socialImage(request),
      HEAD: ({ request }) => socialImage(request, true),
    },
  },
})
