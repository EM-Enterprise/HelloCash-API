import { DateSchema } from '@/schemas/Shared/DateTimeSchema'
import { PaginationResponseSchema } from '@/schemas/Shared/PaginationSchema'
import { createResourceResponseSchema } from '@/schemas/Shared/createResourceResponseSchema'
import { RevenueTotalsSchema } from '@/schemas/revenue/RevenueTotals'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/** Kind of sold position, including manually entered positions. */
export const RevenueProductTypeSchema = z.enum(['article', 'service', 'unassigned'])

export type RevenueProductType = z.infer<typeof RevenueProductTypeSchema>

const RevenueProductTypeBreakdownSchema = z.object({
  quantity: z.number(),
  totals: RevenueTotalsSchema,
})

/**
 * One row grouped by receipt name and position type, ordered by turnover.
 * Catalogue IDs may be null when a row covers multiple catalogue records.
 * Quantities can be fractional or negative after returns.
 */
export const RevenueProductResourceSchema = z.object({
  type: RevenueProductTypeSchema,
  name: z.string(),
  article_id: z.number().int().nullable(),
  service_id: z.number().int().nullable(),
  quantity: z.number(),
  totals: RevenueTotalsSchema,
})

export type RevenueProductResource = z.infer<typeof RevenueProductResourceSchema>
export const RevenueProductResourceSchemaUtils = createSchemaUtils(RevenueProductResourceSchema)

/**
 * Revenue for an inclusive period. Only products is filtered and paginated;
 * totals, quantity, counts, and by_type always describe the whole period.
 * Date strings are transformed into JavaScript Date objects.
 */
export const RevenueProductBreakdownResourceSchema = z.object({
  from: DateSchema,
  to: DateSchema,
  currency: z.string(),
  type: RevenueProductTypeSchema.nullable(),
  limit: z.number().int(),
  invoice_count: z.number().int(),
  cancellation_count: z.number().int(),
  quantity: z.number(),
  totals: RevenueTotalsSchema,
  by_type: z.object({
    article: RevenueProductTypeBreakdownSchema,
    service: RevenueProductTypeBreakdownSchema,
    unassigned: RevenueProductTypeBreakdownSchema,
  }),
  products: z.array(RevenueProductResourceSchema),
})

export type RevenueProductBreakdownResource = z.infer<typeof RevenueProductBreakdownResourceSchema>
export const RevenueProductBreakdownResourceSchemaUtils = createSchemaUtils(RevenueProductBreakdownResourceSchema)

/** Pagination applies to data.products, rather than to data itself. */
export const RevenueProductBreakdownResponseSchema = createResourceResponseSchema(RevenueProductBreakdownResourceSchema).safeExtend({
  pagination: PaginationResponseSchema,
})

export type RevenueProductBreakdownResponse = z.infer<typeof RevenueProductBreakdownResponseSchema>
