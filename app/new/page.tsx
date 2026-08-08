import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { auth } from '@/lib/auth'
import { NewPostForm } from './new-post-form'

export default async function NewPostPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) redirect('/login')

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <Link href="/" className="mb-6 inline-block text-sm text-gray-500 underline">
        ← Back
      </Link>
      <h1 className="mb-6 text-2xl font-bold">New post</h1>
      <NewPostForm />
    </main>
  )
}
