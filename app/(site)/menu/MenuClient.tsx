'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import { urlForImage } from '@/sanity/lib/image'
import { Flame, Leaf, Sparkles } from 'lucide-react'

type MenuItem = {
  _id: string
  title?: string
  description?: string
  price?: number
  image?: { asset?: { _ref: string } }
  category?: { _id: string; title?: string; order?: number }
  isFeatured?: boolean
  isNew?: boolean
  isVegetarian?: boolean
  isSpicy?: boolean
}

type MenuCategory = {
  _id: string
  title?: string
  description?: string
  order?: number
}

type FilterKey = 'all' | 'new' | 'vegetarian' | 'spicy'

export function MenuClient({
  categories,
  items,
}: {
  categories: MenuCategory[]
  items: MenuItem[]
}) {
  const [filter, setFilter] = useState<FilterKey>('all')

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    [categories]
  )

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items
    if (filter === 'new') return items.filter((i) => i.isNew)
    if (filter === 'vegetarian') return items.filter((i) => i.isVegetarian)
    if (filter === 'spicy') return items.filter((i) => i.isSpicy)
    return items
  }, [items, filter])

  const itemsByCategory = useMemo(() => {
    const map = new Map<string, MenuItem[]>()
    filteredItems.forEach((item) => {
      const catId = item.category?._id ?? 'other'
      if (!map.has(catId)) map.set(catId, [])
      map.get(catId)!.push(item)
    })
    return map
  }, [filteredItems])

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New' },
    { key: 'vegetarian', label: 'Vegetarian' },
    { key: 'spicy', label: 'Spicy' },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="font-serif text-4xl font-medium text-foreground">Our Menu</h1>
        <p className="mt-2 text-muted">Carefully crafted dishes and drinks</p>
      </div>

      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              filter === f.key
                ? 'bg-accent text-background'
                : 'bg-card text-muted border border-border hover:border-accent'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-16">
        {sortedCategories.map((cat) => {
          const catItems = itemsByCategory.get(cat._id) ?? []
          if (catItems.length === 0) return null

          return (
            <section key={cat._id}>
              <h2 className="font-serif text-2xl font-medium text-foreground border-b border-accent pb-2 inline-block">
                {cat.title}
              </h2>
              {cat.description && <p className="mt-2 text-muted">{cat.description}</p>}
              <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {catItems.map((item) => (
                  <li
                    key={item._id}
                    className="flex gap-4 rounded-lg border border-border bg-card p-4"
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md bg-border">
                      {item.image ? (
                        <Image
                          src={urlForImage(item.image, 96, 96)}
                          alt={item.title ?? ''}
                          width={96}
                          height={96}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-muted text-xs">
                          —
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-medium text-foreground">{item.title}</h3>
                        <span className="shrink-0 text-accent">${item.price?.toFixed(2)}</span>
                      </div>
                      {item.description && (
                        <p className="mt-1 text-sm text-muted line-clamp-2">{item.description}</p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.isNew && (
                          <span className="flex items-center gap-1 rounded bg-accent/20 px-2 py-0.5 text-xs text-accent">
                            <Sparkles className="h-3 w-3" /> New
                          </span>
                        )}
                        {item.isVegetarian && (
                          <span className="flex items-center gap-1 rounded bg-green-900/30 px-2 py-0.5 text-xs text-green-400">
                            <Leaf className="h-3 w-3" /> Veg
                          </span>
                        )}
                        {item.isSpicy && (
                          <span className="flex items-center gap-1 rounded bg-red-900/30 px-2 py-0.5 text-xs text-red-400">
                            <Flame className="h-3 w-3" /> Spicy
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      {filteredItems.length === 0 && (
        <p className="text-center text-muted py-12">No items match the selected filter.</p>
      )}
    </div>
  )
}
