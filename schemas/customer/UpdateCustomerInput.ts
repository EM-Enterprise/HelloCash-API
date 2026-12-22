import { CreateCustomerInputSchema } from '@/schemas/customer/CreateCustomerInput'
import z from 'zod'

/**
 * Validates the properties that can be updated on a customer.
 *
 * All fields are optional. Only explicitly provided values
 * are included in the validated request body.
 *
 * Reuses the validation constraints of CreateCustomerSchema
 * without applying creation-specific default values. That means,
 * `CreateCustomerSchema` defines the extended properties as such:
 * ````
accept_newsletter: z.boolean().default(false),
accept_sms_newsletter: z.boolean().default(false),
* ````
In case we reuse those defaults incorrectly, an update that only changes the customer's name could unintentionally reset their newsletter preferences.

By replacing them with z.boolean() before calling .partial(), we ensure that they remain genuinely optional.
 */
export const UpdateCustomerInputSchema = CreateCustomerInputSchema.safeExtend({
  accept_newsletter: z.boolean(),
  accept_sms_newsletter: z.boolean(),
}).partial()

export type UpdateCustomerInput = z.input<typeof UpdateCustomerInputSchema>
