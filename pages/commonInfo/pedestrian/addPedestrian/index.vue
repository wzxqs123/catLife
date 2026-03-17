<template>
  <view class="container">
    <view class="title">姓名</view>
    <view class="box">
      <view class="input-cn">
        <view class="label-text">中文姓名</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="与证件保持一致" v-model="data.formData.nameCn" />
      </view>
      <view class="input-cn">
        <view class="label-text">手机号码</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="填写手号码（选填）" v-model="data.formData.iphone" />
      </view>
      <view class="input-cn" v-if="certificateList.includes('护照')">
        <view class="label-text">英文姓</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="填写英文姓" v-model="data.formData.surname" />
      </view>
      <view class="input-cn" v-if="certificateList.includes('护照')">
        <view class="label-text">英文名</view>
        <input class="con" type="text" placeholder-style="color:#999" placeholder="填写英文名" v-model="data.formData.ename" />
      </view>
      <view class="input-cn" v-if="certificateList.includes('护照')" @click="onNationChange">
        <view class="label-text">国籍</view>
        <view class="con">{{ data.formData.nationality || '请选择国籍' }}</view>
        <view class="right-icon"></view>
        <view class="right-icon"></view>
      </view>
      <view class="input-cn" v-if="certificateList.includes('护照')">
        <view class="label-text">性别</view>
        <view class="con">
          <radio-group @change="onRadioChange">
            <label style="margin-right: 20rpx">
              <radio :value="0">男</radio>
            </label>
            <label style="margin-right: 20rpx">
              <radio :value="1">女</radio>
            </label>
          </radio-group>
        </view>
      </view>
      <view class="input-cn" v-if="certificateList.includes('护照')">
        <view class="label-text">出生日期</view>
        <view class="con"><DatePicker name="请选择出生日期" @bindDateChange="onBindDateChange" type="出生日期" :date="data.formData.birthDate"></DatePicker> </view>
      </view>
    </view>
    <view class="title">证件</view>
    <view class="box">
      <view v-for="(item, index) in certificateList">
        <view class="input-cn">
          <view class="label-text flex"> <Certificate :certificateList="certificateList" :title="item" @bindPickerChange="(value, type) => bindPickerChange(value, type, index)"></Certificate> <view class="left-icon"></view></view>
          <input class="con" type="text" placeholder-style="color:#999" placeholder="与证件保持一致" v-model="data.formData[CertificateType[item]]" />
          <view class="right-delete-icon" v-if="certificateList.length > 1" @click="onDelete(index)">
            <uni-icons type="trash-filled" size="24" />
          </view>
        </view>
        <view class="input-cn">
          <view class="label-text">证件有效期<text>（选填）</text></view>
          <view class="right-box">
            <view class="con" style="width: 100%"><DatePicker name="如证件长期有效，无须填写" @bindDateChange="onBindDateChange" :date="data.formData[CertificateType[item] + 'ValidDate']" :type="item"></DatePicker> </view>
            <view class="right-icon"></view>
          </view>
        </view>
      </view>
      <view class="input-cn">
        <view class="add-certificates">
          <Certificate :isState="true" boxHeight="51" @bindPickerChange="bindPickerChange"></Certificate>
        </view>
      </view>
    </view>
    <view class="set">
      <text>设置为本人</text>
      <switch :checked="data.formData.isMyself === 1" color="#0bc071" style="transform: scale(0.7)" @change="onCheck" />
    </view>
    <view class="attestation-info"><checkbox style="transform: scale(0.7)" />我已阅读并同意授权以上信息用于产品预订及相关信息通知</view>
    <view class="footer"> <button @click="onSave">保存</button></view>
  </view>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import Certificate from '@/components/certificate'
import DatePicker from '@/components/date-picker'
import { pedestrianAdd } from '@/api/my/pedestrian'
import { onShow } from '@dcloudio/uni-app'
enum CertificateType {
  '身份证' = 'idNumber',
  '护照' = 'passport',
  '驾照' = 'driversLicense',
  '军人证' = 'soldier',
  '回乡证' = 'returnHome',
  '台胞证' = 'taiwanCompatriots',
  '港澳通行证' = 'hkMacaoPass',
  '台湾通行证' = 'taiwanLive',
  '国际海员证' = '',
  '港澳居民居住证' = 'hkMacaoPassValidDate',
  '其他' = 'other',
}

