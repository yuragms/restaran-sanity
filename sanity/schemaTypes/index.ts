import type { SchemaTypeDefinition } from 'sanity'
import { siteSettings } from './siteSettings'
import { heroBanner } from './heroBanner'
import { contactInfo } from './contactInfo'
import { aboutSection } from './aboutPage'
import { menuCategory } from './menuCategory'
import { menuItem } from './menuItem'

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  heroBanner,
  contactInfo,
  aboutSection,
  menuCategory,
  menuItem,
]
