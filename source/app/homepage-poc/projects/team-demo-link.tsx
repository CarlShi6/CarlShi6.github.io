import type { ReactNode } from 'react';
import styles from './ai-pc-live-link.module.css';

export const teamDemos = {
  applyspace: {
    url: 'https://applyspace-demo.sunsetz.chatgpt.site/',
    label: 'Try ApplySpace',
    hint: 'Choose “Continue as guest” with sample data.',
  },
  'trendlab-ai': {
    url: 'https://trendlab-ai.vercel.app/',
    label: 'Try TrendLab',
    hint: 'Open “Flashcard piles” without an API key.',
  },
};

export function TeamDemoLink({ slug, secondary }: { slug: keyof typeof teamDemos; secondary: ReactNode }) {
  const { url, label, hint } = teamDemos[slug];
  return (
    <div className={styles.launch}>
      <a className={styles.primary} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
        {label} <span aria-hidden="true">↗</span>
      </a>
      {secondary}
      <small>{hint}</small>
    </div>
  );
}
