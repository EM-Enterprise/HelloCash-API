import GET from '@/fetch/GET'
import { z } from 'zod'
import { InvoiceCollection, InvoiceCollectionSchema } from '@/schemas/invoice/InvoiceCollection'
import { GetInvoicesInput, GetInvoicesInputSchema } from '@/schemas/invoice/GetInvoicesInput'

/**
 * Retrieves a paginated collection of invoices.
 *
 * Only invoices belonging to the company's currently active
 * entry type (live, test, or demo) are returned.
 *
 * Supports filtering by date range, invoice status, and
 * invoice number or recipient name, as well as pagination.
 *
 * @param params - Optional filtering and pagination parameters.
 * @returns The validated invoice collection and pagination metadata.
 * @throws {z.ZodError} If the query parameters or API response are invalid.
 *
 * @see https://myhellocash.com/api/v2/invoices
 */
export async function getInvoices(params: GetInvoicesInput = {}): Promise<InvoiceCollection> {
  const query = GetInvoicesInputSchema.parse(params)

  const response = await GET<z.input<typeof InvoiceCollectionSchema>>('invoices', query)

  return InvoiceCollectionSchema.parse(response)
}
