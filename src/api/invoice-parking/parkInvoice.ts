import POST from '@/fetch/POST'
import { ParkedInvoiceDetailResource, ParkedInvoiceDetailResourceSchema } from '@/schemas/invoice-parking/ParkedInvoiceDetailResource'
import { ParkedInvoiceInput, ParkedInvoiceInputSchema } from '@/schemas/invoice-parking/ParkInvoiceInput'
import { createResourceResponseSchema } from '@/schemas/Shared/createResourceResponseSchema'
import { z } from 'zod'

const ParkInvoiceResponseSchema = createResourceResponseSchema(ParkedInvoiceDetailResourceSchema)

/**
 * Parks an invoice at the standard cash register.
 *
 * Parking is a fiscal operation and may record a fiscal transaction.
 * Each request creates a new parked invoice, even if an identical
 * request has already succeeded.
 *
 * Each position's tax_rate and optional take_away_tax must be
 * an active company tax rate or the rate of its article or service.
 *
 * The API calculates gross totals and applies the invoice-wide
 * discount.
 *
 * @param invoice - The parked invoice's name, positions,
 *                  and optional settings.
 * @returns The validated parked invoice, including its positions,
 *          calculated totals, and metadata.
 * @throws {z.ZodError} If the request or response is invalid.
 *
 * @see https://myhellocash.com/api/v2/parked-invoices
 */
export async function parkInvoice(invoice: ParkedInvoiceInput): Promise<ParkedInvoiceDetailResource> {
  const body = ParkedInvoiceInputSchema.parse(invoice)

  const response = await POST<z.input<typeof ParkInvoiceResponseSchema>>('parked-invoices', body)

  const { data } = ParkInvoiceResponseSchema.parse(response)

  return data
}
