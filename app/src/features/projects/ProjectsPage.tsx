import {
  Form,
  Link,
  redirect,
  useActionData,
  useLoaderData,
  type ActionFunctionArgs,
} from 'react-router'
import { Button } from '@/components/Button'
import { Field } from '@/components/Field'
import { addProject, listProjects } from './api'

// 1. The loader gets the data before the page shows.
export async function loader() {
  return { projects: await listProjects() }
}

// 2. The action runs when the form is sent. The loader then runs again by itself.
export async function action({ request }: ActionFunctionArgs) {
  const form = await request.formData()
  const name = String(form.get('name') ?? '').trim()
  if (!name) return { error: 'Write a name for the project.' }

  const project = await addProject(name)
  return redirect(`/projects/${project.id}`)
}

// 3. The page only shows things.
export function Component() {
  const { projects } = useLoaderData<typeof loader>()
  const result = useActionData<{ error: string }>()

  return (
    <>
      <title>Projects</title>
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>

      {projects.length === 0 ? (
        <p className="mt-8 text-ink-soft">No projects yet. Add your first one below.</p>
      ) : (
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {projects.map((project) => (
            <li key={project.id}>
              <Link to={`/projects/${project.id}`} className="block py-4 hover:bg-panel">
                <span className="font-medium">{project.name}</span>
                <span className="block text-sm text-ink-soft">{project.note || 'No note'}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Form method="post" noValidate className="mt-10 max-w-sm space-y-4">
        <Field label="New project" name="name" autoComplete="off" error={result?.error} />
        <Button type="submit">Add project</Button>
      </Form>
    </>
  )
}
