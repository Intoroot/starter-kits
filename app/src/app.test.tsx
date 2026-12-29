import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { beforeEach, expect, test } from 'vitest'
import { safeNext, signIn } from '@/features/auth/session'
import { routes } from './routes'

function open(address: string) {
  const router = createMemoryRouter(routes, { initialEntries: [address] })
  render(<RouterProvider router={router} />)
  return router
}

beforeEach(() => sessionStorage.clear())

test('asks for sign-in, then returns to the page', async () => {
  const router = open('/settings')
  await userEvent.click(await screen.findByRole('button', { name: 'Sign in' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Write your email')

  await userEvent.type(screen.getByLabelText('Email'), 'name@example.com{Enter}')
  expect(await screen.findByRole('heading', { name: 'Settings' })).toBeVisible()
  expect(router.state.location.pathname).toBe('/settings')
})

test('adds a project and saves a note', async () => {
  signIn('name@example.com')
  open('/projects')
  await userEvent.type(await screen.findByLabelText('New project'), 'Shop{Enter}')
  expect(await screen.findByRole('heading', { name: 'Shop' })).toBeVisible()

  await userEvent.type(screen.getByLabelText('Note'), 'Start small')
  await userEvent.click(screen.getByRole('button', { name: 'Save note' }))
  expect(await screen.findByText('Saved')).toBeVisible()
})

test.each(['/projects/nothing', '/nothing'])('shows a message for %s', async (address) => {
  signIn('name@example.com')
  open(address)
  expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeVisible()
  expect(screen.getByRole('navigation')).toBeVisible()
})

test('signs out', async () => {
  signIn('name@example.com')
  open('/settings')
  await userEvent.click(await screen.findByRole('button', { name: 'Sign out' }))
  expect(await screen.findByRole('heading', { name: 'Sign in' })).toBeVisible()
})

test('never sends people to another site after sign-in', () => {
  expect(safeNext('/projects/1')).toBe('/projects/1')
  for (const next of [null, '//bad.example', '/\\bad.example', 'https://bad.example']) {
    expect(safeNext(next)).toBe('/projects')
  }
})
