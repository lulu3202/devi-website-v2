// "Trustworthy AI Agents" series.
// To add a new post: append one object to `seriesPosts`. The homepage and /ebook/
// pick it up automatically; the "Free ebook" card always stays last on the homepage.
// Labels: "Intro", then the pillar name. Pillars are never numbered.

export interface SeriesPost {
  label: string;       // shown as the card eyebrow: "Intro" or the pillar name (pillars are never numbered)
  title: string;
  url: string;
  publication: string; // shown after the label
  summary?: string;    // optional one-liner under the title
}

export const seriesName = 'Trustworthy AI Agents';

export const seriesPosts: SeriesPost[] = [
  {
    label: 'Intro',
    title: 'The Hidden Architecture Problem Behind AI Agents',
    url: 'https://medium.com/towards-artificial-intelligence/the-hidden-architecture-problem-behind-ai-agents-ecca362a958a',
    publication: 'Towards AI',
  },
  {
    label: 'Design',
    title: 'I Tried to Trick My AI Agent Into Skipping a Security Check',
    url: 'https://pub.towardsai.net/trustworthy-ai-agents-the-design-pillar-bed3ed44b921',
    publication: 'Towards AI',
  },
  {
    label: 'Control',
    title: 'Your AI Agent Needs Checks in Code, Not a Longer Prompt',
    url: 'https://pub.towardsai.net/your-ai-agent-needs-checks-in-code-not-a-longer-prompt-6fbf4b34d9e6',
    publication: 'Towards AI',
  },
  {
    label: 'Recover',
    title: 'Your AI Agent Needs an Undo, Not Just Guardrails',
    url: 'https://pub.towardsai.net/your-ai-agent-needs-an-undo-not-just-guardrails-96d903d6ee3a',
    publication: 'Towards AI',
  },
  {
    label: 'Prove',
    title: 'Your AI Agent Scored 95% on Its Tests. One Run in Three Told a Different Story',
    url: 'https://pub.towardsai.net/eefd48b68fa4',
    publication: 'Towards AI',
  },
  {
    label: 'Operate',
    title: 'Your AI Agent Needs Watching After Launch, Not Just a Good Model',
    url: 'https://pub.towardsai.net/your-ai-agent-needs-watching-after-launch-not-just-a-good-model-7b7ef7d43331',
    publication: 'Towards AI',
  },
];

export const ebookPath = '/ebook/';
// Public address of the ebook PDF. Never change it: new editions replace the file in public/ebook/.
export const ebookPdfPath = '/ebook/trustworthy-ai-agents.pdf';
export const codeRepoUrl = 'https://github.com/lulu3202/access-request-agent';

// Pillar colours from the Devi's Lab design system (also used on /ebook/). "Intro" uses the plum.
export const pillarColors: Record<string, string> = {
  Intro: '#5b3a73',
  Design: '#3d5aa8',
  Control: '#6b2fd6',
  Recover: '#e0a020',
  Prove: '#2fa08c',
  Operate: '#f2622e',
};

// The five pillars, in order, with their one-line rule (from the ebook). Never numbered.
export const pillars = [
  { name: 'Design',  color: pillarColors.Design,  line: 'decide what the agent can do before it runs.' },
  { name: 'Control', color: pillarColors.Control, line: 'the agent never holds authority of its own.' },
  { name: 'Recover', color: pillarColors.Recover, line: 'design the undo before you need it.' },
  { name: 'Prove',   color: pillarColors.Prove,   line: 'evidence comes from the system, not the model.' },
  { name: 'Operate', color: pillarColors.Operate, line: 'keep it trustworthy over time.' },
];

// The scorecard skill (Claude Code) that scores an agent against the five pillars.
export const scorecard = {
  repoUrl: 'https://github.com/lulu3202/trustworthy-agent-scorecard',
  command: '/agent-scorecard',
  before: 4,
  after: 15,
  outOf: 25,
};
