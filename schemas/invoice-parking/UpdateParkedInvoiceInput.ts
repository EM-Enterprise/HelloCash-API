import { ParkedInvoiceInputSchema } from '@/schemas/invoice-parking/ParkInvoiceInput'
import z from 'zod'

export const UpdateParkedInvoiceInputSchema = ParkedInvoiceInputSchema.pick({ name: true, items: true, discount_percent: true, reference: true }).extend({
  discount_percent: z.number().int().min(0).max(100).optional(),
  reference: z.boolean().optional(),
})

export type UpdateParkedInvoiceInput = z.input<typeof UpdateParkedInvoiceInputSchema>
