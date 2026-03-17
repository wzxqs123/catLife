<template>
  <view class="container">
    <button @click="onAdd">添加出行人</button>
    <view v-for="item in list" class="common-box-view">
      <view class="common-box-view-item" @click="onEdit(item)">
        <view>
          <view
            >{{ item.name + `${'  ' + item.surname}` }} <span class="tag"> {{ `${item.isMyself && item.isMyself === 0 ? '  不是本人' : '  本人'}` }}</span>
          </view>
          <view>手机号: {{ item.phone }}</view>
          <view>身份证: {{ item.idNumber }}</view>
        </view>
        <uni-icons type="right" size="16"></uni-icons>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { usePedestrianPage } from '@/api/my/pedestrian'
import { PageQuery } from '@/types/fetch'

const query = ref<PageQuery>({
  pageNum: 1,
  pageSize: 10,
})
const list = ref([])

onMounted(() => {
  usePedestrianPage(query.value).then((result) => {
    list.value = result.rows
  })
})
const onAdd = () => {
  uni.navigateTo({
    url: '/pages/commonInfo/pedestrian/addPedestrian/index',
  })
}
const onEdit = (item) => {
  uni.navigateTo({
    url: `/pages/commonInfo/pedestrian/editPedestrian/index?detail=${JSON.stringify(item)}`,
  })
}
</script>
<style lang="scss" scoped>
.container {
  .common-box {
    &-view {
      margin-top: 10rpx;

      &-item {
        display: flex;
        background-color: white;
        justify-content: space-between;
        align-items: center;
        padding: 10rpx 10rpx;

        .tag {
          border: 1rpx solid #f59a23;
          color: #f59a23;
          font-size: 28rpx;
        }
      }
    }
  }
}
</style>
