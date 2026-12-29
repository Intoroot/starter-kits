import { Form, NavLink, Outlet, useNavigation } from 'react-router'
import { getUser } from '@/features/auth/session'

const pages = [
  { to: '/projects', label: 'Projects' },
  { to: '/settings', label: 'Settings' },
]

export function AppLayout() {
  const user = getUser()
  const loading = useNavigation().state === 'loading'

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_1fr]">
      <a
        href="#content"
        className="sr-only rounded-lg bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-panel px-4 py-3 md:flex-col md:items-stretch md:border-r md:border-b-0 md:p-5">
        <p className="font-semibold md:mb-6">My app</p>
        <nav aria-label="Main" className="flex gap-1 md:flex-col">
          {pages.map((page) => (
            <NavLink
              key={page.to}
              to={page.to}
              className="rounded-lg px-3 py-2.5 text-sm text-ink-soft hover:text-ink aria-[current=page]:bg-page aria-[current=page]:font-medium aria-[current=page]:text-ink"
            >
              {page.label}
            </NavLink>
          ))}
        </nav>
        <Form method="post" action="/sign-in" className="ml-auto md:mt-auto md:ml-0">
          <p className="hidden truncate px-3 text-sm text-ink-soft md:block">{user?.email}</p>
          <button
            name="intent"
            value="sign-out"
            className="cursor-pointer rounded-lg px-3 py-2.5 text-sm hover:underline"
          >
            Sign out
          </button>
        </Form>
      </header>

      <main
        id="content"
        tabIndex={-1}
        aria-busy={loading}
        className="w-full max-w-4xl px-4 py-8 outline-none aria-busy:opacity-60 md:px-10 md:py-12"
      >
        <Outlet />
      </main>
    </div>
  )
}
