<template>
  <view class="payment-page">
    <!-- 支付金额 -->
    <view class="amount-section">
      <text class="amount-label">{{ paymentType === 'points' ? '积分兑换' : '支付金额' }}</text>
      <view class="amount-value">
        <text class="amount-symbol" v-if="paymentType !== 'points'">¥</text>
        <text class="amount-number">{{ paymentAmount }}</text>
        <text class="amount-unit" v-if="paymentType === 'points'">积分</text>
      </view>
    </view>

    <!-- 收货地址 -->
    <view class="address-section" @tap="selectAddress">
      <view class="address-icon">
        <text class="icon-text">📍</text>
      </view>
      <view class="address-info">
        <view class="address-header">
          <text class="receiver-name">{{ selectedAddress.name }}</text>
          <text class="receiver-phone">{{ selectedAddress.phone }}</text>
          <view class="default-badge" v-if="selectedAddress.isDefault">
            <text class="badge-text">默认</text>
          </view>
        </view>
        <text class="address-detail">{{ selectedAddress.province }}{{ selectedAddress.city }}{{ selectedAddress.district }}{{ selectedAddress.detail }}</text>
      </view>
      <text class="address-arrow">›</text>
    </view>

    <!-- 商品列表 -->
    <view class="products-section">
      <view class="section-header">
        <text class="section-title">商品清单</text>
        <text class="section-count">共{{ products.length }}件</text>
      </view>
      
      <view 
        class="product-item" 
        v-for="product in products" 
        :key="product.id"
      >
        <image class="product-image" :src="product.image" mode="aspectFill" />
        <view class="product-info">
          <text class="product-name">{{ product.name }}</text>
          <view class="product-spec" v-if="product.specName">
            <text class="spec-text">{{ product.specName }}</text>
          </view>
          <view class="product-footer">
            <view class="price-wrap" v-if="paymentType !== 'points'">
              <text class="price-symbol">¥</text>
              <text class="price-value">{{ product.price }}</text>
            </view>
            <view class="price-wrap" v-else>
              <text class="price-value points">{{ product.points }}</text>
              <text class="price-unit">积分</text>
            </view>
            <text class="product-quantity">x{{ product.quantity }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 支付方式 -->
    <view class="payment-method-section">
      <view class="section-header">
        <text class="section-title">支付方式</text>
      </view>
      
      <view 
        class="method-item" 
        :class="{ active: selectedMethod === item.value }"
        v-for="item in paymentMethods" 
        :key="item.value"
        @tap="selectPaymentMethod(item.value)"
      >
        <view class="method-icon">
          <text class="icon-text">{{ item.icon }}</text>
        </view>
        <view class="method-info">
          <text class="method-name">{{ item.name }}</text>
          <text class="method-desc" v-if="item.desc">{{ item.desc }}</text>
        </view>
        <view class="method-radio">
          <view class="radio-circle" :class="{ active: selectedMethod === item.value }">
            <view class="radio-dot" v-if="selectedMethod === item.value"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 价格明细 -->
    <view class="price-section">
      <view class="price-row">
        <text class="price-label">商品金额</text>
        <text class="price-value">{{ paymentType === 'points' ? paymentAmount + '积分' : '¥' + paymentAmount }}</text>
      </view>
      
      <view class="price-row">
        <text class="price-label">运费</text>
        <text class="price-value">免运费</text>
      </view>
      
      <view class="price-row">
        <text class="price-label">优惠券</text>
        <view class="coupon-select" @tap="selectCoupon">
          <text class="coupon-text" v-if="selectedCoupon">已选择-¥{{ selectedCoupon.amount }}</text>
          <text class="coupon-placeholder" v-else>选择优惠券</text>
          <text class="coupon-arrow">›</text>
        </view>
      </view>
      
      <view class="price-row total" v-if="paymentType !== 'points'">
        <text class="price-label">实付金额</text>
        <view class="total-price">
          <text class="price-symbol">¥</text>
          <text class="price-value">{{ finalAmount }}</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="total-info">
        <text class="total-label">实付：</text>
        <view class="total-value" v-if="paymentType !== 'points'">
          <text class="price-symbol">¥</text>
          <text class="price-number">{{ finalAmount }}</text>
        </view>
        <view class="total-value" v-else>
          <text class="price-number">{{ paymentAmount }}</text>
          <text class="price-unit">积分</text>
        </view>
      </view>
      <view class="pay-btn" @tap="handlePay">
        <text class="btn-text">{{ paymentType === 'points' ? '确认兑换' : '确认支付' }}</text>
      </view>
    </view>

    <!-- 支付密码弹窗 -->
    <view class="password-popup-mask" v-if="showPasswordPopup" @tap="showPasswordPopup = false">
      <view class="password-popup" @tap.stop>
        <view class="popup-header">
          <text class="popup-title">请输入支付密码</text>
          <view class="popup-close" @tap="showPasswordPopup = false">
            <text class="close-icon">✕</text>
          </view>
        </view>
        
        <view class="popup-amount" v-if="paymentType !== 'points'">
          <text class="amount-label">支付金额</text>
          <view class="amount-value">
            <text class="price-symbol">¥</text>
            <text class="price-number">{{ finalAmount }}</text>
          </view>
        </view>
        <view class="popup-amount" v-else>
          <text class="amount-label">兑换积分</text>
          <view class="amount-value">
            <text class="price-number">{{ paymentAmount }}</text>
            <text class="price-unit">积分</text>
          </view>
        </view>
        
        <view class="password-input-wrap">
          <view 
            class="password-digit" 
            v-for="(digit, index) in 6" 
            :key="index"
          >
            <view class="password-dot" v-if="passwordArray[index]"></view>
          </view>
        </view>
        
        <view class="forgot-password" @tap="forgotPassword">
          <text class="forgot-text">忘记密码？</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      from: '',
      orderId: '',
      productId: '',
      specId: '',
      quantity: 1,
      paymentType: 'normal',
      
      selectedAddress: {},
      products: [],
      paymentAmount: 0,
      
      paymentMethods: [
        { name: '微信支付', value: 'wechat', icon: '💚', desc: '推荐使用' },
        { name: '支付宝', value: 'alipay', icon: '💙', desc: '' },
        { name: '余额支付', value: 'balance', icon: '💰', desc: '余额¥1256.80' }
      ],
      selectedMethod: 'wechat',
      
      selectedCoupon: null,
      
      showPasswordPopup: false,
      passwordArray: [],
      password: ''
    }
  },
  computed: {
    finalAmount() {
      let amount = parseFloat(this.paymentAmount)
      if (this.selectedCoupon) {
        amount -= this.selectedCoupon.amount
      }
      return Math.max(0, amount).toFixed(2)
    }
  },
  onLoad(options) {
    this.from = options.from || ''
    this.orderId = options.orderId || ''
    this.productId = options.productId ? parseInt(options.productId) : ''
    this.specId = options.specId ? parseInt(options.specId) : ''
    this.quantity = options.quantity ? parseInt(options.quantity) : 1
    this.paymentType = options.type || 'normal'
    
    this.loadPaymentData()
  },
  methods: {
    loadPaymentData() {
      this.selectedAddress = this.$mockData.addresses[0]
      
      if (this.from === 'cart') {
        // 从购物车来
        this.products = [
          {
            id: 1,
            name: '智能血压计 精准测量 家用必备',
            image: '/static/images/product1.jpg',
            price: 199.00,
            points: 1990,
            specName: '标准版',
            quantity: 1
          }
        ]
        this.paymentAmount = 199.00
      } else if (this.from === 'product') {
        // 从商品详情来
        const products = this.$mockData.products
        const product = products.find(p => p.id === this.productId) || products[0]
        const spec = product.specs.find(s => s.id === this.specId) || product.specs[0]
        
        this.products = [
          {
            id: product.id,
            name: product.name,
            image: product.image,
            price: spec.price,
            points: spec.points,
            specName: spec.name,
            quantity: this.quantity
          }
        ]
        this.paymentAmount = this.paymentType === 'normal' ? spec.price * this.quantity : spec.points * this.quantity
      } else if (this.from === 'order') {
        // 从订单来
        const orders = this.$mockData.orders
        const order = orders.find(o => o.id === this.orderId) || orders[0]
        this.products = order.products.map(p => ({
          ...p,
          specName: p.spec
        }))
        this.paymentAmount = order.totalAmount
      }
    },
    
    selectAddress() {
      uni.navigateTo({
        url: '/pages/address/address?select=true'
      })
    },
    
    selectPaymentMethod(method) {
      this.selectedMethod = method
    },
    
    selectCoupon() {
      this.$utils.showToast('选择优惠券')
    },
    
    handlePay() {
      if (!this.selectedAddress) {
        this.$utils.showToast('请选择收货地址')
        return
      }
      
      if (this.selectedMethod === 'balance') {
        this.showPasswordPopup = true
      } else {
        this.simulatePayment()
      }
    },
    
    simulatePayment() {
      this.$utils.showLoading('支付中...')
      
      setTimeout(() => {
        this.$utils.hideLoading()
        this.$utils.showToast('支付成功', 'success')
        
        setTimeout(() => {
          uni.redirectTo({
            url: '/pages/order/order?tab=all'
          })
        }, 1500)
      }, 2000)
    },
    
    forgotPassword() {
      this.$utils.showToast('找回密码功能')
    }
  }
}
</script>

