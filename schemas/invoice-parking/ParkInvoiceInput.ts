import z from 'zod'

const ParkInvoiceItemInputSchema = z
  .object({
    name: z.string().min(1).max(100),
    quantity: z.number().max(9999999.999),
    price: z.number().min(0).max(99999999.999),
    tax_rate: z.number().min(0),

    discount_unit: z.enum(['percent', 'absolute']).nullable().optional(),

    discount_value: z.number().min(0).max(9999999.99).default(0),

    service_id: z.number().int().min(1).nullable().optional(),
    article_id: z.number().int().min(1).nullable().optional(),

    type: z.enum(['article', 'service']).nullable().optional(),

    note: z.string().max(255).nullable().optional(),
    employee_id: z.number().int().min(1).nullable().optional(),

    take_away_price: z.number().min(0).max(99999999.999).nullable().optional(),

    take_away_tax: z.number().min(0).nullable().optional(),
  })
  .refine((item) => item.discount_unit !== 'percent' || item.discount_value <= 100, {
    message: 'Percentage discount must not exceed 100.',
    path: ['discount_value'],
  })
  .refine((item) => item.discount_unit !== 'absolute' || item.discount_value <= item.price * item.quantity, {
    message: 'Absolute discount must not exceed the line total.',
    path: ['discount_value'],
  })

export type ParkedInvoiceItemInput = z.input<typeof ParkInvoiceItemInputSchema>

export const ParkedInvoiceInputSchema = z.object({
  name: z.string().min(1).max(150),
  items: z.array(ParkInvoiceItemInputSchema).min(1).max(100),
  discount_percent: z.number().int().min(0).max(100).default(0),
  reference: z.boolean().default(false),
})

export type ParkedInvoiceInput = z.input<typeof ParkedInvoiceInputSchema>
