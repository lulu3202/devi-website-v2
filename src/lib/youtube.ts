// Reads the Devi's Lab YouTube feed at build time.
// Never fails the build: on any error it logs a warning and returns [].
// Note: YouTube's feed only includes the 15 most recent uploads.

export interface YouTubeVideo {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  date: Date;
}

export const CHANNEL_ID = 'UCVSWDH4twiVNHH2Cl_-Ukmg'; // youtube.com/@devislab
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

const decode = (s: string) =>
  s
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

export async function getYouTubeVideos(): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(FEED_URL, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    return entries
      .map((e) => {
        const id = tag(e, 'yt:videoId');
        return {
          id,
          title: tag(e, 'title'),
          url: `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          date: new Date(tag(e, 'published')),
        };
      })
      .filter((v) => v.id && v.title && !Number.isNaN(v.date.valueOf()))
      .sort((a, b) => b.date.valueOf() - a.date.valueOf());
  } catch (err) {
    console.warn(`[youtube] Could not read ${FEED_URL}: ${(err as Error).message}. Building /youtube/ without the feed.`);
    return [];
  }
}