<style scoped>
.payment-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 支付金额 */
.amount-section {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 50rpx 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.amount-label {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 20rpx;
}

.amount-value {
  display: flex;
  align-items: baseline;
}

.amount-symbol {
  font-size: 36rpx;
  color: #ffffff;
  font-weight: bold;
}

.amount-number {
  font-size: 64rpx;
  color: #ffffff;
  font-weight: bold;
}

.amount-unit {
  font-size: 32rpx;
  color: #ffffff;
  margin-left: 8rpx;
}

/* 收货地址 */
.address-section {
  background-color: #ffffff;
  margin: 20rpx;
  border-radius: 16rpx;
  padding: 24rpx 30rpx;
  display: flex;
  align-items: center;
}

.address-icon {
  width: 60rpx;
  height: 60rpx;
  background-color: #ecf5ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.icon-text {
  font-size: 32rpx;
}

.address-info {
  flex: 1;
}

.address-header {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.receiver-name {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
  margin-right: 20rpx;
}

.receiver-phone {
  font-size: 28rpx;
  color: #606266;
}

.default-badge {
  background-color: #ecf5ff;
  padding: 4rpx 12rpx;
  border-radius: 4rpx;
  margin-left: 16rpx;
}

.badge-text {
  font-size: 20rpx;
  color: #1989fa;
}

.address-detail {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
}

.address-arrow {
  font-size: 36rpx;
  color: #909399;
}

/* 商品清单 */
.products-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.section-count {
  font-size: 26rpx;
  color: #909399;
}

.product-item {
  display: flex;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.product-item:last-child {
  border-bottom: none;
}

.product-image {
  width: 140rpx;
  height: 140rpx;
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
  font-size: 22rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-value {
  font-size: 28rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-value.points {
  color: #1989fa;
}

.price-unit {
  font-size: 22rpx;
  color: #1989fa;
  margin-left: 4rpx;
}

.product-quantity {
  font-size: 26rpx;
  color: #909399;
}

/* 支付方式 */
.payment-method-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.method-item {
  display: flex;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.method-item:last-child {
  border-bottom: none;
}

.method-icon {
  width: 80rpx;
  height: 80rpx;
  background-color: #f5f7fa;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.method-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.method-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
}

.method-desc {
  font-size: 22rpx;
  color: #1989fa;
  margin-top: 6rpx;
}

.method-radio {
  margin-left: 20rpx;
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

/* 价格明细 */
.price-section {
  background-color: #ffffff;
  padding: 0 30rpx;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f5f7fa;
}

.price-row:last-child {
  border-bottom: none;
}

.price-label {
  font-size: 26rpx;
  color: #606266;
}

.price-value {
  font-size: 26rpx;
  color: #303133;
}

.coupon-select {
  display: flex;
  align-items: center;
}

.coupon-text {
  font-size: 26rpx;
  color: #f56c6c;
}

.coupon-placeholder {
  font-size: 26rpx;
  color: #909399;
}

.coupon-arrow {
  font-size: 30rpx;
  color: #909399;
  margin-left: 8rpx;
}

.price-row.total {
  padding-top: 24rpx;
  padding-bottom: 24rpx;
  border-top: 1rpx solid #f5f7fa;
  border-bottom: none;
  margin-top: 10rpx;
}

.price-row.total .price-label {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.total-price {
  display: flex;
  align-items: baseline;
}

.total-price .price-symbol {
  font-size: 26rpx;
}

.total-price .price-value {
  font-size: 36rpx;
  color: #f56c6c;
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

.total-info {
  display: flex;
  align-items: baseline;
}

.total-label {
  font-size: 28rpx;
  color: #303133;
}

.total-value {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 26rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-number {
  font-size: 40rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-unit {
  font-size: 26rpx;
  color: #1989fa;
  margin-left: 8rpx;
}

.pay-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 20rpx 60rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: 500;
}

/* 支付密码弹窗 */
.password-popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-popup {
  width: 600rpx;
  background-color: #ffffff;
  border-radius: 24rpx;
  overflow: hidden;
}

.popup-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.popup-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.popup-close {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-icon {
  font-size: 32rpx;
  color: #909399;
}

.popup-amount {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx 0;
}

.popup-amount .amount-label {
  font-size: 26rpx;
  color: #909399;
  margin-bottom: 16rpx;
}

.popup-amount .amount-value {
  display: flex;
  align-items: baseline;
}

.popup-amount .price-symbol {
  font-size: 32rpx;
  color: #f56c6c;
}

.popup-amount .price-number {
  font-size: 48rpx;
  color: #f56c6c;
}

.popup-amount .price-unit {
  font-size: 28rpx;
  color: #1989fa;
}

.password-input-wrap {
  display: flex;
  justify-content: center;
  padding: 0 60rpx 40rpx;
}

.password-digit {
  width: 80rpx;
  height: 80rpx;
  border: 1rpx solid #dcdfe6;
  border-right: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-digit:first-child {
  border-radius: 12rpx 0 0 12rpx;
}

.password-digit:last-child {
  border-right: 1rpx solid #dcdfe6;
  border-radius: 0 12rpx 12rpx 0;
}

.password-dot {
  width: 20rpx;
  height: 20rpx;
  background-color: #303133;
  border-radius: 50%;
}

.forgot-password {
  display: flex;
  justify-content: flex-end;
  padding: 0 30rpx 40rpx;
}

.forgot-text {
  font-size: 26rpx;
  color: #1989fa;
}
</style>
