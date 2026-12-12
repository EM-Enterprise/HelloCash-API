export type { CustomerResource } from '@/schemas/customer/CustomerResource'
export type { CustomerDetailResource } from '@/schemas/customer/CustomerDetailResource'
// export type { CustomerCollection } from '@/schemas/customer/CustomerCollection'

export { CreateCustomerSchema, CreateCustomerInput, CreateCustomerType, CreateCustomerOutput } from '@/api/customer/createCustomer'
export { GetCustomersParamsSchema, GetCustomersParams } from '@/api/customer/getCustomers'
export { UpdateCustomerSchema, UpdateCustomerParams } from '@/api/customer/updateCustomer'
