import GET from '@/fetch/GET'
import { EmployeeCollection, EmployeeCollectionSchema } from '@/schemas/employee/EmployeeCollection'
import { GetEmployeesInput, GetEmployeesInputSchema } from '@/schemas/employee/GetEmployeesInput'
import { z } from 'zod'

/**
 * Retrieves a paginated collection of employees. Requires employees:read.
 *
 * Supports search terms of up to 100 characters and pagination with a
 * default page size of 25. Employee update timestamps become Date objects.
 *
 * @param params - Optional search and pagination parameters.
 * @returns The validated employees and pagination metadata.
 * @throws {z.ZodError} If the query parameters or API response are invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/employees
 */
export async function getEmployees(params: GetEmployeesInput = {}): Promise<EmployeeCollection> {
  const query = GetEmployeesInputSchema.parse(params)

  const response = await GET<z.input<typeof EmployeeCollectionSchema>>('employees', query)

  return EmployeeCollectionSchema.parse(response)
}
