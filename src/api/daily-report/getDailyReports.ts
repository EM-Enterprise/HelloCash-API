import GET from '@/fetch/GET'
import { DailyReportCollection, DailyReportCollectionSchema } from '@/schemas/daily-report/DailyReportCollection'
import { GetDailyReportsInput, GetDailyReportsInputSchema } from '@/schemas/daily-report/GetDailyReportsInput'
import { z } from 'zod'

/**
 * Retrieves a paginated collection of finalized daily
 * closing reports (Z-reports).
 *
 * Reports are returned newest first.
 *
 * Supports filtering by date range and pagination.
 * Date filters accept JavaScript Date objects or ISO date
 * strings, which are converted into YYYY-MM-DD strings.
 *
 * When one or both date bounds are omitted, the API
 * applies its documented default 30-day window.
 *
 * Each report contains its unique ID, sequential number,
 * closing timestamp, gross sales, and currency.
 *
 * The response also includes the effective date range
 * applied by the API.
 *
 * @param params - Optional date filters and pagination parameters.
 * @returns The validated collection of daily closing reports,
 *          including pagination and effective date range.
 * @throws {z.ZodError} If the query parameters or API
 *         response are invalid.
 * @throws If the API request fails.
 *
 * @see https://myhellocash.com/api/v2/reports/daily-reports
 */
export async function getDailyReports(params: GetDailyReportsInput = {}): Promise<DailyReportCollection> {
  const query = GetDailyReportsInputSchema.parse(params)

  const response = await GET<z.input<typeof DailyReportCollectionSchema>>('reports/daily-reports', query)

  return DailyReportCollectionSchema.parse(response)
}
