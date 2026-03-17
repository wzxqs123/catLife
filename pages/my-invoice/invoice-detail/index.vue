<template>
  <view class="container">
    <view class="invoice-detail-box-head">
      <view>电子发票:已发送</view>
      <view>
        <view>票据总额</view>
        <view class="right">{{ '$' + detail.bill }}</view>
      </view>
    </view>
    <view class="invoice-detail-box-middle">
      <view class="head">
        <view>增值税普通发票</view>
        <view class="head-right-title">电子</view>
      </view>
      <view class="invoice-detail-box-middle-gary">
        <view class="flex-item">
          <view class="flex-item-left">发票抬头</view>
          <view class="flex-item-right">
            <view>{{ detail.title }}</view>
            <view>税号:{{ detail.taxNumber }}</view>
          </view>
        </view>
        <view class="flex-item">
          <view class="flex-item-left">开票方</view>
          <view class="flex-item-right">{{ detail.drawer }}</view>
        </view>
      </view>
    </view>
    <view class="invoice-detail-box-bottom">
      <view>接收方式</view>
      <view @click="onMail">
        <view class="input-cn">
          <view class="label-text">邮箱地址</view>
          <view class="con">{{ query.mailBox || '请选择' }}</view>
          <view class="right-icon">
            <uni-icons type="right" size="16"></uni-icons>
          </view>
        </view>
      </view>
    </view>
    <view>
      <view class="footer">
        <view class="footer-button"><button @click="onSave">重发电子发票</button></view>
      </view>
    </view>
    <uni-popup ref="popup" type="bottom" background-color="white" style="height: 1000rpx">
      <view class="invoice-popup-box">
        <MailPage v-if="type === 'mail'" :mailList="mailList" @onAddMail="onAddMail" @onMailRadioChange="onMailRadioChange"></MailPage>
        <AddMail v-if="type === 'addMail'" @onBack="onBack"></AddMail>
      </view>
    </uni-popup>
    <uni-popup ref="msg" type="dialog">
      <uni-popup-dialog type="success" title="" :content="'确认重新发送电子发票至' + query.mailBox" :before-close="true" @confirm="dialogConfirm" @close="dialogClose" />
    </uni-popup>
  </view>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { MailParams } from '@/api/my/type'
import { useMail } from '@/api/my/mail'
import MailPage from '../add-invoice/mail/index.vue'
import AddMail from '../add-invoice/add-mail/index.vue'
import { useMyInvoice } from '@/api/my/my-invoice'
import { InvoiceDetail } from '@/api/my/type'

const popup = ref()
const msg = ref()
const type = ref<string>('')
const { mailPageList } = useMail()
const query = ref<MailParams>({
  mailBox: '',
  id: '',
})
const { invoiceDetail, invoiceResend } = useMyInvoice()
const detail = ref<InvoiceDetail>()
const mailList = ref<string[]>([])
const onMail = () => {
  mailPageList(query.value).then((result) => {
    mailList.value = result.rows
  })
  popup.value.open()
  type.value = 'mail'
}
const onAddMail = () => {
  type.value = 'addMail'
}
const onBack = () => {
  mailPageList(query.value).then((result) => {
    mailList.value = result.rows
  })
  type.value = 'mail'
}
const onMailRadioChange = (value: string) => {
  popup.value.close()
  query.value.mailBox = value
}
const onSave = () => {
  if (query.value.mailBox) {
    msg.value.open()
  } else {
    uni.showToast({
      icon: 'none',
      title: '邮箱不能为空',
      duration: 2000,
    })
  }
}
const dialogConfirm = () => {
  invoiceResend(query.value.id, query.value.mailBox).finally(() => {
    uni.showToast({
      title: '已重新发送成功',
      duration: 2000,
    })
    msg.value.close()
  })
}
const dialogClose = () => {
  msg.value.close()
}
onLoad((data) => {
  invoiceDetail(JSON.parse(data.item).id).then((result) => {
    detail.value = result.data
    detail.value.bill = JSON.parse(data.item).bill
    query.value.id = JSON.parse(data.item).id
  })
})
</script>
<style lang="scss" scoped>
.container {
  background-color: #f2f4f5;
  height: 100vh;
}

.invoice-detail-box-head {
  display: flex;
  justify-content: space-between;
  background-color: white;
  align-items: center;
  padding: 20rpx 20rpx;

  .right {
    color: #0000ff;
  }
}

.invoice-detail-box-middle {
  background-color: white;
  margin: 20rpx 0;
  padding: 20rpx 20rpx;

  .head {
    display: flex;
    flex-direction: row;
    align-items: center;
    background-color: white;
    height: 102rpx;

    &-right-title {
      margin-left: 20rpx;
      color: #0000ff;
      border: 1rpx solid #0000ff;
    }
  }

  &-gary {
    background-color: #f0f0f0;

    .flex-item {
      display: flex;
      justify-content: flex-start;
      align-items: center;

      &-left {
        flex: 0 0 30%;
      }

      &-right {
        flex-wrap: wrap;
        flex: 0 0 70%;
      }
    }
  }
}

.invoice-detail-box-bottom {
  background-color: white;
  padding: 20rpx 20rpx;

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

      text {
        color: #999999;
      }
    }

    .con {
      width: 370rpx;
      height: 102rpx;
      line-height: 102rpx;
    }

    .right-icon {
      position: absolute;
      right: 20rpx;
      top: 0;
      bottom: 0;
      margin: auto;
      height: 32rpx;
    }
  }
}

.invoice-popup-box {
  height: 600rpx;
}

.footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  background-color: white;

  &-button {
    margin: 40rpx 40rpx;
  }
}
</style>
