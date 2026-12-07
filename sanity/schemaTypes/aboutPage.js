export const aboutPage = {
  name: 'aboutPage',
  title: 'About',
  type: 'document',
  fields: [
    {
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required(),
    },
    {
      name: 'biography',
      title: 'Biography',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Narrative about brand, marketing, and production leadership.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'portrait',
      title: 'Portrait',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional.',
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
    },
    {
      name: 'roles',
      title: 'Selected roles',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'org', title: 'Organization', type: 'string', validation: Rule => Rule.required() },
          { name: 'role', title: 'Role', type: 'string', validation: Rule => Rule.required() },
        ],
        preview: { select: { title: 'org', subtitle: 'role' } },
      }],
      validation: Rule => Rule.required(),
    },
    {
      name: 'resumeFile',
      title: 'Résumé file',
      type: 'file',
      options: { accept: 'application/pdf' },
      description: 'Overrides the résumé URL below when set.',
    },
    {
      name: 'resumeUrl',
      title: 'Résumé URL',
      type: 'string',
      initialValue: '/ryan-palmieri-resume.pdf',
      description: 'Existing public résumé address, kept stable.',
    },
    {
      name: 'links',
      title: 'Additional public links',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Label', type: 'string', validation: Rule => Rule.required() },
          { name: 'url', title: 'URL', type: 'url', validation: Rule => Rule.required() },
        ],
        preview: { select: { title: 'label', subtitle: 'url' } },
      }],
    },
  ],
  preview: {
    prepare() {
      return { title: 'About' }
    },
  },
}
