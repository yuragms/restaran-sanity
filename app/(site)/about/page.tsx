import { client } from '@/sanity/lib/client'
import { ABOUT_SECTION_QUERY } from '@/sanity/lib/queries'

export default async function AboutPage() {
  const about = await client.fetch<{
    title?: string
    body?: string
  }>(ABOUT_SECTION_QUERY)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-4xl font-medium text-foreground">
          {about?.title ?? 'About Us'}
        </h1>
        {about?.body && (
          <p className="mt-6 text-lg text-foreground/90 leading-relaxed whitespace-pre-line">
            {about.body}
          </p>
        )}
      </div>
    </div>
  )
}
