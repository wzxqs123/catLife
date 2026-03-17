import { reactive } from 'vue'
import request from '@/utils/request'
import { PageQuery } from '@/types/fetch'
import { MailParams } from './type'

export const useMail = () => {
  const data = reactive<{}>({})
  const mailPage = (params: PageQuery) => {
    return request('/mailbox/page', params, 'post').then((result) => {
      data.rows = result.rows
    })
  }
  const mailPageList = (params: PageQuery) => {
    return request('/mailbox/page', params, 'post')
  }
  const addMail = (params: MailParams) => {
    return request('/mailbox/insert', params, 'post')
  }
  const deleteMail = (id: string) => {
    return request('/mailbox/delete', { id }, 'get')
  }
  const updateMail = (params: MailParams) => {
    return request('/mailbox/update', params, 'post')
  }
  return {
    data,
    mailPage,
    mailPageList,
    addMail,
    deleteMail,
    updateMail,
  }
}
