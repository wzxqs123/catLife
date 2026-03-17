import { reactive } from 'vue'
import request from '@/utils/request'
import { PageQuery } from '@/types/fetch'
import { InvoiceTitleParams } from './type'

export const useInvoiceTitle = () => {
  const data = reactive<{}>({})
  const invoiceTitlePage = (params: PageQuery) => {
    return request('/invoicetitle/page', params, 'post').then((result) => {
      data.rows = result.rows
    })
  }
  const addInvoiceTitle = (params: InvoiceTitleParams) => {
    return request('/invoicetitle/insert', { params }, 'post')
  }
  const deleteInvoiceTitle = (id: string) => {
    return request('/invoicetitle/delete', { id }, 'get')
  }
  const updateInvoiceTitle = (params: InvoiceTitleParams) => {
    return request('/invoicetitle/update', params, 'post')
  }
  return {
    data,
    invoiceTitlePage,
    addInvoiceTitle,
    deleteInvoiceTitle,
    updateInvoiceTitle,
  }
}
