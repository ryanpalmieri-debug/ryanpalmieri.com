export const work = {
  name: 'work',
  title: 'Project',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basics', default: true },
    { name: 'story', title: 'Story & Media' },
    { name: 'credits', title: 'Credits' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ---------- Basics ----------
    {
      name: 'title',
      title: 'Project name',
      type: 'string',
      group: 'basics',
      description: 'Shown on the project card, e.g. "Gaia" or "DC Comics".',
      validation: Rule => Rule.required(),
    },
    {
      name: 'pageTitle',
      title: 'Page title',
      type: 'string',
      group: 'basics',
      description: 'Optional. Falls back to the project name. Allows "DC’s Visionnaires" on the case page while its card reads "DC Comics".',
    },
    {
      name: 'pageType',
      title: 'Page type',
      type: 'string',
      group: 'basics',
      options: {
        list: [
          { title: 'Brand & Marketing', value: 'brand' },
          { title: 'Production', value: 'production' },
        ],
        layout: 'radio',
      },
      description: 'Required for an internal case study.',
    },
    {
      name: 'role',
      title: 'My role',
      type: 'string',
      group: 'basics',
      description: 'The confirmed personal credit. Required for an internal case study.',
    },
    {
      name: 'cardCaption',
      title: 'Card caption',
      type: 'string',
      group: 'basics',
      description: 'Optional override; normally defaults to the role. MachineSpeed currently uses "AI agent deployment".',
    },
    {
      name: 'summary',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      group: 'basics',
      description: 'One or two sentences, about 160–280 characters. Required for an internal case study.',
      validation: Rule =>
        Rule.custom((val) => {
          if (val && val.length > 320) {
            return { message: 'Aim for 160–280 characters.', level: 'warning' }
          }
          return true
        }),
    },
    {
      name: 'scope',
      title: 'Scope',
      type: 'array',
      group: 'basics',
      of: [{ type: 'string' }],
      options: {
        list: [
          'Brand strategy',
          'Marketing leadership',
          'Launch marketing',
          'Campaigns',
          'Creative direction',
          'Supervising production',
          'Television',
          'Branded content',
          'Commercial',
        ],
      },
      description: 'Optional supported disciplines.',
    },
    {
      name: 'year',
      title: 'Year or period',
      type: 'string',
      group: 'basics',
      description: 'Optional. Accepts "2026" or "2024–2025" without inventing an exact date.',
    },
    {
      name: 'slug',
      title: 'Page address',
      type: 'slug',
      group: 'basics',
      options: { source: 'title', maxLength: 96 },
      description: 'Generated once from the title. Preserve existing slugs; add redirects if an approved change becomes necessary.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'destinationMode',
      title: 'Open card',
      type: 'string',
      group: 'basics',
      options: {
        list: [
          { title: 'Internal case study', value: 'internal' },
          { title: 'External link', value: 'external' },
          { title: 'Display only', value: 'static' },
        ],
        layout: 'radio',
      },
      initialValue: 'internal',
      description: 'Internal requires a complete publishable case study. External requires a public URL. Display only keeps the tile accessible without a dead link.',
    },
    {
      name: 'link',
      title: 'External destination',
      type: 'url',
      group: 'basics',
      description: 'Required in External link mode — the public URL the card opens (e.g. the EVM project or published episode).',
      validation: Rule =>
        Rule.custom((val, ctx) => {
          if (ctx.document?.destinationMode === 'external' && !val) {
            return 'External link mode needs a public URL.'
          }
          return true
        }),
    },

    // ---------- Story & Media ----------
    {
      name: 'thumbnail',
      title: 'Card image',
      type: 'image',
      group: 'story',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
      description: 'Cover image for the homepage and Work grid cards. Reused as the hero by default.',
      validation: Rule => Rule.required(),
    },
    {
      name: 'heroImage',
      title: 'Main visual',
      type: 'image',
      group: 'story',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
      description: 'Large visual at the top of the case page. Falls back to the card image when empty.',
    },
    {
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      group: 'story',
      description: 'Supported public video (Vimeo or YouTube). Shown with a poster for Production pages.',
    },
    {
      name: 'posterImage',
      title: 'Video poster',
      type: 'image',
      group: 'story',
      options: { hotspot: true },
      fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
      description: 'Real poster frame for the video player.',
    },
    {
      name: 'contribution',
      title: 'My contribution',
      type: 'array',
      group: 'story',
      of: [{ type: 'block' }],
      description: 'Two to four sentences about personal ownership, responsibilities, and leadership. Required for an internal case study.',
    },
    {
      name: 'sections',
      title: 'Story sections',
      type: 'array',
      group: 'story',
      of: [
        {
          type: 'object',
          name: 'storyText',
          title: 'Text section',
          fields: [
            { name: 'heading', title: 'Heading', type: 'string', validation: Rule => Rule.required() },
            { name: 'body', title: 'Body', type: 'array', of: [{ type: 'block' }], validation: Rule => Rule.required() },
          ],
          preview: { select: { title: 'heading' }, prepare: ({ title }) => ({ title, subtitle: 'Text section' }) },
        },
        {
          type: 'object',
          name: 'fullImage',
          title: 'Full-width image',
          fields: [
            { name: 'image', title: 'Image', type: 'image', options: { hotspot: true }, validation: Rule => Rule.required() },
            { name: 'alt', title: 'Alt text', type: 'string', validation: Rule => Rule.required() },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
          preview: { select: { media: 'image', title: 'caption' }, prepare: ({ media, title }) => ({ title: title || 'Full-width image', media }) },
        },
        {
          type: 'object',
          name: 'imagePair',
          title: 'Image pair',
          fields: [
            { name: 'left', title: 'Left image', type: 'image', options: { hotspot: true }, validation: Rule => Rule.required() },
            { name: 'leftAlt', title: 'Left alt text', type: 'string', validation: Rule => Rule.required() },
            { name: 'right', title: 'Right image', type: 'image', options: { hotspot: true }, validation: Rule => Rule.required() },
            { name: 'rightAlt', title: 'Right alt text', type: 'string', validation: Rule => Rule.required() },
          ],
          preview: { select: { media: 'left' }, prepare: ({ media }) => ({ title: 'Image pair', media }) },
        },
        {
          type: 'object',
          name: 'videoBlock',
          title: 'Video',
          fields: [
            { name: 'url', title: 'Video URL', type: 'url', validation: Rule => Rule.required() },
            { name: 'poster', title: 'Poster image', type: 'image', options: { hotspot: true } },
            { name: 'caption', title: 'Caption', type: 'string' },
          ],
          preview: { select: { title: 'caption' }, prepare: ({ title }) => ({ title: title || 'Video' }) },
        },
        {
          type: 'object',
          name: 'result',
          title: 'Result',
          fields: [
            { name: 'outcome', title: 'Outcome', type: 'text', rows: 2, description: 'A launch, published campaign, partnership, or numerical outcome.' },
            { name: 'metric', title: 'Metric', type: 'string', description: 'Optional headline figure, e.g. "80K → 700K+".' },
            { name: 'metricLabel', title: 'Metric label', type: 'string', description: 'What the figure measures, e.g. "Active nodes during my tenure".' },
            {
              name: 'period', title: 'Period', type: 'string',
              description: 'Required when a metric is given.',
              validation: Rule => Rule.custom((val, ctx) => (ctx.parent?.metric && !val ? 'Metric claims need a period.' : true)),
            },
            {
              name: 'sourceUrl', title: 'Supporting source', type: 'url',
              description: 'Required when a metric is given.',
              validation: Rule => Rule.custom((val, ctx) => (ctx.parent?.metric && !val ? 'Metric claims need a supporting source.' : true)),
            },
          ],
          preview: { select: { title: 'metric', subtitle: 'metricLabel' }, prepare: ({ title, subtitle }) => ({ title: title || 'Result', subtitle }) },
        },
      ],
      description: 'Optional ordered blocks rendered with fixed presentation components.',
    },
    {
      name: 'images',
      title: 'Supporting images',
      type: 'array',
      group: 'story',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', title: 'Alt text', type: 'string' }] }],
      description: 'Additional project images.',
    },
    {
      name: 'body',
      title: 'Legacy body',
      type: 'array',
      group: 'story',
      of: [{ type: 'block' }],
      description: 'Existing long-form copy from the previous layout. Older records keep rendering from this until backfilled.',
    },

    // ---------- Credits ----------
    {
      name: 'creditsList',
      title: 'Collaborators',
      type: 'array',
      group: 'credits',
      of: [{
        type: 'object',
        fields: [
          { name: 'name', title: 'Name', type: 'string', validation: Rule => Rule.required() },
          { name: 'creditRole', title: 'Role', type: 'string', validation: Rule => Rule.required() },
          { name: 'organization', title: 'Organization', type: 'string' },
        ],
        preview: { select: { title: 'name', subtitle: 'creditRole' } },
      }],
      description: 'Only supplied public credits.',
    },
    {
      name: 'links',
      title: 'Public links',
      type: 'array',
      group: 'credits',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Label', type: 'string', validation: Rule => Rule.required() },
          { name: 'url', title: 'URL', type: 'url', validation: Rule => Rule.required() },
        ],
        preview: { select: { title: 'label', subtitle: 'url' } },
      }],
      description: 'Website, article, public video, or announcement.',
    },

    // ---------- SEO ----------
    {
      name: 'seoTitle',
      title: 'Search title',
      type: 'string',
      group: 'seo',
      description: 'Optional. Defaults to the page title plus "Ryan Palmieri".',
    },
    {
      name: 'seoDescription',
      title: 'Search description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'Optional. Defaults to the introduction.',
    },
    {
      name: 'shareImage',
      title: 'Sharing image',
      type: 'image',
      group: 'seo',
      description: 'Optional. Defaults to the card image, then the global image.',
    },

    // ---------- Legacy fields (kept for existing documents) ----------
    {
      name: 'featured',
      title: 'Featured (legacy)',
      type: 'boolean',
      group: 'basics',
      description: 'Legacy flag from the previous layout. Homepage selection now lives on the Home document.',
      initialValue: false,
      hidden: true,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'basics',
      description: 'Ordering within the Work archive. Lower numbers appear first.',
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'basics',
      options: {
        list: [
          { title: 'Strategy & Brand', value: 'Strategy & Brand' },
          { title: 'Film & Production', value: 'Film & Production' },
          { title: 'Campaigns & Partnerships', value: 'Campaigns & Partnerships' },
          { title: 'Branded Content', value: 'Branded Content' },
        ],
      },
    },
    {
      name: 'client',
      title: 'Client',
      type: 'string',
      group: 'basics',
    },
    {
      name: 'tagline',
      title: 'Tagline (legacy)',
      type: 'string',
      group: 'basics',
      hidden: true,
    },
    {
      name: 'metric',
      title: 'Key Metric (legacy)',
      type: 'string',
      group: 'story',
      hidden: true,
    },
    {
      name: 'sector',
      title: 'Sector (legacy)',
      type: 'string',
      group: 'basics',
      hidden: true,
      options: {
        list: ['Technology', 'Culture', 'Sports', 'Film', 'Music', 'Web3', 'Social'],
      },
    },
    {
      name: 'expertise',
      title: 'Expertise (legacy)',
      type: 'array',
      group: 'basics',
      hidden: true,
      of: [{ type: 'string' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'role',
      media: 'thumbnail',
    },
  },
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Name',
      name: 'titleAsc',
      by: [{ field: 'title', direction: 'asc' }],
    },
  ],
}
