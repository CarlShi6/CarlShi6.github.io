import type { AccordionGalleryItem } from '../accordion-gallery';
import { aiPcPreview } from './ai-pc-content';
import { denturePreviewCase, denturePreviewSummary } from './denture-preview-content';
import { caseStudyHref, caseStudySlugs, type CaseStudySlug } from './case-study-routes';

// The map positions describe the medium, independent of the reading order.
export const cards: Record<CaseStudySlug, Omit<AccordionGalleryItem, "href"> & { position: number }> = {
  "trendlab-ai": {
    title: "TrendLab AI", position: 7,
    description: "Which line runs past the next cut? Adjust the script to fit the footage.",
    image: "/media/trendlab-ai/day1.jpg",
  },
  applyspace: {
    title: "ApplySpace", position: 6,
    description: "A recruiter calls three weeks later. Pull up the job posting and the exact résumé you sent.",
    image: "/media/applyspace/quick-recall.jpg",
  },
  "ai-pc-build-advisor": {
    title: "AI PC Build Advisor", position: 1,
    description: aiPcPreview.summary,
    image: aiPcPreview.image,
  },
  "build-hope-content-operations": {
    title: "Build Hope", position: 0,
    description: "Build Hope adopted the 30-day publishing plan I co-wrote after testing three scheduling tools.",
    image: "/media/previews/build-hope.webp",
    thumbnail: "/media/previews/build-hope-small.webp",
  },
  "denture-preview": {
    title: denturePreviewCase.title, position: 5,
    description: denturePreviewSummary,
    image: denturePreviewCase.heroImage,
    thumbnail: "/media/previews/denture-small.webp",
  },
  "dog-behavior-camera": {
    title: "Dog Behavior Camera", position: 2,
    description: "My Raspberry Pi prototype checks several frames before moving a dog’s toy.",
    image: "/media/previews/dog-camera.webp",
    thumbnail: "/media/previews/dog-camera-small.webp",
  },
  "ai-travel-assistant": {
    title: "Luggage Helper", position: 3,
    description: "Photograph an item to estimate its weight and flag potential baggage restrictions.",
    image: "/media/previews/luggage.webp",
    thumbnail: "/media/previews/luggage-small.webp",
  },
  "interactive-music-installation": {
    title: "Music Pulse", position: 4,
    description: "A park installation concept that turns music and movement into patterns on a shared screen.",
    image: "/media/previews/music-pulse.webp",
  },
};
export const projectItems = caseStudySlugs.map(slug => ({ ...cards[slug], slug, href: caseStudyHref(slug) }));
