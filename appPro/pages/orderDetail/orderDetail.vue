<template>
  <view class="order-detail-page">
    <!-- 订单状态 -->
    <view class="status-section">
      <view class="status-icon">
        <text class="icon-text">{{ statusIcon }}</text>
      </view>
      <view class="status-info">
        <text class="status-text">{{ order.statusText }}</text>
        <text class="status-desc">{{ statusDesc }}</text>
      </view>
    </view>

    <!-- 收货地址 -->
    <view class="address-section" @tap="selectAddress">
      <view class="address-icon">
        <text class="icon-text">📍</text>
      </view>
      <view class="address-info">
        <view class="address-header">
          <text class="receiver-name">{{ address.name }}</text>
          <text class="receiver-phone">{{ address.phone }}</text>
        </view>
        <text class="address-detail">{{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}</text>
      </view>
      <text class="address-arrow">›</text>
    </view>

    <!-- 商品信息 -->
    <view class="products-section">
      <view class="section-header">
        <text class="section-title">商品信息</text>
      </view>
      
      <view 
        class="product-item" 
        v-for="product in order.products" 
        :key="product.id"
        @tap="goToProduct(product)"
      >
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

    <!-- 订单信息 -->
    <view class="order-info-section">
      <view class="section-header">
        <text class="section-title">订单信息</text>
      </view>
      
      <view class="info-row">
        <text class="info-label">订单编号</text>
        <view class="info-value-wrap">
          <text class="info-value">{{ order.orderNo }}</text>
          <view class="copy-btn" @tap="copyOrderNo">
            <text class="copy-text">复制</text>
          </view>
        </view>
      </view>
      
      <view class="info-row">
        <text class="info-label">下单时间</text>
        <text class="info-value">{{ order.createTime }}</text>
      </view>
      
      <view class="info-row">
        <text class="info-label">支付方式</text>
        <text class="info-value">微信支付</text>
      </view>
    </view>

    <!-- 价格明细 -->
    <view class="price-section">
      <view class="section-header">
        <text class="section-title">价格明细</text>
      </view>
      
      <view class="price-row">
        <text class="price-label">商品金额</text>
        <text class="price-value">¥{{ order.totalAmount }}</text>
      </view>
      
      <view class="price-row">
        <text class="price-label">运费</text>
        <text class="price-value">¥0.00</text>
      </view>
      
      <view class="price-row">
        <text class="price-label">优惠券</text>
        <text class="price-value discount">-¥0.00</text>
      </view>
      
      <view class="price-row total">
        <text class="price-label">实付金额</text>
        <view class="total-price">
          <text class="price-symbol">¥</text>
          <text class="price-value">{{ order.totalAmount }}</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar" v-if="order.status !== 'completed'">
      <view 
        class="action-btn default" 
        v-if="order.status === 'pending_payment'"
        @tap="cancelOrder"
      >
        <text class="btn-text">取消订单</text>
      </view>
      <view 
        class="action-btn primary" 
        v-if="order.status === 'pending_payment'"
        @tap="goToPayment"
      >
        <text class="btn-text">立即付款</text>
      </view>
      
      <view 
        class="action-btn primary" 
        v-if="order.status === 'pending_shipment'"
        @tap="remindShipment"
      >
        <text class="btn-text">提醒发货</text>
      </view>
      
      <view 
        class="action-btn default" 
        v-if="order.status === 'pending_receipt'"
        @tap="viewLogistics"
      >
        <text class="btn-text">查看物流</text>
      </view>
      <view 
        class="action-btn primary" 
        v-if="order.status === 'pending_receipt'"
        @tap="confirmReceipt"
      >
        <text class="btn-text">确认收货</text>
      </view>
      
      <view 
        class="action-btn default" 
        v-if="order.status === 'pending_evaluation'"
        @tap="applyRefund"
      >
        <text class="btn-text">申请退款</text>
      </view>
      <view 
        class="action-btn primary" 
        v-if="order.status === 'pending_evaluation'"
        @tap="goEvaluation"
      >
        <text class="btn-text">立即评价</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderId: '',
      order: {},
      address: {}
    }
  },
  computed: {
    statusIcon() {
      const iconMap = {
        'pending_payment': '💰',
        'pending_shipment': '📦',
        'pending_receipt': '🚚',
        'pending_evaluation': '⭐',
        'after_sale': '🔄',
        'completed': '✅'
      }
      return iconMap[this.order.status] || '📋'
    },
    statusDesc() {
      const descMap = {
        'pending_payment': '请在30分钟内完成支付，超时订单将自动取消',
        'pending_shipment': '商家正在准备发货，请耐心等待',
        'pending_receipt': '商品已发出，请注意查收',
        'pending_evaluation': '请对商品进行评价，评价后可获得积分奖励',
        'after_sale': '售后申请处理中',
        'completed': '订单已完成'
      }
      return descMap[this.order.status] || ''
    }
  },
  onLoad(options) {
    this.orderId = options.id || ''
    this.loadOrderData()
  },
  methods: {
    loadOrderData() {
      const orders = this.$mockData.orders
      this.order = orders.find(o => o.id === this.orderId) || orders[0]
      this.address = this.$mockData.addresses[0]
    },
    
    selectAddress() {
      this.$utils.showToast('选择收货地址')
    },
    
    goToProduct(product) {
      uni.navigateTo({
        url: `/pages/product/product?id=${product.id}`
      })
    },
    
    copyOrderNo() {
      uni.setClipboardData({
        data: this.order.orderNo,
        success: () => {
          this.$utils.showToast('复制成功', 'success')
        }
      })
    },
    
    cancelOrder() {
      uni.showModal({
        title: '提示',
        content: '确定要取消订单吗？',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showToast('订单已取消', 'success')
          }
        }
      })
    },
    
    goToPayment() {
      uni.navigateTo({
        url: `/pages/payment/payment?from=order&orderId=${this.orderId}`
      })
    },
    
    remindShipment() {
      this.$utils.showToast('已提醒商家发货', 'success')
    },
    
    viewLogistics() {
      this.$utils.showToast('查看物流功能')
    },
    
    confirmReceipt() {
      uni.showModal({
        title: '提示',
        content: '确认已收到商品吗？',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showToast('确认收货成功', 'success')
          }
        }
      })
    },
    
    applyRefund() {
      uni.navigateTo({
        url: `/pages/refund/refund?orderId=${this.orderId}`
      })
    },
    
    goEvaluation() {
      this.$utils.showToast('评价功能开发中')
    }
  }
}
</script>

