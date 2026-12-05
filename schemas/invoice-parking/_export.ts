export type { ParkedInvoiceResource } from '@/schemas/invoice-parking/ParkedInvoiceResource'
export type { ParkedInvoiceDetailResource, ParkedInvoiceItem } from '@/schemas/invoice-parking/ParkedInvoiceDetailResource'
// export type { ParkedInvoiceCollection } from '@/schemas/invoice-parking/ParkedInvoiceCollection'

export { DeleteParkedInvoiceSchema, DeleteParkedInvoiceProps } from '@/api/invoice-parking/deleteParkedInvoice'
export { ParkedInvoiceSchema, ParkedInvoiceProps, ParkedInvoiceItemProps } from '@/api/invoice-parking/parkInvoice'
export { UpdateParkedInvoiceSchema, UpdateParkedInvoiceProps } from '@/api/invoice-parking/updateParkedInvoice'
