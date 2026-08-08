import { headers } from 'next/headers'
import { api } from '@/lib/eden'
import { auth } from '@/lib/auth'
import { DeleteButton } from './delete-button'

export default async function Home() {
  const [session, postsRes] = await Promise.all([
    auth.api.getSession({ headers: await headers() }),
    api.posts.get(),
  ])

  const posts = postsRes.data ?? []

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">Posts</h1>

        {posts.length === 0 ? (
          <p className="text-gray-500">
            No posts yet.{' '}
            {session ? 'Write your first one!' : 'Sign in to write one.'}
          </p>
        ) : (
          <ul className="space-y-8">
            {posts.map((post) => (
              <li key={post.id} className="border-b pb-8">
                <h2 className="text-xl font-semibold">{post.title}</h2>
                <p className="mt-1 text-sm text-gray-500">
                  by {post.authorName} ·{' '}
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
                <p className="mt-3 whitespace-pre-wrap">{post.content}</p>
                {session?.user.id === post.authorId && (
                  <div className="mt-3">
                    <DeleteButton postId={post.id} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
    </main>
  )
}
