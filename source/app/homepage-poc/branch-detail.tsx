"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aiPcPreview } from './projects/ai-pc-content';
import { denturePreviewCase, denturePreviewSummary } from './projects/denture-preview-content';
import { chapterFragmentNavigation } from './chapter-fragment-navigation';
import { PortfolioContact } from './portfolio-contact';
import { skillSpacecraft } from './space-system.data';
import { caseStudyHref, caseStudySlugs, type CaseStudySlug } from './projects/case-study-routes';
import Image from "next/image";
import { StaticHomeLink } from './static-home-link';
import { Fragment, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AccordionGallery, type AccordionGalleryItem } from "./accordion-gallery";
import { EditorialMotion } from "./editorial-motion";
import { CursorHint } from "./cursor-hint";
import { CsLogo } from "./cs-logo";
import { ThemeSwitch, usePortfolioTheme } from "./theme-switch";
import { LineSidebar } from "@/src/components/react-bits/LineSidebar";
import type { SpatialBranch } from "./spatial-scenes";
import styles from "./unified-detail.module.css";

gsap.registerPlugin(ScrollTrigger);
const LivingNetworkScene = lazy(() => import('./spatial-scenes').then(module => ({ default: module.LivingNetworkScene })));

const branchOrder: SpatialBranch[] = ["projects", "skills", "about"];
const sectionLinks = branchOrder.map((item) => ({ href: `#${item}`, label: item.charAt(0).toUpperCase() + item.slice(1) }));
// The map positions describe the medium, independent of the reading order.
const cards: Record<CaseStudySlug, Omit<AccordionGalleryItem, "href"> & { position: number }> = {
  "ai-pc-build-advisor": {
    title: "AI PC Build Advisor", position: 1,
    category: "AI product · Independent project",
    description: aiPcPreview.summary,
    image: aiPcPreview.image,
  },
  "build-hope-content-operations": {
    title: "Build Hope", position: 0,
    category: "Client work · USC student consulting",
    description: "I compared three tools and co-wrote a 30-day publishing plan and staff guide. The nonprofit put the plan into practice.",
    image: "/media/previews/build-hope.webp",
    thumbnail: "/media/previews/build-hope-small.webp",
  },
  "denture-preview": {
    title: denturePreviewCase.title, position: 5,
    category: "3D editing · Independent case study",
    description: denturePreviewSummary,
    image: denturePreviewCase.heroImage,
    thumbnail: "/media/previews/denture-small.webp",
  },
  "dog-behavior-camera": {
    title: "Dog Behavior Camera", position: 2,
    category: "Computer vision · Hardware prototype",
    description: "I connected a Raspberry Pi camera to a servo and tested the prototype with a real dog. A single detection can’t trigger movement.",
    image: "/media/previews/dog-camera.webp",
    thumbnail: "/media/previews/dog-camera-small.webp",
  },
  "ai-travel-assistant": {
    title: "Luggage Helper", position: 3,
    category: "Mobile UX · Tested prototype",
    description: "Travelers can check estimated weight and potential restrictions as they add items to a trip’s packing list.",
    image: "/media/previews/luggage.webp",
    thumbnail: "/media/previews/luggage-small.webp",
  },
  "interactive-music-installation": {
    title: "Music Pulse", position: 4,
    category: "Spatial design · Installation concept",
    description: "A concept for a Brooklyn park where visitors’ movements shape a shared visualization of music.",
    image: "/media/previews/music-pulse.webp",
  },
};
const galleryItems = caseStudySlugs.map(slug => ({ ...cards[slug], href: caseStudyHref(slug) }));

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

// Screens 02, 03 and 09 of the team's published ApplySpace prototype.
const applicationSteps = [
  {
    name: "Job posting", file: "job-posting",
    alt: "ApplySpace showing the Figma product management internship, role notes and interview progress",
    caption: "Alex opens the Figma internship to check which interview round comes next.",
  },
  {
    name: "Résumé", file: "application-materials",
    alt: "Application materials with Alex’s fourth résumé version selected for the Figma role",
    caption: "Alex selects résumé version 4 for this role. The job notes stay with that version.",
  },
  {
    name: "Interview", file: "quick-recall",
    alt: "Quick Recall showing the submitted résumé version and the second interview with the hiring manager",
    caption: "Before round two, Alex searches for Figma and finds the exact résumé sent on October 3.",
  },
];

