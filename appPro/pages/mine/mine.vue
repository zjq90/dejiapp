<template>
  <view class="mine-page">
    <!-- 个人信息板块 -->
    <view class="user-info-section">
      <view class="user-info-bg"></view>
      <view class="user-info-content">
        <view class="user-left" @tap="goToUserInfo">
          <image class="user-avatar" :src="userInfo.avatar" mode="aspectFill" />
          <view class="user-text">
            <text class="user-name">{{ userInfo.name }}</text>
            <text class="user-phone">{{ userInfo.phone }}</text>
          </view>
          <text class="arrow-icon">›</text>
        </view>
        
        <!-- 余额、积分、券包 -->
        <view class="user-stats">
          <view class="stat-item" @tap="goToBalance">
            <text class="stat-value">¥{{ userInfo.balance }}</text>
            <text class="stat-label">余额</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item" @tap="goToPoints">
            <text class="stat-value">{{ userInfo.points }}</text>
            <text class="stat-label">积分</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item" @tap="goToCoupons">
            <text class="stat-value">{{ userInfo.coupons }}</text>
            <text class="stat-label">券包</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 我的订单板块 -->
    <view class="section-card">
      <view class="section-header" @tap="goToAllOrders">
        <text class="section-title">我的订单</text>
        <view class="section-more">
          <text class="more-text">全部订单</text>
          <text class="more-arrow">›</text>
        </view>
      </view>
      
      <view class="order-menus">
        <view class="order-menu-item" @tap="goToOrders('pending_payment')">
          <view class="menu-icon-wrap">
            <text class="menu-icon">💰</text>
            <view class="badge" v-if="orderBadges.pending_payment > 0">
              <text class="badge-text">{{ orderBadges.pending_payment }}</text>
            </view>
          </view>
          <text class="menu-label">待付款</text>
        </view>
        
        <view class="order-menu-item" @tap="goToOrders('pending_shipment')">
          <view class="menu-icon-wrap">
            <text class="menu-icon">📦</text>
            <view class="badge" v-if="orderBadges.pending_shipment > 0">
              <text class="badge-text">{{ orderBadges.pending_shipment }}</text>
            </view>
          </view>
          <text class="menu-label">待发货</text>
        </view>
        
        <view class="order-menu-item" @tap="goToOrders('pending_receipt')">
          <view class="menu-icon-wrap">
            <text class="menu-icon">🚚</text>
            <view class="badge" v-if="orderBadges.pending_receipt > 0">
              <text class="badge-text">{{ orderBadges.pending_receipt }}</text>
            </view>
          </view>
          <text class="menu-label">待收货</text>
        </view>
        
        <view class="order-menu-item" @tap="goToOrders('pending_evaluation')">
          <view class="menu-icon-wrap">
            <text class="menu-icon">⭐</text>
            <view class="badge" v-if="orderBadges.pending_evaluation > 0">
              <text class="badge-text">{{ orderBadges.pending_evaluation }}</text>
            </view>
          </view>
          <text class="menu-label">待评价</text>
        </view>
        
        <view class="order-menu-item" @tap="goToOrders('after_sale')">
          <view class="menu-icon-wrap">
            <text class="menu-icon">🔄</text>
          </view>
          <text class="menu-label">售后</text>
        </view>
      </view>
    </view>

    <!-- 收益板块 -->
    <view class="section-card" @tap="goToEarnings">
      <view class="section-header">
        <text class="section-title">我的收益</text>
        <view class="section-more">
          <text class="more-text">查看详情</text>
          <text class="more-arrow">›</text>
        </view>
      </view>
      
      <view class="earnings-content">
        <view class="earnings-item">
          <text class="earnings-label">总收益</text>
          <text class="earnings-value">¥{{ earnings.total }}</text>
        </view>
        <view class="earnings-item">
          <text class="earnings-label">待入账</text>
          <text class="earnings-value">¥{{ earnings.pending }}</text>
        </view>
        <view class="earnings-item">
          <text class="earnings-label">可提现</text>
          <text class="earnings-value highlight">¥{{ earnings.withdrawable }}</text>
        </view>
      </view>
    </view>

    <!-- 服务板块 -->
    <view class="section-card">
      <view class="section-header">
        <text class="section-title">服务</text>
      </view>
      
      <view class="service-menus">
        <view class="service-menu-row">
          <view class="service-menu-item" @tap="goToTeam">
            <text class="service-icon">👥</text>
            <text class="service-label">团队</text>
          </view>
          
          <view class="service-menu-item" @tap="goToCoupons">
            <text class="service-icon">🎫</text>
            <text class="service-label">优惠券</text>
          </view>
          
          <view class="service-menu-item" @tap="goToFavorites">
            <text class="service-icon">❤️</text>
            <text class="service-label">收藏</text>
          </view>
          
          <view class="service-menu-item" @tap="goToAddress">
            <text class="service-icon">📍</text>
            <text class="service-label">地址管理</text>
          </view>
        </view>
        
        <view class="service-menu-row">
          <view class="service-menu-item" @tap="goToLogout">
            <text class="service-icon">🚪</text>
            <text class="service-label">退出</text>
          </view>
          
          <view class="service-menu-item" @tap="goToAbout">
            <text class="service-icon">ℹ️</text>
            <text class="service-label">关于</text>
          </view>
          
          <view class="service-menu-item" @tap="goToCards">
            <text class="service-icon">💳</text>
            <text class="service-label">卡包</text>
          </view>
          
          <view class="service-menu-item" @tap="goToPoints">
            <text class="service-icon">✨</text>
            <text class="service-label">积分</text>
          </view>
        </view>
        
        <view class="service-menu-row">
          <view class="service-menu-item" @tap="goToInvite">
            <text class="service-icon">🤝</text>
            <text class="service-label">邀请好友</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userInfo: {},
      earnings: {},
      orderBadges: {
        pending_payment: 1,
        pending_shipment: 1,
        pending_receipt: 1,
        pending_evaluation: 1
      }
    }
  },
  onLoad() {
    this.loadData()
  },
  onShow() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.userInfo = this.$mockData.userInfo
      this.earnings = this.$mockData.earnings
    },
    
    // 个人信息相关
    goToUserInfo() {
      this.$utils.showToast('查看个人信息')
    },
    
    goToBalance() {
      this.$utils.showToast('查看余额详情')
    },
    
    goToPoints() {
      uni.navigateTo({
        url: '/pages/points/points'
      })
    },
    
    goToCoupons() {
      uni.navigateTo({
        url: '/pages/coupon/coupon'
      })
    },
    
    // 订单相关
    goToAllOrders() {
      uni.navigateTo({
        url: '/pages/order/order?tab=all'
      })
    },
    
    goToOrders(tab) {
      uni.navigateTo({
        url: `/pages/order/order?tab=${tab}`
      })
    },
    
    // 收益相关
    goToEarnings() {
      uni.navigateTo({
        url: '/pages/earnings/earnings'
      })
    },
    
    // 服务相关
    goToTeam() {
      uni.navigateTo({
        url: '/pages/team/team'
      })
    },
    
    goToFavorites() {
      uni.navigateTo({
        url: '/pages/favorite/favorite'
      })
    },
    
    goToAddress() {
      uni.navigateTo({
        url: '/pages/address/address'
      })
    },
    
    goToLogout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showToast('已退出登录', 'success')
          }
        }
      })
    },
    
    goToAbout() {
      uni.navigateTo({
        url: '/pages/about/about'
      })
    },
    
    goToCards() {
      uni.navigateTo({
        url: '/pages/card/card'
      })
    },
    
    goToInvite() {
      uni.navigateTo({
        url: '/pages/invite/invite'
      })
    }
  }
}
</script>

