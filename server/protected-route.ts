import { Elysia } from 'elysia'
import { auth } from '@/lib/auth'

// Mounts better-auth at /api/auth/*
export const betterAuth = new Elysia({ name: 'better-auth' })
  .mount(auth.handler)
  .macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        const session = await auth.api.getSession({ headers })

        if (!session) {
          status(401)
          throw new Error('Unauthorized')
        }

        return session
      },
    },
  })
