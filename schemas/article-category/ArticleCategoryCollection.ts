import { ArticleCategoryResourceSchema } from '@/schemas/article-category/ArticleCategoryResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const ArticleCategoryCollectionSchema = createCollectionSchema(ArticleCategoryResourceSchema)

export type ArticleCategoryCollection = z.infer<typeof ArticleCategoryCollectionSchema>
export const { instantiateArticleCategoryCollection, safeParseArticleCategoryCollection, validateArticleCategoryCollection } = createSchemaUtils({ ArticleCategoryCollectionSchema })
export const ArticleCategoryUtils = createSchemaUtils({ ArticleCategoryCollectionSchema })
