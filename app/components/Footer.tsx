import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY, CONTACT_INFO_QUERY } from '@/sanity/lib/queries'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export async function Footer() {
  const [settings, contact] = await Promise.all([
    client.fetch<{ title?: string; subtitle?: string }>(SITE_SETTINGS_QUERY),
    client.fetch<{
      address?: string
      phone?: string
      email?: string
      hours?: string
      socialLinks?: { label?: string; url?: string }[]
    }>(CONTACT_INFO_QUERY),
  ])

  const siteName = settings?.title ?? 'Restaurant'

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-serif text-xl font-medium text-foreground">
              {siteName}
            </Link>
            {settings?.subtitle && (
              <p className="mt-2 text-sm text-muted">{settings.subtitle}</p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted">Visit</h3>
            {contact?.address && (
              <p className="mt-2 flex items-start gap-2 text-sm text-foreground/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {contact.address}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted">Contact</h3>
            <ul className="mt-2 space-y-2 text-sm text-foreground/90">
              {contact?.phone && (
                <li>
                  <a href={`tel:${contact.phone}`} className="flex items-center gap-2 hover:text-accent">
                    <Phone className="h-4 w-4 text-accent" />
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact?.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="flex items-center gap-2 hover:text-accent">
                    <Mail className="h-4 w-4 text-accent" />
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted">Hours</h3>
            {contact?.hours && (
              <p className="mt-2 flex items-start gap-2 text-sm text-foreground/90">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span className="whitespace-pre-line">{contact.hours}</span>
              </p>
            )}
          </div>
        </div>

        {contact?.socialLinks && contact.socialLinks.length > 0 && (
          <div className="mt-8 flex gap-4 border-t border-border pt-8">
            {contact.socialLinks.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
