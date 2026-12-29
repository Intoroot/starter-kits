import { Form, redirect, useActionData, type ActionFunctionArgs } from 'react-router'
import { Button } from '@/components/Button'
import { Field } from '@/components/Field'
import { getUser, safeNext, signIn, signOut } from './session'

export function loader() {
  return getUser() ? redirect('/projects') : null
}

export async function action({ request }: ActionFunctionArgs) {
  const form = await request.formData()

  if (form.get('intent') === 'sign-out') {
    signOut()
    return redirect('/sign-in')
  }

  const email = String(form.get('email') ?? '').trim()
  if (!email.includes('@')) return { error: 'Write your email, such as name@example.com.' }

  signIn(email)
  return redirect(safeNext(new URL(request.url).searchParams.get('next')))
}

export function Component() {
  const result = useActionData<{ error: string }>()

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-5 py-12">
      <title>Sign in</title>
      <h1 className="text-3xl font-semibold tracking-tight">Sign in</h1>
      <p className="mt-2 text-ink-soft">This is a sample. Any email works.</p>
      <Form method="post" noValidate className="mt-8 space-y-5">
        <Field label="Email" name="email" type="email" autoComplete="email" error={result?.error} />
        <Button type="submit" className="w-full">
          Sign in
        </Button>
      </Form>
    </main>
  )
}
