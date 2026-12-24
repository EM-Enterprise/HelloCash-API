import { DateTimeSchema } from '@/schemas/Shared/DateTimeSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/** Employee returned by the API, with updated_at transformed into a Date. */
export const EmployeeResourceSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  rank: z.string(),
  updated_at: DateTimeSchema,
})

export type EmployeeResource = z.infer<typeof EmployeeResourceSchema>
export const EmployeeResourceSchemaUtils = createSchemaUtils(EmployeeResourceSchema)
