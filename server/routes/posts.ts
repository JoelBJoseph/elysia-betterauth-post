import { Elysia, t } from 'elysia'
import { desc, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { posts, user } from '@/lib/schema'
import { betterAuth } from '../protected-route'

export const postsRouter = new Elysia({ prefix: '/posts' })
  .use(betterAuth)
  // List all posts (public)
  .get('/', async () => {
    const allPosts = await db
      .select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        authorId: posts.authorId,
        createdAt: posts.createdAt,
        authorName: user.name,
      })
      .from(posts)
      .innerJoin(user, eq(posts.authorId, user.id))
      .orderBy(desc(posts.createdAt))

    return allPosts
  })
  // Create a post (requires login)
  .post(
    '/',
    async ({ body, user }) => {
      const id = crypto.randomUUID()

      await db.insert(posts).values({
        id,
        title: body.title,
        content: body.content,
        authorId: user.id,
        createdAt: new Date(),
      })

      return { id }
    },
    {
      auth: true,
      body: t.Object({
        title: t.String({ minLength: 1 }),
        content: t.String({ minLength: 1 }),
      }),
    }
  )
  // Delete own post (requires login)
  .delete(
    '/:id',
    async ({ params, user, status }) => {
      const [post] = await db
        .select()
        .from(posts)
        .where(eq(posts.id, params.id))

      if (!post) return status(404, { error: 'Post not found' })
      if (post.authorId !== user.id) {
        return status(403, { error: 'Not your post' })
      }

      await db.delete(posts).where(eq(posts.id, params.id))
      return { ok: true }
    },
    { auth: true }
  )
