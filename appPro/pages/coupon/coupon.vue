<template>
  <view class="coupon-page">
    <!-- 顶部标签 -->
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === item.value }"
        v-for="item in tabList" 
        :key="item.value"
        @tap="switchTab(item.value)"
      >
        <text class="tab-text">{{ item.label }}</text>
        <view class="tab-badge" v-if="getCouponCount(item.value) > 0">
          <text class="badge-text">{{ getCouponCount(item.value) }}</text>
        </view>
        <view class="tab-indicator" v-if="currentTab === item.value"></view>
      </view>
    </view>

    <!-- 优惠券列表 -->
    <scroll-view class="coupon-scroll" scroll-y>
      <view class="empty-state" v-if="currentCoupons.length === 0">
        <text class="empty-icon">🎫</text>
        <text class="empty-text">暂无可用优惠券</text>
        <view class="go-shopping-btn" @tap="goShopping">
          <text class="btn-text">去逛逛</text>
        </view>
      </view>
      
      <view 
        class="coupon-card" v-for="coupon in currentCoupons" :key="coupon.id">
        <view class="coupon-left">
          <text class="coupon-amount">{{ coupon.amount }}</text>
          <text class="coupon-condition">满{{ coupon.minAmount }}可用</text>
        </view>
        <view class="coupon-middle">
          <view class="coupon-divider">
            <view class="divider-top"></view>
            <view class="divider-dots">
              <view class="dot" v-for="i in 5" :key="i"></view>
            </view>
            <view class="divider-bottom"></view>
          </view>
        </view>
        <view class="coupon-right">
          <view class="coupon-info">
            <text class="coupon-name">{{ coupon.name }}</text>
            <text class="coupon-valid">有效期至{{ coupon.validTime }}</text>
          </view>
          <view class="coupon-action" @tap="useCoupon(coupon)">
            <text class="action-text">立即使用</text>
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
      currentTab: 'product',
      tabList: [
        { label: '商品券', value: 'product' },
        { label: '通用券', value: 'general' },
        { label: '品类券', value: 'category' }
      ],
      coupons: {}
    }
  },
  computed: {
    currentCoupons() {
      return this.coupons[this.currentTab] || []
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.coupons = this.$mockData.coupons
    },
    
    getCouponCount(type) {
      return (this.coupons[type] || []).length
    },
    
    switchTab(tab) {
      this.currentTab = tab
    },
    
    useCoupon(coupon) {
      uni.showModal({
        title: '提示',
        content: '确定要使用这张优惠券吗？',
        success: (res) => {
          if (res.confirm) {
            uni.switchTab({
              url: '/pages/shop/shop'
            })
          }
        }
      })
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
.coupon-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
}

/* 顶部标签 */
.tabs-header {
  display: flex;
  background-color: #ffffff;
  position: sticky;
  top: 0;
  z-index: 10;
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 0;
  position: relative;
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
  right: 40rpx;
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
  width: 40rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

/* 优惠券列表 */
.coupon-scroll {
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
  padding: 16rpx 60rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 28rpx;
  color: #ffffff;
}

/* 优惠券卡片 */
.coupon-card {
  display: flex;
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  position: relative;
}

.coupon-left {
  width: 180rpx;
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30rpx 0;
  position: relative;
}

.coupon-left::before {
  content: '';
  position: absolute;
  right: -12rpx;
  top: 50%;
  transform: translateY(-50%);
  width: 24rpx;
  height: 24rpx;
  background-color: #f5f7fa;
  border-radius: 50%;
}

.coupon-amount {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: bold;
}

.coupon-condition {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.coupon-middle {
  width: 40rpx;
  position: relative;
}

.coupon-divider {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.divider-top,
.divider-bottom {
  flex: 1;
}

.divider-dots {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rpx 0;
}

.dot {
  width: 10rpx;
  height: 10rpx;
  background-color: #dcdfe6;
  border-radius: 50%;
  margin-bottom: 10rpx;
}

.dot:last-child {
  margin-bottom: 0;
}

.coupon-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24rpx;
  position: relative;
}

.coupon-right::before {
  content: '';
  position: absolute;
  left: -12rpx;
  top: 50%;
  transform: translateY(-50%);
  width: 24rpx;
  height: 24rpx;
  background-color: #f5f7fa;
  border-radius: 50%;
}

.coupon-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.coupon-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
  margin-bottom: 8rpx;
}

.coupon-valid {
  font-size: 22rpx;
  color: #909399;
}

.coupon-action {
  align-self: flex-end;
  margin-top: 16rpx;
}

.action-text {
  font-size: 24rpx;
  color: #1989fa;
  padding: 8rpx 24rpx;
  border: 1rpx solid #1989fa;
  border-radius: 30rpx;
}
</style>
