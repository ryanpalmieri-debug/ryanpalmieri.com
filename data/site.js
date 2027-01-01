/**
 * Editorial redesign content — seed data for the homepage, Work, About,
 * and the nine featured case pages. Sanity documents of the matching
 * types override these values once published (see lib/content.js).
 */

export const site = {
  name: 'Ryan Palmieri',
  title: 'Ryan Palmieri — Head of Marketing, Brand Strategy & Growth',
  description:
    "I'm Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials. Los Angeles · Former Global Head of Marketing at Gaia.",
  email: 'ryanpalmieri@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ryan-palmieri/',
  calendly: 'https://calendly.com/ryanpalmieri/30min',
  availability:
    "I'm open to brand and marketing leadership roles, fractional CMO engagements, and select projects.",
}

export const home = {
  intro:
    'I’m Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials.',
  tagline:
    'Storyteller building brands and marketing engines for the machine age.',
  disciplines: [
    'Marketing Leadership',
    'Brand Strategy',
    'Go-to-Market',
    'Creative Direction',
  ],
  location: 'Los Angeles',
  currentRole: 'Principal, Marketing & Brand Strategy',
  positioning:
    'Brand and go-to-market leader for AI and frontier-tech companies.',
  status: 'Open to full-time CMO roles, fractional CMO engagements, and select creative projects',
  results: [
    { metric: '710K', label: 'Gaia network nodes, up from 50K in one year, while I led global marketing', href: '/work/gaia-brand-success-2025' },
    { metric: '111+', label: 'Gaia partnerships and integrations in one year', href: '/work/gaia-brand-success-2025' },
    { metric: '4,000', label: 'Tesoro community members in its first week, all organic', href: '/work/tesoro' },
    { metric: '2,477', label: 'Builders registered for Protocol Labs’ PL_Genesis hackathon, per DevSpot’s H1 2026 report', href: '/work/devspot' },
    { metric: '3M+', label: 'Combined YouTube views for Money Talks: A New Era episodes 1 and 2', href: '/work/money-talks' },
  ],
}

/**
 * The nine featured projects, in exact reading order.
 * destinationMode: 'internal' | 'external' | 'static'
 */
export const featuredProjects = [
  {
    key: 'quirq',
    title: 'Quirq',
    caption: 'Fractional CMO',
    destinationMode: 'internal',
    slug: 'quirq',
    art: {
      kind: 'image',
      src: '/work/quirq-prism.jpg',
      alt: 'The quirq wordmark in white beside an iridescent glass ribbon refracting rainbow light on black',
    },
  },
  {
    key: 'gaia',
    title: 'Gaia',
    caption: 'Global Head of Marketing',
    destinationMode: 'internal',
    slug: 'gaia-brand-success-2025',
    art: { kind: 'image', src: '/work/gaia-brand.webp', alt: 'The gaia wordmark in white over a vivid aerial texture of orange, pink, green, and gold' },
  },
  {
    key: 'devspot',
    title: 'DevSpot x PL_Genesis: Frontiers of Collaboration',
    caption: 'Marketing & Brand Consultant',
    destinationMode: 'internal',
    slug: 'devspot',
    art: {
      kind: 'image',
      src: '/work/devspot-plgenesis.webp',
      alt: 'PL_Genesis: Frontiers of Collaboration hackathon site — an astronaut in a lawn chair on the moon looking at Earth',
      position: 'center top',
    },
  },
  {
    key: 'tesoro',
    title: 'Tesoro: The Black Flag',
    caption: 'Marketing & Brand Advisor',
    destinationMode: 'internal',
    slug: 'tesoro',
    art: { kind: 'image', src: '/work/tesoro-armada-tile.jpg', alt: 'The Tesoro wordmark in gold over a black flag and a gathering armada on a stormy sea' },
  },
  {
    key: 'money-talks',
    title: 'Money Talks: A New Era',
    caption: 'Producer',
    destinationMode: 'internal',
    slug: 'money-talks',
    art: { kind: 'image', src: '/work/money-talks.jpg', alt: 'Money Talks: New Era title card with host in sunglasses against a Las Vegas backdrop' },
  },
  {
    key: 'dc-comics',
    title: 'DC Comics Presents Visionnaires',
    caption: 'Creator & Senior Producer',
    destinationMode: 'internal',
    slug: 'dc-visionnaires',
    art: { kind: 'image', src: '/work/dc-visionnaires-cms.png', alt: 'Artist Jorge Jiménez walking outdoors in the DC Visionnaires episode' },
  },
  {
    key: 'apcia',
    title: 'APCIA: Moments',
    caption: 'Creative',
    destinationMode: 'internal',
    slug: 'apcia',
    art: { kind: 'image', src: '/work/apcia-still.webp', alt: 'A man with a clipboard speaks with a woman in overalls in front of a debris field after a disaster' },
  },
  {
    key: 'generosity-water',
    title: 'Gaia x Generosity Water',
    caption: 'Global Head of Marketing, Gaia',
    destinationMode: 'internal',
    slug: 'generosity-water',
    art: { kind: 'image', src: '/work/generosity-water-cms.jpg', alt: 'Gaia and Generosity Water emblems side by side over a dark water texture' },
  },
  {
    key: 'gaia-samsung',
    title: 'Gaia x Samsung',
    caption: 'Global Head of Marketing, Gaia',
    destinationMode: 'internal',
    slug: 'gaia-samsung',
    art: {
      kind: 'image',
      src: '/work/gaia-samsung.png',
      alt: 'Three Samsung phones running the Gaia AI assistant, showing staking, chat, and model selection screens',
      position: 'center 42%',
    },
  },
  {
    key: 'gaia-lafw',
    title: 'Gaia x LA Fashion Week',
    caption: 'Creative Director, Gaia',
    destinationMode: 'internal',
    slug: 'gaia-la-fashion-week',
    art: {
      kind: 'image',
      src: '/work/gaia-lafw-banner.webp',
      alt: 'Gaia and LA Fashion Week logos side by side over a dark Gaia pattern',
    },
  },
  {
    key: 'quirq-openai',
    title: 'Quirq × OpenAI',
    caption: 'Marketing strategy',
    destinationMode: 'internal',
    slug: 'quirq',
    anchor: 'working-with-openai',
    art: {
      kind: 'image',
      src: '/work/quirq-topology.jpg',
      alt: 'Quirq workspace topology: glowing session clusters for Claude Code, Cursor, and Codex orbiting the quirq mark',
    },
  },
  {
    key: 'revup-america',
    title: 'RevUp America',
    caption: 'Creative',
    destinationMode: 'internal',
    slug: 'revup-america',
    art: { kind: 'image', src: '/work/revup-america.jpg', alt: 'A girl on her father’s shoulders hangs an American flag from a house at sunset' },
  },
  {
    key: 'nike-swim',
    title: 'Nike Swim',
    caption: 'Producer',
    destinationMode: 'internal',
    slug: 'nike-swim',
    art: { kind: 'image', src: '/work/nike-swim-01.webp', alt: 'Two women in Nike swimwear lying together at the edge of a turquoise pool' },
  },
  {
    key: 'round-up',
    title: 'Round Up',
    caption: 'Producer',
    destinationMode: 'internal',
    slug: 'round-up',
    art: { kind: 'image', src: '/work/round-up.webp', alt: 'Two landscapers in work uniforms talk on a lunch break, sitting on coolers on a suburban lawn' },
  },
]

