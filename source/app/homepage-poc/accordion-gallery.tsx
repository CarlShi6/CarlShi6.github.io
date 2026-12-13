"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";

import styles from "./accordion-gallery.module.css";
import { EditorialMotion } from "./editorial-motion";

export type AccordionGalleryItem = {
  title: string;
  category: string;
  description: string;
  image: string;
  thumbnail?: string;
  href: string;
  alt?: string;
};

type AccordionGalleryProps = {
  items: readonly AccordionGalleryItem[];
  defaultIndex?: number;
  typographyMotion?: boolean;
};

const EXPANDED_SHARE = 0.36;

// Presentation-only focal points, measured against the original project assets.
// The travel crop holds the complete left-hand phone; the dog crop follows the subject.
const focalPoints: Record<string, string> = {
  "/media/ai-pc-build-advisor/working-build-needs.png": "20% 48%",
  "/media/ai-pc-build-advisor/v3/studio-overview.jpg": "50% 50%",
  "/media/previews/dog-camera.webp": "70% 50%",
  "/media/previews/luggage.webp": "0% 50%",
};

export function AccordionGallery({ items, defaultIndex = 0, typographyMotion = false }: AccordionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const panelRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const mediaRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 980px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreferences = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    syncPreferences();
    mobileQuery.addEventListener("change", syncPreferences);
    motionQuery.addEventListener("change", syncPreferences);

    return () => {
      mobileQuery.removeEventListener("change", syncPreferences);
      motionQuery.removeEventListener("change", syncPreferences);
    };
  }, []);

  useLayoutEffect(() => {
    const panels = panelRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const media = mediaRefs.current.filter(Boolean) as HTMLDivElement[];

    if (!panels.length) return;

    if (isMobile) {
      gsap.set(panels, { clearProps: "flexGrow" });
      gsap.set(media, { clearProps: "transform" });
      return;
    }

    const collapsedCount = Math.max(items.length - 1, 1);
    const activeGrow = (EXPANDED_SHARE * collapsedCount) / (1 - EXPANDED_SHARE);
    const duration = prefersReducedMotion || !hasAnimatedRef.current ? 0 : 0.46;
    const timeline = gsap.timeline({ defaults: { duration, ease: "power3.out" } });

    panels.forEach((panel, index) => {
      timeline.to(panel, { flexGrow: index === activeIndex ? activeGrow : 1 }, 0);
    });

    media.forEach((element, index) => {
      const distance = Math.max(-2, Math.min(2, activeIndex - index));
      timeline.to(
        element,
        {
          xPercent: index === activeIndex ? 0 : distance * 0.75,
          scale: index === activeIndex ? 1 : 1.035,
        },
        0,
      );
    });

    hasAnimatedRef.current = true;
    return () => { timeline.kill(); };
  }, [activeIndex, isMobile, items.length, prefersReducedMotion]);

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (isMobile || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + items.length) % items.length;
    setActiveIndex(nextIndex);
    panelRefs.current[nextIndex]?.focus();
  };

  return (
    <div className={styles.gallery} role="group" aria-label="Selected project case studies">
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        const [category, ...context] = item.category.split(" · ");

        return (
          <Link
            key={item.href}
            ref={(node) => {
              panelRefs.current[index] = node;
            }}
            className={styles.panel}
            href={item.href}
            prefetch={false}
            aria-expanded={isMobile ? undefined : isActive}
            data-active={isActive}
            data-featured={index === defaultIndex || undefined}
            data-cursor-hint="Dive in"
            onMouseEnter={() => {
              if (!isMobile) setActiveIndex(index);
            }}
            onFocus={() => {
              if (!isMobile) setActiveIndex(index);
            }}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onClick={(event) => {
              if (!isMobile && !isActive && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                event.preventDefault();
                setActiveIndex(index);
              }
            }}
          >
            <div className={styles.mediaWindow} data-project-media>
              <div
                ref={(node) => {
                  mediaRefs.current[index] = node;
                }}
                className={styles.media}
                style={{ "--project-focus": focalPoints[item.image] ?? "50% 50%" } as CSSProperties}
              >
                <picture>
                  {item.thumbnail && index !== defaultIndex && (
                    <source media="(max-width: 980px)" srcSet={item.thumbnail} />
                  )}
                  <Image src={item.image} alt={item.alt ?? ""} fill unoptimized
                    style={{ objectFit: "var(--project-fit, cover)" as CSSProperties["objectFit"] }}
                    loading={index === defaultIndex ? "eager" : "lazy"}
                    fetchPriority={index === defaultIndex ? "high" : "auto"} />
                </picture>
              </div>
            </div>

            <div className={styles.caption} data-project-caption>
              <h4>{typographyMotion ? <EditorialMotion text={item.title} active={isMobile ? index === defaultIndex : isActive} /> : item.title}</h4>
              <div className={styles.details} aria-hidden={!isMobile && !isActive}>
                <small>
                  {category}
                  {context.length > 0 && <span className={styles.context}> · {context.join(" · ")}</span>}
                </small>
                <p>{item.description}</p>
                <span className={styles.cta}>
                  View Case Study <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
            <span className={styles.directoryArrow} aria-hidden="true">→</span>
          </Link>
        );
      })}
    </div>
  );
}
