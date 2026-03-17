<template>
  <view class="container">
    <view class="set-box" @click="onHeader">
      <cell>头像</cell>
      <view class="set-box-right">
        <image :src="data.myInfo.img" mode="scaleToFill" style="width: 80rpx; height: 80rpx; border-radius: 50%" />
        <uni-icons type="right" size="16" />
      </view>
    </view>
    <view class="set-box" @click="linkToNickName(data.myInfo.nickName)">
      <cell>昵称</cell>
      <view class="set-box-right">
        <view>{{ data.myInfo.nickName }}</view>
        <uni-icons type="right" size="16" />
      </view>
    </view>
    <view class="set-box" @click="popup.open()">
      <cell>性别</cell>
      <view class="set-box-right">
        {{ gender?.find((item) => item.value == data.myInfo?.sex)?.text }}
        <uni-icons type="right" size="16" />
      </view>
    </view>
    <view class="set-box" @click="linkToPhone">
      <cell>手机号</cell>
      <view class="set-box-right">
        <view>{{ data.myInfo.phone }}</view>
        <uni-icons type="right" size="16" />
      </view>
    </view>

    <uni-popup ref="popup" background-color="#fff">
      <view class="popup-header">选择性别</view>
      <view class="popup-check">
        <uni-data-checkbox v-model="data.myInfo.sex" @change="onChange" :localdata="gender"> </uni-data-checkbox>
      </view>
    </uni-popup>
  </view>
</template>
<script lang="ts" setup>
import { onShow } from '@dcloudio/uni-app'
import { useIndex } from '@/api/my/my'
import { useDict } from '@/utils/dict/dict'
import { ref } from 'vue'
const { getInfo, centerUpdate, getputurl, data } = useIndex()
const gender = ref([])
const popup = ref(null)
const dictGender = useDict('sys_user_gender')

dictGender.value?.sys_user_gender.forEach((item) => {
  gender.value.push({
    value: item.dictValue,
    text: item.dictLabel,
  })
})
const onHeader = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    success(res) {
      const file = res.tempFiles[0]
      imgUpload(file)
    },
  })
}
const imgUpload = (file) => {
  getputurl({
    bucketName: 'hx-lynx-loki-log-trunk',
    contentType: file.fileType + '/',
    httpMethod: 'PUT',
    key: 'img/' + file.name,
  }).then((url) => {
    const reader = new FileReader()
    reader.onload = function (e) {
      uni.request({
        method: 'PUT',
        url: url.data,
        data: e.target.result,
        header: {
          'Content-Type': file.fileType + '/',
        },
      })
    }
    reader.readAsArrayBuffer(file)
    const data = url.data.substring(0, url.data.indexOf('?'))
    centerUpdate(data).then(() => {
      getInfo()
      uni.showToast({
        title: '修改成功',
      })
    })
  })
}
const linkToNickName = (name: string) => {
  uni.navigateTo({
    url: `/pages/my-set/nickname?name=${name || ''}`,
  })
}
const linkToPhone = () => {
  uni.navigateTo({
    url: '/pages/my-set/phone?type=update',
  })
}
const onChange = () => {
  centerUpdate({
    sex: data.myInfo.sex,
  }).then(() => {
    getInfo()
    popup.value.close()
    uni.showToast({
      title: '性别修改成功',
    })
  })
}
onShow(() => {
  getInfo()
})
</script>
<style lang="scss" scoped>
.set-box {
  display: flex;
  justify-content: space-between;
  margin: 0 20rpx;
  padding: 40rpx 20rpx;
  align-items: center;

  &-right {
    display: flex;
    align-items: center;
  }
}

.set-footer {
  position: absolute;
  bottom: 40rpx;
  left: 50%;
  transform: translate(-50%, 0);
}

.container {
  background-color: #fff;
  &-list {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10rpx;

    &-avatar {
      display: flex;
      align-items: center;
      color: #808080;
    }
  }
  .popup {
    width: 600rpx;
    height: 300rpx;

    &-header {
      color: #fff;
      font-size: 30rpx;
      font-weight: bold;
      text-align: center;
      padding: 20rpx;
      background-color: #000;
    }

    &-check {
      margin: 50rpx;
    }
  }

  &-btn {
    margin-top: 20vh;
    text-align: center;

    & > text {
      padding: 10rpx;
    }
  }
}
</style>
