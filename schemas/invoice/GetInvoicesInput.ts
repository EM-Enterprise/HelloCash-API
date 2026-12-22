import { DateInputSchema } from '@/schemas/Shared/DateInputSchema'
import z from 'zod'

export const GetInvoicesInputSchema = z.object({
  from: DateInputSchema.optional(),
  limit: z.number().int().min(1).max(250).default(25),
  offset: z.number().int().min(0).default(0),
  search: z.string().max(255).optional(),
  status: z.enum(['draft', 'completed', 'cancelled', 'all']).optional(),
  to: DateInputSchema.optional(),
})

export type GetInvoicesInput = z.input<typeof GetInvoicesInputSchema>
