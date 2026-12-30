"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";

import styles from "./accordion-gallery.module.css";
import { EditorialMotion } from "./editorial-motion";

export type AccordionGalleryItem = {
  title: string;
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
  const panelRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 980px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (isMobile || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (index + direction + items.length) % items.length;
    setActiveIndex(nextIndex);
    panelRefs.current[nextIndex]?.focus();
  };

  return (
    <div className={styles.gallery} role="group" aria-label="Selected project case studies">
      {items.map((item, index) => {
        const isActive = index === activeIndex;

        return (
          <Link
            key={item.href}
            ref={(node) => {
              panelRefs.current[index] = node;
            }}
            className={styles.panel}
            href={item.href}
            prefetch={false}
            aria-label={item.title}
            aria-current={!isMobile && isActive ? "true" : undefined}
            data-active={isActive}
            data-featured={index === defaultIndex || undefined}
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
            <div className={styles.choice}>
              <h3>{typographyMotion ? <EditorialMotion text={item.title} active={isMobile ? index === defaultIndex : isActive} /> : item.title}</h3>
              <span aria-hidden="true">→</span>
            </div>
            <div className={styles.stage}>
              <div data-project-media className={styles.media}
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
              <div className={styles.details} data-project-caption>
                <p>{item.description}</p>
                <span className={styles.cta}>View case study <span aria-hidden="true">→</span></span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
