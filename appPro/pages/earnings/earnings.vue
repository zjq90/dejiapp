<template>
  <view class="earnings-page">
    <!-- 收益概览 -->
    <view class="overview-section">
      <view class="overview-bg"></view>
      <view class="overview-content">
        <text class="overview-label">累计收益（元）</text>
        <text class="overview-value">{{ earnings.total }}</text>
        
        <view class="overview-stats">
          <view class="stat-item" @tap="goToDetail('pending')">
            <text class="stat-value">{{ earnings.pending }}</text>
            <text class="stat-label">待入账</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item" @tap="goToDetail('withdrawable')">
            <text class="stat-value highlight">{{ earnings.withdrawable }}</text>
            <text class="stat-label">可提现</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 提现按钮 -->
    <view class="withdraw-section">
      <view class="withdraw-btn" @tap="handleWithdraw">
        <text class="btn-text">立即提现</text>
      </view>
    </view>

    <!-- 收益明细 -->
    <view class="detail-section">
      <view class="section-header">
        <text class="section-title">收益明细</text>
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
          <text class="empty-icon">📊</text>
          <text class="empty-text">暂无收益明细</text>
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
            <text class="amount-text" :class="item.type === 'income' ? 'income' : 'expense'">
              {{ item.type === 'income' ? '+' : '-' }}¥{{ item.amount }}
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
      earnings: {},
      currentFilter: 'all',
      filterTabs: [
        { label: '全部', value: 'all' },
        { label: '收入', value: 'income' },
        { label: '支出', value: 'expense' }
      ]
    }
  },
  computed: {
    filteredDetail() {
      if (this.currentFilter === 'all') {
        return this.earnings.detailList || []
      }
      return (this.earnings.detailList || []).filter(item => item.type === this.currentFilter)
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.earnings = this.$mockData.earnings
    },
    
    getTypeIcon(type) {
      const iconMap = {
        'direct_sale': '💰',
        'team_sale': '👥',
        'invite': '🤝',
        'income': '💵',
        'expense': '💸',
        'withdraw': '🏦'
      }
      return iconMap[type] || '💰'
    },
    
    switchFilter(filter) {
      this.currentFilter = filter
    },
    
    goToDetail(type) {
      this.$utils.showToast(`查看${type === 'pending' ? '待入账' : '可提现'}明细`)
    },
    
    handleWithdraw() {
      if (parseFloat(this.earnings.withdrawable) <= 0) {
        this.$utils.showToast('暂无可提现金额')
        return
      }
      
      uni.showModal({
        title: '提现',
        content: `可提现金额：¥${this.earnings.withdrawable}`,
        confirmText: '去提现',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showToast('提现功能开发中')
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.earnings-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 收益概览 */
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

.overview-stats {
  width: 100%;
  display: flex;
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 16rpx;
  padding: 30rpx 0;
}

.stat-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 36rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.stat-value.highlight {
  color: #ffd700;
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stat-divider {
  width: 1rpx;
  height: 60rpx;
  background-color: rgba(255, 255, 255, 0.3);
  align-self: center;
}

/* 提现按钮 */
.withdraw-section {
  padding: 0 30rpx;
  margin-top: -30rpx;
  position: relative;
  z-index: 2;
}

.withdraw-btn {
  background: linear-gradient(135deg, #e6a23c 0%, #f56c6c 100%);
  padding: 24rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 30rpx rgba(230, 162, 60, 0.3);
}

.btn-text {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
}

/* 收益明细 */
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
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.detail-icon.income,
.detail-icon.direct_sale,
.detail-icon.team_sale,
.detail-icon.invite {
  background-color: #ecf9ec;
}

.detail-icon.expense,
.detail-icon.withdraw {
  background-color: #fef0f0;
}

.icon-text {
  font-size: 36rpx;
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
