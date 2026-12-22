import GET from '@/fetch/GET'
import { GetOffersInput, GetOffersInputSchema } from '@/schemas/offer/GetOffersInput'
import { OfferCollection, OfferCollectionSchema } from '@/schemas/offer/OfferCollection'

/**
 * Retrieves a paginated collection of offers.
 *
 * By default, only active (non-archived) offers are returned,
 * sorted by creation date in descending order.
 *
 * Supports filtering by customer, date range, status, and search
 * term, as well as sorting and pagination.
 *
 * @param params - Optional filters, sorting, and pagination options.
 * @returns The validated collection of offers and pagination metadata.
 * @throws {z.ZodError} If the query parameters or API response are invalid.
 *
 * @see https://myhellocash.com/docs/api/operations/offer.index
 */
export async function getOffers(params: GetOffersInput = {}): Promise<OfferCollection> {
  const query = GetOffersInputSchema.parse(params)

  const response = await GET<OfferCollection>('offers', query)

  return OfferCollectionSchema.parse(response)
}
