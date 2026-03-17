import request from '@/utils/request'
// 获取酒店列表
export function getHotelLists (data) {
  return request('/apiv3/otaHotel/hotellist', data)
}

// 获取集团列表
export function findotahotelgroup (data) {
  return request(`/apiv3/otaHotel/findotahotelgroup`, {}, 'get')
}

// 获取集团品牌列表
export function findotahotelbrand (data) {
  return request(`/apiv3/otaHotel/findotahotelbrand/${data.groupId}`, data, 'get')
}