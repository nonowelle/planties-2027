import { z } from 'zod'
import { plainText } from './plainText'
import { PLANT_FAMILIES } from './plants'

// Used by the form for instant feedback and by the API, which has the final say.
export const plantFormSchema = z.object({
  name: plainText(100).min(1, 'Give your plant a name'),
  purchasedOn: z.iso.date('Choose a date'),
  family: z.enum(PLANT_FAMILIES, 'Choose a family'),
  watering: plainText(200).min(1, 'Say how often it needs water'),
  notes: plainText(2000).default(''),
})

export type PlantForm = z.output<typeof plantFormSchema>
