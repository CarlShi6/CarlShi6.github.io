import Image from 'next/image';
import { TimingComparison } from './trendlab-sample';
import styles from './trendlab.module.css';

const frames = [
  ['day1', 'Knovus flashcards video opening with “Your flashcards are lying to you”'],
  ['day3', 'Knovus reading video opening with “You’ve read that page 4 times”'],
] as const;

export function TrendLabContent() {
  return (
    <div className={styles.story}>
      <section className={styles.spread}>
        <div>
          <header id="trendlab-ai-scope">
            <h2>Most viewers left within two seconds</h2>
          </header>
          <p>That pattern held across four early Knovus TikToks. We wanted to try new opening lines before filming again.</p>
          <p>After a class critique, we cut five AI tools down to one script editor. Creators can start with an idea and add past posts for context.</p>
        </div>
        <figure className={styles.frames}>
          {frames.map(([file, alt]) => (
            <a href={'/media/trendlab-ai/' + file + '.jpg'} target="_blank" rel="noreferrer" key={file}>
              <Image src={'/media/trendlab-ai/' + file + '.jpg'} width={360} height={640} unoptimized alt={alt} />
            </a>
          ))}
          <figcaption>Knovus study app · Opening frames from days 1 and 3</figcaption>
        </figure>
      </section>
      <section className={styles.spread}>
        <div>
          <header id="trendlab-ai-timing">
            <h2>What fits in 30 seconds?</h2>
          </header>
          <p>The flashcard draft had about 11 seconds of speech. The rewrite uses the extra time to show how to practice with the cards.</p>
          <p>I kept timing and rewriting separate so creators can move the cuts without losing a line they like.</p>
        </div>
        <TimingComparison />
      </section>
      <section className={styles.spread}>
        <div>
          <header id="trendlab-ai-review"><h2>Before the creator records</h2></header>
          <p>A failed rewrite leaves the draft intact. Creators can undo successful rewrites, and each edit reopens review.</p>
          <p>I’d compare the estimates with recordings, especially on lines with numbers and pauses.</p>
        </div>
        <dl className={styles.review}>
          <div><dt>70–92%</dt><dd>of available narration time is the rewrite target.</dd></div>
          <div><dt>8 checks</dt><dd>flag rushed lines, long text cards and numbers missing from the source.</dd></div>
          <div><dt>Final review</dt><dd>The creator checks sources and brand rules before copying the script.</dd></div>
        </dl>
      </section>
      <p className={styles.credit}>Knovus · USC Social Media Incubator · Built with Danny, Abdul, Chris, Sloan and Olivia.</p>
    </div>
  );
}