<style scoped>
.order-detail-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 订单状态 */
.status-section {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 40rpx 30rpx;
  display: flex;
  align-items: center;
}

.status-icon {
  width: 100rpx;
  height: 100rpx;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.icon-text {
  font-size: 50rpx;
}

.status-info {
  flex: 1;
}

.status-text {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 8rpx;
  display: block;
}

.status-desc {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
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

.address-detail {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
}

.address-arrow {
  font-size: 36rpx;
  color: #909399;
}

/* 通用区块 */
.products-section,
.order-info-section,
.price-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.section-header {
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

/* 商品列表 */
.product-item {
  display: flex;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.product-item:last-child {
  border-bottom: none;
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

/* 订单信息 */
.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 28rpx;
  color: #606266;
}

.info-value-wrap {
  display: flex;
  align-items: center;
}

.info-value {
  font-size: 28rpx;
  color: #303133;
}

.copy-btn {
  margin-left: 20rpx;
  padding: 6rpx 20rpx;
  background-color: #ecf5ff;
  border-radius: 20rpx;
}

.copy-text {
  font-size: 22rpx;
  color: #1989fa;
}

/* 价格明细 */
.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 30rpx;
}

.price-label {
  font-size: 26rpx;
  color: #606266;
}

.price-value.discount {
  color: #67c23a;
}

.price-row.total {
  padding-top: 24rpx;
  padding-bottom: 24rpx;
  border-top: 1rpx solid #f5f7fa;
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
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  display: flex;
  justify-content: flex-end;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.action-btn {
  padding: 16rpx 50rpx;
  border-radius: 40rpx;
  margin-left: 20rpx;
}

.action-btn.default {
  background-color: #ffffff;
  border: 1rpx solid #dcdfe6;
}

.action-btn.default .btn-text {
  font-size: 28rpx;
  color: #606266;
}

.action-btn.primary {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.action-btn.primary .btn-text {
  font-size: 28rpx;
  color: #ffffff;
}
</style>
