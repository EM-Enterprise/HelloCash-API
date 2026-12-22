import httpRequest from '@/fetch/HttpRequest'

/**
 * @internal
 */
export default async function POST<T>(subRoute: string, body: any) {
  let requestRoute = `https://myhellocash.com/api/v2/${subRoute}`
  return httpRequest<T>({ endpoint: requestRoute, body, method: 'POST' })
}
