import Link from 'next/link';

/** Keep the same introduction and direct links in both homepage scenes. */
export function HomeIntroduction() {
  return <>
    <p>I’m a USC master’s student building AI tools and interactive prototypes.</p>
    <div data-home-actions>
      <Link href="/homepage-poc/projects#projects" prefetch={false}>View projects</Link>
      <Link href="/carl-shi-resume.pdf" target="_blank" rel="noopener noreferrer">Résumé</Link>
    </div>
  </>;
}
