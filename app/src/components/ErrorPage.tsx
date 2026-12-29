import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export function ErrorPage() {
  const error = useRouteError()
  // Without an error, this page was opened by an address that does not exist.
  const missing = !error || (isRouteErrorResponse(error) && error.status === 404)

  return (
    <div className="p-1">
      <title>{missing ? 'Page not found' : 'Something went wrong'}</title>
      <h1 className="text-2xl font-semibold">
        {missing ? 'Page not found' : 'Something went wrong'}
      </h1>
      <p className="mt-2 text-ink-soft">
        {missing ? 'This page does not exist or was removed.' : 'Reload the page to try again.'}
      </p>
      <Link to="/projects" className="mt-6 inline-block text-accent underline underline-offset-4">
        Go to projects
      </Link>
    </div>
  )
}
