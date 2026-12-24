import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/**
 * Turnover net of cancellations booked in the period; amounts may be negative.
 * Product revenue excludes discounts applied to an invoice as a whole.
 */
export const RevenueTotalsSchema = z.object({
  gross: z.number(),
  net: z.number(),
  tax: z.number(),
  sales_gross: z.number(),
  cancellations_gross: z.number(),
})

export type RevenueTotals = z.infer<typeof RevenueTotalsSchema>
export const RevenueTotalsSchemaUtils = createSchemaUtils(RevenueTotalsSchema)
