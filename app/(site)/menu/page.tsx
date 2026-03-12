import { client } from '@/sanity/lib/client'
import { MENU_CATEGORIES_QUERY, MENU_ITEMS_QUERY } from '@/sanity/lib/queries'
import { MenuClient } from './MenuClient'

export default async function MenuPage() {
  const [categories, items] = await Promise.all([
    client.fetch(MENU_CATEGORIES_QUERY),
    client.fetch(MENU_ITEMS_QUERY),
  ])

  return <MenuClient categories={categories} items={items} />
}
