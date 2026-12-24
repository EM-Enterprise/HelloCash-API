import { EmployeeResourceSchema } from '@/schemas/employee/EmployeeResource'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/** Detailed employee information, with updated_at transformed into a Date. */
export const EmployeeDetailResourceSchema = EmployeeResourceSchema.safeExtend({
  description: z.string(),
  invoices_count: z.number().int(),
})

export type EmployeeDetailResource = z.infer<typeof EmployeeDetailResourceSchema>
export const EmployeeDetailResourceSchemaUtils = createSchemaUtils(EmployeeDetailResourceSchema)
