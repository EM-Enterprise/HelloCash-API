import { PaginationParamsSchema } from '@/schemas/_export'
import z from 'zod'

/**
 * Query parameters for retrieving a paginated collection of articles.
 *
 * Supports filtering by category, manufacturer, supplier,
 * article status, and search term.
 *
 * Pagination defaults to 25 articles per page, starting at
 * offset 0. Only active articles are returned by default.
 */
export const GetArticlesInputSchema = PaginationParamsSchema.safeExtend({
  category_id: z.number().int().min(0).optional(),
  manufacturer_id: z.number().int().min(0).optional(),
  search: z.string().max(100).optional(),
  status: z.enum(['active', 'inactive', 'all']).default('active'),
  supplier_id: z.number().int().min(0).optional(),
})

export type GetArticlesInput = z.input<typeof GetArticlesInputSchema>
