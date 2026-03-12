import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './sanity/schemaTypes'
import { projectId, dataset } from './sanity/env'

const singletonTypes = ['siteSettings', 'heroBanner', 'contactInfo', 'aboutSection']

export default defineConfig({
  name: 'default',
  title: 'Restaurant CMS',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem()
              .title('Hero Banner')
              .id('heroBanner')
              .child(S.document().schemaType('heroBanner').documentId('heroBanner')),
            S.listItem()
              .title('Contact Info')
              .id('contactInfo')
              .child(S.document().schemaType('contactInfo').documentId('contactInfo')),
            S.listItem()
              .title('About Section')
              .id('aboutSection')
              .child(S.document().schemaType('aboutSection').documentId('aboutSection')),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => !singletonTypes.includes(item.getId() ?? '')
            ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.includes(schemaType)),
  },
})
