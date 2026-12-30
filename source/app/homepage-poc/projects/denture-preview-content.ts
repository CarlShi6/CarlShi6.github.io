export const dentureMedia = {
  video: '/media/denture-preview/denture-preview.mp4',
  illustrationPoster: '/media/denture-preview/denture-preview-poster.jpg',
  captions: '/media/denture-preview/denture-preview.en.vtt',
  entry: '/media/denture-preview/original-entry.webp',
  review: '/media/denture-preview/original-review.webp',
  adjust: '/media/denture-preview/original-adjust.webp',
  depth: '/media/denture-preview/original-depth.webp',
  before: '/media/denture-preview/original-before.webp',
  after: '/media/denture-preview/original-after.webp',
  draft: '/media/denture-preview/original-draft.webp',
  record: '/media/denture-preview/original-record.webp',
  cover: '/media/denture-preview/original-cover.webp',
} as const;

export const denturePreviewCase = {
  slug: 'denture-preview',
  navLabel: 'Denture Preview',
  title: 'Denture Preview',
  category: 'Independent study of SprintRay CAD · Nov 2026',
  intro: 'The base shape looks right. Can I change just the gum texture? My prototype lets dentists try a finish on one patch and undo it.',
  evidenceLink: { id: 'denture-before', label: 'Compare the two surfaces' },
  problem: 'A dentist has reviewed a returned denture design. The base shape looks right, but the outer gum surface could use a little texture. I designed and built a preview where the dentist can try that finish, judge it against the draft they already like, and decide whether to keep it.',
  facts: [
    ['Context', 'Independent study of SprintRay CAD · Nov 2026'],
    ['My work', 'Figma walkthrough and 3D editing prototype'],
    ['Testing', 'Self-checks on saved edits · Clinician feedback pending'],
  ],
  system: [],
  outcome: 'A browser-based editing prototype. Clinical suitability and printed texture remain open questions.',
  heroImage: dentureMedia.cover,
  heroAlt: 'Upper denture assembly in the model viewport of the Denture Preview prototype',
  images: [],
} as const;

export const denturePreviewSummary = 'Preview a texture change on a 3D denture and undo just that edit.';
