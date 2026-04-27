<template>
  <view class="points-page">
    <!-- 积分概览 -->
    <view class="overview-section">
      <view class="overview-bg"></view>
      <view class="overview-content">
        <text class="overview-label">我的积分</text>
        <text class="overview-value">{{ userPoints }}</text>
        
        <view class="overview-actions">
          <view class="action-btn" @tap="goToPointsShop">
            <text class="btn-icon">🛒</text>
            <text class="btn-text">积分商城</text>
          </view>
          <view class="action-btn" @tap="getPointsRule">
            <text class="btn-icon">📖</text>
            <text class="btn-text">积分规则</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 积分明细 -->
    <view class="detail-section">
      <view class="section-header">
        <text class="section-title">积分明细</text>
        <view class="filter-tab">
          <view 
            class="tab-item" 
            :class="{ active: currentFilter === item.value }"
            v-for="item in filterTabs" 
            :key="item.value"
            @tap="switchFilter(item.value)"
          >
            <text class="tab-text">{{ item.label }}</text>
          </view>
        </view>
      </view>
      
      <scroll-view class="detail-scroll" scroll-y>
        <view class="empty-state" v-if="filteredDetail.length === 0">
          <text class="empty-icon">✨</text>
          <text class="empty-text">暂无积分明细</text>
        </view>
        
        <view 
          class="detail-item" 
          v-for="item in filteredDetail" 
          :key="item.id"
        >
          <view class="detail-icon" :class="item.type">
            <text class="icon-text">{{ getTypeIcon(item.type) }}</text>
          </view>
          <view class="detail-info">
            <text class="detail-title">{{ item.description }}</text>
            <text class="detail-time">{{ item.time }}</text>
          </view>
          <view class="detail-amount">
            <text class="amount-text" :class="item.type">
              {{ item.type === 'income' ? '+' : '-' }}{{ item.amount }}
            </text>
            <text class="type-tag">{{ item.typeText }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      userPoints: 0,
      currentFilter: 'all',
      filterTabs: [
        { label: '全部', value: 'all' },
        { label: '收入', value: 'income' },
        { label: '支出', value: 'expense' }
      ],
      pointsDetail: []
    }
  },
  computed: {
    filteredDetail() {
      if (this.currentFilter === 'all') {
        return this.pointsDetail
      }
      return this.pointsDetail.filter(item => item.type === this.currentFilter)
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.userPoints = this.$mockData.userInfo.points
      this.pointsDetail = this.$mockData.pointsDetail
    },
    
    getTypeIcon(type) {
      const iconMap = {
        'income': '➕',
        'expense': '➖'
      }
      return iconMap[type] || '💰'
    },
    
    switchFilter(filter) {
      this.currentFilter = filter
    },
    
    goToPointsShop() {
      uni.switchTab({
        url: '/pages/shop/shop'
      })
      // 可以在商城页面切换到积分商城标签
    },
    
    getPointsRule() {
      uni.showModal({
        title: '积分规则',
        content: '1. 购物积分：每消费1元可获得10积分；\n2. 邀请积分：成功邀请好友注册可获得200积分；\n3. 签到积分：每日签到可获得10积分；\n4. 积分有效期：积分有效期为1年，请及时使用。',
        showCancel: false,
        confirmText: '我知道了'
      })
    }
  }
}
</script>

<style scoped>
.points-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 积分概览 */
.overview-section {
  position: relative;
  padding: 40rpx 30rpx 60rpx;
}

.overview-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 0 0 40rpx 40rpx;
}

.overview-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.overview-label {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 16rpx;
}

.overview-value {
  font-size: 72rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 40rpx;
}

.overview-actions {
  width: 100%;
  display: flex;
  justify-content: center;
}

.action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.15);
  padding: 20rpx 40rpx;
  border-radius: 16rpx;
  margin: 0 20rpx;
}

.btn-icon {
  font-size: 40rpx;
  margin-bottom: 8rpx;
}

.btn-text {
  font-size: 24rpx;
  color: #ffffff;
}

/* 积分明细 */
.detail-section {
  background-color: #ffffff;
  margin: 30rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.section-header {
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.section-title {
  font-size: 32rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 20rpx;
}

.filter-tab {
  display: flex;
}

.tab-item {
  padding: 10rpx 30rpx;
  border-radius: 30rpx;
  margin-right: 20rpx;
}

.tab-item.active {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.tab-text {
  font-size: 26rpx;
  color: #606266;
}

.tab-item.active .tab-text {
  color: #ffffff;
}

.detail-scroll {
  max-height: 600rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
}

.detail-item {
  display: flex;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.detail-item:last-child {
  border-bottom: none;
}

.detail-icon {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.detail-icon.income {
  background-color: #ecf9ec;
}

.detail-icon.expense {
  background-color: #fef0f0;
}

.icon-text {
  font-size: 32rpx;
}

.detail-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.detail-title {
  font-size: 28rpx;
  color: #303133;
  margin-bottom: 8rpx;
}

.detail-time {
  font-size: 22rpx;
  color: #909399;
}

.detail-amount {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.amount-text {
  font-size: 30rpx;
  font-weight: bold;
  margin-bottom: 6rpx;
}

.amount-text.income {
  color: #67c23a;
}

.amount-text.expense {
  color: #f56c6c;
}

.type-tag {
  font-size: 22rpx;
  color: #909399;
  background-color: #f5f7fa;
  padding: 4rpx 12rpx;
  border-radius: 4rpx;
}
</style>
