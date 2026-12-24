import { getAuthorization } from '@/config/authorization'
import { HttpError, HttpRequestInput, HttpRequestInputSchema } from '@/schemas/fetch/HttpRequest'

/**
 * @internal
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * @internal
 */
export interface RequestProps {
  endpoint: string
  authorizationToken: string
  body?: object
  method: HttpMethod
}

/**
 * @internal
 */
export default async function httpRequest<T>(props: HttpRequestInput): Promise<T | never> {
  const { endpoint, method, body, responseType } = HttpRequestInputSchema.parse(props)

  const headers = new Headers()
  headers.set('Content-Type', 'application/json')
  headers.set('Authorization', getAuthorization())

  switch (responseType) {
    case 'json': {
      headers.set('Accept', 'application/json')
      break
    }

    case 'pdf/arraybuffer': {
      headers.set('Accept', 'application/pdf')
      break
    }
  }

  const response = await fetch(endpoint, { method, headers, body })

  if (!response.ok) {
    throw new HttpError(response.status, await response.text())
  }

  if (responseType === 'pdf/arraybuffer') {
    const buffer = await response.arrayBuffer()
    return buffer as T
  }

  const responseText = await response.text()

  if (responseText.trim().length === 0) {
    return undefined as T
  }

  const json = JSON.parse(responseText)

  if (json?.error) {
    throw new Error(`[Hellocash-API]: ${json.error}`)
  }

  return json
}
