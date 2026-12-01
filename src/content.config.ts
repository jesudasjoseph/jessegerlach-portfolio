import { file } from 'astro/loaders'
import { z } from 'astro/zod'
import { defineCollection } from 'astro:content'

const review = defineCollection({
  loader: file('public/reviews.json'),
  schema: z.object({
    id: z.number(),
    author: z.string(),
    content: z.string(),
    price: z.string(),
    rating: z.int(),
  }),
})

export const collections = {
  review,
}
