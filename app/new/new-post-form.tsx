'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { clientApi } from '@/lib/api-client'

export function NewPostForm() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: apiError } = await clientApi.posts.post({
      title,
      content,
    })

    if (apiError) {
      setError('Failed to create post. Are you logged in?')
      setLoading(false)
      return
    }

    if (data) {
      router.push('/')
      router.refresh()
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full rounded border px-3 py-2 text-lg font-medium"
      />
      <textarea
        placeholder="Write your post..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows={8}
        className="w-full rounded border px-3 py-2"
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? 'Publishing...' : 'Publish'}
      </button>
    </form>
  )
}
