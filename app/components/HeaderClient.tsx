'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

type NavLink = { label?: string; href?: string }

export function HeaderClient({
  siteName,
  logoUrl,
  navLinks,
}: {
  siteName: string
  logoUrl: string | null
  navLinks: NavLink[]
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl font-medium text-foreground">
          {logoUrl ? (
            <Image src={logoUrl} alt={siteName} width={120} height={40} className="h-10 w-auto" />
          ) : (
            siteName
          )}
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href ?? link.label}
              href={link.href ?? '#'}
              className="text-sm text-foreground/90 transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted hover:text-accent"
          >
            CMS
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="absolute left-0 right-0 top-16 border-b border-border bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href ?? link.label}
                href={link.href ?? '#'}
                className="text-foreground/90 hover:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent"
              onClick={() => setMobileOpen(false)}
            >
              CMS
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
