import { reactive } from 'vue';
import request from '@/utils/request';
import { PageResult, Result } from '@/types/fetch';
import { PriceRange, HotelListQuery, HotelList, HotelFilterList } from './type';

export const useHotel = () => {
	const requestName = getApp().globalData.requestName;
	const data = reactive<{
		priceInfo: Partial<PriceRange>;
		hotelList: HotelList[];
		hotelFilterList: HotelFilterList[];
		hotelNearbyList: HotelFilterList[];
		hotelListTotal: number;
	}>({
		priceInfo: {},
		hotelList: [],
		hotelFilterList: [],
		hotelNearbyList: [],
		hotelListTotal: 0
	});
	const priceRange = () => {
		return request(`${requestName}/query/hotel/price/range`, {}, 'GET').then((result: Result<PriceRange>) => {
			data.priceInfo = result.data;
		});
	};
	const getHotelList = (params: Partial<HotelListQuery>) => {
		return request(`${requestName}/query/hotel/list`, params, 'POST').then((result: PageResult<HotelList>) => {
			if (params.pageNum == 1) {
				data.hotelList = result.rows;
			} else {
				data.hotelList = data.hotelList.concat(result.rows);
			}
			data.hotelListTotal = result.total;
		});
	};
	const hotelFilter = (params: { cityId: string }) => {
		return request(`${requestName}/query/hotel/filter`, params, 'POST').then((result: PageResult<HotelFilterList>) => {
			data.hotelFilterList = result.rows;
			data.hotelFilterList.forEach(item => {
				item.selFilterList = [];
				item.isExpand = false;
			});
		});
	};
	const hotelNearby = (params: { cityId: string }) => {
		return request(`${requestName}/query/hotel/nearby`, params, 'POST').then((result: PageResult<HotelFilterList>) => {
			data.hotelNearbyList = result.rows;
			data.hotelNearbyList.forEach(item => {
				item.selFilterList = [];
				item.parentTypeNameArr = item.subHotelFilterInfos.map(infoItem => infoItem.parentTypeName);
				item.parentTypeNameArr = [...new Set(item.parentTypeNameArr)];
				item.selParentTypeNameIndex = 0;
			});
			console.log(data.hotelNearbyList);
		});
	};
	return {
		data,
		priceRange,
		getHotelList,
		hotelFilter,
		hotelNearby
	};
};
