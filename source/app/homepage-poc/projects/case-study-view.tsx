import Image from 'next/image';
import type {Metadata} from 'next';
import {ProjectCaseStudyPage} from './project-case-studies';
import {projectCases, type ProjectCase} from './case-study-data';
import {caseStudyHref,type CaseStudySlug} from './case-study-routes';
import {BuildHopeBlueprint} from './build-hope-visuals';
import {BuildHopeCaseContent} from './build-hope-case-content';
import {AiPcCaseContent} from './ai-pc-case-content';
import {DenturePreviewContent,DenturePreviewHero} from './denture-preview';
import {LuggageHelperVisual} from './luggage-helper-visual';
import {GenericCaseContent} from './generic-case-content';
import {ApplySpaceContent, ApplySpaceHero} from './applyspace-case-content';
import {TrendLabContent} from './trendlab-case-content';
import {TrendLabSample} from './trendlab-sample';

const caseLinks = projectCases.map(item => ({ href: caseStudyHref(item.slug), label: item.navLabel }));

export function caseStudyMetadata(slug:CaseStudySlug):Metadata {
 const project=projectCases.find(item=>item.slug===slug)!;
 return {title:`${project.title} — Carl Shi`,description:project.intro,robots:{index:true,follow:true},alternates:{canonical:caseStudyHref(slug)},openGraph:{title:`${project.title} — Carl Shi`,description:project.intro,url:caseStudyHref(slug),images:[{url:project.heroImage,alt:project.heroAlt}]}};
}

function CaseHero({project}: {project: ProjectCase}) {
 switch (project.slug) {
  case 'applyspace': return <ApplySpaceHero src={project.heroImage} alt={project.heroAlt}/>;
  case 'trendlab-ai': return <TrendLabSample/>;
  case 'denture-preview': return <DenturePreviewHero/>;
  case 'build-hope-content-operations': return <BuildHopeBlueprint compact/>;
  case 'ai-travel-assistant': return <LuggageHelperVisual/>;
  default: return <Image src={project.heroImage} alt={project.heroAlt} fill style={{objectFit:'contain'}} sizes="(max-width: 760px) 94vw, 72vw" unoptimized/>;
 }
}

function CaseContent({project}: {project: ProjectCase}) {
 switch (project.slug) {
  case 'applyspace': return <ApplySpaceContent/>;
  case 'trendlab-ai': return <TrendLabContent/>;
  case 'build-hope-content-operations': return <BuildHopeCaseContent/>;
  case 'ai-pc-build-advisor': return <AiPcCaseContent/>;
  case 'denture-preview': return <DenturePreviewContent/>;
  default: return <GenericCaseContent project={project}/>;
 }
}

/** Render exactly one chapter on the server: unrelated cases and images never mount. */
export function CaseStudyView({slug}:{slug:CaseStudySlug}) {
 const projectIndex=projectCases.findIndex(item=>item.slug===slug),project=projectCases[projectIndex];
 const {title,navLabel,intro,facts,evidenceLink}=project;
 return <ProjectCaseStudyPage project={{slug,title,navLabel,intro,facts,evidenceLink}} projectIndex={projectIndex} hero={<CaseHero project={project}/>} caseLinks={caseLinks}>
  <CaseContent project={project}/>
 </ProjectCaseStudyPage>;
}
