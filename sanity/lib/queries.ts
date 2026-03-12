import { groq } from 'next-sanity'

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  title,
  subtitle,
  tagline,
  logo
}`

export const HERO_BANNER_QUERY = groq`*[_type == "heroBanner"][0]{
  title,
  subtitle,
  backgroundImage,
  ctaLabel,
  ctaHref
}`

export const CONTACT_INFO_QUERY = groq`*[_type == "contactInfo"][0]{
  address,
  phone,
  email,
  hours,
  mapUrl,
  socialLinks[]{
    label,
    url
  }
}`

export const ABOUT_SECTION_QUERY = groq`*[_type == "aboutSection"][0]{
  title,
  body,
  images[]{
    ...,
    asset->{
      _id,
      url,
      metadata {
        dimensions
      }
    }
  }
}`

export const MENU_CATEGORIES_QUERY = groq`*[_type == "menuCategory"] | order(order asc){
  _id,
  title,
  description,
  order
}`

export const MENU_ITEMS_QUERY = groq`*[_type == "menuItem"]{
  _id,
  title,
  description,
  price,
  image,
  category->{
    _id,
    title,
    order
  },
  isFeatured,
  isNew,
  isVegetarian,
  isSpicy
}`

export const FEATURED_MENU_ITEMS_QUERY = groq`*[_type == "menuItem" && isFeatured == true][0...6]{
  _id,
  title,
  description,
  price,
  image,
  category->{ title }
}`
