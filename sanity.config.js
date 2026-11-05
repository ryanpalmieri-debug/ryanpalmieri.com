import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemaTypes'

const singleton = (S, type, title) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type))

const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'home', 'Home'),
      S.documentTypeListItem('work').title('Projects'),
      S.documentTypeListItem('highlight').title('Highlights'),
      S.documentTypeListItem('logo').title('Logos'),
      singleton(S, 'aboutPage', 'About'),
      singleton(S, 'siteSettings', 'Site Settings'),
    ])

export default defineConfig({
  name: 'ryanpalmieri',
  title: 'Ryan Palmieri — Studio',
  projectId: 'k7b94oei',
  dataset: 'production',
  basePath: '/studio',
  plugins: [
    structureTool({ structure }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
  document: {
    // Keep the singletons single: hide "create new" for them.
    newDocumentOptions: (prev) =>
      prev.filter((t) => !['home', 'aboutPage', 'siteSettings'].includes(t.templateId)),
  },
})
