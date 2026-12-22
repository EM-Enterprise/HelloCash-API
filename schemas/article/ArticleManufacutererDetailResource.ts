import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/**
 * Represents an ArticleManufacturer returned by the API.
 *
 * Includes ArticleManufacturer identification, id, name and status
 *
 */
export const ArticleManufacturerDetailResourceSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  status: z.string(),
})

export type ArticleManufacturerDetailResource = z.infer<typeof ArticleManufacturerDetailResourceSchema>

export const { instantiateArticleManufacturerDetailResource, safeParseArticleManufacturerDetailResource, validateArticleManufacturerDetailResource } = createSchemaUtils({
  ArticleManufacturerDetailResourceSchema,
})
