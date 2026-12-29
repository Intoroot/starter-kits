# Website starter

A fast website with a home page, about, blog and contact. The setup is done, so you only write.

![The home page of the starter](screenshot.png)

## What is inside

- Astro 7, TypeScript and Tailwind CSS 4, with dark mode
- No JavaScript is sent to visitors, so pages open fast
- A blog where each post is one Markdown file, with drafts
- Titles, descriptions, sitemap, `robots.txt` and RSS for search engines and readers
- A "Page not found" page and security headers
- `AGENTS.md`, so AI coding tools follow the rules of the project

## Start

You need [Node.js](https://nodejs.org) 22.23.4 or later.

```bash
npx giget@latest gh:Intoroot/starter-kits/website my-website
cd my-website
npm install
npm run dev
```

## Make it yours

| To change                      | Edit                                                    |
| ------------------------------ | ------------------------------------------------------- |
| Name, description, email, menu | `src/config.ts`                                         |
| The address of your site       | `site` in `astro.config.mjs`                            |
| Home, about and contact pages  | `src/pages/`                                            |
| Colors and font                | `src/styles/global.css`                                 |
| Icon                           | `public/favicon.svg`                                    |
| License                        | `LICENSE` is for this starter. Replace it with your own |

**Write a post:** copy `src/content/blog/first-post.md` and change it. Delete the two sample posts before you publish.

**Add a page:** copy `src/pages/about.astro`, then add it to the menu in `src/config.ts`.

## Commands

| Command          | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `npm run dev`    | Starts the website and updates it when you save |
| `npm run format` | Tidies the code                                 |
| `npm run check`  | Checks the format, code and build               |
| `npm run build`  | Creates the finished website in `dist/`         |

## Put it online

It is a static site, so any host works. Use the build command `npm run build` and the output folder `dist`. Set your real address in `astro.config.mjs` first.

`public/_headers` adds security headers on Cloudflare and Netlify. It allows only your own files, so add the domain of any video, font or analytics service you use.

## License

MIT. Made by [Intoroot](https://intoroot.com).
