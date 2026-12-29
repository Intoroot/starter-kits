# App structure

A small React app that shows where everything goes: pages, data, sign-in and errors. Keep the structure and replace the sample.

![The projects page of the app](screenshot.png)

## What is inside

- React 19, TypeScript, Vite and Tailwind CSS 4, with dark mode
- React Router 8, with each page loaded only when it is opened
- Pages that ask for sign-in first, then bring people back
- Forms that show errors, a "Page not found" page and an error page
- Tests for sign-in, forms and missing pages
- `AGENTS.md`, so AI coding tools put new code in the right place

## Start

You need [Node.js](https://nodejs.org) 22.22.2 or later, or 24.15 or later.

```bash
npx giget@latest gh:Intoroot/starter-kits/app my-app
cd my-app
npm install
npm run dev
```

## Where things go

```
src/
  routes.tsx          every address in the app
  layouts/            the frame around the pages: menu and header
  components/         small pieces used in many places
  features/
    auth/             sign-in page and the current user
    projects/         one part of the app: its pages and its data
      api.ts          the only file that gets or saves projects
      ProjectsPage.tsx
      ProjectPage.tsx
    settings/
```

One folder in `features/` is one part of the app. To remove a part, delete its folder and its lines in `routes.tsx` and `AppLayout.tsx`.

## Add a page

1. Create `src/features/clients/ClientsPage.tsx` and export a `Component`.
2. Add a line to `src/routes.tsx`:

   ```tsx
   { path: '/clients', lazy: () => import('@/features/clients/ClientsPage') },
   ```

3. Add it to the menu in `src/layouts/AppLayout.tsx`.

## Connect your data

The projects are sample data and reset when the page reloads. Change the functions in `src/features/projects/api.ts`:

```ts
export async function listProjects(): Promise<Project[]> {
  const response = await fetch('/api/projects')
  if (!response.ok) throw new Error('Could not load the projects')
  return response.json()
}
```

The pages stay the same. An error shows the error page.

**Sign-in is a sample too:** any email works. Replace the functions in `src/features/auth/session.ts` with your sign-in service. The app only decides what to show, so your server must check the user for every request.

## Commands

| Command          | What it does                                |
| ---------------- | ------------------------------------------- |
| `npm run dev`    | Starts the app and updates it when you save |
| `npm test`       | Runs the tests again after each change      |
| `npm run format` | Tidies the code                             |
| `npm run check`  | Checks the format, code, tests and build    |
| `npm run build`  | Creates the finished app in `dist/`         |

## Put it online

Use the build command `npm run build` and the output folder `dist`. Every address must open `index.html`:

| Host             | What to do                                                    |
| ---------------- | ------------------------------------------------------------- |
| Cloudflare Pages | Nothing, it works by itself                                   |
| Netlify          | Create `public/_redirects` with the line `/* /index.html 200` |
| Other hosts      | Look for "single-page app" in their help                      |

`public/_headers` adds security headers on Cloudflare and Netlify. If your API is on another domain, add `connect-src 'self' https://your-api.example` to it.

`LICENSE` is for this starter. Replace it with your own.

## License

MIT. Made by [Intoroot](https://intoroot.com).