export const brandCredits = [
  { name: 'Nike', src: '/logos/nike.png', alt: 'Nike' },
  { name: 'Sony Music', src: '/logos/sony.png', alt: 'Sony Music' },
  { name: 'Protocol Labs', src: '/logos/PL.png', alt: 'Protocol Labs' },
  { name: 'EVM Systems', src: '/logos/evm.png', alt: 'EVM Systems' },
  { name: 'Linea', src: '/logos/linea.png', alt: 'Linea' },
  { name: 'MoonPay', src: '/logos/moonpay.png', alt: 'MoonPay' },
]

export const proofCards = [
  {
    key: 'tesoro',
    kicker: 'Financial Times · Dec 2026',
    title: 'Tesoro brings Streamex gold to Robinhood Chain',
    foot: 'Marketing & brand advisor',
    image: '/work/tesoro-blackflag.jpg',
    href: 'https://markets.ft.com/data/announce/detail?dockey=600-202612010830DGAP____CORPNEWS_corporate_2445232_en-1',
    label: 'Tesoro brings Streamex gold to Robinhood Chain — read the FT announcement',
  },
  {
    key: 'quirq',
    kicker: 'Sep 2026 · Launch',
    title: 'Quirq gets early access to OpenAI’s Agents API',
    foot: 'Fractional CMO',
    image: '/work/quirq-prism.jpg',
    href: 'https://x.com/quirq_ai/status/2098132401075663011',
    label: 'Quirq gets early access to OpenAI’s Agents API — read the announcement',
  },
  {
    key: 'gaia',
    kicker: 'Gaia · Network nodes',
    metric: '50K → 710K',
    foot: 'In one year · Case study',
    image: '/work/gaia-brand.webp',
    href: '/work/gaia-brand-success-2025',
    internal: true,
    label: 'Gaia’s network grew from 50K to 710K nodes in one year — read the case study',
  },
  {
    key: 'money',
    kind: 'video',
    kicker: 'YouTube · Money Talks',
    metric: '3M+ views',
    foot: 'Episodes 1 & 2',
    image: '/work/money-talks.jpg',
    href: 'https://www.youtube.com/watch?v=VF4t9rtCj3w',
    label: 'Money Talks: A New Era — 3M+ combined views for episodes 1 and 2 — watch on YouTube',
  },
  {
    key: 'plg',
    kicker: 'Protocol Labs · PL_Genesis',
    metric: '$155K+',
    foot: 'Prize pool · Case study',
    image: '/work/devspot-plgenesis.webp',
    href: '/work/devspot',
    internal: true,
    label: 'PL_Genesis hackathon: $155K+ prize pool — read the case study',
  },
]

export const highlights = [
  {
    date: 'December 2026',
    headline: 'Tesoro brings Streamex gold to Robinhood Chain',
    blurb:
      'I advise Tesoro on brand and customer acquisition. It announced $TORO V2 — bringing Streamex gold to Robinhood Chain — on FT.com.',
    url: 'https://markets.ft.com/data/announce/detail?dockey=600-202612010830DGAP____CORPNEWS_corporate_2445232_en-1',
    linkLabel: 'Read the FT announcement',
  },
  {
    date: 'September 2026',
    headline: 'Quirq partners with Nirvana Labs',
    blurb:
      'I led marketing at Quirq as it worked with Nirvana Labs on high-performance sandboxes for agent workloads — Quirq ran the benchmark featured in Nirvana’s recap.',
    url: 'https://nirvanalabs.io/blog/nirvana-labs-august-2026-recap',
    linkLabel: 'Read Nirvana Labs’ recap',
  },
  {
    date: 'September 2026',
    headline: 'Tesoro’s launch in Forbes',
    blurb:
      'I coordinated marketing for Tesoro’s launch on Robinhood Chain. Forbes contributor Boaz Sobrado interviewed the founders for the story.',
    url: 'https://www.forbes.com/sites/boazsobrado/2026/09/18/toro-wants-every-memecoin-to-launch-with-real-assets-behind-it/',
    linkLabel: 'Read the Forbes story',
  },
  {
    date: 'September 2026',
    headline: 'Quirq gets early access to OpenAI’s Agents API',
    blurb:
      'I led marketing at Quirq while our team worked with OpenAI to research how AI agents handle real workloads.',
    url: 'https://x.com/quirq_ai/status/2098132401075663011',
    linkLabel: 'Read the announcement',
  },
  {
    date: 'August 2026',
    headline: 'Money Talks: A New Era returns on YouTube',
    blurb:
      'I produced the Las Vegas reality series. Its first two episodes have passed 3 million combined views on YouTube.',
    url: 'https://www.youtube.com/watch?v=VF4t9rtCj3w',
    linkLabel: 'Watch on YouTube',
  },
  {
    date: 'Spring 2026',
    headline: 'Protocol Labs’ PL_Genesis hackathon',
    blurb:
      'I directed marketing for Frontiers of Collaboration, Protocol Labs’ global hackathon. It drew 2,477 registrations and 572 project submissions, beating its targets by 24% and 27%.',
    url: 'https://app.blockworks.com/report/state-of-filecoin-q3-2025',
    linkLabel: 'Read the Blockworks report',
  },
]

export const about = {
  heading: 'I build brands and lead marketing teams.',
  intro:
    'I’m Ryan Palmieri, a marketing executive based in Los Angeles with more than 15 years across technology, advertising, and entertainment.',
  sections: [
    {
      label: 'Brand & Marketing',
      body:
        'I was promoted from creative and production roles to lead marketing at two companies, most recently building Gaia’s global marketing organization across the US, Europe, and Asia. Today I advise founders on brand strategy, product launches, and customer acquisition.',
    },
    {
      label: 'Creative Leadership & Production',
      body:
        'Producing national commercials and original programming taught me which ideas hold an audience’s attention before a campaign budget is committed. As a senior producer at Warner Bros. (Telepictures and DC Entertainment), I developed the DC Visionnaires documentary series and produced DC FanDome panels with talent on three continents. As an independent producer I’ve overseen budgets of more than $1M and crews of 50+, and at RadicalMedia I coordinated 30+ commercials a year, including work for Nike and Adidas. I’m a member of the Television Academy.',
    },
  ],
  roles: [
    { org: 'Tesoro', role: 'Marketing & Brand Advisor' },
    { org: 'Quirq', role: 'Fractional CMO' },
    { org: 'DevSpot', role: 'Marketing & Brand Consultant' },
    { org: 'Gaia', role: 'Global Head of Marketing' },
  ],
  resumeUrl: '/ryan-palmieri-resume.pdf',
}

/**
 * Internal case pages for the featured projects, keyed by route slug.
 * layout: 'brand' (Brand & Marketing) | 'production'
 */
