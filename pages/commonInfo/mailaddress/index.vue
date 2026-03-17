<template>
  <view class="container">
    <view class="mailaddress-head">
      <view class="mailaddress-head-button"> <button @click="onAdd">添加邮寄地址</button></view>
      <view class="mailaddress-head-button"> <button @click="">从微信选择</button></view>
    </view>
    <view v-for="(item, index) in data.rows" class="mailaddress-content" @click="onClick(item)">
      <view class="mailaddress-content-info">
        <view>{{ item.name }}</view>
        <view>{{ item.phone }}</view>
      </view>
      <view class="mailaddress-content-adress">
        <view>{{ item.adress }}</view>
        <uni-icons type="right" size="16"></uni-icons>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { useMailAddress } from '@/api/my/mailaddress'
import { onMounted, ref } from 'vue'
import { PageQuery } from '@/types/fetch'
const query = ref<PageQuery>({
  pageNum: 1,
  pageSize: 10,
})
const { getMailAddressPage, data } = useMailAddress()
const onAdd = () => {
  uni.navigateTo({
    url: '/pages/commonInfo/mailAddress/addMailAddress/index',
  })
}
const onClick = (item) => {
  uni.navigateTo({
    url: `/pages/commonInfo/mailAddress/editMailAddress/index?item=${JSON.stringify(item)}`,
  })
}
onMounted(() => {
  getMailAddressPage(query.value)
})
</script>
<style lang="scss" scoped>
.mailaddress-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10rpx;

  &-button {
    flex: 0 0 49%;
  }
}

.mailaddress-content {
  background-color: white;
  padding: 20rpx;
  margin-bottom: 10rpx;
}

.mailaddress-content-info {
  display: flex;
  justify-content: flex-start;

  view {
    padding-right: 10rpx;
  }
}

.mailaddress-content-adress {
  display: flex;
  justify-content: space-between;
}
</style>
