import { CaseStudyView, caseStudyMetadata } from '../../case-study-view';

export const metadata = caseStudyMetadata('applyspace');

export default function Page() {
  return <CaseStudyView slug="applyspace" />;
}
