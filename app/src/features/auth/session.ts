import { redirect, type MiddlewareFunction } from 'react-router'

export type User = { email: string }

const key = 'user'

// SAMPLE SIGN-IN: any email works and nothing is checked.
// Replace these three functions with calls to your sign-in service.
export function getUser(): User | null {
  const saved = sessionStorage.getItem(key)
  return saved ? { email: saved } : null
}

export function signIn(email: string) {
  sessionStorage.setItem(key, email)
}

export function signOut() {
  sessionStorage.removeItem(key)
}

// Runs before the pages that need a user. It only decides what to show:
// your server must check the user again before it sends private data.
export const requireUser: MiddlewareFunction = ({ request }) => {
  if (getUser()) return
  const { pathname, search } = new URL(request.url)
  throw redirect(`/sign-in?next=${encodeURIComponent(pathname + search)}`)
}

// Only allows addresses inside this app, so a link cannot send people to another site.
export function safeNext(next: string | null) {
  if (!next) return '/projects'
  const url = new URL(next, window.location.origin)
  return url.origin === window.location.origin && next.startsWith('/')
    ? url.pathname + url.search
    : '/projects'
}
