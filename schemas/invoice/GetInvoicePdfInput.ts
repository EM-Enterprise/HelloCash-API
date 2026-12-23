import { z } from 'zod'

/** Query parameters for downloading an invoice or cancellation PDF. */
export const GetInvoicePdfInputSchema = z.object({
  cancellation: z.boolean().default(false),
  locale: z.enum(['de_AT', 'de_DE', 'cs_CZ', 'fr_FR', 'en_GB', 'es_ES', 'pl_PL']).optional(),
})

export type GetInvoicePdfInput = z.input<typeof GetInvoicePdfInputSchema>
