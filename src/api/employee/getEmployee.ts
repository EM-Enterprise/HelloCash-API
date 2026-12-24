import GET from '@/fetch/GET'
import { EmployeeDetailResource, EmployeeDetailResourceSchema } from '@/schemas/employee/EmployeeDetailResource'
import { createResourceResponseSchema } from '@/schemas/Shared/createResourceResponseSchema'
import { z } from 'zod'

const GetEmployeeIdSchema = z.number().int().min(1)

const GetEmployeeResponseSchema = createResourceResponseSchema(EmployeeDetailResourceSchema)

/**
 * Retrieves an employee by their unique ID. Requires employees:read.
 *
 * Includes their name, rank, description, invoice count, and update timestamp.
 * The update timestamp is transformed into a JavaScript Date object.
 *
 * @param id - The unique ID of the employee to retrieve.
 * @returns The validated employee details.
 * @throws {z.ZodError} If the employee ID or API response is invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/employees/{id}
 */
export async function getEmployee(id: number): Promise<EmployeeDetailResource> {
  const employeeId = GetEmployeeIdSchema.parse(id)

  const response = await GET<z.input<typeof GetEmployeeResponseSchema>>(`employees/${employeeId}`)

  const { data } = GetEmployeeResponseSchema.parse(response)

  return data
}
