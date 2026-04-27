<template>
  <view class="address-page">
    <!-- 地址列表 -->
    <scroll-view class="address-scroll" scroll-y>
      <view class="empty-state" v-if="addressList.length === 0">
        <text class="empty-icon">📍</text>
        <text class="empty-text">暂无收货地址</text>
      </view>
      
      <view 
        class="address-card" 
        v-for="(address, index) in addressList" 
        :key="address.id"
      >
        <view class="address-content" @tap="selectAddress(address)">
          <view class="address-header">
            <view class="address-name-phone">
              <text class="receiver-name">{{ address.name }}</text>
              <text class="receiver-phone">{{ address.phone }}</text>
            </view>
            <view class="default-badge" v-if="address.isDefault">
              <text class="badge-text">默认</text>
            </view>
          </view>
          <text class="address-detail">{{ address.province }}{{ address.city }}{{ address.district }}{{ address.detail }}</text>
        </view>
        
        <view class="address-actions">
          <view class="action-item" @tap="setDefault(address, index)">
            <view class="radio-circle" :class="{ active: address.isDefault }">
              <view class="radio-dot" v-if="address.isDefault"></view>
            </view>
            <text class="action-text">设为默认</text>
          </view>
          <view class="action-item" @tap="editAddress(address)">
            <text class="action-icon">✏️</text>
            <text class="action-text">编辑</text>
          </view>
          <view class="action-item" @tap="deleteAddress(address, index)">
            <text class="action-icon">🗑️</text>
            <text class="action-text">删除</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- 底部添加按钮 -->
    <view class="bottom-bar">
      <view class="add-btn" @tap="addAddress">
        <text class="btn-icon">+</text>
        <text class="btn-text">新增收货地址</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      addressList: [],
      isSelectMode: false
    }
  },
  onLoad(options) {
    this.isSelectMode = options.select === 'true'
    this.loadData()
  },
  methods: {
    loadData() {
      this.addressList = this.$mockData.addresses
    },
    
    selectAddress(address) {
      if (this.isSelectMode) {
        // 返回上一页并传递选中的地址
        const pages = getCurrentPages()
        const prevPage = pages[pages.length - 2]
        if (prevPage) {
          prevPage.selectedAddress = address
        }
        uni.navigateBack()
      }
    },
    
    setDefault(address, index) {
      if (address.isDefault) {
        return
      }
      
      this.addressList.forEach((item, i) => {
        item.isDefault = i === index
      })
      
      this.$utils.showToast('设置成功', 'success')
    },
    
    editAddress(address) {
      uni.navigateTo({
        url: `/pages/addressEdit/addressEdit?id=${address.id}`
      })
    },
    
    deleteAddress(address, index) {
      uni.showModal({
        title: '提示',
        content: '确定删除该收货地址吗？',
        success: (res) => {
          if (res.confirm) {
            this.addressList.splice(index, 1)
            this.$utils.showToast('删除成功', 'success')
          }
        }
      })
    },
    
    addAddress() {
      uni.navigateTo({
        url: '/pages/addressEdit/addressEdit'
      })
    }
  }
}
</script>

<style scoped>
.address-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 地址列表 */
.address-scroll {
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

/* 地址卡片 */
.address-card {
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.address-content {
  padding: 24rpx 30rpx;
}

.address-header {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.address-name-phone {
  display: flex;
  align-items: center;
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

.default-badge {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 4rpx 16rpx;
  border-radius: 4rpx;
  margin-left: 20rpx;
}

.badge-text {
  font-size: 20rpx;
  color: #ffffff;
}

.address-detail {
  font-size: 26rpx;
  color: #606266;
  line-height: 1.5;
}

/* 地址操作 */
.address-actions {
  display: flex;
  align-items: center;
  padding: 16rpx 30rpx;
  border-top: 1rpx solid #f5f7fa;
}

.action-item {
  display: flex;
  align-items: center;
  margin-right: 40rpx;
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
