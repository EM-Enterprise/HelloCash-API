import { EmployeeResourceSchema } from '@/schemas/employee/EmployeeResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

/** A page of employees and its pagination metadata. */
export const EmployeeCollectionSchema = createCollectionSchema(EmployeeResourceSchema)

export type EmployeeCollection = z.infer<typeof EmployeeCollectionSchema>
export const EmployeeCollectionSchemaUtils = createSchemaUtils(EmployeeCollectionSchema)
