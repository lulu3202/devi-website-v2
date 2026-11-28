// "Trustworthy AI Agents" series.
// To add a new post: append one object to `seriesPosts`. The homepage and /ebook/
// pick it up automatically; the "Free ebook" card always stays last on the homepage.
// Labels: the first post is the Intro, then Part 1, Part 2, ... (see seriesLabel).

export interface SeriesPost {
  title: string;
  url: string;
  publication: string; // shown as the card eyebrow
  summary?: string;    // optional one-liner under the title
}

export const seriesName = 'Trustworthy AI Agents';

export const seriesPosts: SeriesPost[] = [
  {
    title: 'The Hidden Architecture Problem Behind AI Agents',
    url: 'https://medium.com/towards-artificial-intelligence/the-hidden-architecture-problem-behind-ai-agents-ecca362a958a',
    publication: 'Towards AI',
  },
  {
    title: 'I Tried to Trick My AI Agent Into Skipping a Security Check',
    url: 'https://pub.towardsai.net/trustworthy-ai-agents-the-design-pillar-bed3ed44b921',
    publication: 'Towards AI',
  },
];

export const ebookPath = '/ebook/';
export const codeRepoUrl = 'https://github.com/lulu3202/access-request-agent';

// First post = "Intro"; every later post = "Part N" (Design post is Part 1).
export const seriesLabel = (index: number) => (index === 0 ? 'Intro' : `Part ${index}`);
