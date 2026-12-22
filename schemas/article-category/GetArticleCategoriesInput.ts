import { PaginationInputSchema } from '@/schemas/Shared/PaginationSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import z from 'zod'

export const GetArticleCategoriesInputSchema = PaginationInputSchema.safeExtend({
  search: z.string().max(100).optional(),
  status: z.enum(['active', 'inactive', 'all']).default('active'),
})

export type GetArticleCategoriesInput = z.input<typeof GetArticleCategoriesInputSchema>
export const GetArticleCategoriesInputSchemaUtils = createSchemaUtils(GetArticleCategoriesInputSchema)
