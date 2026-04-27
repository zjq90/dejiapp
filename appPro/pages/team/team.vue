<template>
  <view class="team-page">
    <!-- 团队统计 -->
    <view class="stats-section">
      <view class="stats-bg"></view>
      <view class="stats-content">
        <text class="stats-title">我的团队</text>
        
        <view class="stats-grid">
          <view class="stat-item">
            <text class="stat-value">{{ teamMembers.length }}</text>
            <text class="stat-label">团队人数</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ totalSales }}</text>
            <text class="stat-label">总销售额</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ totalMembers }}</text>
            <text class="stat-label">间接人数</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 搜索栏 -->
    <view class="search-section">
      <view class="search-wrap">
        <text class="search-icon">🔍</text>
        <input 
          class="search-input" 
          v-model="searchKeyword"
          placeholder="搜索团队成员"
          @confirm="searchTeam"
        />
      </view>
    </view>

    <!-- 团队成员列表 -->
    <view class="member-section">
      <view class="section-header">
        <text class="section-title">团队成员</text>
      </view>
      
      <scroll-view class="member-scroll" scroll-y>
        <view class="empty-state" v-if="filteredMembers.length === 0">
          <text class="empty-icon">👥</text>
          <text class="empty-text">暂无团队成员</text>
          <view class="invite-btn" @tap="goToInvite">
            <text class="btn-text">去邀请</text>
          </view>
        </view>
        
        <view 
          class="member-item" 
          v-for="member in filteredMembers" 
          :key="member.id"
          @tap="goToMemberDetail(member)"
        >
          <image class="member-avatar" :src="member.avatar" mode="aspectFill" />
          <view class="member-info">
            <view class="info-header">
              <text class="member-name">{{ member.name }}</text>
              <view class="member-tag" v-if="member.memberCount > 0">
                <text class="tag-text">{{ member.memberCount }}人团队</text>
              </view>
            </view>
            <text class="member-phone">{{ member.phone }}</text>
            <view class="info-footer">
              <text class="join-time">加入时间：{{ member.joinTime }}</text>
              <text class="total-sales">销售额：¥{{ member.totalSales }}</text>
            </view>
          </view>
          <text class="arrow-icon">›</text>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      teamMembers: [],
      searchKeyword: ''
    }
  },
  computed: {
    totalSales() {
      return this.teamMembers.reduce((sum, member) => sum + member.totalSales, 0)
    },
    totalMembers() {
      return this.teamMembers.reduce((sum, member) => sum + member.memberCount, 0)
    },
    filteredMembers() {
      if (!this.searchKeyword) {
        return this.teamMembers
      }
      const keyword = this.searchKeyword.toLowerCase()
      return this.teamMembers.filter(member => 
        member.name.toLowerCase().includes(keyword) || 
        member.phone.includes(keyword)
      )
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.teamMembers = this.$mockData.team
    },
    
    searchTeam() {
      // 搜索功能已通过computed实现
    },
    
    goToInvite() {
      uni.navigateTo({
        url: '/pages/invite/invite'
      })
    },
    
    goToMemberDetail(member) {
      uni.navigateTo({
        url: `/pages/teamDetail/teamDetail?id=${member.id}`
      })
    }
  }
}
</script>

<style scoped>
.team-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 团队统计 */
.stats-section {
  position: relative;
  padding: 40rpx 30rpx;
}

.stats-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 0 0 40rpx 40rpx;
}

.stats-content {
  position: relative;
  z-index: 1;
}

.stats-title {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 40rpx;
}

.stats-grid {
  display: flex;
  justify-content: space-around;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 40rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* 搜索栏 */
.search-section {
  padding: 20rpx 30rpx;
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.search-wrap {
  display: flex;
  align-items: center;
  background-color: #f5f7fa;
  border-radius: 40rpx;
  padding: 16rpx 30rpx;
}

.search-icon {
  font-size: 32rpx;
  margin-right: 16rpx;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
}

/* 团队成员 */
.member-section {
  background-color: #ffffff;
  margin: 0 20rpx;
  border-radius: 16rpx;
  overflow: hidden;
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

.member-scroll {
  max-height: 800rpx;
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

.invite-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 16rpx 60rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 28rpx;
  color: #ffffff;
}

.member-item {
  display: flex;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.member-item:last-child {
  border-bottom: none;
}

.member-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  margin-right: 20rpx;
}

.member-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.info-header {
  display: flex;
  align-items: center;
  margin-bottom: 8rpx;
}

.member-name {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
  margin-right: 16rpx;
}

.member-tag {
  background-color: #ecf5ff;
  padding: 4rpx 12rpx;
  border-radius: 4rpx;
}

.tag-text {
  font-size: 20rpx;
  color: #1989fa;
}

.member-phone {
  font-size: 26rpx;
  color: #606266;
  margin-bottom: 12rpx;
}

.info-footer {
  display: flex;
  justify-content: space-between;
}

.join-time,
.total-sales {
  font-size: 22rpx;
  color: #909399;
}

.arrow-icon {
  font-size: 36rpx;
  color: #909399;
  margin-left: 20rpx;
}
</style>
