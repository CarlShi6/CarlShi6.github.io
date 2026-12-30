/** Reading order for the switcher, directory, chapter numbers and Next links. */
export const caseStudySlugs = [
  'ai-pc-build-advisor', 'applyspace', 'build-hope-content-operations', 'denture-preview',
  'trendlab-ai', 'dog-behavior-camera', 'ai-travel-assistant', 'interactive-music-installation',
] as const;
export type CaseStudySlug = typeof caseStudySlugs[number];
export const caseStudyHref = (slug: string) => `/homepage-poc/projects/case-studies/${slug}/`;

/** Hashes were never sent to GitHub Pages. Resolve them in the small legacy page. */
export function legacyCaseDestination(hash: string): string | null {
  let anchor: string;
  try { anchor = decodeURIComponent(hash.replace(/^#/, '')); } catch { return null; }
  if (!anchor) return null;
  const slug = caseStudySlugs.find(value => anchor === value || anchor.startsWith(`${value}-`))
    ?? (anchor.startsWith('build-hope-') || anchor.startsWith('hope-') ? 'build-hope-content-operations'
      : anchor.startsWith('aipc-') ? 'ai-pc-build-advisor'
        : anchor.startsWith('denture-') ? 'denture-preview' : null);
  return slug ? caseStudyHref(slug) + (anchor === slug ? '' : `#${encodeURIComponent(anchor)}`) : null;
}

export type CaseSection = { id: string; label: string };
export const caseSections: Record<CaseStudySlug, readonly CaseSection[]> = {
  'trendlab-ai': [
    { id: 'trendlab-ai', label: 'Overview' },
    { id: 'trendlab-ai-scope', label: 'Product scope' },
    { id: 'trendlab-ai-timing', label: 'Script timing' },
    { id: 'trendlab-ai-review', label: 'Creator review' },
  ],
  applyspace: [
    { id: 'applyspace', label: 'Overview' },
    { id: 'applyspace-workflow', label: 'Application flow' },
    { id: 'applyspace-versions', label: 'Résumé versions' },
    { id: 'applyspace-testing', label: 'User testing' },
    { id: 'applyspace-next', label: 'Next test' },
  ],
  'build-hope-content-operations': [
    { id: 'build-hope-content-operations', label: 'Overview' },
    { id: 'build-hope-evaluation', label: 'Tool choice' },
    { id: 'build-hope-model', label: 'Workflow' },
    { id: 'build-hope-roadmap', label: 'Rollout' },
    { id: 'build-hope-artifacts', label: 'Staff guide' },
    { id: 'build-hope-impact', label: 'Results' },
  ],
  'ai-pc-build-advisor': [
    { id: 'ai-pc-build-advisor', label: 'Overview' },
    { id: 'aipc-opportunity', label: 'User testing' },
    { id: 'aipc-tour', label: 'Product tour' },
    { id: 'aipc-decisions', label: 'Photo analysis' },
    { id: 'aipc-current-state', label: 'Shopping list' },
  ],
  'dog-behavior-camera': [
    { id: 'dog-behavior-camera', label: 'Overview' },
    { id: 'dog-behavior-camera-evidence', label: 'Camera tests' },
    { id: 'dog-behavior-camera-outcome', label: 'Outcome' },
  ],
  'ai-travel-assistant': [
    { id: 'ai-travel-assistant', label: 'Overview' },
    { id: 'ai-travel-assistant-evidence', label: 'Tested screens' },
    { id: 'ai-travel-assistant-outcome', label: 'Outcome' },
  ],
  'interactive-music-installation': [
    { id: 'interactive-music-installation', label: 'Overview' },
    { id: 'interactive-music-installation-evidence', label: 'Visitor view' },
    { id: 'interactive-music-installation-outcome', label: 'Concept stage' },
  ],
  'denture-preview': [
    { id: 'denture-preview', label: 'Overview' },
    { id: 'denture-opportunity', label: 'Design review' },
    { id: 'denture-stippling', label: 'Texture depth' },
    { id: 'denture-before', label: 'Comparison' },
    { id: 'denture-apply', label: 'Saved edits' },
    { id: 'denture-verified', label: 'Testing' },
  ],
};