export const caseStudies = {
  'nike-swim': {
    layout: 'production',
    category: 'Campaign',
    title: 'Nike Swim',
    intro: 'A Nike swimwear campaign cast with a real group of friends, shot poolside.',
    role: 'Producer',
    scope: 'Campaign production',
    hero: { kind: 'image', src: '/work/nike-swim-01.webp', alt: 'Overhead shot of two women in Nike swimwear, one in a blue sports top and one in an orange Nike one-piece, lying together at the curved edge of a turquoise pool' },
    myRole:
      'I produced the campaign end to end: budget, crew, locations, talent, and contracts, from pre-production through delivery to Nike.',
    sections: [
      {
        heading: 'The idea',
        body:
          'The cast is a real friendship group, including a queer couple, so the closeness in every frame is genuine. The campaign tells a story of inclusivity and empowerment through joy and connection, while meeting Nike’s brand standards.',
      },
      {
        heading: 'The shoot',
        body:
          'A summer product shot in winter temperatures. The images balance wide, color-blocked frames built around the pool with close portraits, keeping the work grounded but aspirational.',
      },
    ],
    galleryLayout: 'natural',
    gallery: [
      { src: '/work/nike-swim-02.webp', alt: 'Two friends laughing, one hugging the other from behind, in neon-green and pink Nike swimwear against a bright blue wall' },
      { src: '/work/nike-swim-04.webp', alt: 'Two friends tilt their heads back laughing, in blue and pink Nike swim tops under a blue overhang' },
      { src: '/work/nike-swim-03.webp', alt: 'Portrait of a woman in a neon-green Nike one-piece against blue wooden siding' },
      { src: '/work/nike-swim-05.webp', alt: 'A woman in a black Nike logo-print one-piece lies along the pool edge, arms over her head' },
    ],
    nextSlug: 'money-talks',
    nextTitle: 'Money Talks: A New Era',
  },
  'revup-america': {
    layout: 'production',
    category: 'Content',
    title: 'RevUp America',
    intro: 'A content spot for RevUp America.',
    role: 'Creative',
    scope: 'Content',
    period: '2025',
    hero: {
      kind: 'video',
      videoUrl: 'https://www.youtube.com/watch?v=Rf1P2oiGbh4',
      poster: '/work/revup-america.jpg',
      alt: 'A girl on her father’s shoulders hangs an American flag from a house at sunset',
      watchLabel: 'Watch the spot on YouTube',
    },
    nextSlug: 'round-up',
    nextTitle: 'Round Up',
  },
  'round-up': {
    layout: 'production',
    category: 'Commercial',
    title: 'Round Up',
    role: 'Producer',
    scope: 'Commercial',
    hero: {
      kind: 'video',
      videoUrl: 'https://vimeo.com/1254883491',
      poster: '/work/round-up.webp',
      alt: 'Two landscapers in work uniforms talk on a lunch break, sitting on coolers on a suburban lawn',
      watchLabel: 'Watch the spot on Vimeo',
    },
    nextSlug: 'gaia-brand-success-2025',
    nextTitle: 'Gaia',
  },
  'quirq': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: 'Quirq',
    intro: 'Taking XO Builders to market as Quirq: brand and marketing for AI agents that do real work.',
    role: 'Fractional CMO',
    scope: 'Brand & Marketing',
    period: 'May – Oct 2026',
    hero: {
      kind: 'image',
      src: '/work/quirq-topology.jpg',
      alt: 'Quirq workspace topology: glowing session clusters for Claude Code, Cursor, and Codex orbiting the quirq mark',
    },
    myRole:
      'As fractional CMO, I led Quirq’s rebrand from XO Builders and its beta launch, set go-to-market priorities with the CEO, CSO, and CTO, and directed the marketing campaign announcing Quirq’s early access to OpenAI’s Agents API, which ran alongside the API’s public beta launch.',
    sections: [
      {
        heading: 'From XO Builders to Quirq',
        body:
          'The company began as XO Builders. I led its rebrand to Quirq, including the positioning, messaging, and visual identity behind the new name, and wrote the launch playbook for partners introducing its AI agent infrastructure.',
      },
      {
        heading: 'The image system',
        body:
          'The brand runs on two registers: a sober product voice, and an editorial campaign world of cinematic, art-directed images of people and machines sharing ordinary moments. The work spanned the campaign thesis, the image system, titling rules, and the templates the team ships with.',
      },
      {
        heading: 'Working with OpenAI',
        body:
          'For months before the public beta, Quirq worked privately with the OpenAI team under early access to the Agents API, testing real workloads around a simple thesis: agents should scale with an organization’s workload.',
      },
      {
        heading: 'The announcement',
        body:
          'When OpenAI took the Agents API to public beta in September 2026, Quirq announced alongside it. The story was told through a working demo: an open-source project managed entirely by AI agents, where a chat request becomes a feature request, an agent spins up in a sandbox, builds and tests the feature, opens a pull request, and the environment shuts down. In early tests, Quirq reported the approach can cut agent fleet infrastructure costs by up to 50% versus the other architectures it evaluated. That work feeds Orgs on XO, Quirq’s managed agent layer powered by the Agents API.',
      },
      {
        heading: 'Partner integrations',
        body:
          'I led co-marketing for two Quirq integrations with MagicPath, the AI design canvas. In July, a live demo gave a Claude agent and an Antigravity agent the same brief on one MagicPath board and let them build side by side. In August, Quirq shipped a one-click MagicPath installer alongside a new template for running OpenAI Codex agents in a sandbox. MagicPath amplified both launches to its own audience.',
      },
    ],
    coverage: [
      {
        label: 'Quirq’s announcement with OpenAI',
        note: 'The launch-day thread, quoting OpenAI’s Agents API public beta announcement.',
        url: 'https://x.com/quirq_ai/status/2098132401075663011',
        linkLabel: 'Read the thread on X',
      },
      {
        label: 'OpenAI launches the Agents API',
        note: 'OpenAI’s own public beta announcement, which Quirq built alongside.',
        url: 'https://x.com/OpenAIDevs/status/2098130570048045453',
        linkLabel: 'See OpenAI’s announcement',
      },
      {
        label: 'Early access to OpenAI’s Agents API',
        note: 'I led marketing while the Quirq team researched the API with OpenAI.',
        url: 'https://www.linkedin.com/posts/quirqai_an-open-source-project-with-an-agent-maintaining-activity-7505267900761665538-GvZ4',
        linkLabel: 'Watch the demo',
      },
      {
        label: 'Benchmark partnership with Nirvana Labs',
        note: 'Quirq ran the sandbox benchmark featured in Nirvana Labs’ recap.',
        url: 'https://nirvanalabs.io/blog/nirvana-labs-august-2026-recap',
        linkLabel: 'Read the recap',
      },
      {
        label: 'Claude and Antigravity agents build side by side on MagicPath',
        note: 'MagicPath shared Quirq’s July demo with its audience.',
        url: 'https://x.com/MagicPathAI/status/2080785405155143970',
        linkLabel: 'See the post on X',
      },
      {
        label: 'One-click MagicPath installer on Quirq',
        note: 'MagicPath amplified the August launch alongside Quirq’s Codex sandbox template.',
        url: 'https://x.com/MagicPathAI/status/2087827137961119768',
        linkLabel: 'See the post on X',
      },
    ],
    result: { metric: 'Up to 50%', label: 'Lower agent-fleet infrastructure costs in Quirq’s early tests (Sep 2026)' },
    nextSlug: 'tesoro',
    nextTitle: 'Tesoro: The Black Flag',
  },
  'tesoro': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: 'Tesoro: The Black Flag',
    intro: 'Brand and launch marketing for a creator launchpad built on Robinhood Chain.',
    role: 'Marketing & Brand Advisor',
    scope: 'Marketing & Creative',
    hero: {
      kind: 'image',
      src: '/work/tesoro-blackflag-armada.jpg',
      alt: 'A black flag streams over stormy seas as tall ships gather under dark clouds and drifting gold embers',
    },
    myRole:
      'As marketing and brand advisor, I developed Tesoro’s brand identity and launch strategy with the founders. I advise on customer acquisition and oversee the agencies responsible for public relations and community growth.',
    stats: [
      { metric: '0 → 4,000', label: 'Community members in the first week, all organic' },
      { metric: '193K', label: 'Impressions on X in three months (Sep–Dec 2026)' },
      { metric: '3.8%', label: 'Engagement rate on X over the same period' },
    ],
    sections: [
      {
        heading: 'Bringing the launch together',
        body:
          'The work spanned creative assets, copy, distribution schedules, and coordination with vendors and community teams.',
      },
      {
        heading: 'The Black Flag brand',
        body:
          'Tesoro pairs the polish of a modern financial product with a world of its own: the Black Flag, the chest, the Armada, and Hidalgo, its pirate parrot. The brand runs in two registers: clean, serious product communication, and a cinematic maritime culture the community rallies around.',
      },
      {
        heading: 'The treasury story',
        body:
          '$TORO trades feed a treasury contract that buys real assets for holders, with gold as the default. The December partnership with Streamex, announced on FT.com, points that gold at GLDY, Streamex’s gold product, once it is live on Robinhood Chain.',
      },
    ],
    gallery: [
      { src: '/work/tesoro-streamex.webp', alt: 'Streamex x Tesoro partnership announcement over a close-up of an iron-banded treasure chest', caption: 'Streamex partnership announcement' },
      { src: '/work/tesoro-blackflag.jpg', alt: 'Close-up of a textured black flag waving over a stormy sea with gold coins in the air', caption: 'Brand world: the Black Flag' },
    ],
    coverage: [
      {
        label: 'Tesoro’s launch in Forbes',
        note: 'The launch was covered by Forbes contributor Boaz Sobrado.',
        url: 'https://www.forbes.com/sites/boazsobrado/2026/09/18/toro-wants-every-memecoin-to-launch-with-real-assets-behind-it/',
        linkLabel: 'Read the Forbes story',
      },
      {
        label: '$TORO V2 brings Streamex gold to Robinhood Chain',
        note: 'The December announcement ran on FT.com.',
        url: 'https://markets.ft.com/data/announce/detail?dockey=600-202612010830DGAP____CORPNEWS_corporate_2445232_en-1',
        linkLabel: 'Read the FT announcement',
      },
    ],
    nextSlug: 'devspot',
    nextTitle: 'DevSpot × PL_Genesis: Frontiers of Collaboration',
  },
  'devspot': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: 'DevSpot × PL_Genesis: Frontiers of Collaboration',
    intro: 'Marketing for Frontiers of Collaboration, the flagship hackathon from Protocol Labs.',
    role: 'Marketing & Brand Consultant',
    scope: 'Marketing & Brand',
    period: '2026',
    hero: {
      kind: 'image',
      src: '/work/devspot-plgenesis.webp',
      alt: 'PL_Genesis: Frontiers of Collaboration hackathon site — an astronaut in a lawn chair on the moon looking at Earth',
    },
    myRole:
      'As marketing and brand consultant to DevSpot, I directed marketing for PL_Genesis: Frontiers of Collaboration, Protocol Labs’ flagship global developer competition. It attracted 2,477 registrations and 572 project submissions, beating its targets by 24% and 27%. I also developed DevSpot’s acquisition pitch for Protocol Labs.',
    sections: [
      {
        heading: 'The hackathon',
        body:
          'PL_Genesis continues Protocol Labs’ global builder series, bringing together developers, researchers, and founders. This chapter focused on four frontiers (Web3 and digital human rights, crypto and economic systems, AI and robotics, and neurotechnology), with Fresh Code and Existing Code tracks and more than $150,000 awarded in prizes.',
      },
      {
        heading: 'The field',
        body:
          'Builders from more than 70 countries submitted 572 projects across 22 challenges. The judging panel included Protocol Labs founder Juan Benet alongside leaders from Flow, NEAR, Starknet, Lit Protocol, Matter Labs, Storacha, and Consensys.',
      },
    ],
    stats: [
      { metric: '2,477', label: 'Builders registered' },
      { metric: '572', label: 'Projects submitted' },
      { metric: '$155K+', label: 'Prize pool' },
    ],
    coverage: [
      {
        label: 'DevSpot Builder Ecosystem Report, H1 2026',
        note: 'Registrations, submissions, and prize pool for PL_Genesis: Frontiers, as published by DevSpot.',
        url: 'https://devspot.app/report/h1-2026',
        linkLabel: 'Read the report',
      },
      {
        label: 'PL_Genesis in Blockworks',
        note: 'The hackathon features in Blockworks’ State of Filecoin report.',
        url: 'https://app.blockworks.com/report/state-of-filecoin-q3-2025',
        linkLabel: 'Read the Blockworks report',
      },
      {
        label: 'Official hackathon site',
        note: 'Winners, tracks, judges, and the Founders Forge cohort.',
        url: 'https://www.plgenesis.com/frontiers-of-collaboration',
        linkLabel: 'Visit plgenesis.com',
      },
    ],
    galleryLayout: 'natural',
    gallery: [
      { src: '/work/devspot-plg-banner.webp', alt: 'Frontiers of Collaboration hackathon key art: $150,000+ in prizes, December 10, 2025 to March 31, 2026, over icy mountains under a glowing ring' },
      { src: '/work/devspot-plg-moon.webp', alt: 'Campaign still: an astronaut leans back with hands behind the helmet on the lunar surface, looking toward Earth' },
    ],
    nextSlug: 'gaia-samsung',
    nextTitle: 'Gaia × Samsung',
  },
  'money-talks': {
    layout: 'production',
    category: 'Production',
    title: 'Money Talks: A New Era',
    intro: 'A returning reality series, released on YouTube.',
    role: 'Producer',
    scope: 'Television',
    hero: {
      kind: 'video',
      videoUrl: 'https://www.youtube.com/watch?v=VF4t9rtCj3w',
      poster: '/work/money-talks.jpg',
      alt: 'Money Talks: A New Era title card with host in sunglasses against a Las Vegas backdrop',
      watchLabel: 'Watch the episode on YouTube',
    },
    myRole: 'Producer',
    sections: [
      {
        heading: 'The series',
        body:
          'Money Talks: A New Era revives the reality series about Steve Stevens, the Las Vegas sports betting consultant known as the “Bookie Killer” and the first sports consultant to be featured on primetime television when the original Money Talks aired on CNBC. The new series follows Steve and his team at VIP Sports day to day and game to game, as they help bettors cut through the noise in a now multi-billion-dollar sports betting industry, from betting apps around the country to stacks of cash in Las Vegas. It premiered on VIP Sports’ YouTube channel in August 2026, and its first two episodes have passed 3 million combined views.',
      },
    ],
    nextSlug: 'apcia',
    nextTitle: 'APCIA: Moments',
  },
  'gaia-brand-success-2025': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: 'Gaia',
    intro: 'Building Gaia’s brand and global marketing team as its network grew from 50,000 to 710,000 nodes in one year.',
    role: 'Global Head of Marketing',
    scope: 'Brand, Marketing & Community',
    period: 'Aug 2024 – Jan 2026',
    hero: { kind: 'image', src: '/work/gaia-brand.webp', alt: 'The gaia wordmark in white over a vivid aerial texture of orange, pink, green, and gold' },
    myRole:
      'I joined Gaia as Creative Director in August 2024 and was promoted to Global Head of Marketing in January 2025. I built the marketing department from the ground up, led a global team of 20+ reporting to the CEO and COO, and set quarterly targets for product adoption, partnerships, and community growth.',
    stats: [
      { metric: '50K → 710K', label: 'Network nodes in one year while I led global marketing' },
      { metric: '5 mo.', label: 'From Creative Director to Global Head of Marketing' },
      { metric: '326K', label: 'Discord and Telegram members served by the regional community teams I directed' },
      { metric: '111+', label: 'Partnerships and integrations in one year' },
    ],
    sections: [
      {
        heading: 'The challenge',
        body:
          'Gaia is a decentralized AI network run by the people who operate its nodes. Marketing had to speak to two audiences at once, the operators powering the network and the developers building on it, while giving a technical product a brand people wanted to be part of. Adoption data pointed the way: I repositioned the platform around developers who wanted to run and customize AI models on their own hardware.',
      },
      {
        heading: 'Gaia Domains',
        body:
          'I led go-to-market strategy and customer acquisition for Gaia Domains, a service that gives AI agents custom web addresses. It generated $700K in sales within four months of launch.',
      },
      {
        heading: 'Building the team',
        body:
          'I built the marketing function around brand, content, PR, paid media, and partnerships, with regional community managers serving Gaia’s 160,000 Discord and 166,000 Telegram members. Results and recommendations went back to leadership so spend followed what was working.',
      },
      {
        heading: 'The token launch',
        body:
          'I led marketing for Gaia’s token generation event, coordinating regional launch schedules, press outreach, ecosystem partners, and key opinion leaders so the launch landed across time zones and communities at once.',
      },
      {
        heading: 'Partners and builders',
        body:
          'I led joint marketing campaigns with MoonPay and Linea and oversaw marketing across more than 111 ecosystem partnerships and product integrations. I also led Gaia’s first Autonomous Agents Hackathon, recruiting its sponsors and partners.',
      },
      {
        heading: 'Beyond the screen',
        body:
          'In 2025 the brand moved into the physical world: the Gaia AI Phone with Samsung put agents on a device people carry, and a partnership with Generosity™ brought Gaia’s verifiable AI into water-quality infrastructure. We told that story as “AI for the world, not just the web.”',
      },
      {
        heading: 'In the room',
        body:
          'I led Gaia’s large presence at Korea Blockchain Week 2025, which Gaia sponsored. I managed the agencies, vendors, and global team behind it, alongside Gaia’s keynote. The brand also carried into a booth at TOKEN2049 and Gaia’s Builder Day, where node operators, developers, and partners met the team in person.',
      },
    ],
    gallery: [
      { src: '/work/gaia-token2049.png', alt: 'Gaia booth at TOKEN2049 with an illuminated logo wall, hanging plants, and a Living Knowledge Systems display', caption: 'TOKEN2049 booth' },
      { src: '/work/gaia-builder-day.png', alt: 'Gaia Builder Day event branding', caption: 'Builder Day' },
    ],
    coverage: [
      {
        label: 'The founder betting on a decentralized future for AI',
        note: 'Forbes profile of Gaia CEO Matt Wright and the company’s co-founders. September 2025.',
        url: 'https://www.forbes.com/sites/amyguttman/2025/09/01/the-founder-betting-on-a-decentralized-future-for-ai/',
        linkLabel: 'Read on Forbes',
      },
      {
        label: 'Gaia Labs enters crypto hardware race with AI-powered Web3 phone',
        note: 'Cointelegraph on the launch of the Gaia AI Phone. September 2025.',
        url: 'https://cointelegraph.com/news/web3-gaia-hardware-crypto-phones-consoles',
        linkLabel: 'Read on Cointelegraph',
      },
      {
        label: 'The renaissance returns with decentralized AI',
        note: 'Opinion column by Gaia CEO Matt Wright in Cointelegraph. June 2025.',
        url: 'https://cointelegraph.com/opinion/renaissance-decentralized-ai',
        linkLabel: 'Read on Cointelegraph',
      },
      {
        label: 'Gaia is building ‘living knowledge systems’ for AI agents',
        note: 'Sponsored feature in Decrypt with Matt Wright on Gaia’s vision for AI agents. January 2025.',
        url: 'https://decrypt.co/297060/gaia-is-building-living-knowledge-systems-for-ai-agents',
        linkLabel: 'Read on Decrypt',
      },
    ],
    nextSlug: 'quirq',
    nextTitle: 'Quirq',
  },
  'dc-visionnaires': {
    layout: 'production',
    category: 'Production',
    title: 'DC Comics Presents Visionnaires',
    intro: 'A documentary series about the artists behind DC Comics.',
    role: 'Creator & Senior Producer',
    scope: 'Documentary series',
    hero: {
      kind: 'video',
      videoUrl: 'https://vimeo.com/431995868',
      poster: '/work/dc-visionnaires-cms.png',
      alt: 'Artist Jorge Jiménez walking outdoors in the DC Visionnaires episode',
      watchLabel: 'Watch the film',
    },
    myRole:
      'As a senior producer at Warner Bros., I developed and pitched Visionnaires, a documentary series profiling the artists behind DC Comics. I secured an order for eight episodes and produced the first film.',
    sections: [
      {
        heading: 'The series',
        body:
          'Visionnaires goes behind the page with the people who draw DC’s heroes: where they come from, how they work, and what it took to get there. The Jorge Jiménez film premiered on DC Universe, DC’s streaming service; the rest of the series was cancelled because of the pandemic.',
      },
      {
        heading: 'Jorge Jiménez',
        body:
          'The nearly hour-long film follows Jorge Jiménez, the Spanish artist known for his work on Batman, from a remote village in Spain to drawing some of DC’s most recognizable characters. It covers his early struggles, his process at the drawing table, and his wish to draw his childhood hero, Superman, with interviews with his collaborators and friends.',
      },
      {
        heading: 'On location',
        body:
          'We filmed in southern Spain, in the Granada region where Jiménez grew up, so the places that shaped him are part of the story.',
      },
    ],
    coverage: [
      {
        label: 'DC Universe to debut Visionnaires: Featuring Jorge Jiménez',
        note: 'DC’s announcement of the premiere on DC Universe.',
        url: 'https://www.dc.com/blog/2020/06/18/dc-universe-to-debut-visionnaires-featuring-jorge-jimenez',
        linkLabel: 'Read on DC.com',
      },
      {
        label: 'Batman artist Jorge Jiménez takes the spotlight',
        note: 'GamesRadar on the documentary’s release.',
        url: 'https://www.gamesradar.com/batman-artist-jorge-jimenez-will-take-the-spotlight-in-a-dc-universe-documentary',
        linkLabel: 'Read on GamesRadar',
      },
    ],
    nextSlug: 'revup-america',
    nextTitle: 'RevUp America',
  },
  'gaia-la-fashion-week': {
    layout: 'brand',
    category: 'Partnerships & Events',
    title: 'Gaia × LA Fashion Week',
    intro: 'How a decentralized AI network earned a speaking slot and Premier Partner billing at LA Fashion Week, and what we told a room of fashion and beauty creators.',
    role: 'Creative Director, Gaia',
    scope: 'Partnership & Event',
    period: 'Nov 2024',
    hero: { kind: 'image', src: '/work/gaia-lafw-hero.webp', alt: 'The Gaia icon and the LAFW logo side by side over a dark Gaia pattern' },
    myRole:
      'I ran the LA Fashion Week partnership for Gaia. I negotiated the package, developed the creator concept, worked on the presentation and produced Gaia’s appearance at the Creator360 Influencer Academy on November 13, 2024.',
    sections: [
      {
        heading: 'The brief',
        body:
          'Gaia wanted to know whether it could reach people outside its usual audience of developers and node operators. The Creator360 Influencer Academy, an afternoon program for fashion and beauty creators during LA Fashion Week at W Hollywood, was the test. The goal was to show creators and brands what a custom AI agent could do for them, and to measure the interest that came back.',
      },
      {
        heading: 'The audience',
        body:
          'Most of the creators in that room had no reason to care about decentralized networks, and some were skeptical of AI. Many already used ChatGPT to plan posts and write captions. What those tools could not do was sound like them, keep their data in their hands, or pay them for what they put in. That was the case we could make.',
      },
      {
        heading: 'The concept',
        body:
          'I built the pitch around a fan. A follower answers a few questions about their style, and the creator’s AI, trained on the creator’s taste, puts together an outfit from a brand’s current collection. The creator owns the agent and earns from it. We explored a live demo in the creators’ lounge, but the final package centered on the stage, so the concept went into the presentation as five use cases any creator could picture.',
      },
      {
        heading: 'The negotiation',
        body:
          'The organizers’ first offer paired a 45-minute session with three days in the Creators’ Lounge, and it was more than we had budgeted. I countered with one day in the lounge and held on to the session, because time in front of creators was what we needed. The final package covered the Academy session and named Gaia a Premier Partner of LA Fashion Week. We agreed terms ten days before the event.',
      },
      {
        heading: 'The presentation',
        body:
          'The deck, Living Knowledge Systems, opened with how creators already use AI and where generic tools fall short: they flatten a creator’s voice, they give creators no ownership of their data, and they pay nothing back. Then it showed what changes when a creator owns the agent. One slide listed five uses for fashion creators:',
        items: [
          'A style advice chatbot that answers in the creator’s voice.',
          'A virtual personal shopper that matches the creator’s picks to each follower’s taste.',
          'A drop assistant that tracks limited releases and sends alerts.',
          'A style quiz that builds a profile for each follower.',
          'A shopping guide to the creator’s favorite products, discounts and deals.',
        ],
      },
      {
        heading: 'The day',
        body:
          'Gaia’s co-founder and COO gave the address in the 3:30 p.m. slot, right before Michelle Phan’s keynote. The closing slide made the case that creators should own, and be able to earn from, their identity, creativity and data.',
      },
      {
        heading: 'Production',
        body:
          'In the ten days before the event, I worked through the contract and payment setup with Gaia’s operations and finance team, sent the organizers our brand kit and speaker materials, joined the production and filming calls, arranged guest access for our team and finished the deck. The final version went to the producers on the morning of the event.',
      },
      {
        heading: 'The results',
        body:
          'Gaia shared the program with Michelle Phan, Shopline and GuruNanda. LA Fashion Week’s official recap listed Gaia as one of six Premier Partners, alongside Nike, Citi and Snapchat.',
      },
    ],
    gallery: [
      { src: '/work/gaia-lafw-speaker.webp', alt: 'Gaia’s co-founder presenting on stage, with screens glowing behind him', caption: 'The address at W Hollywood' },
      { src: '/work/gaia-lafw-fashion-ideas.webp', alt: 'Gaia’s co-founder on stage beside a slide listing five fashion uses for AI agents, with the audience in the foreground', caption: 'Five uses for fashion creators' },
      { src: '/work/gaia-lafw-agents-slide.webp', alt: 'Wide view of the stage with a slide of AI agents already running, and the audience seated in front', caption: 'Agents already running on Gaia' },
      { src: '/work/gaia-lafw-stage.webp', alt: 'The Gaia logo and the title Living Knowledge Systems projected above the speaker and audience', caption: 'Living Knowledge Systems' },
      { src: '/work/gaia-lafw-close.webp', alt: 'Gaia’s co-founder speaking with a slide clicker in hand', caption: 'On stage' },
      { src: '/work/gaia-lafw-audience.webp', alt: 'A photographer in the foreground shoots the speaker on stage', caption: 'From the audience' },
      { src: '/work/gaia-lafw-full.webp', alt: 'Full-length view of the speaker on stage between plants and lounge chairs', caption: 'The Creator360 stage' },
      { src: '/work/gaia-lafw-mid.webp', alt: 'The speaker mid-presentation with the clicker in view', caption: 'Mid-presentation' },
    ],
    galleryLayout: 'natural',
    coverage: [
      {
        label: 'LAFW by N4XT Experiences returned for its third season at W Hollywood',
        note: 'LA Fashion Week’s official recap, listing Gaia as a Premier Partner. PR Newswire, November 2024.',
        url: 'https://www.prnewswire.com/news-releases/lafw-by-n4xt-experiences-returned-for-its-third-season-with-exclusive-pop-ups-panels-presentations-and-shows-at-w-hollywood-302312100.html',
        linkLabel: 'Read on PR Newswire',
      },
      {
        label: 'LA Fashion Week returns: a dazzling showcase of style, innovation and emerging talent',
        note: 'Ritz Herald on the season and its premier partners, including Gaia. November 2024.',
        url: 'https://ritzherald.com/la-fashion-week-returns-a-dazzling-showcase-of-style-innovation-and-emerging-talent/',
        linkLabel: 'Read on Ritz Herald',
      },
    ],
    nextSlug: 'generosity-water',
    nextTitle: 'Gaia × Generosity Water',
  },
  'generosity-water': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: 'Gaia × Generosity Water',
    intro: 'Bringing Gaia’s verifiable AI into real-world water infrastructure through a partnership with Generosity™.',
    role: 'Global Head of Marketing, Gaia',
    scope: 'Partnership & Campaign',
    period: 'Oct 2025',
    hero: { kind: 'image', src: '/work/generosity-water-cms.jpg', alt: 'Gaia and Generosity Water emblems side by side over a dark water texture' },
    myRole:
      'As Gaia’s Global Head of Marketing, I directed the campaign for its partnership with Generosity™, shaping the story around water infrastructure and data — “AI for the world, not just the web.”',
    sections: [
      {
        heading: 'The partner',
        body:
          'Generosity™ is a Los Angeles water company that began with a give-back model: bottle sales funded clean-water projects in Haiti, Uganda, Ghana, and Peru’s Amazon region. It ran plastic-free refill stations at the 2022 FIFA World Cup in Qatar, then grew into a water-intelligence company with connected home filtration, refill stations, and sensors.',
      },
      {
        heading: 'The partnership',
        body:
          'Generosity integrated Gaia’s verifiable AI infrastructure into its Water Intelligence Operating System (WIOS), a data framework that connects smart hydration devices, refill stations, and environmental sensors to measure water quality, run predictive analytics, and deliver personalized insights. Running on Gaia keeps that data verifiable and private, owned by the people who create it rather than locked in a corporate cloud.',
      },
      {
        heading: 'From water to data',
        body:
          'The campaign positioned the partnership as proof that AI can serve physical infrastructure, not just software. WIOS is built to bring together residential, environmental, and industrial data so utilities can measure water safety and predict quality issues, and it extends to Generosity’s Safe Water Hubs: schools and community centers powered by solar and atmospheric water generation.',
      },
    ],
    galleryLayout: 'natural',
    gallery: [
      { src: '/work/generosity-field-test.webp', alt: 'A worker in a blue hard hat holds up two bottles side by side, one of cloudy water and one of clear water' },
      { src: '/work/generosity-well.webp', alt: 'A girl pumps water at a community well surrounded by yellow jerry cans' },
      { src: '/work/generosity-bottles.webp', alt: 'Five Generosity water bottles lined up against a teal wall' },
      { src: '/work/generosity-wtr-hub.webp', alt: 'Generosity Home WTR HUB under-sink filtration unit with its smart faucet and alkaline filter cartridge' },
    ],
    coverage: [
      {
        label: 'Gaia × Generosity™ partner to power the future of intelligent hydration',
        note: 'The partnership announcement, October 2025.',
        url: 'https://generositywater.com/press-and-media/gaia-x-generosity-partner-to-power-the-future-of-intelligent-hydration',
        linkLabel: 'Read the announcement',
      },
      {
        label: 'Generosity Water',
        note: 'Generosity’s water-intelligence products and funded projects.',
        url: 'https://generositywater.com',
        linkLabel: 'Visit generositywater.com',
      },
    ],
    nextSlug: 'nike-swim',
    nextTitle: 'Nike Swim',
  },
  'gaia-samsung': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: 'Gaia × Samsung',
    intro: 'Launching the Gaia AI Phone, a Samsung Galaxy S25 Edge that runs AI entirely on the device.',
    role: 'Global Head of Marketing, Gaia',
    scope: 'Product Launch',
    period: 'Sep 2025',
    hero: { kind: 'image', src: '/work/gaia-samsung-hero.webp', alt: 'Three phones running the Gaia AI assistant, showing staking, chat, and model selection screens' },
    myRole:
      'As Gaia’s Global Head of Marketing, I led the global marketing strategy for the Gaia AI Phone launch, recasting on-device AI as a story about ownership, with the phone itself as the message.',
    sections: [
      {
        heading: 'The product',
        body:
          'The Gaia AI Phone is built on Samsung’s Galaxy S25 Edge. AI runs locally through the Gaia AI Platform, so personal data stays on the device instead of going to remote servers, and each phone runs as a full Gaia network node that earns rewards for serving inference.',
      },
      {
        heading: 'The story',
        body:
          'Most phone AI lives in someone else’s cloud. We positioned Gaia’s as AI you own: your agents belong to you, not a platform. The launch called it the world’s first smartphone designed for complete AI sovereignty.',
      },
      {
        heading: 'The launch',
        body:
          'The phone launched in September 2025 as a controlled release of 1,000 units for early adopters in Korea and Hong Kong, with a live demo of on-device inference and network operations at Korea Blockchain Week. Launch partners EdenLayer, Roam, and Umy added AI gaming, eSIM data, and travel perks.',
      },
    ],
    coverage: [
      {
        label: 'Gaia launches AI phone that runs entirely on-device',
        note: 'The launch announcement, September 2, 2025.',
        url: 'https://www.globenewswire.com/news-release/2025/09/02/3142653/0/en/gaia-launches-ai-phone-that-runs-entirely-on-device.html',
        linkLabel: 'Read on GlobeNewswire',
      },
      {
        label: 'Gaia launches AI phone that runs entirely on-device',
        note: 'AiThority’s coverage of the launch.',
        url: 'https://aithority.com/machine-learning/gaia-launches-ai-phone-that-runs-entirely-on-device/',
        linkLabel: 'Read on AiThority',
      },
    ],
    nextSlug: 'gaia-la-fashion-week',
    nextTitle: 'Gaia × LA Fashion Week',
  },
  '4k-protocol': {
    layout: 'brand',
    category: 'Brand & Marketing',
    title: '4K Protocol',
    intro: 'I led marketing and brand for a company that put luxury watches, sneakers and other collectibles on the blockchain.',
    role: 'Director of Brand Marketing & Creative',
    scope: 'Marketing, Brand & Go-to-Market',
    period: 'Jun 2021 – May 2024',
    tile: { kind: 'field', src: '/work/4k-logo.webp', bg: '#0E36FF', logoWidth: 'auto', logoHeight: '62%', alt: '4K logo' },
    hero: { kind: 'image', src: '/work/4k-cover.webp', alt: 'The 4K logo in white on a bright blue field, with the line All The World’s Assets On-Chain' },
    myRole:
      'I joined 4K as Head of Production in June 2021 and was promoted to Director of Brand Marketing & Creative in September 2022, reporting directly to the CEO. I led marketing and creative, managed brand strategy, agency relationships and departmental spending, and had final approval over brand messaging and creative.',
    stats: [
      { metric: '$5M → $10M+', label: 'Assets held in the 4K vault, July 2022 to March 2023, per company decks' },
      { metric: '1:1', label: 'Every NFT backed by a real item in an insured vault, redeemable at any time' },
      { metric: '3', label: 'Audiences in one go-to-market plan: collectors, brands and institutions' },
    ],
    sections: [
      {
        heading: 'The challenge',
        body:
          '4K turned physical collectibles into NFTs. Each token was backed one-to-one by an item in an insured vault, and the holder could redeem it for the real thing at any time. It was a new kind of ownership, and the company was explaining it the hard way: the 2022 materials led with guardians, oracles, validators and token mechanics. The people 4K needed to win were collectors, brands and institutions. They cared about what they were buying, not how the protocol worked.',
      },
      {
        heading: 'The insight',
        body:
          'I started with one question: what would make someone buy a watch they have never held? The answer was certainty. The item is real, its history can be checked, it is insured, and you can take it home whenever you want. Every message had to earn that certainty.',
      },
      {
        heading: 'The strategy',
        body:
          'We stopped selling the protocol and started selling the asset. The item, the vault and the right to redeem came first, and the technology became the proof instead of the pitch. Each audience got its own reason to care:',
        items: [
          'Collectors: own a grail without storing it, and trade it in seconds.',
          'Brands: turn a product drop into a digital title that follows every item.',
          'Institutions: hold and borrow against real assets with clear custody.',
        ],
      },
      {
        heading: 'The rebrand',
        body:
          'I led the move from the dark, space-themed 2022 look to a clean blue and white identity under the line “All The World’s Assets On-Chain.” The new system put the item at the center of every screen and slide, and carried across the product, the channels and every deck the company used in 2023. I also directed the website redesign and the advertising campaigns that introduced it.',
      },
      {
        heading: 'Going to market',
        body:
          'Most buyers had never held a crypto wallet, so the campaigns explained ownership in plain steps: send in the item, the vault checks and insures it, and you get the NFT. Launches like 9dcc’s first drop showed it working, with an NFT minted for every physical shirt and the shirts held in the vault.',
      },
      {
        heading: 'Selling to brands and institutions',
        body:
          'I built the sales story and decks the company used with brands and institutional buyers. They walked a buyer through custody, ownership and redemption, and used real cases like 9dcc and Uniswap’s Unisocks to show what tokenized merch could do.',
      },
      {
        heading: 'Leading the team',
        body:
          'I led the marketing team and creative partners, set priorities across brand, content, social and partnerships, and kept one message from the sales decks to the product screens.',
      },
      {
        heading: 'The results',
        body:
          'Assets in 4K’s Delaware vault grew from more than $5 million in July 2022 to more than $10 million by March 2023, according to the company’s own decks. The vault held pieces like a Rolex Daytona Meteorite, a Louis Vuitton × Nike Air Force 1 and a graded, unopened Final Fantasy cartridge. 4K NFTs traded on OpenSea and were used as loan collateral on Arcade. I also helped expand 4K into financial services through a lending partnership that let collectors borrow against the value of their assets.',
      },
    ],
    gallery: [
      { src: '/work/4k-inside-nft.webp', alt: 'Deck slide titled Inside a 4K NFT, showing a Rolex Daytona Meteorite listing with its token ID, guardian, insured value and fees', caption: 'Inside a 4K NFT: the token as a digital title for one watch' },
      { src: '/work/4k-alpha-vault.webp', alt: 'Deck slide on the 4K Alpha Vault in Delaware, listing its security features and six stored items including a Rolex, Louis Vuitton pieces and 9dcc shirts', caption: 'The 4K Alpha Vault and what it held' },
      { src: '/work/4k-mint-process.webp', alt: 'Deck slide showing four steps to mint an asset: minting request, ship to guardian, guardian services, get NFT', caption: 'Four steps from item to token' },
      { src: '/work/4k-protocol-layers.webp', alt: 'Deck slide explaining the 4K protocol in four layers: application, service, infrastructure and protocol', caption: 'The protocol, explained in four layers' },
      { src: '/work/4k-labs-case-studies.webp', alt: 'Deck slide with tokenized merch case studies for 9dcc shirts and Uniswap Unisocks', caption: 'Tokenized merch: 9dcc and Unisocks' },
    ],
    galleryLayout: 'natural',
    coverage: [
      {
        label: 'Rolexes in DeFi? NFT marketplace 4K raises $3M to combine NFTs and luxury goods',
        note: 'CoinDesk on 4K’s seed round, July 2021.',
        url: 'https://www.coindesk.com/business/2021/07/20/rolexes-in-defi-nft-marketplace-4k-raises-3m-to-combine-nfts-and-luxury-goods',
        linkLabel: 'Read on CoinDesk',
      },
      {
        label: 'The 4K NFT marketplace goes live',
        note: 'Market Realist on 4K’s marketplace launch, September 2021.',
        url: 'https://marketrealist.com/p/4k-nft-marketplace-goes-live/',
        linkLabel: 'Read on Market Realist',
      },
    ],
    nextSlug: 'gaia-brand-success-2025',
    nextTitle: 'Gaia',
  },
  'center-common-ground': {
    layout: 'brand',
    category: 'Campaign',
    title: 'Center for Common Ground: Pink Fist',
    intro: 'Brand and creative for the 2022 midterm campaign that carried Rick Robinson’s Pink Fist, a VOTE image that spread across the country in 2020, into an NFT collection supporting The Center for Common Ground.',
    role: 'Brand & Creative Consultant',
    scope: 'Brand, Creative & NFT Launch',
    period: '2022 midterms',
    tile: { kind: 'image', src: '/work/pinkfist-times-square-nasdaq.webp', alt: 'The Pink Fist VOTE artwork on the Nasdaq tower in Times Square' },
    hero: { kind: 'image', src: '/work/pinkfist-times-square-nasdaq.webp', alt: 'The Pink Fist VOTE artwork on the Nasdaq tower in Times Square, New York' },
    myRole:
      'I was the brand and creative consultant on Pink Fist for the 2022 midterms, working with Los Angeles artist Rick Robinson to take the image from the streets to an NFT collection and media rollout supporting The Center for Common Ground.',
    sections: [
      {
        heading: 'The challenge',
        body:
          'The Center for Common Ground is a nonpartisan 501(c)(3) voting rights organization that mobilizes underrepresented communities. For the 2022 midterms it needed awareness and funds, and a way to reach people who do not usually hear from voting campaigns.',
      },
      {
        heading: 'The starting point',
        body:
          'Pink Fist already had a following. Robinson made it in 2020, inspired by the fist stencils that went up across Los Angeles: pink for love, flowers for renewal, cement for the feet on the street, and one word over it, VOTE. That year it ran on billboards in Times Square and Brooklyn, on Hollywood Boulevard, along the 405 freeway, and in San Francisco, Sacramento and Atlanta, carried by volunteers with thousands of posters, stickers and postcards.',
      },
      {
        heading: 'The idea',
        body:
          'For the midterms, we took a symbol people already knew into a new format. Pink Fist Sculptures, Robinson’s first NFT collection, kept the same simple message and gave collectors a new way to support voting rights.',
      },
      {
        heading: 'What I did',
        items: [
          'Shaped the brand and message for the midterm campaign, keeping VOTE at the center.',
          'Directed the creative for the NFT collection and its launch site, pinkfistnft.com.',
          'Planned the media rollout that introduced the collection to voters, collectors and the art world.',
          'Tied every piece back to The Center for Common Ground, so the campaign raised awareness for its work.',
        ],
      },
      {
        heading: 'The results',
        body:
          'Pink Fist moved from billboards and street posters into digital collectibles, giving The Center for Common Ground a second campaign built on an image people already recognized.',
      },
    ],
    gallery: [
      { src: '/work/pinkfist-times-square.webp', alt: 'Pink Fist VOTE billboards above a Times Square intersection', caption: 'Times Square, New York, 2020' },
      { src: '/work/pinkfist-la-billboards.webp', alt: 'Two large Pink Fist VOTE billboards on a building wall in Los Angeles', caption: 'Los Angeles, 2020' },
      { src: '/work/pinkfist-405.webp', alt: 'Pink Fist VOTE billboards seen from traffic on a Los Angeles freeway', caption: 'The 405 freeway, 2020' },
      { src: '/work/pinkfist-john-lewis-mural.webp', alt: 'The John Lewis HERO mural in Atlanta with a small Pink Fist poster at its base', caption: 'Homage at the John Lewis mural, Atlanta' },
      { src: '/work/pinkfist-mobile-billboard.webp', alt: 'A truck with a Pink Fist VOTE billboard parked in a city street', caption: 'A mobile billboard' },
      { src: '/work/pinkfist-street-posters.webp', alt: 'Pink Fist VOTE posters on street poles outside a city building', caption: 'Street posters put up by volunteers' },
      { src: '/work/pinkfist-sculpture.webp', alt: 'A pink fist sculpture among potted plants', caption: 'A Pink Fist sculpture' },
      { src: '/work/pinkfist-rollout.webp', alt: 'A collage of Pink Fist VOTE billboards across several cities', caption: 'Pink Fist across the country' },
    ],
    galleryLayout: 'natural',
    coverage: [
      {
        label: '#PinkFist',
        note: 'The campaign on Rick Robinson’s Primitive Pop site, with photos from every city.',
        url: 'https://www.primitivepop.net/pink-fist',
        linkLabel: 'Visit Primitive Pop',
      },
    ],
    nextSlug: 'apcia',
    nextTitle: 'APCIA: Moments',
  },
  'apcia': {
    layout: 'production',
    category: 'Commercial',
    title: 'APCIA: Moments',
    intro: 'A 60-second spot for the American Property Casualty Insurance Association, set in the aftermath of a disaster.',
    role: 'Creative',
    scope: 'Commercial',
    hero: {
      kind: 'video',
      videoUrl: 'https://vimeo.com/1254720732/88d64400a6',
      poster: '/work/apcia-still.webp',
      alt: 'A man with a clipboard speaks with a woman in overalls in front of a debris field after a disaster',
      watchLabel: 'Watch “Moments” on Vimeo',
    },
    sections: [
      {
        heading: 'The client',
        body:
          'The American Property Casualty Insurance Association (APCIA) is the primary national trade association for home, auto, and business insurers in the U.S. Its members include more than 1,200 insurance companies, and it works to protect a competitive private insurance market for consumers and insurers.',
      },
    ],
    nextSlug: 'dc-visionnaires',
    nextTitle: 'DC Comics Presents Visionnaires',
  },
}

/**
 * Testimonials for the home page. Hidden while empty. Exact words only, approved
 * by the person quoted: { text, name, title, company, href? }
 * A case study can also take a single `quote` in the same shape.
 */
export const quotes = []

/** Slugs of archive entries already represented by a featured tile. */
/** Homepage work section: three columns, four tiles each, by project key. */
export const workColumns = [
  { key: 'marketing-brand', heading: 'Marketing & Brand', items: ['gaia', 'quirq', 'quirq-openai', 'tesoro', 'devspot', 'gaia-samsung', 'generosity-water', 'gaia-lafw', 'nike-swim'] },
  { key: 'content', heading: 'Content', items: ['money-talks', 'apcia', 'dc-comics', 'revup-america', 'round-up'] },
]

export const featuredSlugs = [...new Set(featuredProjects.filter((p) => p.slug).map((p) => p.slug))]

/** 4K Protocol is excluded from all featured surfaces and recommendations. */
export const excludedFromFeatured = ['4k-protocol']
