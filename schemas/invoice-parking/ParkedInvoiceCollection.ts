import { ParkedInvoiceResourceSchema } from '@/schemas/invoice-parking/ParkedInvoiceResource'
import { createCollectionSchema } from '@/schemas/Shared/createCollectionSchema'
import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import { z } from 'zod'

export const ParkedInvoiceCollectionSchema = createCollectionSchema(ParkedInvoiceResourceSchema)

export type ParkedInvoiceCollection = z.infer<typeof ParkedInvoiceCollectionSchema>

export const { instantiateParkedInvoiceCollection, safeParseParkedInvoiceCollection, validateParkedInvoiceCollection } = createSchemaUtils({ ParkedInvoiceCollectionSchema })
