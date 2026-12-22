import POST from '@/fetch/POST'
import { ArticleDetailResourceSchema, ArticleDetailResource } from '@/schemas/article/ArticleDetailResource'
import { CreateArticleInput, CreateArticleInputSchema } from '@/schemas/article/CreateArticleInput'
import { createResourceResponseSchema } from '@/schemas/Shared/createResourceResponseSchema'
import { z } from 'zod'

const CreateArticleResponseSchema = createResourceResponseSchema(ArticleDetailResourceSchema)

/**
 * Creates a new article in the company's catalogue.
 *
 * Supports article identification, pricing, tax rates,
 * category and supplier associations, stock management,
 * and optional take-away pricing.
 *
 * Net selling prices are validated against gross prices
 * and applicable tax rates before sending the request.
 * The API performs the authoritative calculation and
 * stores selling prices with four decimal places.
 *
 * @param article - The article properties to create.
 * @returns The newly created article, including its ID,
 *          pricing, inventory settings, references,
 *          and creation/update timestamps.
 * @throws {z.ZodError} If the request body or API response
 *         is invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/articles
 */
export async function createArticle(article: CreateArticleInput): Promise<ArticleDetailResource> {
  const body = CreateArticleInputSchema.parse(article)

  const response = await POST<z.input<typeof CreateArticleResponseSchema>>('articles', body)

  const { data } = CreateArticleResponseSchema.parse(response)

  return data
}
