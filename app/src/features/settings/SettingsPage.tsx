import { getUser } from '@/features/auth/session'

export function Component() {
  return (
    <>
      <title>Settings</title>
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <dl className="mt-8 border-y border-line py-4">
        <dt className="text-sm text-ink-soft">Email</dt>
        <dd className="mt-1 break-words">{getUser()?.email}</dd>
      </dl>
    </>
  )
}
