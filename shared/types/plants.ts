import type { PlantFamily } from '../utils/plants'

/** What a plant card shows. */
export interface PlantSummary {
  id: number
  name: string
  family: PlantFamily
  owner: { id: number, name: string }
  photoUrl: string | null
}

/** What the details page shows. */
export interface PlantDetails extends Omit<PlantSummary, 'photoUrl'> {
  /** Calendar date, YYYY-MM-DD. */
  purchasedOn: string
  watering: string
  notes: string
  photos: { id: number, url: string }[]
}
