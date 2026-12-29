export type Project = { id: string; name: string; note: string }

// SAMPLE DATA: it lives in memory and resets when the page reloads.
// Put your API calls in these functions. The pages do not need to change.
let projects: Project[] = [
  { id: '1', name: 'New website', note: 'Write the home page first.' },
  { id: '2', name: 'Mobile app', note: 'Test it on a small phone.' },
]

export async function listProjects() {
  return projects
}

export async function getProject(id: string) {
  return projects.find((project) => project.id === id)
}

export async function addProject(name: string) {
  const project = { id: crypto.randomUUID(), name, note: '' }
  projects = [...projects, project]
  return project
}

export async function saveNote(id: string, note: string) {
  projects = projects.map((project) => (project.id === id ? { ...project, note } : project))
}
