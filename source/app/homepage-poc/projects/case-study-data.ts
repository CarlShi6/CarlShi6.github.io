import { aiPcCase } from './ai-pc-content';
import { denturePreviewCase } from './denture-preview-content';
import { caseStudySlugs, type CaseStudySlug } from './case-study-routes';

const cases = [
  {
    slug: "build-hope-content-operations",
    navLabel: "Build Hope",
    title: "Build Hope",
    category: "Nonprofit consulting · Content operations",
    intro: "Build Hope adopted the 30-day publishing plan I co-wrote. I recommended Metricool after testing three tools.",
    evidenceLink: { id: "build-hope-evaluation", label: "Compare the shortlisted tools" },
    problem: "Build Hope needed a way to organize event photos and videos, schedule posts and review results with limited staff time.",
    facts: [
      ["Role", "Product Strategy & Operations Consultant"],
      ["Team", "Four students · USC Iovine and Young Academy"],
      ["Timeline", "One week · September 2026"],
      ["Client handoff", "Five-phase publishing plan and staff guide"],
    ],
    system: [
      ["Problem", "A manual content process pulled time away from mission work."],
      ["Insight", "Staff already had photos and videos from events. They needed time to turn them into posts."],
      ["System", "Organize event media, plan a calendar, schedule posts and review results."],
      ["Implementation", "A five-phase, 30-day publishing plan and staff guide."],
    ],
    outcome: "I walked the client through the publishing plan and staff guide. Build Hope put the plan into practice.",
    heroImage: "/media/build-hope-content-operations/hero-operating-model.webp",
    heroAlt: "Build Hope four-step content operations model from ideation through learning",
    images: [
      ["/media/build-hope-content-operations/platform-evaluation.webp", "Four-platform comparison", "Our team reviewed eight tools and presented four. I tested Buffer, Metricool, and Monday.com and recommended Metricool after comparing scheduling, reporting and cost."],
      ["/media/build-hope-content-operations/implementation-roadmap.webp", "30-day implementation roadmap", "The roadmap moves from connecting platforms and centralizing assets to publishing, monitoring, and applying insights."],
      ["/media/build-hope-content-operations/content-playbook.webp", "Content playbook", "A repeatable operating guide connects defining the story, gathering inputs, creating, organizing, publishing, and learning."],
      ["/media/build-hope-content-operations/feedback-loop.webp", "Learning feedback loop", "Create, publish, measure, learn, improve, and repeat turns content delivery into an operating rhythm."],
    ],
  },
  aiPcCase,
  {
    slug: "dog-behavior-camera",
    navLabel: "Dog Camera",
    title: "Dog Behavior Camera",
    category: "Computer vision · Independent prototype",
    intro: "I built a Raspberry Pi camera that moves a toy in response to a dog’s behavior.",
    evidenceLink: { id: "dog-behavior-camera-evidence", label: "See the camera tests" },
    problem: "One misread could set off the arm. I overlaid the model’s predictions on the video and made the controller wait for several matching frames.",
    facts: [
      ["Role", "Independent design and engineering"],
      ["Tools", "Python · OpenCV · YOLO · Raspberry Pi"],
      ["Testing", "Offline checks and trials with a real dog · Fall 2025"],
    ],
    outcome: "The camera triggered the servo in live trials. The sample was too small to measure accuracy. The enclosure and remote controls remained concepts.",
    heroImage: "/media/dog-behavior-camera/primary-portfolio-overview.png",
    heroAlt: "Robot for Dog project overview from the portfolio",
    images: [
      ["/media/dog-behavior-camera/case-study/detection-standing-frame.png", "Standing still", "I checked the model’s predictions offline before connecting the arm.", "Detection box and predicted state over a standing dog"],
      ["/media/dog-behavior-camera/case-study/detection-moving-frame.png", "In motion", "I used changes in the labels to tune the threshold and the number of frames to check.", "Live detection overlay as the dog moves"],
      ["/media/dog-behavior-camera/case-study/prototype-servo-hardware.png", "Servo test", "An external supply powered the servo while the Raspberry Pi controlled the arm.", "Servo motor and wiring for the toy arm"],
      ["/media/dog-behavior-camera/case-study/concept-exploded-assembly.png", "Enclosure concept", "The proposed housing combines the camera and arm with a food tray, display, wheels and storage.", "Exploded view of the proposed enclosure"],
    ],
  },
  {
    slug: "ai-travel-assistant",
    navLabel: "Luggage Helper",
    title: "Luggage Helper",
    category: "Mobile packing assistant",
    intro: "Can I pack this battery? I built an app that flags possible restrictions and estimates an item’s weight from a photo.",
    evidenceLink: { id: "ai-travel-assistant-evidence", label: "View the tested screens" },
    problem: "In the original prototype, I put the airline allowance next to the running total. Travelers could check an item before adding it.",
    facts: [
      ["Role", "Product design · Prototype development"],
      ["Status", "Tested mobile prototype · Summer 2025"],
      ["Core flow", "Trip → Item analysis → Packing overview"],
    ],
    outcome: "I tested trip setup, item entry, weight totals and warnings on a phone. Travelers still need to verify airline and customs rules.",
    heroImage: "/media/luggage-helper/app-showcase-flow.png",
    heroAlt: "Luggage Helper app showcase from the portfolio",
    images: [
      ["/media/luggage-helper/app-home-screen.png", "Trip setup", "Enter the route and the baggage limit for this trip.", "Trip setup screen with route and allowance fields"],
      ["/media/luggage-helper/app-item-analysis-flow.png", "Item review", "Take a photo, upload one or describe an item to check the weight estimate.", "Item entry, weight estimate and warning screens"],
      ["/media/luggage-helper/app-trip-summary.png", "Packing list", "The remaining allowance sits beside the list of packed items and warnings.", "Trip summary with luggage weight and item list"],
      ["/media/luggage-helper/app-testing-photos.png", "Phone testing", "I checked tap targets and scrolling, then repeatedly added and removed items to verify totals.", "Testing the original packing flow on a phone"],
    ],
  },
  {
    slug: "interactive-music-installation",
    navLabel: "Music Pulse",
    title: "Music Pulse",
    category: "Installation concept",
    intro: "I designed a shared screen for a Brooklyn park. Visitors would choose a track and move to change the patterns.",
    evidenceLink: { id: "interactive-music-installation-evidence", label: "See the visitor’s view" },
    problem: "Pick a song or let the installation choose one. Walk past the screen and the particles would follow your movement.",
    facts: [
      ["Context", "Brooklyn · Urban park"],
      ["Interaction", "Music + movement → visuals"],
      ["Stage", "Installation concept · Rhino / KeyShot"],
    ],
    outcome: "I modeled the installation in Rhino and rendered it in KeyShot. It remains an unbuilt concept.",
    heroImage: "/media/music-pulse/device-front.png",
    heroAlt: "Music Pulse concept render with particle display, speakers, and floor controls",
    images: [
      ["/media/music-pulse/participant-view.png", "Visitor view", "The two speakers flanking the screen double as recycling bins."],
      ["/media/music-pulse/device-front.png", "Floor controls", "The screen sits between two speaker units that double as recycling bins."],
    ],
  },
  denturePreviewCase,
  {
    slug: "trendlab-ai",
    navLabel: "TrendLab AI",
    title: "TrendLab AI",
    category: "AI script editor · Team project",
    intro: "A voiceover can run past a cut. I built the timing and review tools that catch those lines before filming.",
    evidenceLink: { id: "trendlab-ai-scope", label: "Why we focused on scripts" },
    facts: [
      ["My role", "Script editor, timing and review"],
      ["Team", "Six USC students · IDSN 579"],
      ["Timeline", "Fall 2026"],
    ],
    heroImage: "/media/trendlab-ai/day1.jpg",
    heroAlt: "The Knovus mascot with a stack of flashcards in the team’s original video",
  },
  {
    slug: "applyspace",
    navLabel: "ApplySpace",
    title: "ApplySpace",
    category: "Job search · Team prototype",
    intro: "I built the résumé picker and job importer so students can check exactly what they sent, even after the listing disappears.",
    evidenceLink: { id: "applyspace-testing", label: "Usability findings" },
    facts: [
      ["My role", "Product design and prototype development"],
      ["Team", "Four USC students · IDSN 523"],
      ["Timeline", "Fall 2026"],
    ],
    heroImage: "/media/applyspace/applications.png",
    heroAlt: "ApplySpace application list showing the résumé sent for each role, including Design v3 for Northline Studio",
  },
] as const;

export type ProjectCase = typeof cases[number];
const casesBySlug = new Map<CaseStudySlug, ProjectCase>(cases.map(item => [item.slug, item]));
export const projectCases = caseStudySlugs.map(slug => {
  const item = casesBySlug.get(slug);
  if (!item) throw new Error(`Missing case study: ${slug}`);
  return item;
});
