import type { Metadata } from 'next'
import './globals.css'
import { Header } from './header'

export const metadata: Metadata = {
  title: 'Simple Blog',
  description: 'A minimal blog with Better Auth',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <Header />
        {children}
      </body>
    </html>
  )
}
