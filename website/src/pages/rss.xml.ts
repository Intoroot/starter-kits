import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { site } from '@/config'
import { getPosts } from '@/posts'

export async function GET(context: APIContext) {
  const posts = await getPosts()
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
    })),
  })
}
