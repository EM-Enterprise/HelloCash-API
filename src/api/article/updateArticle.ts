import PUT from '@/fetch/PUT'
import { ArticleDetailResourceSchema, ArticleDetailResource } from '@/schemas/article/ArticleDetailResource'
import { UpdateArticleInput, UpdateArticleInputSchema } from '@/schemas/article/UpdateArticleInput'
import { createResourceResponseSchema } from '@/schemas/Shared/createResourceResponseSchema'
import { z } from 'zod'

const UpdateArticleIdSchema = z.number().int()

const UpdateArticleResponseSchema = createResourceResponseSchema(ArticleDetailResourceSchema)

/**
 * Updates an existing article by its unique ID.
 *
 * Supports updating article identification, prices, tax rates,
 * category and supplier associations, inventory settings,
 * take-away pricing, and other article properties.
 *
 * All request properties are optional. Only explicitly
 * provided values are sent to the API.
 *
 * Updating gross_selling_price or tax_rate causes the API
 * to recalculate net_selling_price. Take-away pricing
 * follows the same behavior.
 *
 * When explicitly providing a net selling price alongside
 * the corresponding gross price and tax rate, the net price
 * must match the server-calculated value within 0.01.
 *
 * @param id - The unique ID of the article to update.
 * @param article - The article properties to update.
 * @returns The updated article, including pricing,
 *          inventory information, references, and timestamps.
 * @throws {z.ZodError} If the article ID, request body,
 *         or API response is invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/articles/{id}
 */
export async function updateArticle(id: z.infer<typeof UpdateArticleIdSchema>, article: UpdateArticleInput): Promise<ArticleDetailResource> {
  const articleId = UpdateArticleIdSchema.parse(id)
  const body = UpdateArticleInputSchema.parse(article)

  const response = await PUT<z.input<typeof UpdateArticleResponseSchema>>(`articles/${articleId}`, body)

  const { data } = UpdateArticleResponseSchema.parse(response)

  return data
}
