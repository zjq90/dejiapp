<template>
  <view class="address-edit-page">
    <!-- 表单内容 -->
    <view class="form-section">
      <view class="form-item">
        <text class="form-label">收货人</text>
        <input 
          class="form-input" 
          v-model="formData.name"
          placeholder="请输入收货人姓名"
          maxlength="20"
        />
      </view>
      
      <view class="form-item">
        <text class="form-label">手机号码</text>
        <input 
          class="form-input" 
          v-model="formData.phone"
          placeholder="请输入手机号码"
          type="number"
          maxlength="11"
        />
      </view>
      
      <picker 
        mode="multiSelector" 
        :range="regionData" 
        :value="regionIndex" 
        @change="onRegionChange"
        @columnchange="onRegionColumnChange"
      >
        <view class="form-item">
          <text class="form-label">所在地区</text>
          <view class="region-value" :class="{ placeholder: !formData.province }">
            <text v-if="formData.province">{{ formData.province }} {{ formData.city }} {{ formData.district }}</text>
            <text v-else>请选择省市区</text>
          </view>
          <text class="form-arrow">›</text>
        </view>
      </picker>
      
      <view class="form-item detail-item">
        <text class="form-label">详细地址</text>
        <textarea 
          class="form-textarea" 
          v-model="formData.detail"
          placeholder="请输入详细地址，如街道、楼牌号等"
          :maxlength="200"
        />
      </view>
      
      <view class="form-item set-default">
        <text class="form-label">设为默认地址</text>
        <switch 
          :checked="formData.isDefault" 
          @change="toggleDefault"
          color="#1989fa"
        />
      </view>
    </view>

    <!-- 底部按钮 -->
    <view class="bottom-bar">
      <view class="delete-btn" v-if="isEdit" @tap="handleDelete">
        <text class="btn-text">删除地址</text>
      </view>
      <view class="save-btn" @tap="handleSave">
        <text class="btn-text">{{ isEdit ? '保存修改' : '保存地址' }}</text>
      </view>
    </view>

  </view>
</template>

<script>
export default {
  data() {
    return {
      addressId: null,
      isEdit: false,
      
      formData: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        detail: '',
        isDefault: false
      },
      
      // 模拟省市区数据
      regionData: [
        ['广东省', '北京市', '上海市', '浙江省'],
        ['深圳市', '广州市', '东莞市'],
        ['南山区', '福田区', '罗湖区', '宝安区']
      ],
      regionIndex: [0, 0, 0]
    }
  },
  onLoad(options) {
    if (options.id) {
      this.addressId = parseInt(options.id)
      this.isEdit = true
      this.loadAddressData()
    }
  },
  methods: {
    loadAddressData() {
      const addresses = this.$mockData.addresses
      const address = addresses.find(a => a.id === this.addressId)
      if (address) {
        this.formData = {
          name: address.name,
          phone: address.phone,
          province: address.province,
          city: address.city,
          district: address.district,
          detail: address.detail,
          isDefault: address.isDefault
        }
      }
    },
    
    onRegionChange(e) {
      const value = e.detail.value
      this.formData.province = this.regionData[0][value[0]]
      this.formData.city = this.regionData[1][value[1]]
      this.formData.district = this.regionData[2][value[2]]
      this.regionIndex = value
    },
    
    onRegionColumnChange(e) {
      // 处理列变化
    },
    
    toggleDefault(e) {
      this.formData.isDefault = e.detail.value
    },
    
    handleSave() {
      if (!this.formData.name.trim()) {
        this.$utils.showToast('请输入收货人姓名')
        return
      }
      
      if (!this.formData.phone.trim()) {
        this.$utils.showToast('请输入手机号码')
        return
      }
      
      if (!/^1[3-9]\d{9}$/.test(this.formData.phone)) {
        this.$utils.showToast('请输入正确的手机号码')
        return
      }
      
      if (!this.formData.province) {
        this.$utils.showToast('请选择所在地区')
        return
      }
      
      if (!this.formData.detail.trim()) {
        this.$utils.showToast('请输入详细地址')
        return
      }
      
      this.$utils.showLoading('保存中...')
      
      setTimeout(() => {
        this.$utils.hideLoading()
        this.$utils.showToast(this.isEdit ? '修改成功' : '添加成功', 'success')
        
        setTimeout(() => {
          uni.navigateBack()
        }, 1500)
      }, 1000)
    },
    
    handleDelete() {
      uni.showModal({
        title: '提示',
        content: '确定删除该收货地址吗？',
        success: (res) => {
          if (res.confirm) {
            this.$utils.showLoading('删除中...')
            
            setTimeout(() => {
              this.$utils.hideLoading()
              this.$utils.showToast('删除成功', 'success')
              
              setTimeout(() => {
                uni.navigateBack()
              }, 1500)
            }, 1000)
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.address-edit-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 表单区域 */
.form-section {
  background-color: #ffffff;
  margin-top: 20rpx;
}

.form-item {
  display: flex;
  align-items: center;
  padding: 28rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.form-item:last-child {
  border-bottom: none;
}

.form-label {
  width: 160rpx;
  font-size: 28rpx;
  color: #303133;
  flex-shrink: 0;
}

.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
}

.region-value {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
}

.region-value.placeholder {
  color: #c0c4cc;
}

.form-arrow {
  font-size: 32rpx;
  color: #909399;
  margin-left: 20rpx;
}

.form-item.detail-item {
  align-items: flex-start;
  padding-top: 24rpx;
  padding-bottom: 24rpx;
}

.form-textarea {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
  min-height: 160rpx;
}

.form-item.set-default {
  justify-content: space-between;
}

/* 底部按钮 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  background-color: #ffffff;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.delete-btn {
  flex: 1;
  padding: 24rpx 0;
  border: 2rpx solid #f56c6c;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.delete-btn .btn-text {
  font-size: 30rpx;
  color: #f56c6c;
}

.save-btn {
  flex: 2;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 24rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.save-btn .btn-text {
  font-size: 30rpx;
  color: #ffffff;
  font-weight: 500;
}
</style>
