import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import z from 'zod'

/**
 * Validates the request body for updating an article.
 *
 * All properties are optional. Only explicitly provided
 * values are included in the validated request.
 *
 * Nullable properties accept null to clear their values.
 * No creation-specific defaults are applied.
 *
 * Selling prices and tax rates may trigger server-side
 * recalculation of the corresponding net selling price.
 * @internal
 */
export const UpdateArticleInputSchema = z.object({
  name: z.string().min(1).max(150).optional(),

  short_name: z.string().max(26).nullable().optional(),
  code: z.string().max(20).nullable().optional(),
  ean_code: z.string().max(40).nullable().optional(),

  category_id: z.number().int().min(0).nullable().optional(),
  supplier_id: z.number().int().min(0).nullable().optional(),
  manufacturer_id: z.number().int().min(0).nullable().optional(),
  foreign_company_id: z.number().int().min(0).nullable().optional(),

  unit: z.string().max(25).nullable().optional(),

  tax_rate: z.number().min(0).max(100).optional(),

  net_selling_price: z.number().optional(),
  gross_selling_price: z.number().optional(),
  purchase_price: z.number().nullable().optional(),

  comment: z.string().nullable().optional(),
  color: z.string().max(15).nullable().optional(),

  quick_edit: z.boolean().optional(),
  bill_reference: z.boolean().optional(),

  min_stocks: z.number().min(0).optional(),

  stock_status: z.union([z.literal(0), z.literal(1), z.literal(2)]).optional(),

  negative_stock: z.boolean().optional(),

  status: z.enum(['active', 'inactive']).optional(),

  image_url: z.string().max(255).nullable().optional(),

  take_away_price_differs: z.boolean().optional(),

  take_away_net_selling_price: z.number().nullable().optional(),
  take_away_gross_selling_price: z.number().nullable().optional(),
  take_away_tax_rate: z.number().min(0).max(100).nullable().optional(),
})

export type UpdateArticleInput = z.input<typeof UpdateArticleInputSchema>
export const UpdateArticleInputSchemaUtils = createSchemaUtils(UpdateArticleInputSchema)
