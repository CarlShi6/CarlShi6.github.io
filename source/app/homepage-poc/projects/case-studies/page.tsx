import type { Metadata } from "next";
import { LegacyCaseStudies } from "../legacy-case-studies";
import { projectItems } from "../case-previews";

export const metadata: Metadata = {
  alternates: { canonical: '/homepage-poc/projects/case-studies/' },
  robots: { index: true, follow: true },
  title: "Project Case Studies — Carl Shi",
  description: "Eight case studies spanning AI products, job applications, client work, 3D editing, script writing, computer vision, travel and spatial interaction.",
};

export default function CaseStudiesPage() {
  return <LegacyCaseStudies items={projectItems.map(({slug, title, thumbnail, image}) => ({slug, title, image: thumbnail ?? image}))} />;
}