const certificateList = ref<string>(['身份证'])
const data = ref({
  formData: {
    name: '',
    phone: '',
    idNumber: '',
    idNumValidDate: '',
    surname: '',
    ename: '',
    sex: 0,
    nationality: '',
    birthDate: '',
    passport: '',
    passportValidDate: '',
    driversLicense: '',
    driversLicenseValidDate: '',
    soldier: '',
    soldierValidDate: '',
    returnHome: '',
    returnHomeValidDate: '',
    taiwanCompatriots: '',
    taiwanCompatriotsValidDate: '',
    hkMacaoPass: '',
    hkMacaoPassValidDate: '',
    taiwanLive: '',
    taiwanLiveValidDate: '',
    other: '',
    otherValidDate: '',
    isMyself: 0,
  },
})
const onDelete = (index: number) => {
  certificateList.value.splice(index, 1)
  console.log(certificateList.value)
}
const onBindDateChange = (value: string, type: string) => {
  if (value) {
    if (type === '出生日期') {
      data.value.formData.birthDate = value
    } else if (type === '身份证') {
      data.value.formData.idNumValidDate = value
    } else if (type === '护照') {
      data.value.formData.passportValidDate = value
    } else if (type === '驾照') {
      data.value.formData.driversLicenseValidDate = value
    } else if (type === '军人证') {
      data.value.formData.soldierValidDate = value
    } else if (type === '回乡证') {
      data.value.formData.returnHomeValidDate = value
    } else if (type === '台胞证') {
      data.value.formData.taiwanCompatriotsValidDate = value
    } else if (type === '港澳通行证') {
      data.value.formData.hkMacaoPassValidDate = value
    } else if (type === '台湾通行证') {
      data.value.formData.taiwanLiveValidDate = value
    } else if (type === '国际海员证') {
      data.data.value.formData.idNumValidDate = value
    } else if (type === '港澳居民居住证') {
      data.value.formData.idNumValidDate = value
    } else if (type === '其他') {
      data.value.formData.otherValidDate = value
    }
  }
}
const bindPickerChange = (value: string, isState: boolean, index: number) => {
  console.log(index)
  if (certificateList.value.includes(value)) {
    uni.showToast({
      icon: 'none',
      title: '你选择过这类型',
      mask: true,
    })
  } else {
    if (isState) {
      certificateList.value.push(value)
    } else {
      certificateList.value[index] = value
    }
  }
}
const onRadioChange = (evt) => {
  data.value.formData.sex = evt.detail.value
}
const onCheck = (event) => {
  data.value.formData.isMyself = event.detail.value ? 1 : 0
}
const onNationChange = () => {
  uni.navigateTo({ url: '/pages/commonInfo/pedestrian/nation/index' })
}
const onSave = () => {
  pedestrianAdd(data.value.formData).then(() => {
    uni.showToast({
      title: '保存成功',
      icon: 'success',
      mask: true,
    })
  })
}
onShow((obj) => {
  if (obj?.name) {
    data.value.formData.nationality = obj.name
  }
})
</script>

<style lang="scss" scoped>
$main-color-green: #0bc071;
.container {
  background-color: #edf1f4;
  .title {
    font-weight: bold;
    font-size: 32rpx;
    padding: 20rpx 20rpx;
  }
  .box {
    border-radius: 8rpx;
    background: #ffffff;
    .name {
      display: flex;
      align-items: center;
      .con {
        font-weight: bold;
        line-height: 44rpx;
        font-size: 32rpx;
        padding: 10rpx;
      }
      .question-mark {
        width: 28rpx;
        height: 28rpx;
        margin-left: 14rpx;
        background: url('https://mpres.hoimore.com/elong/question-mark.png') center center no-repeat;
        background-size: contain;
      }
    }
    .input-cn {
      position: relative;
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #e1e1e1;
      font-size: 28rpx;
      .label-text {
        width: 140rpx;
        margin-right: 80rpx;
        line-height: 40rpx;
        margin-left: 20rpx;
        text {
          color: #999999;
        }
      }
      .right-box {
        display: flex;
        justify-content: space-between;
        flex: 1;
      }
      .flex {
        display: flex;
      }
      .con {
        height: 102rpx;
        line-height: 102rpx;
      }
      .left-icon {
        margin: auto;
        width: 18rpx;
        height: 32rpx;
        background: url('https://mpres.hoimore.com/elong/arrow-right.png') center center no-repeat;
        background-size: contain;
      }
      .right-delete-icon {
        position: absolute;
        right: 10rpx;
        top: 0;
        bottom: 0;
        margin: auto;
        height: 32rpx;
      }
      .right-icon {
        position: absolute;
        right: 10rpx;
        top: 0;
        bottom: 0;
        margin: auto;
        width: 18rpx;
        height: 32rpx;
        background: url('https://mpres.hoimore.com/elong/arrow-right.png') center center no-repeat;
        background-size: contain;
      }
      .add-certificates {
        width: 100%;
        height: 102rpx;
        background: url('https://mpres.hoimore.com/elong/add-certificates.png') center center no-repeat;
        background-size: 26.3%;
      }
    }
  }
  .set {
    margin-top: 52rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 88rpx;
    padding: 0 42rpx 0 20rpx;
    border-radius: 8rpx;
    background: #ffffff;
    line-height: 88rpx;
    font-size: 28rpx;
  }
  .attestation-info {
    padding: 10rpx 10rpx;
    color: #ababae;
    font-size: 24rpx;
  }
  .footer {
    // position: absolute;
    // bottom: 40rpx;
    // width: 100%;
    // left: 50%;
    // transform: translate(-50%, 0);
  }
}
</style>
