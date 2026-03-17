import { reactive } from 'vue'
import request from '@/utils/request'
import { PageResult, Result } from '@/types/fetch'
import { MyInfo, SetPhone, InfoEdit, PedestrianList, Getputurl } from './type'

const requestName = getApp().globalData.requestName

export const useIndex = () => {
  const data = reactive<{
    myInfo: Partial<MyInfo>
    pedestrianList: PedestrianList[]
  }>({
    myInfo: {},
    pedestrianList: [],
  })
  const getInfo = () => {
    return request(`${requestName}/query/setting/info`, {}, 'GET').then((result: Result<MyInfo>) => {
      data.myInfo = result.data
    })
  }
  const updatePhone = (params: SetPhone) => {
    return request(`${requestName}/command/setting/update/phone`, params, 'GET')
  }
  const getPhoneCode = (phone: string) => {
    return request('/command/profile/account/phone/captcha', { phone }, 'POST')
  }
  const getputurl = (query: Getputurl) => {
    return request(`${requestName}/file/getputurl?bucketName=${query.bucketName}&httpMethod=${query.httpMethod}&contentType=${query.contentType}&key=${query.key}`, {}, 'GET')
  }
  const centerUpdate = (params: InfoEdit) => {
    return request(`${requestName}/command/center/update`, params, 'POST')
  }
  return {
    data,
    getInfo,
    updatePhone,
    getPhoneCode,
    getputurl,
    centerUpdate,
  }
}
