import { z } from 'zod'

/**
 * This schema is used to validate, parse and type the pagination-input when fetching data from the api, such as the limit or offset.
 * @internal
 */
export const PaginationInputSchema = z.object({
  limit: z.number().int().min(1).max(250).default(25).optional(),
  offset: z.number().int().min(0).default(0).optional(),
})

/**
 * This schema is used to validate, parse and type the pagination-response when fetching collections from the api, such as `getArticles`
 * @internal
 */
export const PaginationResponseSchema = z.object({
  total: z.number().int(),
  limit: z.number().int().min(1).max(250),
  offset: z.number().int().min(0),
  has_more: z.boolean(),
})

/**
 * This type represents the pagination object that is returned alongside all get-collection requests to the api
 */
export type PaginationResponse = z.infer<typeof PaginationResponseSchema>
/**
 * This type represents the pagination-input that can be provided to most get requests made to the api
 */
export type PaginationInput = z.input<typeof PaginationInputSchema>
