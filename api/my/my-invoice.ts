import { reactive } from 'vue'
import request from '@/utils/request'
import { PageQuery } from '@/types/fetch'
import { InvoiceAddQuery } from './type'

export const useMyInvoice = () => {
  const invoicePage = (params: PageQuery) => {
    return request('/query/invoice/page', params, 'post')
  }
  const invoiceDetail = (id: string) => {
    return request('/query/invoice/detail', { id }, 'get')
  }
  const invoiceResend = (id: string, mailbox: string) => {
    return request('/command/invoice/resend', { id, mailbox }, 'get')
  }
  const invoiceAdd = (params: InvoiceAddQuery) => {
    return request('/command/invoice/add', params, 'post')
  }

  return {
    invoicePage,
    invoiceDetail,
    invoiceResend,
    invoiceAdd,
  }
}
