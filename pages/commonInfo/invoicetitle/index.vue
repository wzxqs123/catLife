<template>
  <view class="container">
    <view class="invoicetitle-head">
      <view class="invoicetitle-head-button"> <button @click="onAdd">添加发票抬头</button></view>
      <view class="invoicetitle-head-button"> <button @click="">从微信选择</button></view>
    </view>
    <view v-for="(item, index) in data.rows" class="invoicetitle-content" @click="() => onClick(item)">
      <view class="invoicetitle-content-info">
        <view>{{ item.title }}</view>
      </view>
      <view class="invoicetitle-content-adress">
        <view>{{ item.type }}</view>
        <uni-icons type="right" size="16"></uni-icons>
      </view>
      <view>{{ item.taxNumber }}</view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { useInvoiceTitle } from '@/api/my/invoicetitle'
import { onMounted, ref } from 'vue'
import { PageQuery } from '@/types/fetch'

const query = ref<PageQuery>({
  pageNum: 1,
  pageSize: 10,
})
const { invoiceTitlePage, data } = useInvoiceTitle()
const onAdd = () => {
  uni.navigateTo({
    url: '/pages/commonInfo/invoiceTitle/addInvoiceTitle/index',
  })
}
const onClick = (item) => {
  console.log(item)
  uni.navigateTo({
    url: `/pages/commonInfo/invoiceTitle/editInvoiceTitle/index?data=${JSON.stringify(item)}`,
  })
}
onMounted(() => {
  invoiceTitlePage(query.value)
})
</script>
<style lang="scss" scoped>
.invoicetitle-head {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10rpx;

  &-button {
    flex: 0 0 49%;
  }
}

.invoicetitle-content {
  background-color: white;
  padding: 20rpx;
  margin-bottom: 10rpx;
}

.invoicetitle-content-info {
  display: flex;
  justify-content: flex-start;

  view {
    padding-right: 10rpx;
  }
}

.invoicetitle-content-adress {
  display: flex;
  justify-content: space-between;
}
</style>
