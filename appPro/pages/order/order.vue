<template>
  <view class="order-page">
    <!-- 顶部标签 -->
    <view class="tabs-header">
      <scroll-view class="tabs-scroll" scroll-x>
        <view class="tabs-list">
          <view 
            class="tab-item" 
            :class="{ active: currentTab === item.value }"
            v-for="item in tabList" 
            :key="item.value"
            @tap="switchTab(item.value)"
          >
            <text class="tab-text">{{ item.label }}</text>
            <view class="tab-badge" v-if="item.badge > 0">
              <text class="badge-text">{{ item.badge }}</text>
            </view>
            <view class="tab-indicator" v-if="currentTab === item.value"></view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 订单列表 -->
    <scroll-view class="order-scroll" scroll-y>
      <view class="empty-state" v-if="filteredOrders.length === 0">
        <text class="empty-icon">📋</text>
        <text class="empty-text">暂无相关订单</text>
        <view class="go-shopping-btn" @tap="goShopping">
          <text class="btn-text">去逛逛</text>
        </view>
      </view>
      
      <view 
        class="order-card" 
        v-for="order in filteredOrders" 
        :key="order.id"
        @tap="goToOrderDetail(order)"
      >
        <view class="order-header">
          <text class="shop-name">健康医疗器械专营店</text>
          <text class="order-status" :class="getStatusClass(order.status)">{{ order.statusText }}</text>
        </view>
        
        <view class="order-products">
          <view 
            class="product-item" 
            v-for="product in order.products" 
            :key="product.id"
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
        
        <view class="order-footer">
          <text class="order-time">下单时间：{{ order.createTime }}</text>
          <view class="order-total">
            <text class="total-text">共{{ order.products.length }}件商品</text>
            <text class="total-label">实付：</text>
            <text class="total-symbol">¥</text>
            <text class="total-value">{{ order.totalAmount }}</text>
          </view>
        </view>
        
        <view class="order-actions" v-if="order.status !== 'completed'">
          <view 
            class="action-btn default" 
            v-if="order.status === 'pending_payment'"
            @tap.stop="cancelOrder(order)"
          >
            <text class="btn-text">取消订单</text>
          </view>
          <view 
            class="action-btn primary" 
            v-if="order.status === 'pending_payment'"
            @tap.stop="payOrder(order)"
          >
            <text class="btn-text">立即付款</text>
          </view>
          
          <view 
            class="action-btn primary" 
            v-if="order.status === 'pending_shipment'"
            @tap.stop="remindShipment(order)"
          >
            <text class="btn-text">提醒发货</text>
          </view>
          
          <view 
            class="action-btn default" 
            v-if="order.status === 'pending_receipt'"
            @tap.stop="viewLogistics(order)"
          >
            <text class="btn-text">查看物流</text>
          </view>
          <view 
            class="action-btn primary" 
            v-if="order.status === 'pending_receipt'"
            @tap.stop="confirmReceipt(order)"
          >
            <text class="btn-text">确认收货</text>
          </view>
          
          <view 
            class="action-btn default" 
            v-if="order.status === 'pending_evaluation'"
            @tap.stop="applyRefund(order)"
          >
            <text class="btn-text">申请退款</text>
          </view>
          <view 
            class="action-btn primary" 
            v-if="order.status === 'pending_evaluation'"
            @tap.stop="goEvaluation(order)"
          >
            <text class="btn-text">立即评价</text>
          </view>
          
          <view 
            class="action-btn default" 
            v-if="order.status === 'after_sale'"
            @tap.stop="viewAfterSale(order)"
          >
            <text class="btn-text">查看售后</text>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currentTab: 'all',
      tabList: [
        { label: '全部', value: 'all', badge: 0 },
        { label: '待付款', value: 'pending_payment', badge: 1 },
        { label: '待发货', value: 'pending_shipment', badge: 1 },
        { label: '待收货', value: 'pending_receipt', badge: 1 },
        { label: '待评价', value: 'pending_evaluation', badge: 1 },
        { label: '售后', value: 'after_sale', badge: 0 }
      ],
      orders: []
    }
  },
  computed: {
    filteredOrders() {
      if (this.currentTab === 'all') {
        return this.orders
      }
      return this.orders.filter(order => order.status === this.currentTab)
    }
  },
  onLoad(options) {
    if (options.tab) {
      this.currentTab = options.tab
    }
    this.loadOrders()
  },
  onShow() {
    this.loadOrders()
  },
  methods: {
    loadOrders() {
      this.orders = this.$mockData.orders
    },
    
    switchTab(tab) {
      this.currentTab = tab
    },
    
    getStatusClass(status) {
      const statusMap = {
        'pending_payment': 'pending',
        'pending_shipment': 'processing',
        'pending_receipt': 'shipping',
        'pending_evaluation': 'received',
        'after_sale': 'refund',
        'completed': 'completed'
      }
      return statusMap[status] || ''
    },
    
    goToOrderDetail(order) {
      uni.navigateTo({
        url: `/pages/orderDetail/orderDetail?id=${order.id}`
      })
    },
    
    cancelOrder(order) {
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
    
    payOrder(order) {
      uni.navigateTo({
        url: `/pages/payment/payment?from=order&orderId=${order.id}`
      })
    },
    
    remindShipment(order) {
      this.$utils.showToast('已提醒商家发货', 'success')
    },
    
    viewLogistics(order) {
      this.$utils.showToast('查看物流功能')
    },
    
    confirmReceipt(order) {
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
    
    applyRefund(order) {
      uni.navigateTo({
        url: `/pages/refund/refund?orderId=${order.id}`
      })
    },
    
    goEvaluation(order) {
      this.$utils.showToast('评价功能开发中')
    },
    
    viewAfterSale(order) {
      this.$utils.showToast('查看售后进度')
    },
    
    goShopping() {
      uni.switchTab({
        url: '/pages/shop/shop'
      })
    }
  }
}
</script>

<style scoped>
.order-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
}

