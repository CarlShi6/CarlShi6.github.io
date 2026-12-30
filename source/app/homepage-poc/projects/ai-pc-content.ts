/** November 2026 case-study PDF supplied by Carl. Images are embedded originals,
 * not generated reconstructions. Evaluation figures below are single-photo results. */
export const aiPcLiveUrl = 'https://ai-pc-build-advisor.ai-pc-build-advisor-carl.workers.dev/';

export const aiPcPreview = {
  title: 'AI PC Build Advisor',
  summary: 'Turn a PC photo into an editable 3D build, swap parts and check prices.',
  detail: 'Photo-based drafts · 3D editing · User confirmation · Sourced shopping plans',
  image: '/media/ai-pc-build-advisor/v3/studio-overview.jpg',
  role: 'Independent project · Product and development',
  deliverable: 'Interactive 3D Studio, part swaps and shopping-plan export.',
};

export const aiPcTour = [
  {
    label: 'Photo', image: '/media/ai-pc-build-advisor/v3/photo-entry.jpg',
    alt: 'PC photo upload area with options to describe a build, import parts or start from scratch',
    title: 'Start with a photo',
    description: 'You can also describe a build, import a parts list or start from scratch.',
  },
  {
    label: 'Parts', image: '/media/ai-pc-build-advisor/v3/exploded-build.jpg',
    alt: 'Labeled case and components separated vertically in the 3D Studio',
    title: 'Inside the case',
    description: 'Pull the build apart in the exploded view to see where each component sits.',
  },
  {
    label: 'Swap', image: '/media/ai-pc-build-advisor/v3/inspect-and-swap.jpg',
    alt: 'Graphics card highlighted in the 3D build, with replacement models listed beside it',
    title: 'Swap the graphics card',
    description: 'Select the card in the 3D build to compare replacements side by side with the draft.',
  },
  {
    label: 'List', image: '/media/ai-pc-build-advisor/v3/shopping-plan.jpg',
    alt: 'Shopping plan with an unknown case price, a subtotal for seven priced parts and a compatibility summary',
    title: 'One price is missing',
    description: 'The subtotal covers seven parts and leaves out the unpriced case. Check compatibility, then save or export the list as Markdown or JSON.',
  },
];

export const aiPcCase = {
  slug: 'ai-pc-build-advisor' as const,
  navLabel: 'AIPC',
  title: 'AI PC Build Advisor',
  category: 'AI PC Build Advisor',
  intro: 'Start with a PC photo and swap parts in 3D. In a single-photo test, the first 3D part appeared in 2.5 seconds, down from 10.8. Full analysis took about 16 seconds.',
  evidenceLink: { id: 'aipc-timing', label: 'See timing and cost' },
  problem: 'A photo can show the shape of a case without revealing its model. I used visible details for the draft and left model selection to the builder.',
  facts: [
    ['Role', 'Independent project · Product and development'],
    ['First version', 'June–August 2026 · About 100 cumulative visitors on Cloudflare'],
    ['3D prototype', 'October–November 2026 · Photo input and part swaps'],
    ['Status', 'Live preview · Early access'],
  ],
  system: [],
  heroImage: aiPcPreview.image,
  heroAlt: 'AIPC local beta showcase sample: labeled components in the editable 3D Build Studio',
  images: aiPcTour.map(item => [item.image, item.title, item.description]),
  outcome: 'I’m testing each replacement in the editor. If I swap the graphics card, for example, the old one should disappear from the shopping list.',
};
