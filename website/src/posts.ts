import { getCollection } from 'astro:content'

// Newest first. Drafts show while you work, but not on the finished site.
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft)
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}
