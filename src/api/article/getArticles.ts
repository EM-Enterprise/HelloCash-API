import GET from '@/fetch/GET'
import { ArticleCollectionSchema } from '@/schemas/article/ArticleCollection'
import { GetArticlesInput, GetArticlesInputSchema } from '@/schemas/article/GetArticlesInput'
import { z } from 'zod'

/**
 * Retrieves a paginated collection of articles.
 *
 * Supports filtering by article category, manufacturer,
 * supplier, status, and search term.
 *
 * By default, only active articles are returned, sorted
 * according to the API's default ordering, with a page
 * size of 25.
 *
 * Each article includes identification, pricing, tax,
 * status, and catalogue sorting information.
 *
 * @param params - Optional filters, search term,
 *                 and pagination parameters.
 * @returns The validated article collection, including
 *          its pagination metadata.
 * @throws {z.ZodError} If the query parameters or API
 *         response are invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/articles
 */
export async function getArticles(params: GetArticlesInput = {}) {
  const query = GetArticlesInputSchema.parse(params)

  const response = await GET<z.input<typeof ArticleCollectionSchema>>('articles', query)

  return ArticleCollectionSchema.parse(response)
}
