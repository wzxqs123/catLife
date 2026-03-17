<template>
  <view class="container">
    <view class="add-invoice-item">
      <view class="title-h2">01 选择发票类型</view>
      <view class="head">
        <view>增值税普通发票</view>
        <view class="head-right-title">电子</view>
      </view>
    </view>
    <view class="add-invoice-item" @click="onRise">
      <view class="title-h2">02 选择抬头</view>
      <view>
        <view class="input-cn">
          <view class="label-text">抬头</view>
          <view class="con">{{ query.title || '请选择' }}</view>
          <view class="right-icon">
            <uni-icons type="right" size="16"></uni-icons>
          </view>
        </view>
      </view>
    </view>
    <view class="add-invoice-item" @click="onMail">
      <view class="title-h2">03 选择邮箱</view>
      <view>
        <view class="input-cn">
          <view class="label-text">邮箱</view>
          <view class="con">{{ query?.mailbox || '请选择' }}</view>
          <view class="right-icon">
            <uni-icons type="right" size="16"></uni-icons>
          </view>
        </view>
      </view>
    </view>
    <view class="footer">
      <view
        ><span>票据总额 </span> <span class="footer-title">{{ '¥' + query.bill }}</span>
      </view>
      <view class="footer-submit"> <button @click="onSubmit">提交</button></view>
    </view>
  </view>
  <uni-popup ref="popup" type="bottom" background-color="white" style="height: 1000rpx">
    <view class="invoice-popup-box">
      <InvoiceTitle v-if="type === 'invoice'" :data="data" @onClose="onClose" @onTitleRadioChange="onTitleRadioChange" @onAddInvoiceTitle="onAddInvoiceTitle" @onEditInvoiceTitle="onEditInvoiceTitle"> </InvoiceTitle>
      <AddInvoiceTitle v-if="type === 'addInvoiceTitle'" @onBackAddInvoiceTitle="onBackAddInvoiceTitle"></AddInvoiceTitle>
      <EditInvoiceTitle v-if="type === 'editInvoiceTitle'" :editInvoiceEdit="editInvoiceEdit" @onEditInvoiceBack="onEditInvoiceBack"></EditInvoiceTitle>
      <MailPage v-if="type === 'mail'" :mailList="mailList" @onAddMail="onAddMail" @onMailRadioChange="onMailRadioChange" @onMailClose="onMailClose"></MailPage>
      <AddMail v-if="type === 'addMail'" @onBack="onBack"></AddMail>
    </view>
  </uni-popup>
</template>
<script lang="ts" setup>
import { ref } from 'vue'
import { useMail } from '@/api/my/mail'
import { onLoad } from '@dcloudio/uni-app'
import { InvoiceAddQuery } from '@/api/my/type'
import InvoiceTitle from './invoice-title/index.vue'
import { useInvoiceTitle } from '@/api/my/invoicetitle'
import { useMyInvoice } from '@/api/my/my-invoice'
import EditInvoiceTitle from './edit-invoice-title/index.vue'
import AddInvoiceTitle from './add-invoice-title/index.vue'
import MailPage from './mail/index.vue'
import AddMail from './add-mail/index.vue'

const query = ref<InvoiceAddQuery>({ mailbox: '' })
const popup = ref()
const type = ref<string>('')
const mailList = ref<string[]>([])
const editInvoiceEdit = ref({})
const { mailPageList } = useMail()
const { invoiceTitlePage, data } = useInvoiceTitle()
const { invoiceAdd } = useMyInvoice()
onLoad((data) => {
  query.value.bill = JSON.parse(data.item).bill
  query.value.id = JSON.parse(data.item).id
})
const onRise = () => {
  invoiceTitlePage(query.value)
  popup.value.open()
  type.value = 'invoice'
}
const onMail = () => {
  mailPageList(query.value).then((result) => {
    mailList.value = result.rows
  })
  popup.value.open()
  type.value = 'mail'
}
const onClose = () => {
  popup.value.close()
}
const onAddInvoiceTitle = () => {
  type.value = 'addInvoiceTitle'
}
const onEditInvoiceTitle = (item) => {
  editInvoiceEdit.value = item
  type.value = 'editInvoiceTitle'
}
const onAddMail = () => {
  type.value = 'addMail'
}
const onMailClose = () => {
  popup.value.close()
}
const onBack = () => {
  mailPageList(query.value).then((result) => {
    mailList.value = result.rows
  })
  type.value = 'mail'
}
const onEditInvoiceBack = () => {
  invoiceTitlePage(query.value)
  type.value = 'invoice'
}
const onBackAddInvoiceTitle = () => {
  invoiceTitlePage(query.value)
  type.value = 'invoice'
}

const onMailRadioChange = (value: string) => {
  query.value.mailbox = value
  popup.value.close()
}
const onTitleRadioChange = (value) => {
  query.value.invoiceTitleId = value.taxNumber
  query.value.title = value.title
  popup.value.close()
}
const onSubmit = () => {
  invoiceAdd(query.value).then(() => {
    uni.showToast({
      title: '操作成功',
      duration: 2000,
    })
  })
}
</script>
<style lang="scss" scoped>
.container {
  background-color: #f2f4f5;
  height: 100vh;

  .add-invoice-item {
    padding: 20rpx 0;

    .head {
      display: flex;
      flex-direction: row;
      align-items: center;
      font-size: 28rpx;
      background-color: white;
      padding-left: 20rpx;
      height: 102rpx;

      &-right-title {
        margin-left: 20rpx;
        color: #0000ff;
        border: 1rpx solid #0000ff;
      }
    }

    .title-h2 {
      font-size: 36rpx;
      font-weight: bold;
      padding-bottom: 20rpx;
      padding-left: 20rpx;
    }

    .input-cn {
      position: relative;
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #e1e1e1;
      background-color: white;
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

  .footer {
    position: absolute;
    bottom: 20rpx;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20rpx 20rpx;
    background-color: white;

    &-title {
      color: #0000ff;
    }

    &-submit {
      flex: 0 0 20%;
    }

    button {
      width: 100%;
      font-size: 28rpx;
      padding-left: 0;
      padding-right: 0;
    }
  }
}
.invoice-popup-box {
  height: 600rpx;
}
</style>
