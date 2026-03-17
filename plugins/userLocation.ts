import { reactive } from 'vue';
import { getcitybylatandlng } from '@/api/index';
// 判断是否已选择城市或者获取当前位置的城市信息了
const gpsType = getApp().globalData.gpsType; // 坐标类型(wgs84,gcj02)
const data = reactive({
	form: getApp().globalData.searchHotelForm
});
export const cityInfo = (cityId: string, cityName: string) => {
	if (cityId && cityName) {
		// 直接进行下一步操作
		return true;
	} else {
		const longitude = getApp().globalData.longitude; // 经度
		const latitude = getApp().globalData.latitude; // 纬度
		// 经纬度为空的情况下获取用户当前的经纬度位置
		if (longitude.value && latitude.value) {
			// console.log('直接查询当前经纬度的城市及id')
			getcitybylatandlng({
				lat: latitude.value,
				lng: longitude.value
			}).then((res: any) => {
				data.form.cityId = res.data.cityId;
				data.form.cityName = res.data.address;
			});
		} else {
			// 获取用户当前的位置的授权情况
			getSetting();
		}
	}
};
// 1.获取设置信息-用户权限列表
export const getSetting = () => {
	return new Promise(function(resolve) {
		uni.getSetting({
			success: res => {
				// res.authSetting 用户权限列表
				if (res.authSetting['scope.userLocation']) {
					// 已授权userLocation
					getIocation().then(() => {
						resolve(null);
					});
				} else {
					// 用户未授权userLocation
					//2.用户第一次进来发起授权
					uni.authorize({
						scope: 'scope.userLocation',
						success: () => {
							// 3.如果用户点击了允许，调用选择位置信息函数选择位置
							getIocation().then(() => {
								resolve(null);
							});
						},
						fail: () => {
							// 3.如果用户点击了拒绝或者用户之前点击过拒绝授权，打开用户设置模态框
							openSetPrompt();
						}
					});
				}
			}
		});
	});
};
// 获取当前用户的经纬度
export const getIocation = () => {
	return new Promise(function(resolve) {
		uni.getLocation({
			type: gpsType.value,
			success: function(res) {
				const longitude = res.longitude;
				const latitude = res.latitude;
				getApp().globalData.longitude = longitude;
				getApp().globalData.latitude = latitude;
				Object.assign(getApp().globalData.searchHotelForm, {
					Position: {
						Longitude: longitude,
						Latitude: latitude,
						Radius: 2000,
						nameCn: '附近'
					}
				});
				// console.log('直接查询当前经纬度的城市及id')
				getcitybylatandlng({
					lat: latitude,
					lng: longitude
				}).then((cityres: any) => {
					data.form.cityId = cityres.data.cityId;
					data.form.cityName = cityres.data.address;
				});
				resolve(null);
			}
		});
	});
};

// 打开设置提示
export const openSetPrompt = () => {
	uni.showModal({
		title: '提示',
		content: '检测到您没打开获取位置功能权限，是否去设置打开？',
		confirmText: '确定',
		cancelText: '取消',
		success: function(res) {
			if (res.confirm) {
				openSetting();
			}
		}
	});
};
// 4.打开设置
export const openSetting = () => {
	uni.openSetting({
		success: res => {
			if (res.authSetting['scope.userLocation']) {
				getIocation();
				// 5.用户在设置中点击了允许，调用选择位置信息函数
			} else {
				// 5.用户在设置中点击了不允许，展示拒绝授权信息
				uni.showToast({
					title: '你拒绝了授权，无法操作内容',
					icon: 'none',
					duration: 3000
				});
				setTimeout(function() {
					uni.navigateTo({
						url: '/pages/citySearch/index'
					});
				}, 1500);
			}
		},
		fail: () => {
			uni.showToast({
				title: '打开设置失败',
				icon: 'none',
				duration: 3000
			});
		}
	});
};