<style scoped>
.mine-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 40rpx;
}

/* 个人信息板块 */
.user-info-section {
  position: relative;
  padding-bottom: 40rpx;
}

.user-info-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 320rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.user-info-content {
  position: relative;
  z-index: 1;
  padding: 40rpx 30rpx 0;
}

.user-left {
  display: flex;
  align-items: center;
  margin-bottom: 40rpx;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.3);
}

.user-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 24rpx;
}

.user-name {
  font-size: 36rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.user-phone {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.arrow-icon {
  font-size: 40rpx;
  color: rgba(255, 255, 255, 0.6);
}

/* 用户统计 */
.user-stats {
  background-color: #ffffff;
  border-radius: 16rpx;
  display: flex;
  padding: 30rpx 0;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-divider {
  width: 1rpx;
  height: 60rpx;
  background-color: #ebeef5;
  align-self: center;
}

.stat-value {
  font-size: 36rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 26rpx;
  color: #909399;
}

/* 通用板块卡片 */
.section-card {
  background-color: #ffffff;
  margin: 20rpx;
  border-radius: 16rpx;
  padding: 24rpx 30rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 32rpx;
  color: #303133;
  font-weight: bold;
}

.section-more {
  display: flex;
  align-items: center;
}

.more-text {
  font-size: 26rpx;
  color: #909399;
  margin-right: 6rpx;
}

.more-arrow {
  font-size: 30rpx;
  color: #909399;
}

/* 订单菜单 */
.order-menus {
  display: flex;
  justify-content: space-around;
}

.order-menu-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.menu-icon-wrap {
  position: relative;
  margin-bottom: 12rpx;
}

.menu-icon {
  font-size: 48rpx;
}

.badge {
  position: absolute;
  top: -8rpx;
  right: -12rpx;
  background-color: #f56c6c;
  min-width: 32rpx;
  height: 32rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.badge-text {
  font-size: 20rpx;
  color: #ffffff;
}

.menu-label {
  font-size: 26rpx;
  color: #606266;
}

/* 收益内容 */
.earnings-content {
  display: flex;
  justify-content: space-around;
  padding-top: 10rpx;
}

.earnings-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.earnings-label {
  font-size: 26rpx;
  color: #909399;
  margin-bottom: 12rpx;
}

.earnings-value {
  font-size: 32rpx;
  color: #303133;
  font-weight: bold;
}

.earnings-value.highlight {
  color: #1989fa;
}

/* 服务菜单 */
.service-menus {
  padding-top: 10rpx;
}

.service-menu-row {
  display: flex;
  margin-bottom: 30rpx;
}

.service-menu-row:last-child {
  margin-bottom: 0;
}

.service-menu-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.service-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
}

.service-label {
  font-size: 26rpx;
  color: #606266;
}
</style>
