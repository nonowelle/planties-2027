import { z } from 'zod'
import { PLANT_FAMILIES } from './plants'

// Used by the form for instant feedback and by the API, which has the final say.
export const plantFormSchema = z.object({
  name: z.string().trim().min(1, 'Give your plant a name').max(100),
  purchasedOn: z.iso.date('Choose a date'),
  family: z.enum(PLANT_FAMILIES, 'Choose a family'),
  watering: z.string().trim().min(1, 'Say how often it needs water').max(200),
  notes: z.string().trim().max(2000).default(''),
})

export type PlantForm = z.output<typeof plantFormSchema>
