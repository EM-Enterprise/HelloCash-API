import { createSchemaUtils } from '@marty-byrde/zod-utilities'
import z from 'zod'

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly responseBody: string,
  ) {
    // Preserve the existing message format for compatibility.
    super(`${status}: ${responseBody}`)
    this.name = 'HttpError'
  }
}

export const HttpRequestInputSchema = z.object({
  endpoint: z.string(),
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE']),
  responseType: z.enum(['json', 'pdf/arraybuffer']).default('json'),
  body: z
    .union([z.string(), z.number().transform((v) => v.toString()), z.record(z.string(), z.unknown()).transform((o) => JSON.stringify(o)), z.array(z.any()).transform((a) => JSON.stringify(a))])
    .optional(),
})

export type HttpRequestInput = z.input<typeof HttpRequestInputSchema>
export const RequestInputSchemaUtils = createSchemaUtils(HttpRequestInputSchema)
