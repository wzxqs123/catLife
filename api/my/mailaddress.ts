import { reactive } from 'vue'
import request from '@/utils/request'
import { PageQuery } from '@/types/fetch'
import { AddMailAddressParams } from './type'

export const useMailAddress = () => {
  const data = reactive<{ rows: AddMailAddressParams[] }>({})
  const getMailAddressPage = (params: PageQuery) => {
    return request('/mailaddress/page', params, 'post').then((result) => {
      data.rows = result.rows
    })
  }
  const addMailAddress = (params: AddMailAddressParams) => {
    return request('/mailaddress/insert', params, 'post')
  }
  const updateMailAddress = (params: AddMailAddressParams & { id: string }) => {
    return request('/mailaddress/update', params, 'post')
  }
  const deleteMailAddress = (id: string) => {
    return request('/mailaddress/delete', id, 'get')
  }
  return {
    data,
    getMailAddressPage,
    addMailAddress,
    updateMailAddress,
    deleteMailAddress,
  }
}
