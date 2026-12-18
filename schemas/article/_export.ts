import { useSchema } from '@/schemas/utils/useSchema'

export type { ArticleResource } from '@/schemas/article/ArticleResource'
export type { ArticleDetailResource } from '@/schemas/article/ArticleDetailResource'
// export type { ArticleCollection } from '@/schemas/article/ArticleCollection'
export type { ArticleStockChangeResource } from '@/schemas/article/stock-changes/ArticleStockChangeResource'

export { CreateArticleSchema, CreateArticleParams } from '@/api/article/createArticle'
export { GetArticlesParamsSchema, GetArticlesParams } from '@/api/article/getArticles'
export { UpdateArticleStockSchema, UpdateArticleStockParams } from '@/api/article/updateArticleStock'
