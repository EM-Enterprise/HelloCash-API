import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/**
 * Represents an article category returned by the API.
 *
 * Contains the category's unique identifier, name,
 * status, and sorting position.
 */
export const ArticleCategoryResourceSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  status: z.string(),
  sort: z.number().int(),
})

export type ArticleCategoryResource = z.infer<typeof ArticleCategoryResourceSchema>

export const { instantiateArticleCategoryResource, safeParseArticleCategoryResource, validateArticleCategoryResource } = createSchemaUtils({ ArticleCategoryResourceSchema })
