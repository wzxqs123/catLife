import { ref } from 'vue';
import { loginByCode } from '@/utils/login';
const errorCode: any = {
  '401': '认证失败，无法访问系统资源',
  '403': '当前操作没有权限',
  '404': '访问资源不存在'
};

// const login = (): Promise<string> => {
//   return new Promise(() => {
//     loginByCode()
//   });
// };
export const checkSession = async (): Promise<string> => {
  const t = ref(getApp().globalData.t);
  if (!t.value) {
	return loginByCode()
  }
  return Promise.resolve(t.value);
};

const request = (urls = '', data: any, requestType: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'CONNECT' | 'HEAD' | 'OPTIONS' | 'TRACE' = 'POST', isShowLoading = false, urlPrefix = getApp().globalData.urlPrefix) => {
  return checkSession().then((t: string) => {
    if (isShowLoading) uni.showLoading({ title: '加载中', mask: true });
    return new Promise(function (resolve, reject) {
      uni.request({
        url: urlPrefix + urls,
        method: requestType,
        header: {
          Authorization: t ? 'Bearer ' + t : '',
          'hix-auth-app-id': getApp().globalData.appid
        },
        data,
        success: (response: any) => {
            const code = response?.data?.code || response.status
            const msg = errorCode[code] || response.data.msg || response.data.message

          if (code !== 200) {
            getApp().toastShow(msg);
            if (code === 401) {
              loginByCode().then(() => {
              	request(urls, data, requestType, isShowLoading).then(resolve).catch(reject)
              })
            }
            return reject(response.data || response)
          }
          return resolve(response.data);
        },
        fail: function (err) {
          getApp().toastShow(err);
        },
        complete: function () {
          uni.stopPullDownRefresh();
          uni.hideLoading();
        }
      });
    });
  });
};
export default request;
