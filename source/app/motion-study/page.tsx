import { redirect } from "next/navigation";
import { caseStudyHref } from '../homepage-poc/projects/case-study-routes';

export default function LegacyMotionStudyPage() {
  redirect(caseStudyHref('ai-pc-build-advisor'));
}
