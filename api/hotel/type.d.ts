export interface HotelListQuery {
	arrivalDate: string;
	departureDate: string;
	arrivalDateRecent: string;
	departureDateRecent: string;
	dayCount: string;
	cityName?: string;
	cityId: string;
	pageNum: number;
	pageSize: number;
	resultType: string;
	queryText: string;
	filterList: FilterList[];
	starRate: string;
	brandId?: number;
	lowRate?: number;
	highRate?: number;
	position?: Position;
	sort: string;
}

export interface FilterList {
	filterType: number;
	filterId: number;
	nameCn?: string;
}

export interface Position {
	longitude: number;
	latitude: number;
	radius: number;
}
export interface PriceRange {
	min: number;
	max: number;
	tags: Tag[];
}

export interface Tag {
	key: string;
	value: string;
	lowRate: number;
	highRate: number;
}
export interface HotelList {
	hotelId: string;
	bookingRules: any[];
	guaranteeRules: any[];
	prepayRules: PrepayRule[];
	valueAdds: ValueAdd[];
	drrRules: any[];
	rooms: Room[];
	detail: Detail;
	gifts: any[];
	giftPackages: any[];
	hAvailPolicys: any[];
	hotelFlags: any[];
}

export interface Detail {
	hotelName: string;
	checkOutTime: string;
	checkInTime: string;
	latitude: string;
	longitude: string;
	address: string;
	phone: string;
	thumbNailUrl: string;
	city: string;
	cityName: string;
	districtName: string;
	district: string;
	businessZoneName: string;
	businessZone: string;
	review: Review;
}

export interface Review {
	count: string;
	good: string;
	poor: string;
	score: string;
}
export interface PrepayRule {
	dateType: string;
	startDate: string;
	endDate: string;
	weekSet: string;
	changeRule: string;
	cashScaleFirstAfter: string;
	cashScaleFirstBefore: string;
	dateNum: string;
	time: string;
	description: string;
}

export interface Room {
	roomId: string;
	name: string;
	ratePlans: RatePlan[];
}

export interface RatePlan {
	customerType: string;
	guestType: string;
	startTime: string;
	endTime: string;
	currencyCode: string;
	nightlyRates: NightlyRate[];
	bookingRuleIds: string;
	prepayRuleIds: string;
	valueAddIds: string;
	roomTypeId: string;
	hotelCode: string;
	invoiceMode: string;
	bookingChannels: string;
	hotelLevel: string;
	goodsUniqId: string;
	ratePlanName: string;
	paymentType: string;
}

export interface NightlyRate {
	date: string;
}

export interface ValueAdd {
	valueAddId: string;
	typeCode: string;
	currencyCode: string;
	priceOption: string;
	extOption: string;
	description: string;
	startDate?: string;
	endDate?: string;
	weekSet?: string;
}

export interface HotelFilterList {
	id: number;
	typeId: number;
	nameCn: string;
	nameEN: string;
	hotelNum: number;
	hasSubNode: boolean;
	subHotelFilterInfos?: HotelFilterList[];
	hotFilterWeightInSide: number;
	hotFilterWeightOutSide: number;
	appWeight: number;
	hasExceptHotSubNode: boolean;
	subExceptHotHotelFilterInfos?: HotelFilterList[];
	selectMode: boolean;
	uniqueID: number;
	idV4?: string;
	parentTypeName?: string;
	parentTypeNameArr?: string[];
	selParentTypeNameIndex: number;
	lastSelFilterList: number[];
	selFilterList: number[];
	isExpand: boolean;
}
