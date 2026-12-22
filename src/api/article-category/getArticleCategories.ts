import GET from '@/fetch/GET'
import { ArticleCategoryCollection, ArticleCategoryCollectionSchema } from '@/schemas/article-category/ArticleCategoryCollection'
import { GetArticleCategoriesInput, GetArticleCategoriesInputSchema } from '@/schemas/article-category/GetArticleCategoriesInput'
import { z } from 'zod'

/**
 * Retrieves a paginated collection of article categories.
 *
 * Supports searching by category and filtering by status,
 * as well as pagination.
 *
 * By default, only active categories are returned,
 * with a page size of 25.
 *
 * @param params - Optional search, status, and pagination filters.
 * @returns The validated collection of article categories,
 *          including pagination metadata.
 * @throws {z.ZodError} If the query parameters or API response
 *         are invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/article-categories
 */
export async function getArticleCategories(params: GetArticleCategoriesInput = {}): Promise<ArticleCategoryCollection> {
  const query = GetArticleCategoriesInputSchema.parse(params)

  const response = await GET<z.input<typeof ArticleCategoryCollectionSchema>>('article-categories', query)

  return ArticleCategoryCollectionSchema.parse(response)
}
