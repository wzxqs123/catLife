import { reactive } from 'vue';
import request from '@/utils/request';
import { PageResult } from '@/types/fetch';
import { CityList, CityHistory, DestinationList, KeywordList } from './type';

export const useCitySearch = () => {
	const requestName = getApp().globalData.requestName;
	const data = reactive<{
		cityList: CityList[];
		historyList: CityHistory[];
		destinationList: DestinationList[];
		keywordList: KeywordList[];
		keywordHistoryList: { name: string }[];
	}>({
		cityList: [],
		historyList: [],
		destinationList: [],
		keywordList: [],
		keywordHistoryList: []
	});
	const getCityList = () => {
		return request(`${requestName}/query/city/list`, {}, 'GET').then((result: PageResult<CityList>) => {
			data.cityList = result.rows;
		});
	};
	const cityHistory = () => {
		return request(`${requestName}/query/city/history`, {}, 'GET').then((result: PageResult<CityHistory>) => {
			data.historyList = result.rows;
		});
	};
	const destination = (params: { keyword: string }) => {
		return request(`${requestName}/query/hotel/destination`, params, 'POST').then((result: PageResult<DestinationList>) => {
			data.destinationList = result.rows;
		});
	};
	const getKeywordList = (params: { keyword: string }) => {
		return request(`${requestName}/query/hotel/keyword`, params, 'POST').then((result: PageResult<KeywordList>) => {
			data.keywordList = result.rows;
		});
	};
	const keywordHistory = () => {
		return request(`${requestName}/query/keyword/history`, {}, 'GET').then((result: PageResult<{ name: string }>) => {
			data.keywordHistoryList = result.rows;
		});
	};
	return {
		data,
		getCityList,
		cityHistory,
		destination,
		getKeywordList,
		keywordHistory
	};
};
