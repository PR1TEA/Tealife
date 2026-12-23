import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

const XML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => XML_ENTITIES[character] ?? character);
}

export const GET: APIRoute = async () => {
  const articles = (await getCollection('articles')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  const base = new URL(SITE.url);
  const feedUrl = (path: string) => escapeXml(new URL(path, base).href);

  const items = articles
    .map((article) => {
      // 保留已发布的路径型 GUID，避免阅读器把旧文章当作新条目。
      const path = `/articles/${article.id}/`;

      return `<item>
        <title>${escapeXml(article.data.title)}</title>
        <link>${feedUrl(path)}</link>
        <guid isPermaLink="false">${escapeXml(path)}</guid>
        <pubDate>${article.data.pubDate.toUTCString()}</pubDate>
        <description>${escapeXml(article.data.description)}</description>
      </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)}</title>
    <link>${feedUrl('/')}</link>
    <atom:link href="${feedUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(SITE.description || SITE.name)}</description>
    <language>${escapeXml(SITE.lang)}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
