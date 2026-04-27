<template>
  <view class="team-detail-page">
    <!-- 成员信息头部 -->
    <view class="header-section">
      <view class="header-bg"></view>
      <view class="header-content">
        <image class="member-avatar" :src="memberInfo.avatar" mode="aspectFill" />
        <text class="member-name">{{ memberInfo.name }}</text>
        <text class="member-phone">{{ memberInfo.phone }}</text>
        
        <view class="member-stats">
          <view class="stat-item">
            <text class="stat-value">{{ memberInfo.totalSales }}</text>
            <text class="stat-label">销售额</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">{{ memberInfo.memberCount }}</text>
            <text class="stat-label">下级人数</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">{{ memberInfo.joinTime }}</text>
            <text class="stat-label">加入时间</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 下级成员列表 -->
    <view class="submember-section">
      <view class="section-header">
        <text class="section-title">下级成员</text>
        <text class="section-count">共 {{ subMembers.length }} 人</text>
      </view>
      
      <scroll-view class="member-scroll" scroll-y>
        <view class="empty-state" v-if="subMembers.length === 0">
          <text class="empty-icon">👥</text>
          <text class="empty-text">暂无下级成员</text>
        </view>
        
        <view class="member-item" v-for="member in subMembers" :key="member.id">
          <image class="member-avatar-small" :src="member.avatar" mode="aspectFill" />
          <view class="member-info">
            <view class="info-header">
              <text class="member-name-small">{{ member.name }}</text>
              <view class="member-tag" v-if="member.memberCount > 0">
                <text class="tag-text">{{ member.memberCount }}人团队</text>
              </view>
            </view>
            <text class="member-phone-small">{{ member.phone }}</text>
            <view class="info-footer">
              <text class="join-time">加入时间：{{ member.joinTime }}</text>
              <text class="total-sales">销售额：¥{{ member.totalSales }}</text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 销售记录 -->
    <view class="sales-section">
      <view class="section-header">
        <text class="section-title">销售记录</text>
      </view>
      
      <scroll-view class="sales-scroll" scroll-y>
        <view class="empty-state" v-if="salesRecords.length === 0">
          <text class="empty-icon">📊</text>
          <text class="empty-text">暂无销售记录</text>
        </view>
        
        <view class="sales-item" v-for="record in salesRecords" :key="record.id">
          <view class="sales-icon">
            <text class="icon-text">💰</text>
          </view>
          <view class="sales-info">
            <text class="sales-title">{{ record.description }}</text>
            <text class="sales-time">{{ record.time }}</text>
          </view>
          <view class="sales-amount">
            <text class="amount-text">+¥{{ record.amount }}</text>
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
      memberId: null,
      memberInfo: {
        id: 2,
        avatar: '/static/images/avatar2.jpg',
        name: '李四',
        phone: '139****9999',
        joinTime: '2026-03-15',
        totalSales: 5680,
        memberCount: 5
      },
      subMembers: [
        {
          id: 5,
          avatar: '/static/images/avatar5.jpg',
          name: '王五',
          phone: '137****7777',
          joinTime: '2026-04-01',
          totalSales: 3200,
          memberCount: 3
        },
        {
          id: 6,
          avatar: '/static/images/avatar6.jpg',
          name: '赵六',
          phone: '136****6666',
          joinTime: '2026-04-10',
          totalSales: 1500,
          memberCount: 1
        }
      ],
      salesRecords: [
        {
          id: 1,
          description: '智能血压计销售提成',
          time: '2026-04-25 10:30:00',
          amount: 100.00
        },
        {
          id: 2,
          description: '维生素C销售提成',
          time: '2026-04-24 14:20:00',
          amount: 50.00
        },
        {
          id: 3,
          description: '团队成员销售提成',
          time: '2026-04-23 09:15:00',
          amount: 80.00
        }
      ]
    }
  },
  onLoad(options) {
    if (options.id) {
      this.memberId = parseInt(options.id)
      this.loadMemberData()
    }
  },
  methods: {
    loadMemberData() {
      const team = this.$mockData.team
      const member = team.find(t => t.id === this.memberId)
      if (member) {
        this.memberInfo = member
      }
    }
  }
}
</script>

<style scoped>
.team-detail-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 40rpx;
}

/* 头部区域 */
.header-section {
  position: relative;
  padding: 40rpx 30rpx 60rpx;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 0 0 40rpx 40rpx;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.member-avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.4);
  margin-bottom: 20rpx;
}

.member-name {
  font-size: 36rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.member-phone {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 40rpx;
}

.member-stats {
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
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stat-divider {
  width: 1rpx;
  height: 60rpx;
  background-color: rgba(255, 255, 255, 0.3);
  align-self: center;
}

/* 通用区块 */
.submember-section,
.sales-section {
  background-color: #ffffff;
  margin: 20rpx;
  border-radius: 16rpx;
  overflow: hidden;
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
  font-size: 24rpx;
  color: #909399;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  font-size: 26rpx;
  color: #909399;
}

/* 下级成员列表 */
.member-scroll {
  max-height: 500rpx;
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

.member-avatar-small {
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

.member-name-small {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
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

.member-phone-small {
  font-size: 24rpx;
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

/* 销售记录 */
.sales-scroll {
  max-height: 400rpx;
}

.sales-item {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.sales-item:last-child {
  border-bottom: none;
}

.sales-icon {
  width: 60rpx;
  height: 60rpx;
  background-color: #ecf9ec;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.icon-text {
  font-size: 28rpx;
}

.sales-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.sales-title {
  font-size: 26rpx;
  color: #303133;
  margin-bottom: 6rpx;
}

.sales-time {
  font-size: 22rpx;
  color: #909399;
}

.sales-amount {
  margin-left: 20rpx;
}

.amount-text {
  font-size: 28rpx;
  color: #67c23a;
  font-weight: bold;
}
</style>
