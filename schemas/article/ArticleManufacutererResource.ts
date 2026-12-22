import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/**
 * Represents an ArticleManufacturer returned by the API.
 *
 * Includes ArticleManufacturer identification, id, name and status
 *
 */
export const ArticleManufacturerResourceSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  status: z.string(),
})

export type ArticleManufacturerResource = z.infer<typeof ArticleManufacturerResourceSchema>

export const { instantiateArticleManufacturerResource, safeParseArticleManufacturerResource, validateArticleManufacturerResource } = createSchemaUtils({ ArticleManufacturerResourceSchema })
