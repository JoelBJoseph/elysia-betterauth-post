'use client'

import { useRouter } from 'next/navigation'
import { clientApi } from '@/lib/api-client'

export function DeleteButton({ postId }: { postId: string }) {
  const router = useRouter()

  async function handleDelete() {
    if (!confirm('Delete this post?')) return

    await clientApi.posts({ id: postId }).delete()
    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      className="text-sm text-red-600 underline"
    >
      Delete
    </button>
  )
}
