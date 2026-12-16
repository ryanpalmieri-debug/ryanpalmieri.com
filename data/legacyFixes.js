/**
 * Text corrections for archive pages whose copy lives in Sanity.
 * Each entry replaces an exact phrase in the page's title, summary, role or
 * body. If the Sanity text changes, a fix that no longer matches does nothing.
 * Delete an entry once the same change has been made in Sanity.
 */
export const legacyFixes = {
  'first-autonomous-agents-hackathon': {
    role: 'Head of Marketing',
    replace: [
      ['Designing the world’s first fully autonomous hackathon event — where AI agents competed alongside humans.',
        'A global, remote hackathon where AI agents competed alongside humans.'],
      ["Designing the world's first fully autonomous hackathon event — where AI agents competed alongside humans.",
        'A global, remote hackathon where AI agents competed alongside humans.'],
      ['There was no playbook for this. ', ''],
      [' with participation from the kind of builders that other protocols spend years trying to attract.', '.'],
      ['The framing mattered as much as the execution. This wasn\'t a hackathon in the traditional sense — a weekend sprint toward a prize nobody remembers. It was a structured proof-of-concept: could autonomous agents, running on decentralized infrastructure, do real work in a competitive environment? The answer had to be yes, publicly and verifiably.',
        'We set it up as a structured proof of concept: could autonomous agents, running on decentralized infrastructure, do real work in a competitive environment?'],
      ['Partner acquisition was ground-up. Reached out across', 'I recruited the partners from scratch. I reached out across'],
      [' KOL engagement amplified reach beyond what paid distribution could have delivered.', ''],
    ],
    // Unsourced results ("became a reference point", "cited in coverage",
    // "seeded the 111+ ecosystem integrations") are removed until sourced.
    dropParagraphsContaining: ['became a reference point'],
  },
  '4k-protocol': {
    replace: [
      ['Tokenization, smart contracts, custody — the infrastructure that makes the thing work. The audience that actually matters — collectors, institutions, high-net-worth buyers — doesn\'t care about the rails.',
        'Tokenization, smart contracts and custody are the infrastructure that makes the thing work. The audience that actually matters (collectors, institutions, high-net-worth buyers) doesn\'t care about the rails.'],
      ['Physical collectibles — watches, primarily — tokenized on Ethereum,', 'Physical collectibles, mainly watches, were tokenized on Ethereum,'],
      ['The answer was certainty — that the thing you hold', 'The answer was certainty: that the thing you hold'],
      ['across collector-facing and institutional channels — two audiences with', 'across collector-facing and institutional channels, two audiences with'],
    ],
  },
  'dc-daily': {
    replace: [
      ['DC Daily — Live Show', 'DC Daily: Live Show'],
      ['DC\'s digital channels — building a consistent editorial voice', 'DC\'s digital channels, building a consistent editorial voice'],
    ],
  },
}

function fixText(text, fix) {
  if (typeof text !== 'string') return text
  return fix.replace.reduce((t, [from, to]) => t.split(from).join(to), text)
}

/** Returns a copy of a Sanity/static work document with its fixes applied. */
export function applyLegacyFixes(slug, doc) {
  const fix = legacyFixes[slug]
  if (!doc || !fix) return doc
  const out = { ...doc }
  for (const key of ['title', 'summary', 'role']) out[key] = fixText(out[key], fix)
  if (fix.role) out.role = fix.role
  if (Array.isArray(out.body)) {
    out.body = out.body
      .map((block) => (block?.children
        ? { ...block, children: block.children.map((c) => ({ ...c, text: fixText(c.text, fix) })) }
        : block))
      .filter((block) => {
        const text = (block?.children || []).map((c) => c.text || '').join('')
        if (block?.children && !text.trim()) return false
        return !(fix.dropParagraphsContaining || []).some((s) => text.includes(s))
      })
  }
  return out
}
