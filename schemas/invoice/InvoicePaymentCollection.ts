import { InvoicePaymentResourceSchema } from '@/schemas/invoice/InvoicePaymentResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const InvoicePaymentCollectionSchema = createCollectionSchema(InvoicePaymentResourceSchema)

export type InvoicePaymentCollection = z.infer<typeof InvoicePaymentCollectionSchema>

export const { safeParseInvoicePaymentCollection, validateInvoicePaymentCollection, instantiateInvoicePaymentCollection } = createSchemaUtils({ InvoicePaymentCollectionSchema })
