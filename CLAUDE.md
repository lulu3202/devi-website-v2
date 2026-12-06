# CLAUDE.md

## Repo Overview
- Astro-based personal brand site for Devi Priya K (Devi's Lab)
- Deployed at devislabai.com via GitHub Pages (`.github/workflows/deploy.yml`)
- Deploys on every push to `main`, and rebuilds daily at 06:00 UTC to pick up new Medium posts
- Domain registered at Namecheap
- Cloudflare Pages migration: not planned for now

## Key File Paths
- Layout: src/layouts/BaseLayout.astro (pass `noindex` to keep a page out of search engines)
- Global styles and brand tokens: src/styles/global.css
- Blog page: src/pages/blog/index.astro
- Medium RSS reader: src/lib/medium.ts
- Free ebook page: src/pages/ebook.astro (/ebook/)
- Ebook thank-you page: src/pages/ebook/thanks.astro (/ebook/thanks/)
- Books page: src/pages/books.astro (/books/)
- Contact page: src/pages/contact.astro (/contact/); photo is public/images/contact-photo.jpg
- Social pill row with icons (homepage hero, /contact/): src/components/SocialPills.astro
- Series data (Trustworthy AI Agents posts, code repo link): src/data/series.ts
- Social links: src/data/socials.ts
- Templates page: src/pages/templates/index.astro
- GEO template standalone page: src/pages/templates/geo-checklist.astro
- Older on-site blog posts: src/content/blog/ (MDX files)
- Public assets: public/
- llms.txt: public/llms.txt

## Pages
- Nav: Blog, YouTube, Books, About, Contact (no Home item; the logo links to /).
  "Books" also shows as active on /ebook/ and /author/
- /ebook/: free ebook landing page with the Kit sign-up form, the five pillars, the series cards
  and the GitHub link
- /ebook/thanks/: shown after someone confirms their email (Kit's confirmation redirect).
  Same look as /ebook/ but no Kit form, not in the nav, `noindex`
- /books/: two book cards (Trustworthy AI Agents → /ebook/, The Legend of Meenakshi → /author/).
  /ebook/ and /author/ URLs are shared publicly, so keep them as they are
- /contact/: photo hero, "Reach out if you want to…" cards, Email/LinkedIn buttons, social pills.
  The homepage "Follow me for more" strip links to it via `<FollowStrip sayHello />`

## Blog
- New posts are published on Medium. /blog/ reads the Medium RSS feed
  (https://medium.com/feed/@devipriyakaruppiah) at build time, so there's nothing to add here
- The feed only holds the 10 most recent posts; a feed error never fails the build (the page
  falls back to a link to Medium)
- Older posts that live on this site stay as MDX in src/content/blog/, listed under "Older posts"
- To add a post to the Trustworthy AI Agents series cards (homepage and /ebook/), append it to
  `seriesPosts` in src/data/series.ts

## Content Conventions
- Each MDX post has frontmatter: title, description, date, tags, cover image
- Cover images live in public/images/
- Template pages are standalone HTML files with NO site layout, nav, or global CSS

## Brand (Devi's Lab design system)
- Main brand orange: `--brand-orange` #f58a3d (fills only, never text)
- Accent orange: #f2622e (social pills, borders; also the Operate pillar colour)
- Other colour tokens in global.css: `--brand-orange-ink` #c2410c (links, primary buttons,
  labels), `--ink` #262626,
  `--ink-muted` #6f6a66, `--ground` #ffffff, `--line` #ece6e0
- Pillar colours: Design #3d5aa8, Control #6b2fd6, Recover #e0a020, Prove #2fa08c,
  Operate #f2622e. Pillars are never numbered
- Source of truth: devis-lab-design-kit.html (local only, gitignored)

## Fonts
- Fredoka (headings)
- Nunito (body)
- JetBrains Mono (code)

## Content Publishing Workflow
1. Blog post written and published on Medium first; /blog/ picks it up on the next build
2. Template (if any) added to /templates/ as standalone HTML
3. YouTube video published and linked in the Medium post

## Current Content
- GEO blog post: live on Medium https://medium.com/@devipriyakaruppiah/getting-started-with-generative-engine-optimization-geo-a-guide-for-bloggers-79c5b2c9d0d0
- GEO YouTube: https://youtu.be/d3zFGKVebGg
- GEO template: /templates/geo-checklist/
- llms.txt: added May 2026

## Pending
- FAQPage JSON-LD schema per blog post (parked for now)

## Notes for Claude Code
- Always check existing card/component patterns before adding new ones — match exactly
- Standalone template pages must never inherit site layout
- Run /compact at start of sessions older than 1 week
- Pushing to `main` deploys the live site, so don't push without approval
