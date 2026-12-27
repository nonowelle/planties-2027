import { z } from 'zod'

// Matches tags such as <b>, </script> or an unfinished <img, but not "<3" or "5 < 10".
const HTML_TAG = /<[/!?]?[a-z-]/i

/** Text typed by a member. Vue already shows it as plain text; this keeps HTML out of the database too. */
export function plainText(maxLength: number) {
  return z.string().trim().max(maxLength).refine(text => !HTML_TAG.test(text), 'HTML tags aren\'t allowed')
}
