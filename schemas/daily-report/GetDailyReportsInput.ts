import { DateInputSchema } from '@/schemas/Shared/DateInputSchema'
import { PaginationInputSchema } from '@/schemas/Shared/PaginationSchema'
import z from 'zod'

/**
 * Validates query parameters for retrieving daily closing reports.
 *
 * Date filters accept JavaScript Date objects or ISO date
 * strings and are automatically converted to YYYY-MM-DD.
 *
 * When date bounds are omitted, the API determines an
 * effective 30-day date range.
 *
 * Pagination defaults to 25 reports per page,
 * starting at offset 0.
 */
export const GetDailyReportsInputSchema = PaginationInputSchema.safeExtend({
  from: DateInputSchema.optional(),
  to: DateInputSchema.optional(),
})

/**
 * Parameters accepted by getDailyReports().
 *
 * Date filters may be Date objects or ISO date strings.
 * All properties are optional.
 */
export type GetDailyReportsInput = z.input<typeof GetDailyReportsInputSchema>
