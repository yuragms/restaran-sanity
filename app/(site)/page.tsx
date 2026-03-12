import Link from 'next/link'
import Image from 'next/image'
import { client } from '@/sanity/lib/client'
import { HERO_BANNER_QUERY, FEATURED_MENU_ITEMS_QUERY, ABOUT_SECTION_QUERY } from '@/sanity/lib/queries'
import { urlForImage } from '@/sanity/lib/image'

type HeroBanner = {
  title?: string
  subtitle?: string
  backgroundImage?: { asset?: { _ref: string } }
  ctaLabel?: string
  ctaHref?: string
}

type MenuItem = {
  _id: string
  title?: string
  description?: string
  price?: number
  image?: { asset?: { _ref: string } }
  category?: { title?: string }
}

type AboutSection = {
  title?: string
  body?: string
}

export default async function HomePage() {
  const [hero, featuredItems, about] = await Promise.all([
    client.fetch<HeroBanner | null>(HERO_BANNER_QUERY),
    client.fetch<MenuItem[]>(FEATURED_MENU_ITEMS_QUERY),
    client.fetch<AboutSection | null>(ABOUT_SECTION_QUERY),
  ])

  const heroBg = hero?.backgroundImage
    ? urlForImage(hero.backgroundImage, 1920, 1080)
    : null

  return (
    <div>
      {/* Hero */}
      <section
        className="relative flex min-h-[85vh] flex-col items-center justify-center bg-cover bg-center px-4 text-center"
        style={heroBg ? { backgroundImage: `url(${heroBg})` } : { backgroundColor: 'var(--card)' }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-3xl animate-fade-in-up">
          <h1 className="font-serif text-4xl font-medium tracking-wide text-white drop-shadow md:text-6xl">
            {hero?.title ?? 'Welcome'}
          </h1>
          {hero?.subtitle && (
            <p className="mt-4 text-lg text-white/90 md:text-xl">
              {hero.subtitle}
            </p>
          )}
          {(hero?.ctaLabel && hero?.ctaHref) && (
            <Link
              href={hero.ctaHref}
              className="mt-8 inline-block rounded border border-accent bg-accent px-8 py-3 font-medium text-background transition hover:bg-accent-hover"
            >
              {hero.ctaLabel}
            </Link>
          )}
        </div>
      </section>

      {/* Featured */}
      {featuredItems && featuredItems.length > 0 && (
        <section className="border-t border-border bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-medium text-foreground md:text-4xl">
              Featured Dishes
            </h2>
            <p className="mt-2 text-muted">
              A selection of our finest offerings
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredItems.map((item, i) => (
                <Link
                  key={item._id}
                  href="/menu"
                  className="group animate-fade-in-up rounded-lg border border-border bg-card p-4 transition hover:border-accent"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-md bg-border">
                    {item.image ? (
                      <Image
                        src={urlForImage(item.image, 400, 300)}
                        alt={item.title ?? ''}
                        width={400}
                        height={300}
                        className="h-full w-full object-cover transition group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-muted">
                        No image
                      </div>
                    )}
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-medium text-foreground">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-1 line-clamp-2 text-sm text-muted">
                      {item.description}
                    </p>
                  )}
                  <p className="mt-2 text-accent">
                    ${item.price?.toFixed(2)}
                  </p>
                </Link>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/menu"
                className="inline-block rounded border border-accent px-6 py-2 text-accent transition hover:bg-accent hover:text-background"
              >
                View full menu
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* About preview */}
      {(about?.title || about?.body) && (
        <section className="border-t border-border bg-card py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-medium text-foreground md:text-4xl">
                {about?.title ?? 'Our Story'}
              </h2>
              {about?.body && (
                <p className="mt-4 text-foreground/90 leading-relaxed">
                  {about.body}
                </p>
              )}
              <Link
                href="/about"
                className="mt-8 inline-block text-accent underline-offset-4 hover:underline"
              >
                Learn more
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-border bg-background py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-medium text-foreground">
            Reserve your table
          </h2>
          <p className="mt-2 text-muted">
            Experience exceptional cuisine in an intimate setting
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded bg-accent px-8 py-3 font-medium text-background transition hover:bg-accent-hover"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  )
}
