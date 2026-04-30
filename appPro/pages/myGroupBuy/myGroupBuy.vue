<template>
  <view class="my-group-buy-page">
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'all' }"
        @tap="switchTab('all')"
      >
        <text class="tab-text">全部</text>
        <view class="tab-indicator" v-if="currentTab === 'all'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'active' }"
        @tap="switchTab('active')"
      >
        <text class="tab-text">进行中</text>
        <view class="tab-indicator" v-if="currentTab === 'active'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'success' }"
        @tap="switchTab('success')"
      >
        <text class="tab-text">已成团</text>
        <view class="tab-indicator" v-if="currentTab === 'success'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'fail' }"
        @tap="switchTab('fail')"
      >
        <text class="tab-text">未成团</text>
        <view class="tab-indicator" v-if="currentTab === 'fail'"></view>
      </view>
    </view>

    <scroll-view class="content-scroll" scroll-y>
      <view class="group-buy-list">
        <view 
          class="group-buy-card" 
          v-for="item in filteredGroupBuys" 
          :key="item.id"
          @tap="goToDetail(item)"
        >
          <view class="card-header">
            <view class="group-type" v-if="item.isInitiator">
              <text class="type-text">我发起的</text>
            </view>
            <view class="group-type" v-else>
              <text class="type-text">我参与的</text>
            </view>
            <view class="group-status" :class="item.status">
              <text class="status-text">{{ getStatusText(item.status) }}</text>
            </view>
          </view>

          <view class="card-content">
            <image class="product-image" :src="item.productImage" mode="aspectFill" />
            <view class="product-info">
              <text class="product-name">{{ item.productName }}</text>
              <view class="price-row">
                <text class="group-price">¥{{ item.groupPrice }}</text>
                <text class="group-info">{{ item.groupNumber }}人团</text>
              </view>
              <view class="progress-row">
                <view class="progress-bar-wrap">
                  <view class="progress-bar" :style="{ width: (item.currentNumber / item.groupNumber * 100) + '%' }"></view>
                </view>
                <text class="progress-text">已拼{{ item.currentNumber }}/{{ item.groupNumber }}人</text>
              </view>
              <view class="member-avatars" v-if="item.members && item.members.length > 0">
                <image 
                  v-for="(member, index) in item.members.slice(0, 5)" 
                  :key="member.id"
                  class="member-avatar" 
                  :src="member.avatar" 
                  mode="aspectFill"
                  :style="{ zIndex: 5 - index, marginLeft: index > 0 ? '-16rpx' : '0' }"
                />
                <view v-if="item.members.length > 5" class="more-members">
                  <text class="more-text">+{{ item.members.length - 5 }}</text>
                </view>
              </view>
            </view>
          </view>

          <view class="card-footer">
            <view class="time-info">
              <text class="create-time">{{ item.createTime }}</text>
              <text class="countdown-text" v-if="item.status === 'active'">距结束：{{ formatEndTime(item.endTime) }}</text>
            </view>
            <view class="action-btns">
              <view 
                class="cancel-btn" 
                v-if="item.status === 'active'"
                @tap.stop="cancelGroupBuy(item)"
              >
                <text class="btn-text">取消拼团</text>
              </view>
              <view 
                class="invite-btn" 
                v-if="item.status === 'active' && item.isInitiator"
                @tap.stop="inviteFriends(item)"
              >
                <text class="btn-text">邀请好友</text>
              </view>
              <view 
                class="view-btn" 
                v-if="item.status === 'success'"
                @tap.stop="viewOrder(item)"
              >
                <text class="btn-text">查看订单</text>
              </view>
              <view 
                class="retry-btn" 
                v-if="item.status === 'fail'"
                @tap.stop="retryGroupBuy(item)"
              >
                <text class="btn-text">重新拼团</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <view class="empty-tip" v-if="filteredGroupBuys.length === 0">
        <view class="empty-icon">
          <text class="icon-text">📦</text>
        </view>
        <text class="empty-text">暂无相关拼团记录</text>
        <view class="empty-action" @tap="goToGroupBuy">
          <text class="action-text">去拼团</text>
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
      groupBuys: []
    }
  },
  computed: {
    filteredGroupBuys() {
      if (this.currentTab === 'all') {
        return this.groupBuys
      }
      return this.groupBuys.filter(item => item.status === this.currentTab)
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
      this.groupBuys = this.$mockData.myGroupBuys || []
    },

    getStatusText(status) {
      const statusMap = {
        'active': '进行中',
        'success': '已成团',
        'fail': '未成团'
      }
      return statusMap[status] || status
    },

    formatEndTime(endTime) {
      const now = new Date()
      const end = new Date(endTime)
      const diff = end - now
      
      if (diff <= 0) {
        return '已结束'
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      
      if (days > 0) {
        return `${days}天${hours}小时`
      }
      if (hours > 0) {
        return `${hours}小时${minutes}分`
      }
      return `${minutes}分钟`
    },

    switchTab(tab) {
      this.currentTab = tab
    },

    goToDetail(item) {
      uni.navigateTo({
        url: `/pages/groupBuyDetail/groupBuyDetail?id=${item.productId}&activityId=${item.id}`
      })
    },

    goToGroupBuy() {
      uni.navigateTo({
        url: '/pages/groupBuy/groupBuy'
      })
    },

    cancelGroupBuy(item) {
      uni.showModal({
        title: '确认取消拼团',
        content: '取消拼团后，已支付的款项将原路返回',
        success: (res) => {
          if (res.confirm) {
            uni.showLoading({ title: '取消中' })
            setTimeout(() => {
              uni.hideLoading()
              uni.showToast({
                title: '拼团已取消',
                icon: 'success'
              })
              setTimeout(() => {
                this.loadData()
              }, 1500)
            }, 1000)
          }
        }
      })
    },

    inviteFriends(item) {
      uni.showActionSheet({
        itemList: ['分享到微信', '分享到朋友圈', '复制链接'],
        success: (res) => {
          const actions = ['微信', '朋友圈', '复制链接']
          uni.showToast({
            title: `已分享到${actions[res.tapIndex]}`,
            icon: 'success'
          })
        }
      })
    },

    viewOrder(item) {
      uni.navigateTo({
        url: '/pages/order/order'
      })
    },

    retryGroupBuy(item) {
      uni.showModal({
        title: '重新拼团',
        content: '确定要重新发起拼团吗？',
        success: (res) => {
          if (res.confirm) {
            uni.navigateTo({
              url: `/pages/groupBuyDetail/groupBuyDetail?id=${item.productId}`
            })
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.my-group-buy-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.tabs-header {
  display: flex;
  background-color: #ffffff;
  padding: 0 20rpx;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 26rpx 0;
  position: relative;
}

.tab-text {
  font-size: 28rpx;
  color: #606266;
  font-weight: 500;
}

.tab-item.active .tab-text {
  color: #1989fa;
  font-weight: bold;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  width: 50rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

.content-scroll {
  height: calc(100vh - 90rpx);
}

.group-buy-list {
  padding: 20rpx;
}

.group-buy-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.group-type {
  background-color: #ecf5ff;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.type-text {
  font-size: 22rpx;
  color: #1989fa;
}

.group-status {
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.group-status.active {
  background-color: #f0f9ff;
}

.group-status.active .status-text {
  color: #1989fa;
}

.group-status.success {
  background-color: #f0f9eb;
}

.group-status.success .status-text {
  color: #67c23a;
}

.group-status.fail {
  background-color: #fef0f0;
}

.group-status.fail .status-text {
  color: #f56c6c;
}

.card-content {
  display: flex;
  padding: 20rpx;
}

.product-image {
  width: 180rpx;
  height: 180rpx;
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
  font-weight: 500;
  line-height: 1.4;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.price-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.group-price {
  font-size: 36rpx;
  color: #f56c6c;
  font-weight: bold;
  margin-right: 16rpx;
}

.group-info {
  font-size: 24rpx;
  color: #909399;
}

.progress-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 12rpx;
}

.progress-bar-wrap {
  height: 10rpx;
  background-color: #e4e7ed;
  border-radius: 5rpx;
  overflow: hidden;
  margin-bottom: 8rpx;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #f56c6c 0%, #e6a23c 100%);
  border-radius: 5rpx;
}

.progress-text {
  font-size: 22rpx;
  color: #1989fa;
}

.member-avatars {
  display: flex;
  align-items: center;
}

.member-avatar {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  border: 2rpx solid #ffffff;
}

.more-members {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #f5f7fa;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: -16rpx;
  border: 2rpx solid #ffffff;
}

.more-text {
  font-size: 18rpx;
  color: #909399;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 20rpx;
  background-color: #fafafa;
  border-top: 1rpx solid #f5f7fa;
}

.time-info {
  display: flex;
  flex-direction: column;
}

.create-time {
  font-size: 22rpx;
  color: #909399;
  margin-bottom: 4rpx;
}

.countdown-text {
  font-size: 22rpx;
  color: #f56c6c;
}

.action-btns {
  display: flex;
}

.cancel-btn,
.invite-btn,
.view-btn,
.retry-btn {
  padding: 10rpx 24rpx;
  border-radius: 30rpx;
  margin-left: 16rpx;
}

.cancel-btn {
  background-color: #ffffff;
  border: 1rpx solid #dcdfe6;
}

.cancel-btn .btn-text {
  font-size: 24rpx;
  color: #606266;
}

.invite-btn,
.view-btn,
.retry-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.invite-btn .btn-text,
.view-btn .btn-text,
.retry-btn .btn-text {
  font-size: 24rpx;
  color: #ffffff;
}

.empty-tip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100rpx 0;
}

.empty-icon {
  margin-bottom: 20rpx;
}

.icon-text {
  font-size: 80rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
  margin-bottom: 30rpx;
}

.empty-action {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 16rpx 48rpx;
  border-radius: 40rpx;
}

.action-text {
  font-size: 28rpx;
  color: #ffffff;
}
</style>
