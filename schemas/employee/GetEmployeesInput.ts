import { PaginationInputSchema } from '@/schemas/Shared/PaginationSchema'
import { z } from 'zod'

/** Optional employee search and pagination; defaults to 25 entries at offset 0. */
export const GetEmployeesInputSchema = PaginationInputSchema.safeExtend({
  search: z.string().max(100).optional(),
})

export type GetEmployeesInput = z.input<typeof GetEmployeesInputSchema>
