// #ifndef VUE3
import Vue from 'vue'
import Vuex from 'vuex'
import getters from './getters'
Vue.use(Vuex)
const store = new Vuex.Store({
// #endif

// #ifdef VUE3
import { createStore } from 'vuex'
import getters from './getters'
const store = createStore({
// #endif
	state: {
		appid: '',
		// t: uni.getStorageSync('t'), // 用户的token
		t: '',
		userInfo: {}, // 用户信息
		isShowPhonePopup: false, // 是否显示授权电话弹窗
		longitude: '', // 经度
		latitude: '', // 纬度
		gpsType: 'gcj02' // 坐标类型(wgs84,gcj02)
	},
	mutations: {
		SET: (state, obj) => {
		    state[obj.key] = obj.value;
		}
	},
	actions: {
		setUserInfo({commit}, objs) {
		    commit('SET', {key: objs.key, value: objs.value});
		}
	},
	getters
})

export default store
