/**
 * Seed script for restaurant Sanity dataset (demo content).
 * Заполняет singleton-документы и меню под текущие схемы.
 *
 * Запуск:
 *   SANITY_API_WRITE_TOKEN=your_token npx tsx sanity/seed.ts
 *
 * Токен c правами Editor можно создать в `https://www.sanity.io/manage`.
 */
import { createClient } from 'next-sanity'
import dotenv from 'dotenv'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const sanityDir = fileURLToPath(new URL('.', import.meta.url))
const projectRoot = resolve(sanityDir, '..')

dotenv.config({ path: resolve(projectRoot, '.env.local') })
dotenv.config({ path: resolve(projectRoot, '.env') })

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-07-11'

const token = process.env.SANITY_API_WRITE_TOKEN
if (!projectId) {
  console.error('Set NEXT_PUBLIC_SANITY_PROJECT_ID to run the seed script.')
  process.exit(1)
}
if (!dataset) {
  console.error('Set NEXT_PUBLIC_SANITY_DATASET to run the seed script.')
  process.exit(1)
}
if (!token) {
  console.error('Set SANITY_API_WRITE_TOKEN to run the seed script.')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
})

async function seed() {
  console.log('Seeding Sanity dataset for restaurant demo...')

  // Singleton: siteSettings
  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    title: 'La Maison d’Or',
    subtitle: 'Современный ресторан высокой кухни в центре города',
    tagline: 'Авторская кухня, локальные продукты и атмосферные вечера',
    // logo: можно загрузить через Studio
  })
  console.log('Created siteSettings')

  // Singleton: heroBanner
  await client.createOrReplace({
    _id: 'heroBanner',
    _type: 'heroBanner',
    title: 'Исключительная кухня. Незабываемые вечера.',
    subtitle:
      'Дегустационные сеты от шефа, сезонное меню и винная карта с более чем 200 наименованиями.',
    ctaLabel: 'Забронировать столик',
    ctaHref: '/contact',
    // backgroundImage: заполняется вручную в Studio
  })
  console.log('Created heroBanner')

  // Singleton: contactInfo
  await client.createOrReplace({
    _id: 'contactInfo',
    _type: 'contactInfo',
    address: ' ул. Золотая, 12\nМосква, 101000',
    phone: '+7 (495) 555-01-23',
    email: 'reserve@lamaisondor.ru',
    hours:
      'Пн–Чт: 18:00 – 23:00\nПт–Сб: 18:00 – 00:00\nВс: 17:00 – 22:00',
    mapUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!...', // можно заменить на реальный embed
    socialLinks: [
      { _key: 'instagram', label: 'Instagram', url: 'https://instagram.com' },
      { _key: 'facebook', label: 'Facebook', url: 'https://facebook.com' },
      { _key: 'telegram', label: 'Telegram', url: 'https://t.me' },
    ],
  })
  console.log('Created contactInfo')

  // Singleton: aboutSection
  await client.createOrReplace({
    _id: 'aboutSection',
    _type: 'aboutSection',
    title: 'О ресторане',
    body:
      'La Maison d’Or — камерный ресторан на 40 посадочных мест, где классические европейские техники сочетаются с локальными сезонными продуктами. Команда во главе с шеф-поваром Александром Морозовым создаёт меню, которое меняется каждые несколько недель.',
    images: [],
  })
  console.log('Created aboutSection')

  const categories: {
    _id: string
    title: string
    description?: string
    order: number
  }[] = [
    { _id: 'cat-appetizers', title: 'Appetizers', description: 'To begin', order: 1 },
    { _id: 'cat-steaks', title: 'Steaks', description: 'Prime cuts', order: 2 },
    { _id: 'cat-seafood', title: 'Seafood', description: 'Fresh from the coast', order: 3 },
    { _id: 'cat-mains', title: 'Mains', description: 'Signature dishes', order: 4 },
    { _id: 'cat-desserts', title: 'Desserts', description: 'Sweet finishes', order: 5 },
    { _id: 'cat-cocktails', title: 'Cocktails', description: 'Crafted drinks', order: 6 },
    { _id: 'cat-wines', title: 'Wines', description: 'Curated selection', order: 7 },
    { _id: 'cat-spirits', title: 'Spirits', description: 'Premium spirits', order: 8 },
  ]

  for (const cat of categories) {
    await client.createOrReplace({
      _type: 'menuCategory',
      ...cat,
    })
  }
  console.log('Created menu categories')

  const items: Array<{
    _id: string
    _type: 'menuItem'
    title: string
    description?: string
    price: number
    category: { _type: 'reference'; _ref: string }
    isFeatured?: boolean
    isNew?: boolean
    isVegetarian?: boolean
    isSpicy?: boolean
  }> = [
    {
      _id: 'item-1',
      _type: 'menuItem',
      title: 'Тартар из тунца',
      description: 'Свежий тунец, авокадо, кунжут, соус с имбирём и соевым соусом.',
      price: 24,
      category: { _type: 'reference', _ref: 'cat-appetizers' },
      isFeatured: true,
      isNew: true,
    },
    {
      _id: 'item-2',
      _type: 'menuItem',
      title: 'Буррата с трюфелем',
      description: 'Сливочная буррата, конфит из томатов и трюфельное масло.',
      price: 22,
      category: { _type: 'reference', _ref: 'cat-appetizers' },
      isVegetarian: true,
    },
    {
      _id: 'item-3',
      _type: 'menuItem',
      title: 'Брускетта с томатами',
      description: 'Хрустящий хлеб, спелые томаты, чеснок и оливковое масло.',
      price: 14,
      category: { _type: 'reference', _ref: 'cat-appetizers' },
      isVegetarian: true,
    },
    {
      _id: 'item-4',
      _type: 'menuItem',
      title: 'Крабовые котлеты',
      description: 'Нежное крабовое мясо, соус ремулад и долька лимона.',
      price: 28,
      category: { _type: 'reference', _ref: 'cat-appetizers' },
    },
    {
      _id: 'item-5',
      _type: 'menuItem',
      title: 'Карпаччо из говядины',
      description: 'Тонко нарезанная мраморная говядина, руккола, пармезан и каперсы.',
      price: 26,
      category: { _type: 'reference', _ref: 'cat-appetizers' },
    },
    {
      _id: 'item-6',
      _type: 'menuItem',
      title: 'Стейк рибай',
      description: 'Прайм говядина, обжаренная на гриле, подаётся с маслом из костного мозга.',
      price: 58,
      category: { _type: 'reference', _ref: 'cat-steaks' },
      isFeatured: true,
    },
    {
      _id: 'item-7',
      _type: 'menuItem',
      title: 'Филе миньон',
      description: 'Нежная вырезка с соусом из зелёного перца и картофелем гратен.',
      price: 52,
      category: { _type: 'reference', _ref: 'cat-steaks' },
      isFeatured: true,
    },
    {
      _id: 'item-8',
      _type: 'menuItem',
      title: 'Стриплойн вагю',
      description: 'Японская говядина A5 с кремом из васаби.',
      price: 98,
      category: { _type: 'reference', _ref: 'cat-steaks' },
    },
    {
      _id: 'item-9',
      _type: 'menuItem',
      title: 'Нью-Йорк стрип',
      description: 'Стейк 400 г с травяной корочкой и соусом из красного вина.',
      price: 56,
      category: { _type: 'reference', _ref: 'cat-steaks' },
    },
    {
      _id: 'item-10',
      _type: 'menuItem',
      title: 'Портерхаус на двоих',
      description: 'Большой стейк на кости, подаётся с соусом бернез.',
      price: 120,
      category: { _type: 'reference', _ref: 'cat-steaks' },
    },
    {
      _id: 'item-11',
      _type: 'menuItem',
      title: 'Лобстер по‑бретонски',
      description: 'Лобстер, томлённый в сливочном масле, подаётся с лимоном.',
      price: 72,
      category: { _type: 'reference', _ref: 'cat-seafood' },
      isFeatured: true,
    },
    {
      _id: 'item-12',
      _type: 'menuItem',
      title: 'Морской окунь на сковороде',
      description: 'Фенхель, цитрусовый соус бёр блан.',
      price: 44,
      category: { _type: 'reference', _ref: 'cat-seafood' },
    },
    {
      _id: 'item-13',
      _type: 'menuItem',
      title: 'Гребешки с цветной капустой',
      description: 'Обжаренные гребешки, пюре из цветной капусты и ореховое масло.',
      price: 42,
      category: { _type: 'reference', _ref: 'cat-seafood' },
      isNew: true,
    },
    {
      _id: 'item-14',
      _type: 'menuItem',
      title: 'Лосось на гриле',
      description: 'Соус из укропа и сметаны, огуречный салат.',
      price: 38,
      category: { _type: 'reference', _ref: 'cat-seafood' },
    },
    {
      _id: 'item-15',
      _type: 'menuItem',
      title: 'Утиная грудка с вишней',
      description: 'Соус из вишни и гарнир из картофеля, запечённого в утином жире.',
      price: 48,
      category: { _type: 'reference', _ref: 'cat-mains' },
      isFeatured: true,
    },
    {
      _id: 'item-16',
      _type: 'menuItem',
      title: 'Каре ягнёнка',
      description: 'Мятный соус и запечённые сезонные овощи.',
      price: 54,
      category: { _type: 'reference', _ref: 'cat-mains' },
    },
    {
      _id: 'item-17',
      _type: 'menuItem',
      title: 'Телячья котлета с грибами',
      description: 'Рагу из лесных грибов и картофельное пюре.',
      price: 62,
      category: { _type: 'reference', _ref: 'cat-mains' },
    },
    {
      _id: 'item-18',
      _type: 'menuItem',
      title: 'Овощной Веллингтон',
      description: 'Слоёное тесто, запечённые корнеплоды и шпинат.',
      price: 36,
      category: { _type: 'reference', _ref: 'cat-mains' },
      isVegetarian: true,
    },
    {
      _id: 'item-19',
      _type: 'menuItem',
      title: 'Крем-брюле',
      description: 'Классический ванильный крем с карамельной корочкой.',
      price: 14,
      category: { _type: 'reference', _ref: 'cat-desserts' },
    },
    {
      _id: 'item-20',
      _type: 'menuItem',
      title: 'Тирамису',
      description: 'Эспрессо, савоярди и маскарпоне.',
      price: 15,
      category: { _type: 'reference', _ref: 'cat-desserts' },
    },
    {
      _id: 'item-21',
      _type: 'menuItem',
      title: 'Шоколадный суфле',
      description: 'Подаётся тёплым с соусом англез.',
      price: 16,
      category: { _type: 'reference', _ref: 'cat-desserts' },
      isNew: true,
    },
    {
      _id: 'item-22',
      _type: 'menuItem',
      title: 'Сырная тарелка',
      description: 'Пять выдержанных сыров, мёд и орехи.',
      price: 22,
      category: { _type: 'reference', _ref: 'cat-desserts' },
    },
    {
      _id: 'item-23',
      _type: 'menuItem',
      title: 'Олд Фэшн',
      description: 'Бурбон, биттер, апельсиновая цедра.',
      price: 16,
      category: { _type: 'reference', _ref: 'cat-cocktails' },
    },
    {
      _id: 'item-24',
      _type: 'menuItem',
      title: 'Эспрессо мартини',
      description: 'Водка, кофейный ликёр и свежий эспрессо.',
      price: 15,
      category: { _type: 'reference', _ref: 'cat-cocktails' },
      isNew: true,
    },
    {
      _id: 'item-25',
      _type: 'menuItem',
      title: 'Негрони',
      description: 'Джин, Кампари и сладкий вермут.',
      price: 15,
      category: { _type: 'reference', _ref: 'cat-cocktails' },
    },
    {
      _id: 'item-26',
      _type: 'menuItem',
      title: 'Френч 75',
      description: 'Джин, шампанское и лимонный сок.',
      price: 17,
      category: { _type: 'reference', _ref: 'cat-cocktails' },
    },
    {
      _id: 'item-27',
      _type: 'menuItem',
      title: 'Московский мул',
      description: 'Водка, имбирный эль и лайм.',
      price: 14,
      category: { _type: 'reference', _ref: 'cat-cocktails' },
    },
    {
      _id: 'item-28',
      _type: 'menuItem',
      title: 'Château Margaux 2016',
      description: 'Бордоское красное вино, выдержанное, сложный букет.',
      price: 420,
      category: { _type: 'reference', _ref: 'cat-wines' },
    },
    {
      _id: 'item-29',
      _type: 'menuItem',
      title: 'Barolo 2018',
      description: 'Классическое итальянское красное из Пьемонта.',
      price: 185,
      category: { _type: 'reference', _ref: 'cat-wines' },
    },
    {
      _id: 'item-30',
      _type: 'menuItem',
      title: 'Chardonnay Reserve',
      description: 'Насыщенное белое вино из Долины Напа.',
      price: 95,
      category: { _type: 'reference', _ref: 'cat-wines' },
    },
    {
      _id: 'item-31',
      _type: 'menuItem',
      title: 'Champagne Brut',
      description: 'Фирменное шампанское дома.',
      price: 120,
      category: { _type: 'reference', _ref: 'cat-wines' },
    },
    {
      _id: 'item-32',
      _type: 'menuItem',
      title: 'Macallan 18',
      description: 'Односолодовый шотландский виски.',
      price: 45,
      category: { _type: 'reference', _ref: 'cat-spirits' },
    },
    {
      _id: 'item-33',
      _type: 'menuItem',
      title: 'Rémy Martin XO',
      description: 'Выдержанный французский коньяк.',
      price: 38,
      category: { _type: 'reference', _ref: 'cat-spirits' },
    },
    {
      _id: 'item-34',
      _type: 'menuItem',
      title: 'Patrón Añejo',
      description: 'Текила выдержки añejo.',
      price: 18,
      category: { _type: 'reference', _ref: 'cat-spirits' },
    },
    {
      _id: 'item-35',
      _type: 'menuItem',
      title: 'Grey Goose',
      description: 'Премиальная французская водка, подаётся сильно охлаждённой.',
      price: 14,
      category: { _type: 'reference', _ref: 'cat-spirits' },
    },
  ]

  for (const item of items) {
    await client.createOrReplace(item)
  }
  console.log(`Created ${items.length} menu items`)

  console.log('Seed complete.')
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
