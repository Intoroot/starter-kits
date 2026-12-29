# Frontend starter

A clean React project with the setup already done. Start with your idea, not with settings.

![The first page of the starter](screenshot.png)

## What is inside

- React 19 and TypeScript, with Vite
- Tailwind CSS 4, with your colors in one file and dark mode ready
- Tests with Vitest and Testing Library
- ESLint and Prettier
- One command that checks everything
- `AGENTS.md`, so AI coding tools follow the rules of the project

## Start

You need [Node.js](https://nodejs.org) 22.22.2 or later, or 24.15 or later.

```bash
npx giget@latest gh:Intoroot/starter-kits/frontend my-project
cd my-project
npm install
npm run dev
```

Open the address it shows, then edit `src/App.tsx`.

## Commands

| Command          | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `npm run dev`    | Starts the project and updates it when you save |
| `npm test`       | Runs the tests again after each change          |
| `npm run format` | Tidies the code                                 |
| `npm run check`  | Checks the format, code, tests and build        |
| `npm run build`  | Creates the finished site in `dist/`            |

## Make it yours

| To change             | Edit                                                    |
| --------------------- | ------------------------------------------------------- |
| Colors and font       | `src/index.css`                                         |
| Title and description | `index.html`                                            |
| Icon                  | `public/favicon.svg`                                    |
| Project name          | `package.json`                                          |
| License               | `LICENSE` is for this starter. Replace it with your own |

## Put it online

It is a static site, so any host works. Use the build command `npm run build` and the output folder `dist`. `public/_headers` adds security headers on Cloudflare and Netlify. If you call an API on another domain, add `connect-src 'self' https://your-api.example` to it.

## License

MIT. Made by [Intoroot](https://intoroot.com).
