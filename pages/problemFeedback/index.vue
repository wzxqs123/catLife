<template>
	<view class="container">
		<view class="problems-form">
			<view class="form-item">
				<view class="tit">酒店问题</view>
				<uni-data-checkbox mode="tag" multiple v-model="data.formData.hotelProblems" :localdata="problemsList" selectedTextColor="#fff" textColor="#333333" selectedColor="#0bc071" backgroundColor="#F2F2F2" :map="{text:'nameCn',value:'id'}"></uni-data-checkbox>
			</view>
			<view class="form-item">
				<view class="tit">疫情退款或者其他原因</view>
				<view class="other-reasons">
					<textarea v-model="data.formData.otherReasons" placeholder-style="color:#999;" placeholder="请描述您遇到的问题或建议，如您酒店产品以预约需改期，请告知您预约入住时间及需修改时间~" class="other-reasons-con" :maxlength="200" />
					<text class="con-length">{{data.formData.otherReasons.length}}/200</text>
				</view>
			</view>
			<view class="form-item">
				<view class="tit">添加图片（选填）</view>
				<uni-file-picker 
					v-model="data.formData.picLIst"
					title="最多选择4张图片"
					file-mediatype="image"
					mode="grid"
					file-extname="png,jpg"
					:limit="4"
					:auto-upload="false"
					:image-styles="imageStyles"
					@select="select"
					@delete="del"
				></uni-file-picker>
			</view>
			<view class="form-item">
				<view class="outer-layer">
					<view class="iphone-icon"></view>
					<input class="input-num" type="number" placeholder-style="color:#999" placeholder="请输入手机号" v-model="data.formData.iphone" :maxlength="11" />
				</view>
			</view>
			<view class="form-item">
				<view class="outer-layer">
					<view class="order-icon"></view>
					<input class="input-num" type="text" placeholder-style="color:#999" placeholder="请选择相关订单" v-model="data.formData.order" disabled />
				</view>
			</view>
			<view class="sub-but">提交</view>
		</view>
	</view>
</template>

<script lang="ts" setup>
	import { ref, reactive, toRefs, computed } from 'vue'
	import store from '@/store'
	import { getputurl } from '@/api/index'
	const t = computed(() => store.getters.t)
	const data = reactive({
		formData: {
			hotelProblems: [],
			otherReasons: '',
			picLIst: [],
			iphone: '',
			order: ''
		}
	})
	const { formData } = toRefs(data)
	const problemsList = ref([
		{
			nameCn: '房源库存',
			id: 0
		},
		{
			nameCn: '假日补差',
			id: 1
		},
		{
			nameCn: '酒店环境',
			id: 2
		},
		{
			nameCn: '售后退款',
			id: 3
		},
		{
			nameCn: '预约入住',
			id: 4
		},
		{
			nameCn: '页面信息不准确',
			id: 5
		}
	])
	const imageStyles = {
		width: '180rpx',
		height: '180rpx',
		border:{
			color: "#E1E1E1",
			width: '1px',
			style: 'dashed',
			radius: '8rpx'
		}
	}
	const select = (e) => {
		console.log('选择文件：',e)
		e.tempFiles.forEach(item => {
			const img = {
				"name": item.name,
				"extname": item.extname,
				"fileType": item.fileType,
				"url": item.path,
			}
			imgUpload(img)
			data.formData.picLIst.push(img)
		})
	}
	const del = (e) => {
		console.log('删除文件：',e)
		data.formData.picLIst.forEach((item, i) => {
			if (e.tempFile.name === item.name) {
				data.formData.picLIst.splice(i, 1); 
				return
			}
		})
	}
	const imgUpload = (file) => {
		let fileUrl = ''
		getputurl({
			bucketName: 'hx-gy-hotel-img',
			contentType: file.fileType + '/' + file.extname,
			httpMethod: 'PUT',
			key: 'img/' + file.name
		}).then(url => {
			fileUrl = url.split('?').shift() || ''
			uni.getFileSystemManager().readFile({
				filePath: file.url,
				success:({data: fileRaw})=> {
					uni.request({
						method: 'PUT',
						url,
						data: fileRaw,
						header: {
							'Content-Type': file.fileType + '/' + file.extname,
						},
						success: (res) => {
							data.formData.picLIst.forEach((item, i) => {
								if (file.name === item.name) {
									data.formData.picLIst[i].url = fileUrl
									return
								}
							})
						},
						fail: (res) => {
							data.formData.picLIst.forEach((item, i) => {
								if (file.name === item.name) {
									data.formData.picLIst.splice(i, 1)
									return
								}
							})
						}
					})
				}
			})
		})
	}
</script>
<style lang="scss" scoped>
	$main-color-green: #0bc071;
	.container {
		.problems-form {
			padding: 40rpx 28rpx 70rpx;
			.form-item {
				padding-bottom: 40rpx;
				.tit {
					margin-bottom: 50rpx;
					line-height: 50rpx;
					font-size: 36rpx;
				}
				:deep(.checklist-group) {
					margin-left: -28rpx;
					.checklist-box {
						width: 212rpx;
						height: 70rpx;
						padding: 0;
						margin-top: 0;
						margin-left: 28rpx;
						margin-right: 0;
						margin-bottom: 20rpx;
						border: none;
						text-align: center;
						line-height: 70rpx;
						border-radius: 32rpx;
						.checklist-content {
							justify-content: center;
							.checklist-text {
								color: #333;
								font-size: 28rpx;
								line-height: 70rpx;
							}
						}
					}
				}
				.other-reasons {
					position: relative;
					.other-reasons-con {
						display: block;
						width: 630rpx;
						height: 284rpx;
						padding: 30rpx;
						line-height: 40rpx;
						font-size: 28rpx;
						border-radius: 8rpx;
						background: #F2F2F2;
					}
					.con-length {
						position: absolute;
						bottom: 30rpx;
						right: 30rpx;
						height: 40rpx;
						line-height: 40rpx;
						font-size: 28rpx;
						color: #999;
					}
				}
				:deep(.uni-file-picker__header) {
					padding-top: 0;
				}
				:deep(.icon-add) {
					width: 74rpx;
					height: 5rpx;
					background-color: #999;
				}
				.outer-layer {
					display: flex;
					align-items: center;
					height: 96rpx;
					padding: 0 30rpx;
					border-radius: 8rpx;
					box-sizing: border-box;
					border: 2rpx solid #E1E1E1;
					.iphone-icon {
						height: 44rpx;
						background: url("https://mpres.hoimore.com/elong/phone-icon.png") 0 center no-repeat;
						background-size: contain;
					}
					.order-icon {
						height: 36rpx;
						background: url("https://mpres.hoimore.com/elong/problemFeedback-order.png") 0 center no-repeat;
						background-size: contain;
					}
					.iphone-icon, .order-icon {
						width: 40rpx;
						margin-right: 50rpx;
					}
					.input-num {
						width: 540rpx;
						height: 96rpx;
						line-height: 96rpx;
						font-size: 36rpx;
					}
				}
			}
			.sub-but {
				height: 82rpx;
				margin-top: 20rpx;
				border-radius: 41rpx;
				background: #6ECA77;
				line-height: 82rpx;
				text-align: center;
				font-size: 32rpx;
				color: #fff;
			}
		}
	}
</style>
