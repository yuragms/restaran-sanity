import { client } from '@/sanity/lib/client'
import { CONTACT_INFO_QUERY } from '@/sanity/lib/queries'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default async function ContactPage() {
  const contact = await client.fetch<{
    address?: string
    phone?: string
    email?: string
    hours?: string
    mapUrl?: string
    socialLinks?: { label?: string; url?: string }[]
  }>(CONTACT_INFO_QUERY)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-medium text-foreground">Contact</h1>
      <p className="mt-2 text-muted">Get in touch or reserve a table</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          {contact?.address && (
            <div className="flex gap-4">
              <MapPin className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h2 className="font-medium text-foreground">Address</h2>
                <p className="mt-1 text-foreground/90 whitespace-pre-line">{contact.address}</p>
              </div>
            </div>
          )}

          {contact?.phone && (
            <div className="flex gap-4">
              <Phone className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h2 className="font-medium text-foreground">Phone</h2>
                <a href={`tel:${contact.phone}`} className="mt-1 block text-foreground/90 hover:text-accent">
                  {contact.phone}
                </a>
              </div>
            </div>
          )}

          {contact?.email && (
            <div className="flex gap-4">
              <Mail className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h2 className="font-medium text-foreground">Email</h2>
                <a href={`mailto:${contact.email}`} className="mt-1 block text-foreground/90 hover:text-accent">
                  {contact.email}
                </a>
              </div>
            </div>
          )}

          {contact?.hours && (
            <div className="flex gap-4">
              <Clock className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h2 className="font-medium text-foreground">Opening hours</h2>
                <p className="mt-1 text-foreground/90 whitespace-pre-line">{contact.hours}</p>
              </div>
            </div>
          )}

          {contact?.socialLinks && contact.socialLinks.length > 0 && (
            <div>
              <h2 className="font-medium text-foreground">Follow us</h2>
              <div className="mt-2 flex flex-wrap gap-4">
                {contact.socialLinks.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {contact?.mapUrl && (
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-border">
            <iframe
              title="Map"
              src={contact.mapUrl}
              className="h-full w-full"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </div>
  )
}
