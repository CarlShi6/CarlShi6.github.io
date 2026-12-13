import { aiPcPreview } from '../projects/ai-pc-content';
import {projectPlanets,skillSpacecraft} from '../space-system.data';
import {denturePreviewSummary} from '../projects/denture-preview-content';
export const projectFacts: Record<string, { what: string; role: string; deliverable: string }> = {
  "denture-preview": {
    what: denturePreviewSummary,
    role: "Independent product design · 3D prototyping",
    deliverable: "3D editor with before-and-after previews and reversible draft edits",
  },
  "ai-pc-build-advisor": {
    what: aiPcPreview.summary,
    role: aiPcPreview.role,
    deliverable: aiPcPreview.deliverable,
  },
  "dog-behavior-camera": {
    what: "I buffered detections so a single frame couldn’t move the servo.",
    role: "Independent hardware prototype",
    deliverable: "Raspberry Pi camera tested with a real dog",
  },
  "ai-travel-assistant": {
    what: "Trip-aware packing decisions across weight limits and item rules.",
    role: "AI product · mobile experience design",
    deliverable: "Interactive packing and luggage flow",
  },
  "build-hope-content-operations": {
    what: "Build Hope adopted the 30-day publishing plan I co-wrote.",
    role: "USC student consultant",
    deliverable: "Tool comparison, publishing plan and staff guide",
  },
};

export const tags=[...projectPlanets,...skillSpacecraft];
// Measured branch anchors in the original 1448 × 1086 artwork.
export const attachments=[{x:238,y:158,length:94},{x:338,y:125,length:167},{x:418,y:248,length:79},{x:516,y:215,length:84},{x:1008,y:248,length:90},{x:1108,y:249,length:165},{x:1202,y:176,length:156},{x:1280,y:207,length:176}];
