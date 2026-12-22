import { DateInputSchema } from '@/schemas/Shared/DateInputSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import z from 'zod'

export const CreateCustomerInputSchema = z.object({
  country_code: z.enum(['at', 'de', 'cz', 'ch', 'sk', 'hu', 'bg', 'pl', 'ro', 'fr', 'es']),

  last_name: z.string().min(1).max(100).nullable().optional(),
  company_name: z.string().min(1).max(100).nullable().optional(),
  salutation: z.string().max(20).nullable().optional(),
  first_name: z.string().max(100).nullable().optional(),
  email: z.string().max(100).nullable().optional(),
  phone_number: z.string().max(50).nullable().optional(),
  street: z.string().max(100).nullable().optional(),
  house_number: z.string().max(20).nullable().optional(),
  postal_code: z.string().max(20).nullable().optional(),
  city: z.string().max(100).nullable().optional(),
  state: z.string().max(50).nullable().optional(),

  birth_date: DateInputSchema.nullable().optional(),

  uid_number: z.string().max(50).nullable().optional(),
  tax_number: z.string().max(50).nullable().optional(),
  passport_number: z.string().max(50).nullable().optional(),
  other_identification_number: z.string().max(50).nullable().optional(),

  comment: z.string().max(2000).nullable().optional(),

  accept_newsletter: z.boolean().default(false),
  accept_sms_newsletter: z.boolean().default(false),
})

export type CreateCustomerInput = z.input<typeof CreateCustomerInputSchema>
export const CreateCustomerInputSchemaUtils = createSchemaUtils(CreateCustomerInputSchema)
