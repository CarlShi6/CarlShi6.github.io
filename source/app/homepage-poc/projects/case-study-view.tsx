import Image from 'next/image';
import type {Metadata} from 'next';
import {ProjectCaseStudyPage} from './project-case-studies';
import {projectCases} from './case-study-data';
import {caseStudyHref,type CaseStudySlug} from './case-study-routes';
import {BuildHopeBlueprint} from './build-hope-visuals';
import {BuildHopeCaseContent} from './build-hope-case-content';
import {AiPcCaseContent} from './ai-pc-case-content';
import {DenturePreviewContent,DenturePreviewHero} from './denture-preview';
import {LuggageHelperVisual} from './luggage-helper-visual';
import {GenericCaseContent} from './generic-case-content';

const caseLinks = projectCases.map(item => ({ href: caseStudyHref(item.slug), label: item.navLabel }));

export function caseStudyMetadata(slug:CaseStudySlug):Metadata {
 const project=projectCases.find(item=>item.slug===slug)!;
 return {title:`${project.title} — Carl Shi`,description:project.intro,robots:{index:true,follow:true},alternates:{canonical:caseStudyHref(slug)},openGraph:{title:`${project.title} — Carl Shi`,description:project.intro,url:caseStudyHref(slug),images:[{url:project.heroImage,alt:project.heroAlt}]}};
}

/** Render exactly one chapter on the server: unrelated cases and images never mount. */
export function CaseStudyView({slug}:{slug:CaseStudySlug}) {
 const projectIndex=projectCases.findIndex(item=>item.slug===slug),project=projectCases[projectIndex];
 const {title,navLabel,category,intro,facts,evidenceLink}=project;
 const hero=slug==='denture-preview'?<DenturePreviewHero/>:slug==='build-hope-content-operations'?<BuildHopeBlueprint compact/>:slug==='ai-travel-assistant'?<LuggageHelperVisual/>:<Image src={project.heroImage} alt={project.heroAlt} fill style={{objectFit:'contain'}} sizes="(max-width: 760px) 94vw, 72vw" unoptimized/>;
 return <ProjectCaseStudyPage project={{slug,title,navLabel,category,intro,facts,evidenceLink}} projectIndex={projectIndex} hero={hero} caseLinks={caseLinks}>
  {project.slug==='build-hope-content-operations'?<BuildHopeCaseContent/>:project.slug==='ai-pc-build-advisor'?<AiPcCaseContent/>:project.slug==='denture-preview'?<DenturePreviewContent/>:<GenericCaseContent project={project}/>}
 </ProjectCaseStudyPage>;
}
