export const home = {
  name: 'home',
  title: 'Home',
  type: 'document',
  fields: [
    {
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      description: 'The first-person opening paragraph.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
      initialValue: 'Los Angeles',
      validation: Rule => Rule.required(),
    },
    {
      name: 'currentRole',
      title: 'Current role',
      type: 'string',
      description: 'Shown next to the location, e.g. "Fractional CMO at Quirq".',
      validation: Rule => Rule.required(),
    },
    {
      name: 'featuredProjects',
      title: 'Featured projects',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'work' }] }],
      description: 'Exactly nine, in homepage reading order. Drag to reorder.',
      validation: Rule =>
        Rule.required().min(9).max(9).unique().warning('The homepage grid needs exactly nine unique projects.'),
    },
    {
      name: 'logos',
      title: 'Selected brand credits',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'logo' }] }],
      description: 'Ordered logo selection for the credits row (six initially).',
      validation: Rule => Rule.unique(),
    },
    {
      name: 'highlights',
      title: 'Recent Highlights',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'highlight' }] }],
      description: 'Up to four, in display order.',
      validation: Rule => Rule.max(4).unique(),
    },
    {
      name: 'aboutTeaser',
      title: 'About teaser',
      type: 'text',
      rows: 2,
      description: 'Optional short About teaser.',
    },
  ],
  preview: {
    prepare() {
      return { title: 'Home' }
    },
  },
}
