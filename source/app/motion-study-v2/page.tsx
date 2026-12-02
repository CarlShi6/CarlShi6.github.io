import { redirect } from "next/navigation";
import { caseStudyHref } from '../homepage-poc/projects/case-study-routes';

export default function LegacyMotionStudyV2Page() {
  redirect(caseStudyHref('ai-pc-build-advisor'));
}
