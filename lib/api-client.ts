import { treaty } from '@elysia/eden'
import type { app } from '@/app/api/[[...slugs]]/route'

const baseUrl =
  typeof window !== 'undefined'
    ? window.location.origin
    : process.env.BETTER_AUTH_URL ?? 'http://localhost:3000'

export const clientApi = treaty<typeof app>(baseUrl, {
  fetch: { credentials: 'include' },
}).api
