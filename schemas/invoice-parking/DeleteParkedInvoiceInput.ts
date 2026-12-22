import z from 'zod'

export const DeleteParkedInvoiceInputSchema = z.object({
  employee_id: z.number().int().min(1),
  reason: z.string().min(1).max(255),
})

export type DeleteParkedInvoiceInput = z.input<typeof DeleteParkedInvoiceInputSchema>
