import { ArticleManufacturerResourceSchema } from '@/schemas/article/ArticleManufacutererResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const ArticleManufacturerCollectionSchema = createCollectionSchema(ArticleManufacturerResourceSchema)

export type ArticleManufacturerCollection = z.infer<typeof ArticleManufacturerCollectionSchema>
export const { instantiateArticleManufacturerCollection, safeParseArticleManufacturerCollection, validateArticleManufacturerCollection } = createSchemaUtils({ ArticleManufacturerCollectionSchema })
