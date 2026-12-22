import { InvoiceResourceSchema } from '@/schemas/invoice/InvoiceResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const InvoiceCollectionSchema = createCollectionSchema(InvoiceResourceSchema)

export type InvoiceCollection = z.infer<typeof InvoiceCollectionSchema>
export const { instantiateInvoiceCollection, safeParseInvoiceCollection, validateInvoiceCollection } = createSchemaUtils({ InvoiceCollectionSchema })
