<template>
  <view @click="showpop">
    {{ citytext || (props.province && props.province + '' + props.city + '' + props.area) || '请选择省、市、区、县' }}
  </view>
  <uni-popup id="addressPopup" ref="addressPopup" type="bottom" background-color="white">
    <picker-view :value="region" @change="bindChange">
      <picker-view-column class="picker-view2">
        <view class="f-center" v-for="(item, index) in citylist" :key="index">{{ item.name }} </view>
      </picker-view-column>
      <picker-view-column v-if="citylist[region[0]]" class="picker-view2">
        <view class="f-center" v-for="(item, index) in citylist[region[0]]?.children" :key="index">
          {{ item.name }}
        </view>
      </picker-view-column>
      <picker-view-column v-if="citylist[region[0]]" class="picker-view2">
        <view class="f-center" v-for="(item, index) in citylist[region[0]]?.children[region[1]]?.children" :key="index">
          {{ item.name }}
        </view>
      </picker-view-column>
    </picker-view>
    <view style="width: 100%" class="btn-Block f-center">
      <view class="btn-left f-center" @click="onCancel">取消</view>
      <view class="btn-right f-center" @click="onSubmit">确定</view>
    </view>
  </uni-popup>
</template>
<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'
import address from './address.json'
const props = defineProps<{
  province: string
  city: string
  area: string
}>()
const region = ref<number[]>([0, 0, 0])
const citylist = ref<any[]>(address)
const citytext = ref<string>()
const addressPopup = ref()
const emit = defineEmits<{
  (e: 'onSubmit'): void
}>()

const showpop = () => {
  addressPopup.value.open()
}
const bindChange = (e) => {
  region.value = e.detail.value
}
const onCancel = () => {
  addressPopup.value.close()
}
const onSubmit = () => {
  citytext.value = citylist.value[region.value[0]].name + ' ' + citylist.value[region.value[0]].children[region.value[1]].name + ' ' + citylist.value[region.value[0]].children[region.value[1]].children[region.value[2]].name
  emit('onSubmit', citytext.value[0], citytext.value[1], citytext.value[2])
  addressPopup.value.close()
}
watch(
  () => props.province,
  () => {
    console.log(props.province, props.city, props.area)
    address.map((item, index) => {
      if (item.name === props.province) {
        region.value[0] = index
        item.children.forEach((itemChild, childIndex) => {
          if (itemChild.name === props.city) {
            region.value[1] = childIndex
            itemChild.children.forEach((r, rIndex) => {
              if (r.name === props.area) {
                region.value[2] = rIndex
              }
            })
          }
        })
        return region.value
      }
    })
  },
  {
    immediate: true,
  }
)
</script>
<style lang="scss" scoped>
.f-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.btn-Block {
  width: 100%;
  background-color: rgba(255, 255, 255, 1);
  padding: 25rpx;
  height: 230rpx;

  .btn-left {
    width: 250rpx;
    height: 80rpx;
    border-radius: 10rpx;
    color: rgba(0, 189, 0, 0.8);
    background-color: rgba(170, 255, 255, 1);
    background-image: linear-gradient(to top right, rgba(241, 240, 240, 1), rgba(238, 238, 238, 1));
    margin-right: 30rpx;
  }

  .btn-right {
    width: 250rpx;
    height: 80rpx;
    border-radius: 10rpx;
    color: rgba(255, 255, 250, 1);
    background-color: rgba(195, 195, 0, 1);
    background-image: linear-gradient(to top right, rgba(0, 180, 0, 0.8), rgba(0, 188, 0, 0.8));
  }

  .changePopup {
    background: rgba(149, 149, 149, 0.5) !important;
  }
}

.picker-view {
  background-color: #fffefd;
}

picker-view {
  width: 100%;
  height: 600rpx;
}
</style>
