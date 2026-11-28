// Reads the Medium RSS feed at build time.
// Never fails the build: on any error it logs a warning and returns [].
// Note: Medium's feed only includes the 10 most recent posts.

export interface MediumPost {
  title: string;
  url: string;
  date: Date;
}

export const MEDIUM_PROFILE = 'https://medium.com/@devipriyakaruppiah';
const FEED_URL = 'https://medium.com/feed/@devipriyakaruppiah';

const decode = (s: string) =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

// Drop Medium's tracking query (?source=rss-...)
const cleanUrl = (u: string) => {
  try {
    const url = new URL(u);
    url.search = '';
    return url.toString();
  } catch {
    return u;
  }
};

let cache: Promise<MediumPost[]> | undefined;

export function getMediumPosts(): Promise<MediumPost[]> {
  cache ??= load();
  return cache;
}

async function load(): Promise<MediumPost[]> {
  try {
    const res = await fetch(FEED_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; static-site-build)' },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
    return items
      .map((item) => ({
        title: tag(item, 'title'),
        url: cleanUrl(tag(item, 'link')),
        date: new Date(tag(item, 'pubDate')),
      }))
      .filter((p) => p.title && p.url && !Number.isNaN(p.date.valueOf()))
      .sort((a, b) => b.date.valueOf() - a.date.valueOf());
  } catch (err) {
    console.warn(`[medium] Could not read ${FEED_URL}: ${(err as Error).message}. Building /blog/ without Medium posts.`);
    return [];
  }
}
