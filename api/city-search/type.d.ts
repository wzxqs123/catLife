export interface CityList {
	id: string;
	name: string;
	nameEn: string;
	firstLetter: string;
	isHot: boolean;
}
export interface CityHistory {
	id: string;
	name: string;
}
export interface DestinationList {
	sugEn: string;
	regionId: string;
	regionNameCn: string;
	parentId: string;
	parentNameCn: string;
	regionType: number;
	composedName: string;
	regionShowType: number;
	sugOrigin: number;
	baseAttr: BaseAttr;
	filterType: number;
	filterId: number;
	sugActInfo: string;
}

export interface BaseAttr {
	score: string;
}
export interface KeywordList {
	name: string;
	type: number;
	propertiesId: string;
	lat: string;
	lng: string;
	starInfo: number;
	isKeywordFilter: boolean;
	filterType: number;
	filterId: number;
	sugActInfo: string;
	address: string;
	groupName: string;
	score: string;
	mallName: string;
}
