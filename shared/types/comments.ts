export interface PlantComment {
  id: number
  body: string
  /** ISO date and time. */
  createdAt: string
  author: { id: number, name: string, avatarUrl: string | null }
}
