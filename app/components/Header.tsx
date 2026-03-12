import { client } from '@/sanity/lib/client'
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries'
import { urlForImage } from '@/sanity/lib/image'
import { HeaderClient } from './HeaderClient'

export async function Header() {
  const settings = await client.fetch<{
    title?: string
    subtitle?: string
    logo?: { asset?: { _ref: string } }
  }>(SITE_SETTINGS_QUERY)

  const siteName = settings?.title ?? 'Restaurant'
  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]
  const logoUrl = settings?.logo ? urlForImage(settings.logo, 120) : null

  return (
    <HeaderClient
      siteName={siteName}
      logoUrl={logoUrl}
      navLinks={navLinks}
    />
  )
}
