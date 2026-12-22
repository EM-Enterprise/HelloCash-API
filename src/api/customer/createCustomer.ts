import POST from '@/fetch/POST'
import { CreateCustomerInput, CreateCustomerInputSchema } from '@/schemas/customer/CreateCustomerInput'
import { CustomerDetailResourceSchema, CustomerDetailResource } from '@/schemas/customer/CustomerDetailResource'
import { createResourceResponseSchema } from '@/schemas/Shared/createResourceResponseSchema'
import { z } from 'zod'

const CreateCustomerResponseSchema = createResourceResponseSchema(CustomerDetailResourceSchema)

/**
 * Creates a new customer.
 *
 * Supports personal and company customer information,
 * contact details, addresses, identification numbers,
 * and newsletter preferences.
 *
 * Birth dates may be supplied as JavaScript Date objects
 * or ISO date strings and are automatically serialized
 * into YYYY-MM-DD strings before sending the request.
 *
 * Newsletter preferences default to false when omitted.
 *
 * @param customer - The customer information to create.
 * @returns The newly created customer, including its unique
 *          ID, customer number, timestamps, and custom fields.
 * @throws {z.ZodError} If the request body or API response
 *         does not match its corresponding schema.
 *
 * @see https://myhellocash.com/api/v2/customers
 */
export async function createCustomer(customer: CreateCustomerInput): Promise<CustomerDetailResource> {
  const body = CreateCustomerInputSchema.parse(customer)

  const response = await POST<z.input<typeof CreateCustomerResponseSchema>>('customers', body)

  const { data } = CreateCustomerResponseSchema.parse(response)

  return data
}
