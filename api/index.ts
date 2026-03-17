import { reactive, ref } from 'vue';
import request from '@/utils/request';
import { PageResult, Result } from '@/types/fetch';

export interface BannerList {
	path: string;
	url: string;
}
export interface SearchList {
	type: string;
	id: string;
	name: string;
	price: number;
	score: number;
	baidu_lat: number;
	baidu_lon: number;
}

// 获取酒店列表
export function hotelList(data) {
	return request('/apiv3/flow/api/elong/send', data);
}

// 根据经纬度获取城市
export function getcitybylatandlng(data) {
	return request('/apiv3/otaHotel/getcitybylatandlng', data);
}

// 图片上传
export function getputurl(query) {
	return request(`/apiv3/system/file/getputurl?bucketName=${query.bucketName}&httpMethod=${query.httpMethod}&contentType=${query.contentType}&key=${query.key}`, {});
}

export const useIndex = () => {
	const requestName = getApp().globalData.requestName;
	const data = reactive<{
		bannerList: BannerList[];
		searchList: SearchList[];
	}>({
		bannerList: [],
		searchList: []
	});
	const getBanner = () => {
		return request(`${requestName}/query/hotel/banner`, {}, 'GET').then((result: PageResult<BannerList>) => {
			data.bannerList = result.rows;
		});
	};
	const search = (params: { keyword: string }) => {
		return request(`${requestName}/query/search`, params, 'POST').then((result: PageResult<SearchList>) => {
			data.searchList = result.rows;
		});
	};
	return {
		data,
		getBanner,
		search
	};
};
