# Notes for AI coding tools

React 19, React Router 8 (data mode), TypeScript, Vite and Tailwind CSS 4. There is no server in this project.

- Run `npm run check` before you say that something is finished. It checks the format, the code, the tests and the build.
- One folder in `src/features/` holds everything for one part of the app. A page file exports `loader`, `action` and `Component`.
- Pages never call an API themselves. They use the functions in the `api.ts` of their feature.
- A new page also needs a line in `src/routes.tsx`. Pages that need a user go inside the group with `requireUser`.
- Something used by two features goes to `src/components/`.
- Use the color names from `src/index.css`, such as `bg-panel` and `text-ink-soft`. Do not write color values in components. Every color already has a light and a dark value, so `dark:` is not needed.
- Ask before you add a dependency.
- Hiding a page is not security. The server must check the user for every request. Never put a secret key in this project, also not in a `VITE_` variable.
