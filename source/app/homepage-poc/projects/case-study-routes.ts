/** Stable public URLs. Keep slugs aligned with the explicit static page entries. */
export const caseStudySlugs = [
  'build-hope-content-operations', 'ai-pc-build-advisor', 'dog-behavior-camera',
  'ai-travel-assistant', 'interactive-music-installation', 'denture-preview',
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
  'build-hope-content-operations': [
    { id: 'build-hope-content-operations', label: 'Overview' },
    { id: 'build-hope-challenge', label: 'Challenge' },
    { id: 'build-hope-evaluation', label: 'Evaluation' },
    { id: 'build-hope-model', label: 'Workflow' },
    { id: 'build-hope-roadmap', label: 'Roadmap' },
    { id: 'build-hope-artifacts', label: 'Evidence' },
    { id: 'build-hope-impact', label: 'Results' },
    { id: 'build-hope-role', label: 'Reflection' },
  ],
  'ai-pc-build-advisor': [
    { id: 'ai-pc-build-advisor', label: 'Overview' },
    { id: 'aipc-opportunity', label: 'Opportunity' },
    { id: 'aipc-tour', label: 'Product experience' },
    { id: 'aipc-decisions', label: 'Decisions & evidence' },
    { id: 'aipc-current-state', label: 'Current state' },
  ],
  'dog-behavior-camera': [
    { id: 'dog-behavior-camera', label: 'Overview' },
    { id: 'dog-behavior-camera-problem', label: 'Problem' },
    { id: 'dog-behavior-camera-system', label: 'System' },
    { id: 'dog-behavior-camera-evidence', label: 'Evidence' },
    { id: 'dog-behavior-camera-outcome', label: 'Outcome' },
  ],
  'ai-travel-assistant': [
    { id: 'ai-travel-assistant', label: 'Overview' },
    { id: 'ai-travel-assistant-problem', label: 'Problem' },
    { id: 'ai-travel-assistant-system', label: 'System' },
    { id: 'ai-travel-assistant-evidence', label: 'Evidence' },
    { id: 'ai-travel-assistant-outcome', label: 'Outcome' },
  ],
  'interactive-music-installation': [
    { id: 'interactive-music-installation', label: 'Overview' },
    { id: 'interactive-music-installation-problem', label: 'Problem' },
    { id: 'interactive-music-installation-system', label: 'System' },
    { id: 'interactive-music-installation-evidence', label: 'Evidence' },
    { id: 'interactive-music-installation-outcome', label: 'Outcome' },
  ],
  'denture-preview': [
    { id: 'denture-preview', label: 'Overview & demo' },
    { id: 'denture-opportunity', label: 'Review decision' },
    { id: 'denture-stippling', label: 'Focused tool' },
    { id: 'denture-before', label: 'Comparison' },
    { id: 'denture-apply', label: 'Reversible decisions' },
    { id: 'denture-verified', label: 'Evidence' },
  ],
};
