import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return rss({
    title: 'Udo Schmidt · Notes',
    description: 'What I learn while building, roughly once a month.',
    site: context.site ?? SITE.github,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      categories: n.data.tags,
      link: `/notes/${n.id}/`,
    })),
    customData: '<language>en</language>',
  });
}
