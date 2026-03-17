import { Authing } from '@authing/miniapp-uniapp'
import { Base64 } from 'js-base64'

const authing = new Authing({
  appId: '646d7265b849f6ed02fea035',
  // 公有云部署：Authing 控制台 -> 选择已创建的小程序应用 -> 应用配置 -> -> 认证配置 -> 认证地址
  // 私有化部署：填写你的私有服务地址
  host: 'https://hixtrip-travel.authing.cn',
  // 用户池 ID
  userPoolId: '642a33f0254035f7524daeae',
})

export const loginByCode = async () => {
  // 由于微信小程序 wx.login() 获取 code 、 session_key 有效期及相关数据解密的机制
  // 偶然情况下 res 会是 undefined
  // 所以需要判断 res 是否为 undefined 再进一步处理剩余业务逻辑
  // 如果 res 是 undefined，则提示用户再点击一次按钮重新登录即可
  // return new Promise(function(resolve, reject) {

  // });
  return authing
    .loginByCode({
      // 你的小程序身份源唯一标识
      extIdpConnidentifier: 'hixtrip-travel2',
      options: {
        scope: 'openid profile offline_access',
      },
    })
    .then((res) => {
      const objStr = JSON.stringify(res[1]) // 将对象转换为 JSON 字符串
      getApp().globalData.t = Base64.encode(objStr)
      return getApp().globalData.t
    })
}

export const getLoginState = async () => {
  const [error, loginState] = await authing.getLoginState()
  if (error) {
    console.log(error)
    loginByCode()
    // 用户未登录，或登录态已过期
  } else {
    // 用户已登录，且登录态未过期
    const objStr = JSON.stringify(loginState) // 将对象转换为 JSON 字符串
    getApp().globalData.t = Base64.encode(objStr) // 进行 Base64 编码
  }
}

export const loginByPhone = async (e: any) => {
  const { code } = e.detail
  const res = await authing.loginByPhone({
    extIdpConnidentifier: 'EXT_IDP_CONNIDENTIFIER',
    wechatMiniProgramCodeAndPhonePayload: {
      wxPhoneInfo: {
        code,
      },
    },
    options: {
      scope: 'openid profile offline_access',
    },
  })
  console.log('authing.loginByPhone res: ', res)
}
