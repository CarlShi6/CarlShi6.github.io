// Knovus, Flashcard piles. The classroom v1.2 example uses authored lines only.
const original = [
  'Small flashcard piles feel easier.',
  'In a flashcard study, 90% of participants did better with spaced practice than with massed practice.',
  'How do you sort your flashcards?',
];
const steps = [
  'Try one stack.',
  'Give each card a longer break.',
  'Shuffle your flashcards before you start.',
  'Say the answer before flipping each card.',
  'Place it at the back of the stack.',
  'Resist the urge to repeat that same card immediately.',
  'By the time you see it again, other questions have filled the gap.',
  'Try it first with words from a single chapter.',
  'After a break, check which ones you can still recall without looking.',
  'Write down the ones you missed and try another round tomorrow.',
];

const seconds = (line: string) => line.split(/\s+/).length / 2.5;
const round = (n: number) => Math.round(n * 10) / 10;

function fitSample(budget: number) {
  const lines = ['Small stacks again?'];
  const closing = 'What will you try?';
  const target = budget * .86;
  let spoken = seconds(lines[0]) + seconds(closing);
  for (const step of steps) {
    const next = round(spoken + seconds(step));
    if (next > budget || (lines.length > 1 && Math.abs(next - target) > Math.abs(spoken - target))) break;
    lines.push(step);
    spoken = next;
  }
  return [...lines, closing];
}

export function flashcardTiming(duration: number, fit: boolean) {
  const budget = duration - 1;
  const lines = fit ? fitSample(budget) : original;
  const spoken = round(lines.reduce((time, line) => time + seconds(line), 0));
  // The original keeps the authored cuts. Fitted cuts follow the length of each line.
  let elapsed = 0;
  const beats = lines.map((line, index) => {
    const relative = fit ? elapsed / spoken : [0, 4, 14][index] / 19;
    elapsed += seconds(line);
    return { start: round(relative * budget), line };
  });
  const rushed = beats.find(({ start, line }, i) =>
    seconds(line) > (beats[i + 1]?.start ?? budget) - start + 1e-7);
  const feedback = rushed
    ? 'Shorten the line at ' + rushed.start + ' s or allow more time.'
    : spoken < budget / 2
      ? 'Speech fills less than half the time. Try the sample fit.'
      : 'The lines fit their slots. Read aloud to check the pace.';
  return { beats, budget, spoken, gap: round(budget - spoken), feedback };
}