/* 顶部标签 */
.tabs-header {
  background-color: #ffffff;
}

.tabs-scroll {
  white-space: nowrap;
}

.tabs-list {
  display: flex;
  padding: 0 20rpx;
}

.tab-item {
  position: relative;
  padding: 30rpx 30rpx;
  display: flex;
  align-items: center;
}

.tab-text {
  font-size: 28rpx;
  color: #606266;
}

.tab-item.active .tab-text {
  color: #1989fa;
  font-weight: bold;
}

.tab-badge {
  position: absolute;
  top: 20rpx;
  right: 10rpx;
  background-color: #f56c6c;
  min-width: 28rpx;
  height: 28rpx;
  border-radius: 14rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6rpx;
}

.badge-text {
  font-size: 18rpx;
  color: #ffffff;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

/* 订单列表 */
.order-scroll {
  flex: 1;
  padding: 20rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-icon {
  font-size: 100rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
  margin-bottom: 40rpx;
}

.go-shopping-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 20rpx 80rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 28rpx;
  color: #ffffff;
}

/* 订单卡片 */
.order-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.shop-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
}

.order-status {
  font-size: 26rpx;
  color: #909399;
}

.order-status.pending {
  color: #e6a23c;
}

.order-status.processing {
  color: #1989fa;
}

.order-status.shipping {
  color: #1989fa;
}

.order-status.received {
  color: #67c23a;
}

.order-status.refund {
  color: #f56c6c;
}

.order-products {
  padding: 20rpx 30rpx;
}

.product-item {
  display: flex;
  margin-bottom: 20rpx;
}

.product-item:last-child {
  margin-bottom: 0;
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

.order-footer {
  padding: 20rpx 30rpx;
  border-top: 1rpx solid #f5f7fa;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-time {
  font-size: 24rpx;
  color: #909399;
}

.order-total {
  display: flex;
  align-items: center;
}

.total-text {
  font-size: 24rpx;
  color: #606266;
  margin-right: 20rpx;
}

.total-label {
  font-size: 26rpx;
  color: #606266;
}

.total-symbol {
  font-size: 24rpx;
  color: #f56c6c;
  font-weight: bold;
  margin-left: 8rpx;
}

.total-value {
  font-size: 32rpx;
  color: #f56c6c;
  font-weight: bold;
}

.order-actions {
  padding: 20rpx 30rpx;
  border-top: 1rpx solid #f5f7fa;
  display: flex;
  justify-content: flex-end;
}

.action-btn {
  padding: 12rpx 36rpx;
  border-radius: 30rpx;
  margin-left: 20rpx;
}

.action-btn.default {
  background-color: #ffffff;
  border: 1rpx solid #dcdfe6;
}

.action-btn.default .btn-text {
  font-size: 24rpx;
  color: #606266;
}

.action-btn.primary {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.action-btn.primary .btn-text {
  font-size: 24rpx;
  color: #ffffff;
}
</style>
