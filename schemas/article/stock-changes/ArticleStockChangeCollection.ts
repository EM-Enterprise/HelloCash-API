import { ArticleStockChangeResourceSchema } from '@/schemas/article/stock-changes/ArticleStockChangeResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const ArticleStockChangeCollectionSchema = createCollectionSchema(ArticleStockChangeResourceSchema)

export type ArticleStockChangeCollection = z.infer<typeof ArticleStockChangeCollectionSchema>
export const { instantiateArticleStockChangeCollection, safeParseArticleStockChangeCollection, validateArticleStockChangeCollection } = createSchemaUtils({ ArticleStockChangeCollectionSchema })
