import GET from '@/fetch/GET'
import { CustomerCollection, CustomerCollectionSchema } from '@/schemas/customer/CustomerCollection'
import { GetCustomersInput, GetCustomersInputSchema } from '@/schemas/customer/GetCustomersInput'
import { z } from 'zod'

/**
 * Retrieves a paginated collection of customers.
 *
 * Supports filtering by country, searching customers,
 * and including or exclusively retrieving trashed customers.
 *
 * By default, only non-trashed customers are returned,
 * with a page size of 25.
 *
 * @param params - Optional filtering, search, and pagination
 *                 parameters.
 * @returns The validated customer collection, including
 *          customer resources and pagination metadata.
 * @throws {z.ZodError} If the query parameters or API
 *         response are invalid.
 *
 * @see https://myhellocash.com/api/v2/customers
 */
export async function getCustomers(params: GetCustomersInput = {}): Promise<CustomerCollection> {
  const query = GetCustomersInputSchema.parse(params)

  const response = await GET<z.input<typeof CustomerCollectionSchema>>('customers', query)

  return CustomerCollectionSchema.parse(response)
}
