export type Project = {
  title: string
  description: string
  tech: string[]
  liveUrl?: string
  repoUrl?: string
  /** Shown as a chip when there is no live link yet, e.g. "Not deployed yet" */
  status?: string
}
