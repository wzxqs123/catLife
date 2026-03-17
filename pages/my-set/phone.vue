<template>
  <view class="container" :style="{ paddingTop: 10 + 'px' }">
    <uni-forms ref="customForm" :rules="rules" :modelValue="form" label-position="top">
      <uni-forms-item label="账号" required name="phone">
        <uni-easyinput v-model="form.phone" type="number" placeholder="请输入新手机号码" trim="all" />
      </uni-forms-item>
      <uni-forms-item label="验证码" required name="captcha">
        <uni-easyinput v-model="form.captcha" type="captcha" placeholder="请输入验证码" trim="all" class="form-code" />
        <button :type="codeType" class="code-but" @click="getCodeInfo">{{ codeCons }}</button>
      </uni-forms-item>
    </uni-forms>
    <button :loading="isLoading" type="primary" hover-class="none" @click="submit('customForm')" style="background-color: #000">
      {{ type == 'update' ? '验证并修改手机号' : '确认' }}
    </button>
  </view>
</template>

<script lang="ts" setup>
import { ref, reactive, toRefs, getCurrentInstance } from 'vue'
import { onUnload, onLoad } from '@dcloudio/uni-app'
import { useIndex } from '@/api/my/my'
const { updatePhone, getPhoneCode } = useIndex()
const validPhoneNum = (str: string) => {
  // const valid_map = ['admin', 'editor']
  const conAir = /^(1)\d{10}$/
  // return valid_map.indexOf(str.trim()) >= 0
  return conAir.test(str)
}
const { proxy } = getCurrentInstance() as any
const TitleBarHeight = getApp().globalData.TitleBar_Height
const isLoading = ref(false)
const codeType = ref('primary')
const codeCons = ref('获取验证码')
const times = ref(60)
const timesSetInterval = ref()
const type = ref<string>('')
const data = reactive({
  form: {
    phone: '',
    captcha: '',
  },
  rules: {
    phone: {
      rules: [
        {
          required: true,
          errorMessage: '新手机号不能为空',
        },
        {
          format: 'number',
        },
        {
          validateFunction: function (rule, value, data, callback) {
            if (!validPhoneNum(value)) {
              callback('请输入正确的手机号')
            }
            return true
          },
        },
      ],
    },
    captcha: {
      rules: [
        {
          required: true,
          errorMessage: '验证码不能为空',
        },
      ],
    },
  },
})
const { form, rules } = toRefs(data)
// 获取验证码信息
const getCodeInfo = () => {
  const phoneJudge = validPhoneNum(form.value.phone)
  if (phoneJudge) {
    if (codeType.value == 'primary') {
      getPhoneCode(form.value.phone).then(() => {
        clearInterval(timesSetInterval.value)
        times.value = 60
        timesSetInterval.value = setInterval(() => {
          if (times.value > 0) {
            times.value--
            codeCons.value = times.value + ''
            codeType.value = 'default'
          } else {
            times.value = 0
            clearInterval(timesSetInterval.value)
            codeCons.value = '获取验证码'
            codeType.value = 'primary'
          }
        }, 1000)
      })
    }
  } else {
    getApp().toastShow('请输入正确的手机号')
  }
}
const submit = (ref) => {
  if (!isLoading.value) {
    proxy.$refs[ref].validate().then(() => {
      isLoading.value = true
      if (type.value == 'update') {
        updatePhone(form.value)
          .then(() => {
            getApp().toastShow('修改成功')
            setTimeout(function () {
              uni.navigateBack()
            }, 500)
          })
          .finally(() => {
            isLoading.value = false
          })
      }
    })
  }
}
onUnload(() => {
  clearInterval(timesSetInterval.value)
})

onLoad((data) => {
  type.value = data.type
  if (data.type == 'update') {
    uni.setNavigationBarTitle({
      title: '修改手机号',
    })
  } else {
    uni.setNavigationBarTitle({
      title: '联系电话',
    })
  }
})
</script>
<style>
page {
  background-color: #fff;
}
</style>
<style lang="scss" scoped>
.container {
  padding: 0 50rpx;

  :deep(.uni-forms) {
    padding-top: 10rpx;
  }

  :deep(.uni-forms-item__label) {
    display: none;
  }

  :deep(.uni-easyinput__content-input) {
    height: 92rpx;
  }

  :deep(.uni-forms-item__content) {
    display: flex;
    justify-content: space-between;
  }

  .code-but {
    width: 200rpx;
    height: 94rpx;
    line-height: 94rpx;
    margin-left: 32rpx;
    font-size: 28rpx;
    color: #fff;
    background-color: #000;
  }
}
</style>
