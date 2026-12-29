// The words that appear on every page. Your address is in astro.config.mjs.
export const site = {
  name: 'Your name',
  description: 'Write one sentence about what you do and who it is for.',
  email: 'hello@example.com',
  language: 'en',
  menu: [
    { label: 'About', href: '/about/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contact', href: '/contact/' },
  ],
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat(site.language, { dateStyle: 'long', timeZone: 'UTC' }).format(date)
}
