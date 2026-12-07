export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'siteName',
      title: 'Site name',
      type: 'string',
      initialValue: 'Ryan Palmieri',
      validation: Rule => Rule.required(),
    },
    {
      name: 'rpMark',
      title: 'RP mark',
      type: 'image',
      description: 'The approved Editorial RP monogram.',
    },
    {
      name: 'contactEmail',
      title: 'Contact email',
      type: 'string',
      initialValue: 'ryanpalmieri@gmail.com',
      validation: Rule => Rule.required(),
    },
    {
      name: 'defaultDescription',
      title: 'Default page description',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.required(),
    },
    {
      name: 'availability',
      title: 'Availability sentence',
      type: 'string',
      description: 'Shown in the shared contact footer.',
    },
    {
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
    },
    {
      name: 'shareImage',
      title: 'Default sharing image',
      type: 'image',
    },
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' }
    },
  },
}
