export const logo = {
  name: 'logo',
  title: 'Logo',
  type: 'document',
  fields: [
    {
      name: 'brand',
      title: 'Brand name',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'image',
      title: 'Logo artwork',
      type: 'image',
      description: 'Original proportions and colors, with transparent padding accounted for.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Accurate description, usually the brand name.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'relatedProject',
      title: 'Related project',
      type: 'reference',
      to: [{ type: 'work' }],
      description: 'Optional case-study destination. Logos stay non-interactive without one.',
    },
  ],
  preview: {
    select: { title: 'brand', media: 'image' },
  },
}
