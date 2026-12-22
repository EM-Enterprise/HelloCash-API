import { ArticleCategoryResourceSchema } from '@/schemas/article-category/ArticleCategoryResource'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export type ArticleCategoryDetailResource = z.infer<typeof ArticleCategoryResourceSchema>

export const { instantiateArticleCategoryDetailResource, safeParseArticleCategoryDetailResource, validateArticleCategoryDetailResource } = createSchemaUtils({
  ArticleCategoryDetailResourceSchema: ArticleCategoryResourceSchema,
})
