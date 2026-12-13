import { aiPcPreview } from './projects/ai-pc-content';
import { dentureMedia, denturePreviewSummary } from './projects/denture-preview-content';
import { caseStudyHref } from './projects/case-study-routes';
export type SpaceSystemItem = {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  detail: string;
  href: string;
  status: string;
  phase: "mvp" | "planned";
  visual: "planet" | "satellite" | "station" | "ship" | "dyson";
  image?: string;
};

export const projectPlanets: readonly SpaceSystemItem[] = [
  {
    id: "ai-pc-build-advisor",
    title: "AI PC Build Advisor",
    eyebrow: "AI product · Image-to-build · Early access",
    summary: aiPcPreview.summary,
    detail: aiPcPreview.detail,
    href: caseStudyHref('ai-pc-build-advisor'),
    status: "Early access",
    phase: "mvp",
    visual: "planet",
    image: aiPcPreview.image,
  },
  {
    id: "build-hope-content-operations",
    title: "Build Hope",
    eyebrow: "Product strategy · Content operations",
    summary: "Build Hope adopted the 30-day publishing plan I co-wrote.",
    detail: "USC student consulting · Tool evaluation · Staff guide",
    href: caseStudyHref('build-hope-content-operations'),
    status: "Client implementation",
    phase: "planned",
    visual: "planet",
    image: "/media/previews/build-hope.webp",
  },
  {
    id: "denture-preview",
    title: "Denture Preview",
    eyebrow: "Independent product exploration · 3D editing",
    summary: denturePreviewSummary,
    detail: "Compare · adopt · re-edit · withdraw a surface adjustment",
    href: caseStudyHref('denture-preview'),
    status: "Interactive prototype",
    phase: "mvp",
    visual: "planet",
    image: dentureMedia.cover,
  },
  {
    id: "dog-behavior-camera",
    title: "Dog Behavior Camera",
    eyebrow: "Computer vision · Consumer IoT",
    summary: "I tested a Raspberry Pi camera with a real dog. The servo waits for a pattern across frames.",
    detail: "OpenCV · YOLO · Raspberry Pi · physical prototyping",
    href: caseStudyHref('dog-behavior-camera'),
    status: "Tested prototype",
    phase: "planned",
    visual: "planet",
    image: "/media/previews/dog-camera.webp",
  },
] as const;

export const skillSpacecraft: readonly (SpaceSystemItem & { action: string })[] = [
  {
    id: "strategy-satellite",
    title: "Product Strategy",
    eyebrow: "Build Hope",
    summary: "I compared three tools and co-wrote a publishing plan that Build Hope put into practice.",
    detail: "Workflow mapping · Tool evaluation · Rollout planning",
    href: caseStudyHref("build-hope-content-operations") + "#build-hope-roadmap",
    action: "Build Hope’s 30-day rollout",
    status: "Client implementation",
    phase: "mvp",
    visual: "satellite",
  },
  {
    id: "technical-station",
    title: "AI Product",
    eyebrow: "AI PC Build Advisor",
    summary: "Two of three testers questioned my PC recommendations. I made price and performance easier to compare.",
    detail: "User interviews · Usability testing · Product scoping",
    href: caseStudyHref("ai-pc-build-advisor") + "#aipc-opportunity",
    action: "How testing changed AI PC Build Advisor",
    status: "Working prototype",
    phase: "mvp",
    visual: "station",
  },
  {
    id: "design-ship",
    title: "Interaction Design",
    eyebrow: "Denture Preview",
    summary: "I designed a before-and-after view so clinicians could compare a proposed edit with the original surface.",
    detail: "Figma · 3D prototyping · Interaction design",
    href: caseStudyHref("denture-preview") + "#denture-before",
    action: "Denture Preview’s comparison tool",
    status: "Independent case study",
    phase: "mvp",
    visual: "ship",
  },
  {
    id: "execution-dyson",
    title: "Engineering & Testing",
    eyebrow: "Dog Behavior Camera",
    summary: "I tested a Raspberry Pi camera with a real dog and tuned the detection thresholds using frame-by-frame overlays.",
    detail: "Python · OpenCV · YOLO · Raspberry Pi",
    href: caseStudyHref("dog-behavior-camera") + "#dog-behavior-camera-evidence",
    action: "Dog Behavior Camera test frames and hardware",
    status: "Tested prototype",
    phase: "mvp",
    visual: "dyson",
  },
];
