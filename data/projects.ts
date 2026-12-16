export interface Project {
  index: number
  title: string
  shortDescription: string
  createdAt: string
  tech: string[]
  features: string[]
  imagePath: string
  liveDemoUrl: string
  githubUrl: string
  isPrivateRepo: boolean
}

export const projectList: Project[] = []
