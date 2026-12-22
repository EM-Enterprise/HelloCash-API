import { PaginationInputSchema } from '@/schemas/Shared/PaginationSchema'
import z from 'zod'

export const GetCustomersInputSchema = PaginationInputSchema.safeExtend({
  country_code: z.enum(['at', 'de', 'cz', 'ch', 'sk', 'hu', 'bg', 'pl', 'ro', 'fr', 'es', 'AT', 'DE', 'CZ', 'CH', 'SK', 'HU', 'BG', 'PL', 'RO', 'FR', 'ES']).optional(),
  only_trashed: z.boolean().default(false),
  search: z.string().max(255).optional(),
  with_trashed: z.boolean().default(false),
})

export type GetCustomersInput = z.input<typeof GetCustomersInputSchema>
