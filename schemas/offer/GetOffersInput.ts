import z from 'zod'

export const GetOffersInputSchema = z.object({
  archived: z.boolean().default(false),
  customer_id: z.number().int().min(1).optional(),
  from: z.string().optional(),
  limit: z.number().int().min(1).max(250).default(25),
  offset: z.number().int().min(0).default(0),
  order: z.enum(['asc', 'desc']).default('desc'),
  search: z.string().max(256).optional(),
  sort: z.enum(['created_at', 'number', 'gross_total']).default('created_at'),
  status: z.enum(['open', 'commissioned', 'all']).optional(),
  to: z.string().optional(),
})

export type GetOffersInput = z.input<typeof GetOffersInputSchema>
