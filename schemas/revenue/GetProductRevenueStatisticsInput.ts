import { RevenueProductTypeSchema } from '@/schemas/revenue/RevenueProductBreakdownResource'
import { DateInputSchema } from '@/schemas/Shared/DateInputSchema'
import { PaginationInputSchema } from '@/schemas/Shared/PaginationSchema'
import { z } from 'zod'

/** Required inclusive calendar dates, optional product type, and pagination. */
export const GetProductRevenueStatisticsInputSchema = PaginationInputSchema.safeExtend({
  from: DateInputSchema,
  to: DateInputSchema,
  limit: z.number().int().min(1).max(100).default(10),
  offset: z.number().int().min(0).max(10000).default(0),
  type: RevenueProductTypeSchema.optional(),
}).superRefine(({ from, to }, ctx) => {
  // Serialized dates are parsed at UTC midnight to avoid daylight-saving shifts.
  const days = (Date.parse(to) - Date.parse(from)) / 86400000
  if (days < 0) {
    ctx.addIssue({ code: 'custom', path: ['to'], message: 'to must be on or after from' })
  } else if (days > 365) {
    ctx.addIssue({ code: 'custom', path: ['to'], message: 'The inclusive period must not exceed 366 days' })
  }
})

export type GetProductRevenueStatisticsInput = z.input<typeof GetProductRevenueStatisticsInputSchema>
