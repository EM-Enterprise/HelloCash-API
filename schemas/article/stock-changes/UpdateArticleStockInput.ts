import z from 'zod'

/**
 * Validates the request body for changing an article's stock.
 *
 * stock_change represents a relative adjustment:
 * positive values increase stock, negative values decrease it.
 *
 * The adjustment must be nonzero, have at most three decimal
 * places, and remain within the documented numeric bounds.
 *
 * The server additionally validates the resulting stock level
 * against the article's negative_stock configuration.
 */
export const UpdateArticleStockInputSchema = z.object({
  stock_change: z
    .number()
    .min(-99999999.999)
    .max(99999999.999)
    .refine((value) => Math.round(value * 1000) !== 0, 'Stock change must not round to zero at three decimal places.')
    .refine((value) => Math.abs(value * 1000 - Math.round(value * 1000)) < 1e-6, 'Stock change must have at most three decimal places.'),

  invoice_number: z.string().max(30).nullable().optional(),
  delivery_number: z.string().max(30).nullable().optional(),
  description: z.string().max(255).nullable().optional(),
})

export type UpdateArticleStockInput = z.input<typeof UpdateArticleStockInputSchema>
