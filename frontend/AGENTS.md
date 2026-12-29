# Notes for AI coding tools

React 19, TypeScript, Vite and Tailwind CSS 4. There is no server in this project.

- Run `npm run check` before you say that something is finished. It checks the format, the code, the tests and the build.
- Use the color names from `src/index.css`, such as `bg-panel` and `text-ink-soft`. Do not write color values in components. Every color already has a light and a dark value, so `dark:` is not needed.
- Look in `src/components/` before you create a component.
- Import with `@/`, which points to `src/`.
- Ask before you add a dependency.
- Everything here can be read by visitors, and so can `VITE_` variables. Never put a secret key in this project.
