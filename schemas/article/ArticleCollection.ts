import { ArticleResourceSchema } from '@/schemas/article/ArticleResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const ArticleCollectionSchema = createCollectionSchema(ArticleResourceSchema)

export type ArticleCollection = z.infer<typeof ArticleCollectionSchema>
export const { instantiateArticleCollection, safeParseArticleCollection, validateArticleCollection } = createSchemaUtils({ ArticleCollectionSchema })
