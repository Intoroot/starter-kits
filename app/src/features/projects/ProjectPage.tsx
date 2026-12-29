import {
  data,
  Form,
  Link,
  useActionData,
  useLoaderData,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from 'react-router'
import { Button } from '@/components/Button'
import { getProject, saveNote } from './api'

export async function loader({ params }: LoaderFunctionArgs) {
  const project = await getProject(params.id!)
  if (!project) throw data(null, { status: 404 })
  return { project }
}

export async function action({ params, request }: ActionFunctionArgs) {
  const form = await request.formData()
  await saveNote(params.id!, String(form.get('note') ?? '').trim())
  return { saved: true }
}

export function Component() {
  const { project } = useLoaderData<typeof loader>()
  const result = useActionData<typeof action>()

  return (
    <>
      <title>{project.name}</title>
      <Link to="/projects" className="text-sm text-ink-soft underline underline-offset-4">
        All projects
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight break-words">{project.name}</h1>

      <Form method="post" className="mt-8 max-w-lg">
        <label htmlFor="note" className="text-sm font-medium">
          Note
        </label>
        <textarea
          key={project.id}
          id="note"
          name="note"
          rows={5}
          defaultValue={project.note}
          className="mt-1.5 block w-full rounded-lg border border-line bg-page p-3"
        />
        <div className="mt-4 flex items-center gap-4">
          <Button type="submit">Save note</Button>
          <p role="status" className="text-sm text-ink-soft">
            {result?.saved && 'Saved'}
          </p>
        </div>
      </Form>
    </>
  )
}
