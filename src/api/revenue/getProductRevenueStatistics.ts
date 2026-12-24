import GET from '@/fetch/GET'
import { GetProductRevenueStatisticsInput, GetProductRevenueStatisticsInputSchema } from '@/schemas/revenue/GetProductRevenueStatisticsInput'
import { RevenueProductBreakdownResponse, RevenueProductBreakdownResponseSchema } from '@/schemas/revenue/RevenueProductBreakdownResource'
import { z } from 'zod'

/**
 * Retrieves revenue by product over an inclusive period of up to 366 days.
 * Requires reports:read. Includes articles, services, and manual positions.
 *
 * Products are ordered by descending turnover, with names breaking ties.
 * Type and pagination affect only data.products; totals and by_type cover
 * the whole period. Invoice-wide discounts are excluded. Cancellations
 * reduce revenue on their booking date, so values can be negative.
 *
 * @param params - Required date bounds (Date or YYYY-MM-DD), optional type,
 *                and pagination (default limit 10, offset 0).
 * @returns The validated breakdown and pagination for data.products.
 * @throws {z.ZodError} If the parameters or response are invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/reports/revenue/products
 */
export async function getProductRevenueStatistics(params: GetProductRevenueStatisticsInput): Promise<RevenueProductBreakdownResponse> {
  const query = GetProductRevenueStatisticsInputSchema.parse(params)

  const response = await GET<z.input<typeof RevenueProductBreakdownResponseSchema>>('reports/revenue/products', query)

  return RevenueProductBreakdownResponseSchema.parse(response)
}
