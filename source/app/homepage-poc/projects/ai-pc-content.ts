/** November 2026 case-study PDF supplied by Carl. Images are embedded originals,
 * not generated reconstructions. Evaluation figures below are single-photo results. */
export const aiPcLiveUrl = 'https://ai-pc-build-advisor.ai-pc-build-advisor-carl.workers.dev/';

export const aiPcPreview = {
  title: 'AI PC Build Advisor',
  summary: 'I built a tool that turns a PC photo into a 3D draft. Users can swap parts and check the shopping list.',
  detail: 'Photo-based drafts · 3D editing · User confirmation · Sourced shopping plans',
  image: '/media/ai-pc-build-advisor/v3/studio-overview.jpg',
  role: 'Independent project · Product and development',
  deliverable: 'Interactive 3D Studio, part swaps and shopping-plan export.',
};

export const aiPcTour = [
  {
    label: 'Photo input', image: '/media/ai-pc-build-advisor/v3/photo-entry.jpg',
    alt: 'PC photo upload area with options to describe a build, import parts or start from scratch',
    title: 'Start with a PC you like.',
    description: 'Upload a photo of a PC you like. To start without a photo, describe your build, import a parts list or start from scratch.',
  },
  {
    label: 'Exploded view', image: '/media/ai-pc-build-advisor/v3/exploded-build.jpg',
    alt: 'Labeled case and components separated vertically in the 3D Studio',
    title: 'See where each part fits.',
    description: 'Separate the components to see their positions in the case. The 3D draft uses estimated proportions.',
  },
  {
    label: 'Inspect & swap', image: '/media/ai-pc-build-advisor/v3/inspect-and-swap.jpg',
    alt: 'Graphics card highlighted in the 3D build, with replacement models listed beside it',
    title: 'You confirm the part.',
    description: 'AI suggests models based on what the photo shows. Here, you can inspect the graphics card, compare alternatives and choose which one goes into your build.',
  },
  {
    label: 'Shopping plan', image: '/media/ai-pc-build-advisor/v3/shopping-plan.jpg',
    alt: 'Shopping plan with an unknown case price, a subtotal for seven priced parts and a compatibility summary',
    title: 'Know what still needs checking.',
    description: 'The sample subtotal covers seven of eight parts. The case price is still open. Check the sources and compatibility summary, then save the build or export the plan as Markdown or JSON.',
  },
];

export const aiPcCase = {
  slug: 'ai-pc-build-advisor' as const,
  navLabel: 'AIPC',
  title: 'AIPC — From photo to editable 3D build',
  category: 'AI product · Image-to-build · Early access',
  intro: 'I let people choose parts while the AI analyzed their PC photo. In a single-photo test, the first 3D part appeared in 2.5 seconds, down from 10.8. The full analysis still took about 16 seconds.',
  evidenceLink: { id: 'aipc-timing', label: 'See timing and cost' },
  problem: 'A photo can show a case shape or a graphics card without revealing an exact model. I used those visible details to build the 3D draft and left the final part selection to the user.',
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
  outcome: 'I’m testing whether each part swap in the 3D build updates the shopping list correctly. You can try a swap in the live preview and check the result in the shopping plan.',
};
