import { z } from 'zod'
import { plainText } from './plainText'

export const careFormSchema = z.object({
  body: plainText(1000).min(1, 'Write what you did'),
})

export type CareForm = z.output<typeof careFormSchema>
