// One place for profile links. Order = display order.
export interface Social {
  label: string;
  href: string;
}

export const socials = {
  x:        { label: 'X',        href: 'https://x.com/Dp_violet' },
  youtube:  { label: 'YouTube',  href: 'https://www.youtube.com/@devislab' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devipriyak/' },
  github:   { label: 'GitHub',   href: 'https://github.com/lulu3202' },
  medium:   { label: 'Medium',   href: 'https://medium.com/@devipriyakaruppiah' },
} satisfies Record<string, Social>;

// Small links row (hero) and footer
export const linkRow: Social[] = [socials.x, socials.youtube, socials.linkedin, socials.github, socials.medium];

// "Follow me for more" strip
export const followLinks: Social[] = [socials.x, socials.youtube];

export const credibility = {
  text: 'Claude Certified Architect – Professional · Ex-Microsoft · Ex-Deloitte · M.S., UT Dallas',
  href: 'https://www.credly.com/users/devi-priya-karuppiah.40c60887',
};

export const positioning = {
  role: 'Applied AI & Agentic Solution Architect',
  headline: 'I help organizations deploy AI agents they can actually trust.',
  intro:
    'My work sits where frontier models meet real enterprise systems: designing agent architectures, connecting them to the tools and data that matter, and making sure every action can be controlled, verified and recovered. I share the real code, runs and lessons here.',
  pullLine: 'Capability gets the task finished. Architecture proves it was done right.',
};
