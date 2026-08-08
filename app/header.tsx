import Link from 'next/link'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { SignOutButton } from './sign-out-button'

export async function Header() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          Simple Blog
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          {session ? (
            <>
              <span className="text-gray-600">{session.user.name}</span>
              <Link href="/new" className="underline">
                New post
              </Link>
              <SignOutButton />
            </>
          ) : (
            <Link href="/login" className="underline">
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