function ApplySpaceStory() {
  return (
    <article className={styles.teamProject} id="applyspace" aria-labelledby="applyspace-title">
      <header>
        <small>IDSN 523 · Four-person course project</small>
        <h3 id="applyspace-title">ApplySpace</h3>
        <p>Which résumé did you send? ApplySpace keeps each job posting with the files you submitted.</p>
        <p>I built the early flows for importing a job link, attaching a résumé and tracking interviews.</p>
      </header>
      <fieldset className={styles.applicationFlow}>
        <legend>Follow one application through the team prototype</legend>
        <div>
          {applicationSteps.map(({ name, file, caption, alt }, index) => (
            <Fragment key={file}>
              <input type="radio" id={`application-${file}`} name="applyspace-step" defaultChecked={index === 0} aria-controls={`screen-${file}`} />
              <label htmlFor={`application-${file}`}>{name}</label>
              <figure id={`screen-${file}`}>
                <a href={`/media/applyspace/${file}.jpg`} target="_blank" rel="noreferrer" aria-label={`Open full-size ${name.toLowerCase()} screenshot in a new tab`}>
                  <Image src={`/media/applyspace/${file}.jpg`} width={694} height={434} unoptimized loading="lazy" alt={alt} />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <div className={styles.teamProjectCopy}>
        <small>Team prototype with Mengbo Chen, Xinyi (CC) Cui and Eileen Zhang.</small>
        <div className={styles.teamProjectLinks}>
          <a href="https://eileenyhz.github.io/applyspace-fp2/">Team presentation <span aria-hidden="true">↗</span></a>
          <a href="https://github.com/eileenyhz/applyspace">Team repository <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

export function BranchDetailPage({ branch }: { branch: SpatialBranch }) {
  const [theme] = usePortfolioTheme();
  const root = useRef<HTMLElement>(null);
  const motionVideos = useRef<HTMLDivElement>(null);
  const cursor = useRef({ x: 0.5, y: 0.5, active: false });
  const reducedMotion = useReducedMotion();
  const [showNetwork, setShowNetwork] = useState(false);
  const [activeBranch, setActiveBranch] = useState<SpatialBranch>(branchOrder.includes(branch) ? branch : "projects");

  useEffect(() => {
    // Only the archive's decorative network responds to a mouse. Avoid starting
    // a WebGL context on touch-only devices or when motion is disabled.
    const media = matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sync = () => setShowNetwork(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    // preload="none" delays the MP4 but browsers still fetch a normal poster
    // immediately. Load stills just ahead of scrolling, even in reduced motion.
    const posters = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLVideoElement)) continue;
        if (target.dataset.poster) target.poster = target.dataset.poster;
        posters.unobserve(target);
      }
    }, { rootMargin: "320px 0px" });
    motionVideos.current?.querySelectorAll("video").forEach(video => posters.observe(video));
    return () => posters.disconnect();
  }, []);

  useEffect(() => {
    const videos = Array.from(motionVideos.current?.querySelectorAll("video") ?? []);
    if (reducedMotion) {
      videos.forEach((video) => video.pause());
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      });
    }, { threshold: 0.1 });
    videos.forEach((video) => observer.observe(video));
    return () => {
      observer.disconnect();
      videos.forEach((video) => video.pause());
    };
  }, [reducedMotion]);

  useEffect(() => {
    const requested = document.getElementById(window.location.hash.slice(1));
    const chapter = requested?.closest<HTMLElement>("[data-chapter]")?.id as SpatialBranch | undefined;
    const target = chapter ?? (branchOrder.includes(branch) ? branch : "projects");
    window.requestAnimationFrame(() => {
      setActiveBranch(target);
      if (target !== "projects" || window.location.hash) {
        const scrollingElement = document.documentElement;
        const previousBehavior = scrollingElement.style.scrollBehavior;
        scrollingElement.style.scrollBehavior = "auto";
        const anchor = chapter ? requested : document.getElementById(target);
        anchor?.scrollIntoView({ block: "start" });
        window.requestAnimationFrame(() => { scrollingElement.style.scrollBehavior = previousBehavior; });
      }
    });
  }, [branch]);

  useEffect(() => {
    const sections = branchOrder
      .map((item) => document.getElementById(item))
      .filter((item): item is HTMLElement => Boolean(item));
    let updateFrame = 0;
    const updateActiveBranch = () => {
      window.cancelAnimationFrame(updateFrame);
      updateFrame = window.requestAnimationFrame(() => {
        const anchor = Math.max(116, window.innerHeight * 0.2);
        const visible = [...sections].reverse().find((section) => section.getBoundingClientRect().top <= anchor) ?? sections[0];
        if (visible) setActiveBranch(visible.id as SpatialBranch);
      });
    };
    updateActiveBranch();
    window.addEventListener("scroll", updateActiveBranch, { passive: true });
    window.addEventListener("resize", updateActiveBranch);
    return () => {
      window.cancelAnimationFrame(updateFrame);
      window.removeEventListener("scroll", updateActiveBranch);
      window.removeEventListener("resize", updateActiveBranch);
    };
  }, []);

  useLayoutEffect(() => {
    if (!root.current) return;
    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((item) => {
          gsap.fromTo(item, { opacity: 0.2, y: 46, scale: 0.94 }, {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top 92%",
              end: "top 58%",
              scrub: 0.7,
            },
          });
        });
      }
    }, root);
    return () => context.revert();
  }, [reducedMotion]);

  const jumpToSection = (index: number) => {
    const target = branchOrder[index];
    if (!target) return;
    setActiveBranch(target);
    window.history.replaceState(null, "", `#${target}`);
    document.getElementById(target)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <main
      ref={root}
      className={styles.detailPage}
      data-branch={activeBranch}
      onPointerMove={(event) => {
        cursor.current.x = event.clientX / window.innerWidth;
        cursor.current.y = event.clientY / window.innerHeight;
        cursor.current.active = true;
      }}
      onPointerLeave={() => { cursor.current.active = false; }}
    >
      <script dangerouslySetInnerHTML={{ __html: chapterFragmentNavigation }} />
      <CursorHint />
      <div className={styles.networkBackdrop} aria-hidden="true">
        {theme === 'dark' && showNetwork && <Suspense fallback={null}><LivingNetworkScene
          hovered={activeBranch}
          reducedMotion={reducedMotion}
          cursor={cursor}
          onAnchorChange={() => undefined}
        /></Suspense>}
      </div>

      <nav className={styles.detailNav} aria-label="Neural portfolio navigation">
        <StaticHomeLink className={styles.homePageLink} aria-label="Carl Shi — Home" data-cursor-hint="Main">
          <span className={styles.navBrandMark} aria-hidden="true"><CsLogo /></span>
          <span className={styles.homeLabel}>Home</span>
        </StaticHomeLink>
        <div className={styles.navBalance}><ThemeSwitch transition="circle" /></div>
      </nav>

      <aside className={styles.sectionRail}>
        <p className={styles.railEyebrow}>On this page</p>
        <LineSidebar ariaLabel="Portfolio section navigation" items={sectionLinks} activeIndex={branchOrder.indexOf(activeBranch)} accentColor="var(--text)" textColor="var(--rail-muted)" markerColor="var(--line-bright)" markerLength={22} markerGap={10} maxShift={4} itemGap={18} fontSize={0.875} proximityRadius={65} smoothing={130} onItemClick={jumpToSection} />
      </aside>
      <nav className={styles.mobileSectionNav} aria-label="Portfolio section navigation">
        {sectionLinks.map((item, index) => (
          <a key={item.href} href={item.href} aria-current={branchOrder[index] === activeBranch ? "location" : undefined}>
            {item.label}
          </a>
        ))}
      </nav>

      <section className={`${styles.chapter} ${styles.projectsChapter}`} id="projects" data-chapter="projects">
        <header className={styles.chapterHeader}>
          <div>
            <h1><EditorialMotion text="Projects" /></h1>
            <p>Six case studies<span className={styles.projectScope}> in AI products, client work and interactive prototypes</span> · <a href="#applyspace">ApplySpace team project</a></p>
          </div>
        </header>
        <AccordionGallery typographyMotion items={galleryItems} />

        <ApplySpaceStory />

        <details className={styles.mapDisclosure} onToggle={() => ScrollTrigger.refresh()}>
          <summary>Explore the six case studies by context</summary>
          <section className={styles.projectMap} aria-labelledby="project-map-title">
            <header>
              <h3 id="project-map-title">Where each project fits</h3>
              <p>Choose a case by the kind of experience it supports and where people use it.</p>
            </header>
            <div className={styles.quadrantMap}>
              <span className={styles.axisTop}>Decision support</span>
              <span className={styles.axisBottom}>Experiential interaction</span>
              <span className={styles.axisLeft}>Digital interface</span>
              <span className={styles.axisRight}>Physical environment</span>
              {galleryItems.map((item) => (
                <a href={item.href} className={styles.mapNode} data-project={item.position} key={`map-${item.title}`}>
                  <div className={styles.mapThumb}>
                    <Image src={item.thumbnail ?? item.image} alt="" fill sizes="120px" unoptimized />
                  </div>
                  <strong>{item.title}</strong>
                </a>
              ))}
            </div>
          </section>
        </details>

        <section className={styles.designExtension} aria-labelledby="design-experiments-title">
          <header className={styles.designExtensionIntro}>
            <small>Beyond the case studies</small>
            <h2 id="design-experiments-title">Other Work</h2>
            <p>Explorations in game development, 3D animation, and visual storytelling.</p>
          </header>
          <div className={styles.designExtensionGrid} ref={motionVideos}>
            <figure>
              <video controls muted loop playsInline preload="none" data-poster="/media/design-experiments/unity-game-poster.jpg" aria-label="Unity game scene">
                <source src="/media/design-experiments/unity-game.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <h3>Unity game scene</h3>
                <p>A short top-down combat scene from a game I built in Unity.</p>
              </figcaption>
            </figure>
            <figure>
              <video controls muted loop playsInline preload="none" data-poster="/media/design-experiments/blender-animation-poster.jpg" aria-label="Blender animation">
                <source src="/media/design-experiments/blender-animation.mp4" type="video/mp4" />
              </video>
              <figcaption>
                <h3>Blender animation</h3>
                <p>A rendered sci-fi sequence exploring composition, lighting, and motion.</p>
              </figcaption>
            </figure>
          </div>
        </section>
      </section>

      <section className={`${styles.chapter} ${styles.editorialChapter}`} id="skills" data-chapter="skills">
        <header className={styles.chapterHeader} data-reveal>
          <div className={styles.chapterMarker} aria-hidden="true"><span>02</span></div>
          <div>
            <h2>skills</h2>
            <p>Explore the product decisions, prototypes and tests behind my work.</p>
          </div>
        </header>
        <div className={styles.skillsOverview} data-skills-overview>
          {skillSpacecraft.map(skill => (
            <article className={styles.skillEntry} key={skill.id} id={skill.id}>
              <h3>{skill.title}</h3>
              <div className={styles.skillBody}>
                <p>{skill.summary}</p>
                <ul className={styles.skillList} aria-label={`${skill.title} skills`}>
                  {skill.detail.split(" · ").map(tool => <li key={tool}>{tool}</li>)}
                </ul>
                <a className={styles.evidenceLink} href={skill.href}>{skill.action} <span aria-hidden="true">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.editorialChapter}`} id="about" data-chapter="about">
        <header className={styles.chapterHeader} data-reveal>
          <div className={styles.chapterMarker} aria-hidden="true"><span>03</span></div>
          <div>
            <h2>about</h2>
            <p>I’m Jiahao (Carl) Shi, a USC master’s student with a computer science degree from NYU. I build and test AI products. I’m based in Los Angeles and the San Francisco Bay Area.</p>
            <PortfolioContact className={styles.contactActions} />
          </div>
        </header>
        <div className={styles.aboutField}>
          <section className={styles.experience} aria-labelledby="experience-title">
            <h3 id="experience-title">Experience</h3>
            <article className={styles.skillEntry}>
              <h4>Build Hope <small>Sep 2026</small></h4>
              <div className={styles.skillBody}>
                <strong>Product Strategy &amp; Operations Consultant</strong>
                <p>In a USC student consulting project, I recommended Metricool after comparing scheduling, reporting and cost across three tools. I co-wrote a 30-day plan and staff guide in one week and walked the client through both.</p>
                <a className={styles.evidenceLink} href={caseStudyHref("build-hope-content-operations")}>Read the client case study <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className={styles.skillEntry}>
              <h4>Xfanatical <small>Jun – Sep 2025</small></h4>
              <div className={styles.skillBody}>
                <strong>Assistant Software Engineer Intern</strong>
                <p>I connected Vue 3 interfaces to Python APIs backed by MongoDB. I worked with engineers overseas on 8 reviewed pull requests for employee profiles, leave management and analytics.</p>
                <p>I traced incorrect profile values to how the API handled missing fields, checked the fix in Postman and documented the API.</p>
              </div>
            </article>
          </section>
          <div className={styles.aboutEducation}>
            <h3>Education</h3>
            <div>
              <p><strong>University of Southern California</strong><span>USC Iovine and Young Academy</span><span>M.S. in Integrated Design, Business and Technology · Expected May 2028</span></p>
              <p><strong>New York University</strong><span>B.S. in Computer Science, minor in Integrated Media Design · May 2026</span></p>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.detailFooter}>
        <StaticHomeLink className={styles.homePageLink}>
          <span className={styles.navBrandMark} aria-hidden="true"><CsLogo /></span>
          Return to Home Page
        </StaticHomeLink>
        <a href="#projects">Back to the beginning <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  );
}
