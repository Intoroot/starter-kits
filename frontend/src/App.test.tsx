import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { App } from './App'

test('counts the finished steps', async () => {
  render(<App />)
  expect(screen.getByRole('status')).toHaveTextContent('0 of 3 done')

  await userEvent.click(screen.getByRole('checkbox', { name: /src\/App\.tsx/ }))
  expect(screen.getByRole('status')).toHaveTextContent('1 of 3 done')

  await userEvent.click(screen.getByRole('button', { name: 'Start again' }))
  expect(screen.getByRole('status')).toHaveTextContent('0 of 3 done')
})
