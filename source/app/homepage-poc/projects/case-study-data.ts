import { aiPcCase } from './ai-pc-content';
import { denturePreviewCase } from './denture-preview-content';
import { caseStudySlugs, type CaseStudySlug } from './case-study-routes';

const cases = [
  {
    slug: "build-hope-content-operations",
    navLabel: "Build Hope",
    title: "Build Hope",
    category: "Nonprofit consulting · Content operations",
    intro: "I tested three publishing tools and recommended Metricool for a nonprofit with limited staff time. Build Hope adopted the 30-day plan I co-wrote.",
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
    intro: "I tested a Raspberry Pi camera with a real dog. I made the toy arm wait for a pattern across frames so one prediction couldn’t move it.",
    evidenceLink: { id: "dog-behavior-camera-evidence", label: "See the camera tests" },
    problem: "A dog can change position between frames, and the model’s prediction can change with it. How much evidence should the camera collect before it moves the toy arm?",
    facts: [
      ["Role", "Independent design and engineering"],
      ["Tools", "Python · OpenCV · YOLO · Raspberry Pi"],
      ["Testing", "Offline checks and trials with a real dog · Fall 2025"],
    ],
    system: [
      ["Observe", "I ran the model on the Raspberry Pi and checked its normal and abnormal behavior predictions offline."],
      ["Inspect", "I added overlays so I could see the predicted state as the dog moved."],
      ["Calibrate", "I adjusted the thresholds and buffered predictions across several frames."],
      ["Respond", "I connected the vision output to a servo and tested the assembled prototype with a real dog."],
    ],
    outcome: "The camera and servo worked together in live trials. I didn’t record enough data to report accuracy or precision. The full enclosure and remote controls remained concepts.",
    heroImage: "/media/dog-behavior-camera/primary-portfolio-overview.png",
    heroAlt: "Robot for Dog project overview from the portfolio",
    images: [
      ["/media/dog-behavior-camera/case-study/detection-standing-frame.png", "Standing-state detection overlay", "The overlay shows where the model located the dog and which state it predicted."],
      ["/media/dog-behavior-camera/case-study/detection-moving-frame.png", "Inspecting changing signals", "The live-dog output exposes changing motion and state labels, helping identify classification issues and calibrate thresholds and temporal buffering."],
      ["/media/dog-behavior-camera/case-study/prototype-servo-hardware.png", "Servo motor hardware study", "I connected the servo to the Raspberry Pi and used an external power supply to test the arm’s response."],
      ["/media/dog-behavior-camera/case-study/concept-exploded-assembly.png", "Exploded product system", "The camera, food plate, toy arm, wheels, display, and storage modules are organized as one interaction system."],
    ],
  },
  {
    slug: "ai-travel-assistant",
    navLabel: "Luggage Helper",
    title: "Luggage Helper",
    category: "AI-powered travel assistant · Mobile product",
    intro: "I built and tested a packing app that estimates an item’s weight and flags restrictions to check with the airline before packing it.",
    evidenceLink: { id: "ai-travel-assistant-evidence", label: "View the tested screens" },
    problem: "Baggage allowances and item restrictions change across routes, countries, and airlines. Travelers often discover weight limits too late, estimate luggage capacity by hand, or learn at inspection that an item cannot be carried.",
    facts: [
      ["Role", "Product design · Prototype development"],
      ["Status", "Tested mobile prototype · Summer 2025"],
      ["Core flow", "Trip → Item analysis → Packing overview"],
    ],
    system: [
      ["Create", "Start a trip with departure, destination, and the applicable luggage weight limit."],
      ["Capture", "Add an item through a photo, image upload, or text description."],
      ["Analyze", "Send the item context to the model and return an estimated weight and travel-safety classification."],
      ["Guide", "Update the trip total, surface overweight or restricted-item warnings, and maintain a packing checklist."],
    ],
    outcome: "Built and tested the Add Item → Analysis → Add / Discard flow on a phone, along with trip setup, weight totals, potential restriction warnings, and a packing checklist. The new hero is a visual redesign of those existing functions; it has not been separately tested. The prototype is not an authoritative source of airline or customs rules.",
    heroImage: "/media/luggage-helper/app-showcase-flow.png",
    heroAlt: "Luggage Helper app showcase from the portfolio",
    images: [
      ["/media/luggage-helper/app-home-screen.png", "Trip-first setup", "Interviews showed that allowance changes create anxiety before packing. The app begins with the route and weight limit so every later decision has context."],
      ["/media/luggage-helper/app-item-analysis-flow.png", "Add, analyze, decide", "The prototype accepts a photo, upload, or description and displays estimated weight and potential item warnings that travelers should verify."],
      ["/media/luggage-helper/app-trip-summary.png", "One luggage status", "Current weight, remaining allowance, packed items, checklist, and restricted-item guidance stay together instead of being spread across tools."],
      ["/media/luggage-helper/app-testing-photos.png", "Tested on a phone", "Mobile testing checked tap areas, readability, scrolling, repeated add-remove actions, weight totals, and warning classifications."],
    ],
  },
  {
    slug: "interactive-music-installation",
    navLabel: "Music Pulse",
    title: "Music Pulse",
    category: "Interactive installation · Public space design",
    intro: "I designed an installation concept for a Brooklyn park where visitors could choose music and move to shape the patterns on a shared screen.",
    evidenceLink: { id: "interactive-music-installation-evidence", label: "See the concept renders" },
    problem: "A nearby park is not always a welcoming place. Music Pulse explores how a low-barrier, shared creative activity could invite people to pause, participate, and feel more connected to their neighborhood.",
    facts: [
      ["Context", "Brooklyn · Urban park"],
      ["Interaction", "Music + movement → visuals"],
      ["Stage", "Installation concept · Rhino / KeyShot"],
    ],
    system: [
      ["Choose", "Select music and visualization features, or let the system play a random track."],
      ["Move", "The proposed system captures movement from participants and passersby."],
      ["Visualize", "The display translates music and movement into a responsive particle image."],
      ["Gather", "Sound and a visible shared screen make the interaction part of the park experience."],
    ],
    outcome: "A modeled installation concept connecting music, bodily participation, and public-space design. The portfolio documents the design and intended experience, not a deployed installation or measured community impact.",
    heroImage: "/media/music-pulse/device-front.png",
    heroAlt: "Music Pulse concept render with particle display, speakers, and floor controls",
    images: [
      ["/media/music-pulse/participant-view.png", "Step into the music", "The participant view shows the intended interaction: stand in front of the display and let movement become part of the music visualization."],
      ["/media/music-pulse/device-front.png", "One compact public interface", "A central screen, floor-level controls, and combined speaker/recycling units bring participation and everyday park functions into one object."],
    ],
  },
  denturePreviewCase,
] as const;

export type ProjectCase = typeof cases[number];
const casesBySlug = new Map<CaseStudySlug, ProjectCase>(cases.map(item => [item.slug, item]));
export const projectCases = caseStudySlugs.map(slug => {
  const item = casesBySlug.get(slug);
  if (!item) throw new Error(`Missing case study: ${slug}`);
  return item;
});
