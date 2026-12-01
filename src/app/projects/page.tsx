import { projects } from '@/data/projects'
import ProjectsListClient from '@/components/ProjectsListClient'

export const metadata = {
  title: 'Projects | Aravind Reddy M',
  description: 'Data analytics and business intelligence projects by Aravind Reddy M',
}

export default function ProjectsPage() {
  return <ProjectsListClient projects={projects} />
}
