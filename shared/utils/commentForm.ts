import { z } from 'zod'
import { plainText } from './plainText'

export const commentFormSchema = z.object({
  body: plainText(1000).min(1, 'Write a comment first'),
})

export type CommentForm = z.output<typeof commentFormSchema>
