export type { ArticleResource } from '@/schemas/article/ArticleResource'
export type { ArticleDetailResource } from '@/schemas/article/ArticleDetailResource'
// export type { ArticleCollection } from '@/schemas/article/ArticleCollection'
export type { ArticleStockChangeResource } from '@/schemas/article/stock-changes/ArticleStockChangeResource'

export * from '@/schemas/article/CreateArticleInput'
export * from '@/schemas/article/GetArticlesInput'
export * from '@/schemas/article/UpdateArticleInput'
export { UpdateArticleStockSchema, UpdateArticleStockParams } from '@/api/article/updateArticleStock'
