import { reactive } from 'vue'
import request from '@/utils/request'
import { PageQuery } from '@/types/fetch'
import { PedestrianUpdateParams, PedestrianAddParams } from './type'

export const usePedestrianPage = (params: PageQuery) => {
  return request(`/pedestrian/page`, params, 'POST')
}

export const centerPedestrianUpdate = (params: PedestrianUpdateParams) => {
  return request(`/pedestrian/update`, params, 'POST')
}

export const pedestrianAdd = (params: PedestrianAddParams) => {
  return request(`/pedestrian/insert`, params, 'POST')
}
