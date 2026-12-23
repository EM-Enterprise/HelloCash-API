import GET from '@/fetch/GET'
import { GetInvoicePdfInput, GetInvoicePdfInputSchema } from '@/schemas/invoice/GetInvoicePdfInput'
import { z } from 'zod'

const GetInvoicePdfIdSchema = z.number().int().min(1)

/**
 * Downloads an invoice as PDF. Requires invoices:read.
 *
 * Set cancellation to true to download the cancellation document instead.
 * The API refuses this with not_cancelled when the invoice is not cancelled.
 *
 * @param id - The unique invoice ID.
 * @param params - Optional cancellation flag and document locale.
 * @returns The PDF bytes as an ArrayBuffer.
 * @throws {z.ZodError} If the invoice ID or query parameters are invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/invoices/{id}/pdf
 */
export async function getInvoicePdf(id: number, params: GetInvoicePdfInput = {}): Promise<ArrayBuffer> {
  const invoiceId = GetInvoicePdfIdSchema.parse(id)
  const query = GetInvoicePdfInputSchema.parse(params)

  return GET<ArrayBuffer>(`invoices/${invoiceId}/pdf`, query, { responseType: 'pdf/arraybuffer' })
}
