<template>
  <view class="card-page">
    <!-- 银行卡列表 -->
    <scroll-view class="card-scroll" scroll-y>
      <view class="empty-state" v-if="cardList.length === 0">
        <text class="empty-icon">💳</text>
        <text class="empty-text">暂无银行卡</text>
      </view>
      
      <view 
        class="card-item" 
        v-for="(card, index) in cardList" 
        :key="card.id"
        @tap="viewCardDetail(card)"
      >
        <view class="card-bg" :class="card.cardType === '信用卡' ? 'credit' : 'debit'">
          <view class="card-logo">
            <text class="logo-text">{{ getBankLogo(card.bankName) }}</text>
          </view>
          <view class="card-info">
            <text class="bank-name">{{ card.bankName }}</text>
            <text class="card-type">{{ card.cardType }}</text>
          </view>
          <view class="card-no-wrap">
            <text class="card-no">{{ card.cardNo }}</text>
          </view>
          <view class="card-footer">
            <view class="default-badge" v-if="card.isDefault">
              <text class="badge-text">默认</text>
            </view>
          </view>
        </view>
        
        <view class="card-actions">
          <view class="action-item" @tap.stop="setDefault(card, index)">
            <view class="radio-circle" :class="{ active: card.isDefault }">
              <view class="radio-dot" v-if="card.isDefault"></view>
            </view>
            <text class="action-text">设为默认</text>
          </view>
          <view class="action-item" @tap.stop="editCard(card)">
            <text class="action-icon">✏️</text>
            <text class="action-text">编辑</text>
          </view>
          <view class="action-item" @tap.stop="deleteCard(card, index)">
            <text class="action-icon">🗑️</text>
            <text class="action-text">删除</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 底部添加按钮 -->
    <view class="bottom-bar">
      <view class="add-btn" @tap="addCard">
        <text class="btn-icon">+</text>
        <text class="btn-text">添加银行卡</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      cardList: []
    }
  },
  onLoad() {
    this.loadData()
  },
  methods: {
    loadData() {
      this.cardList = this.$mockData.cards
    },
    
    getBankLogo(bankName) {
      // 简单返回银行名称首字
      return bankName.charAt(0)
    },
    
    viewCardDetail(card) {
      this.$utils.showToast(`查看${card.bankName}详情`)
    },
    
    setDefault(card, index) {
      if (card.isDefault) {
        return
      }
      
      this.cardList.forEach((item, i) => {
        item.isDefault = i === index
      })
      
      this.$utils.showToast('设置成功', 'success')
    },
    
    editCard(card) {
      this.$utils.showToast('编辑银行卡')
    },
    
    deleteCard(card, index) {
      uni.showModal({
        title: '提示',
        content: '确定删除该银行卡吗？',
        success: (res) => {
          if (res.confirm) {
            this.cardList.splice(index, 1)
            this.$utils.showToast('删除成功', 'success')
          }
        }
      })
    },
    
    addCard() {
      this.$utils.showToast('添加银行卡功能')
    }
  }
}
</script>

<style scoped>
.card-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 银行卡列表 */
.card-scroll {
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
}

/* 银行卡卡片 */
.card-item {
  margin-bottom: 30rpx;
}

.card-bg {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  position: relative;
  overflow: hidden;
}

.card-bg.credit {
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
}

.card-bg::before {
  content: '';
  position: absolute;
  top: -50rpx;
  right: -50rpx;
  width: 200rpx;
  height: 200rpx;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}

.card-bg::after {
  content: '';
  position: absolute;
  bottom: -80rpx;
  right: 20rpx;
  width: 200rpx;
  height: 200rpx;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
}

.card-logo {
  width: 80rpx;
  height: 80rpx;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20rpx;
}

.logo-text {
  font-size: 36rpx;
  color: #ffffff;
  font-weight: bold;
}

.card-info {
  display: flex;
  align-items: baseline;
  margin-bottom: 30rpx;
}

.bank-name {
  font-size: 32rpx;
  color: #ffffff;
  font-weight: bold;
  margin-right: 16rpx;
}

.card-type {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  background-color: rgba(255, 255, 255, 0.15);
  padding: 4rpx 16rpx;
  border-radius: 20rpx;
}

.card-no-wrap {
  margin-bottom: 30rpx;
}

.card-no {
  font-size: 36rpx;
  color: #ffffff;
  letter-spacing: 8rpx;
  font-family: 'Courier New', monospace;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
}

.default-badge {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 6rpx 20rpx;
  border-radius: 20rpx;
}

.badge-text {
  font-size: 20rpx;
  color: #ffffff;
}

/* 银行卡操作 */
.card-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx 0;
}

.action-item {
  display: flex;
  align-items: center;
  margin: 0 40rpx;
}

.radio-circle {
  width: 36rpx;
  height: 36rpx;
  border: 2rpx solid #dcdfe6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 10rpx;
}

.radio-circle.active {
  border-color: #1989fa;
}

.radio-dot {
  width: 18rpx;
  height: 18rpx;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-radius: 50%;
}

.action-icon {
  font-size: 28rpx;
  margin-right: 8rpx;
}

.action-text {
  font-size: 24rpx;
  color: #606266;
}

/* 底部添加按钮 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.add-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 24rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-icon {
  font-size: 36rpx;
  color: #ffffff;
  margin-right: 10rpx;
}

.btn-text {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: 500;
}
</style>
