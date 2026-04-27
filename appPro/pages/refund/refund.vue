<template>
  <view class="refund-page">
    <!-- 商品信息 -->
    <view class="product-section">
      <view class="section-header">
        <text class="section-title">退款商品</text>
      </view>
      
      <view class="product-item">
        <image class="product-image" :src="product.image" mode="aspectFill" />
        <view class="product-info">
          <text class="product-name">{{ product.name }}</text>
          <view class="product-spec">
            <text class="spec-text">{{ product.spec }}</text>
          </view>
          <view class="product-footer">
            <view class="price-wrap">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ product.price }}</text>
            </view>
            <text class="product-quantity">x{{ product.quantity }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 退款类型 -->
    <view class="refund-type-section">
      <view class="section-header">
        <text class="section-title">退款类型</text>
      </view>
      
      <view class="type-list">
        <view 
          class="type-item" 
          :class="{ active: refundType === item.value }"
          v-for="item in refundTypes" 
          :key="item.value"
          @tap="selectRefundType(item.value)"
        >
          <view class="type-radio">
            <view class="radio-circle" :class="{ active: refundType === item.value }">
              <view class="radio-dot" v-if="refundType === item.value"></view>
            </view>
          </view>
          <view class="type-info">
            <text class="type-name">{{ item.name }}</text>
            <text class="type-desc">{{ item.desc }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 退款金额 -->
    <view class="refund-amount-section">
      <view class="section-header">
        <text class="section-title">退款金额</text>
      </view>
      
      <view class="amount-content">
        <view class="amount-row">
          <text class="amount-label">商品金额</text>
          <text class="amount-value">¥{{ product.price * product.quantity }}</text>
        </view>
        <view class="amount-row">
          <text class="amount-label">运费</text>
          <text class="amount-value">¥0.00</text>
        </view>
        <view class="amount-row total">
          <text class="amount-label">可退款金额</text>
          <view class="total-amount">
            <text class="price-symbol">¥</text>
            <text class="price-value">{{ refundAmount }}</text>
          </view>
        </view>
        
        <view class="refund-input-wrap">
          <text class="input-label">退款金额</text>
          <view class="input-wrap">
            <text class="input-prefix">¥</text>
            <input 
              class="refund-input" 
              type="digit" 
              v-model="refundAmount"
              placeholder="请输入退款金额"
              :maxlength="10"
            />
          </view>
        </view>
      </view>
    </view>

    <!-- 退款原因 -->
    <view class="refund-reason-section">
      <view class="section-header">
        <text class="section-title">退款原因</text>
        <text class="required-mark">*</text>
      </view>
      
      <view class="reason-list">
        <view 
          class="reason-item" 
          :class="{ active: selectedReason === item }"
          v-for="item in refundReasons" 
          :key="item"
          @tap="selectReason(item)"
        >
          <text class="reason-text">{{ item }}</text>
          <view class="reason-check" v-if="selectedReason === item">
            <text class="check-icon">✓</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 问题描述 -->
    <view class="refund-desc-section">
      <view class="section-header">
        <text class="section-title">问题描述</text>
      </view>
      
      <view class="desc-content">
        <textarea 
          class="desc-textarea" 
          v-model="refundDescription"
          placeholder="请详细描述您的问题（选填）"
          :maxlength="500"
        />
        <text class="char-count">{{ refundDescription.length }}/500</text>
      </view>
    </view>

    <!-- 上传凭证 -->
    <view class="upload-section">
      <view class="section-header">
        <text class="section-title">上传凭证</text>
        <text class="optional-mark">（选填）</text>
      </view>
      
      <view class="upload-content">
        <view class="image-list">
          <view 
            class="image-item" 
            v-for="(img, index) in uploadImages" 
            :key="index"
          >
            <image class="upload-image" :src="img" mode="aspectFill" />
            <view class="delete-btn" @tap="deleteImage(index)">
              <text class="delete-icon">✕</text>
            </view>
          </view>
          
          <view class="upload-btn" v-if="uploadImages.length < 3" @tap="uploadImage">
            <text class="upload-icon">+</text>
            <text class="upload-text">上传图片</text>
          </view>
        </view>
        
        <text class="upload-tip">最多上传3张图片，支持jpg、png格式</text>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="refund-info">
        <text class="info-label">预计退款</text>
        <view class="info-value">
          <text class="price-symbol">¥</text>
          <text class="price-number">{{ refundAmount }}</text>
        </view>
      </view>
      <view class="submit-btn" @tap="submitRefund">
        <text class="btn-text">提交申请</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderId: '',
      product: {
        id: 1,
        name: '智能血压计 精准测量 家用必备',
        image: '/static/images/product1.jpg',
        price: 199.00,
        spec: '标准版',
        quantity: 1
      },
      
      refundType: 'refund_only',
      refundTypes: [
        { name: '仅退款', value: 'refund_only', desc: '不退货，直接退款' },
        { name: '退货退款', value: 'return_refund', desc: '退货后退款' }
      ],
      
      refundAmount: '199.00',
      
      selectedReason: '',
      refundReasons: [
        '质量问题',
        '商品与描述不符',
        '发错货/漏发',
        '商品损坏',
        '不想要了',
        '其他原因'
      ],
      
      refundDescription: '',
      uploadImages: []
    }
  },
  onLoad(options) {
    this.orderId = options.orderId || ''
  },
  methods: {
    selectRefundType(type) {
      this.refundType = type
    },
    
    selectReason(reason) {
      this.selectedReason = reason
    },
    
    uploadImage() {
      uni.chooseImage({
        count: 3 - this.uploadImages.length,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          this.uploadImages = [...this.uploadImages, ...res.tempFilePaths]
        }
      })
    },
    
    deleteImage(index) {
      this.uploadImages.splice(index, 1)
    },
    
    submitRefund() {
      if (!this.selectedReason) {
        this.$utils.showToast('请选择退款原因')
        return
      }
      
      if (!this.refundAmount || parseFloat(this.refundAmount) <= 0) {
        this.$utils.showToast('请输入有效的退款金额')
        return
      }
      
      uni.showModal({
        title: '提示',
        content: '确定提交退款申请吗？',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showLoading('提交中...')
            
            setTimeout(() => {
              this.$utils.hideLoading()
              this.$utils.showToast('提交成功', 'success')
              
              setTimeout(() => {
                uni.navigateBack({
                  delta: 1
                })
              }, 1500)
            }, 1500)
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.refund-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 通用区块 */
.product-section,
.refund-type-section,
.refund-amount-section,
.refund-reason-section,
.refund-desc-section,
.upload-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.section-header {
  display: flex;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.required-mark {
  font-size: 30rpx;
  color: #f56c6c;
  margin-left: 8rpx;
}

.optional-mark {
  font-size: 24rpx;
  color: #909399;
  margin-left: 8rpx;
}

/* 商品信息 */
.product-item {
  display: flex;
  padding: 24rpx 30rpx;
}

.product-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  margin-right: 20rpx;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-name {
  font-size: 28rpx;
  color: #303133;
  line-height: 1.4;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.product-spec {
  background-color: #f5f7fa;
  padding: 6rpx 16rpx;
  border-radius: 8rpx;
  margin-bottom: 16rpx;
  align-self: flex-start;
}

.spec-text {
  font-size: 22rpx;
  color: #909399;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-wrap {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 24rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-value {
  font-size: 30rpx;
  color: #f56c6c;
  font-weight: bold;
}

.product-quantity {
  font-size: 26rpx;
  color: #909399;
}

/* 退款类型 */
.type-list {
  padding: 10rpx 0;
}

.type-item {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
}

.type-radio {
  margin-right: 20rpx;
}

.radio-circle {
  width: 40rpx;
  height: 40rpx;
  border: 2rpx solid #dcdfe6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio-circle.active {
  border-color: #1989fa;
}

.radio-dot {
  width: 20rpx;
  height: 20rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 50%;
}

.type-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.type-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
}

.type-desc {
  font-size: 24rpx;
  color: #909399;
  margin-top: 6rpx;
}

/* 退款金额 */
.amount-content {
  padding: 0 30rpx 30rpx;
}

.amount-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 0;
}

.amount-label {
  font-size: 26rpx;
  color: #606266;
}

.amount-value {
  font-size: 26rpx;
  color: #303133;
}

.amount-row.total {
  padding-top: 24rpx;
  padding-bottom: 30rpx;
  border-top: 1rpx solid #f5f7fa;
  margin-top: 10rpx;
}

.amount-row.total .amount-label {
  font-size: 28rpx;
  color: #303133;
  font-weight: bold;
}

.total-amount {
  display: flex;
  align-items: baseline;
}

.total-amount .price-symbol {
  font-size: 26rpx;
}

.total-amount .price-value {
  font-size: 36rpx;
}

.refund-input-wrap {
  display: flex;
  align-items: center;
}

.input-label {
  font-size: 28rpx;
  color: #606266;
  margin-right: 20rpx;
  width: 140rpx;
}

.input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  border: 1rpx solid #dcdfe6;
  border-radius: 8rpx;
  padding: 16rpx 20rpx;
}

.input-prefix {
  font-size: 30rpx;
  color: #303133;
  margin-right: 10rpx;
}

.refund-input {
  flex: 1;
  font-size: 30rpx;
  color: #303133;
}

/* 退款原因 */
.reason-list {
  padding: 10rpx 30rpx 20rpx;
}

.reason-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f5f7fa;
}

.reason-item:last-child {
  border-bottom: none;
}

.reason-text {
  font-size: 28rpx;
  color: #303133;
}

.reason-check {
  width: 40rpx;
  height: 40rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.check-icon {
  font-size: 24rpx;
  color: #ffffff;
}

/* 问题描述 */
.desc-content {
  padding: 20rpx 30rpx 30rpx;
}

.desc-textarea {
  width: 100%;
  height: 200rpx;
  border: 1rpx solid #dcdfe6;
  border-radius: 8rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #303133;
}

.char-count {
  display: block;
  text-align: right;
  font-size: 24rpx;
  color: #909399;
  margin-top: 10rpx;
}

/* 上传凭证 */
.upload-content {
  padding: 20rpx 30rpx 30rpx;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
}

.image-item {
  position: relative;
  width: 180rpx;
  height: 180rpx;
  margin-right: 20rpx;
  margin-bottom: 20rpx;
}

.upload-image {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}

.delete-btn {
  position: absolute;
  top: -16rpx;
  right: -16rpx;
  width: 40rpx;
  height: 40rpx;
  background-color: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-icon {
  font-size: 24rpx;
  color: #ffffff;
}

.upload-btn {
  width: 180rpx;
  height: 180rpx;
  border: 2rpx dashed #dcdfe6;
  border-radius: 12rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.upload-icon {
  font-size: 60rpx;
  color: #909399;
  margin-bottom: 10rpx;
}

.upload-text {
  font-size: 24rpx;
  color: #909399;
}

.upload-tip {
  display: block;
  font-size: 22rpx;
  color: #909399;
  margin-top: 20rpx;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.refund-info {
  display: flex;
  align-items: baseline;
}

.info-label {
  font-size: 28rpx;
  color: #606266;
}

.info-value {
  display: flex;
  align-items: baseline;
  margin-left: 10rpx;
}

.info-value .price-symbol {
  font-size: 26rpx;
}

.price-number {
  font-size: 40rpx;
  color: #f56c6c;
  font-weight: bold;
}

.submit-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 20rpx 60rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: 500;
}
</style>
