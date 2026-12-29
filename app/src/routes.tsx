import { redirect, type RouteObject } from 'react-router'
import { ErrorPage } from '@/components/ErrorPage'
import { Loading } from '@/components/Loading'
import { requireUser } from '@/features/auth/session'
import { AppLayout } from '@/layouts/AppLayout'

// Every address in the app is listed here. `lazy` loads a page only when someone opens it.
export const routes: RouteObject[] = [
  {
    path: '/sign-in',
    ErrorBoundary: ErrorPage,
    HydrateFallback: Loading,
    lazy: () => import('@/features/auth/SignInPage'),
  },
  {
    // Everything in this group needs a signed-in user.
    middleware: [requireUser],
    Component: AppLayout,
    ErrorBoundary: ErrorPage,
    HydrateFallback: Loading,
    children: [
      {
        // Shows an error inside the page, so the menu stays visible.
        ErrorBoundary: ErrorPage,
        children: [
          { path: '/', loader: () => redirect('/projects') },
          { path: '/projects', lazy: () => import('@/features/projects/ProjectsPage') },
          { path: '/projects/:id', lazy: () => import('@/features/projects/ProjectPage') },
          { path: '/settings', lazy: () => import('@/features/settings/SettingsPage') },
          { path: '*', Component: ErrorPage },
        ],
      },
    ],
  },
]
