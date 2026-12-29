# Notes for AI coding tools

Astro 7, TypeScript and Tailwind CSS 4. The build creates plain HTML files, and there is no server.

- Run `npm run check` before you say that something is finished. It checks the format, the code and the build.
- The name, email and menu are in `src/config.ts`. The address of the site is in `astro.config.mjs`.
- Every page uses `src/layouts/Page.astro` with a title and a description.
- Posts are Markdown files in `src/content/blog/`. The rules for the top lines are in `src/content.config.ts`.
- Use the color names from `src/styles/global.css`, such as `bg-panel` and `text-ink-soft`. Every color already has a light and a dark value, so `dark:` is not needed.
- `public/_headers` blocks inline scripts. Put scripts in files.
- Do not invent facts, clients or reviews for the pages. Ask for them.
- Ask before you add a dependency.
