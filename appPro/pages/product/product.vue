<template>
  <view class="product-page">
    <!-- 商品图片轮播 -->
    <swiper class="image-swiper" indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ffffff" autoplay circular>
      <swiper-item v-for="(img, index) in productImages" :key="index">
        <image class="product-image" :src="img" mode="aspectFill" />
      </swiper-item>
    </swiper>

    <!-- 商品信息 -->
    <view class="product-info-section">
      <view class="price-row">
        <view class="price-left">
          <view v-if="pageType === 'normal'">
            <text class="price-symbol">¥</text>
            <text class="price-value">{{ selectedSpec.price }}</text>
            <text class="original-price">¥{{ product.originalPrice }}</text>
          </view>
          <view v-else>
            <text class="price-value points">{{ selectedSpec.points }}</text>
            <text class="price-unit">积分</text>
          </view>
        </view>
        <view class="sales-info">
          <text class="sales-text">已售{{ product.sales }}</text>
        </view>
      </view>
      
      <text class="product-name">{{ product.name }}</text>
      
      <view class="product-category">
        <text class="category-label">分类：</text>
        <text class="category-value">{{ product.category }}</text>
      </view>
    </view>

    <!-- 规格选择 -->
    <view class="spec-section">
      <view class="spec-header" @tap="showSpecPopup = true">
        <text class="spec-label">已选</text>
        <text class="spec-value">{{ selectedSpec.name }}</text>
        <text class="spec-arrow">›</text>
      </view>
    </view>

    <!-- 商品介绍 -->
    <view class="description-section">
      <view class="section-title-row">
        <text class="section-title">商品介绍</text>
      </view>
      <view class="description-content">
        <text class="description-text">{{ product.description }}</text>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="action-left">
        <view class="action-item" @tap="goToHome">
          <text class="action-icon">🏠</text>
          <text class="action-text">首页</text>
        </view>
        <view class="action-item" @tap="goToCart">
          <text class="action-icon">🛒</text>
          <text class="action-text">购物车</text>
          <view class="cart-badge" v-if="cartCount > 0">
            <text class="badge-text">{{ cartCount }}</text>
          </view>
        </view>
      </view>
      
      <view class="action-right">
        <view class="add-cart-btn" @tap="handleAddCart">
          <text class="btn-text">加入购物车</text>
        </view>
        <view class="buy-btn" @tap="handleBuyNow">
          <text class="btn-text">{{ pageType === 'points' ? '积分兑换' : '立即购买' }}</text>
        </view>
      </view>
    </view>

    <!-- 规格选择弹窗 -->
    <view class="spec-popup-mask" v-if="showSpecPopup" @tap="showSpecPopup = false">
      <view class="spec-popup" @tap.stop>
        <view class="popup-header">
          <view class="popup-product-info">
            <image class="popup-product-image" :src="product.image" mode="aspectFill" />
            <view class="popup-product-text">
              <view class="popup-price" v-if="pageType === 'normal'">
                <text class="price-symbol">¥</text>
                <text class="price-value">{{ selectedSpec.price }}</text>
              </view>
              <view class="popup-price" v-else>
                <text class="price-value points">{{ selectedSpec.points }}</text>
                <text class="price-unit">积分</text>
              </view>
              <text class="popup-stock">库存{{ selectedSpec.stock }}件</text>
              <text class="popup-selected">已选：{{ selectedSpec.name }}</text>
            </view>
          </view>
          <view class="popup-close" @tap="showSpecPopup = false">
            <text class="close-icon">✕</text>
          </view>
        </view>
        
        <view class="popup-content">
          <view class="spec-group">
            <text class="spec-group-label">规格</text>
            <view class="spec-options">
              <view 
                class="spec-option" 
                :class="{ active: selectedSpec.id === spec.id }"
                v-for="spec in product.specs" 
                :key="spec.id"
                @tap="selectSpec(spec)"
              >
                <text class="spec-option-text">{{ spec.name }}</text>
              </view>
            </view>
          </view>
          
          <view class="quantity-group">
            <text class="quantity-label">数量</text>
            <view class="quantity-selector">
              <view class="quantity-btn" @tap="decreaseQuantity">
                <text class="btn-text">-</text>
              </view>
              <view class="quantity-input">
                <text class="quantity-text">{{ quantity }}</text>
              </view>
              <view class="quantity-btn" @tap="increaseQuantity">
                <text class="btn-text">+</text>
              </view>
            </view>
          </view>
        </view>
        
        <view class="popup-footer">
          <view class="popup-add-cart-btn" @tap="confirmAddCart">
            <text class="btn-text">加入购物车</text>
          </view>
          <view class="popup-buy-btn" @tap="confirmBuyNow">
            <text class="btn-text">{{ pageType === 'points' ? '积分兑换' : '立即购买' }}</text>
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
      productId: 1,
      pageType: 'normal',
      product: {},
      productImages: [],
      selectedSpec: {},
      quantity: 1,
      cartCount: 0,
      showSpecPopup: false
    }
  },
  onLoad(options) {
    this.productId = options.id ? parseInt(options.id) : 1
    this.pageType = options.type || 'normal'
    this.loadProductData()
  },
  methods: {
    loadProductData() {
      const products = this.$mockData.products
      this.product = products.find(p => p.id === this.productId) || products[0]
      this.productImages = [this.product.image, this.product.image, this.product.image]
      this.selectedSpec = this.product.specs[0]
    },
    
    selectSpec(spec) {
      this.selectedSpec = spec
      this.quantity = 1
    },
    
    decreaseQuantity() {
      if (this.quantity > 1) {
        this.quantity--
      } else {
        this.$utils.showToast('数量不能少于1')
      }
    },
    
    increaseQuantity() {
      if (this.quantity < this.selectedSpec.stock) {
        this.quantity++
      } else {
        this.$utils.showToast('已达到库存上限')
      }
    },
    
    handleAddCart() {
      this.showSpecPopup = true
    },
    
    handleBuyNow() {
      this.showSpecPopup = true
    },
    
    confirmAddCart() {
      this.cartCount += this.quantity
      this.showSpecPopup = false
      this.$utils.showToast('已加入购物车', 'success')
    },
    
    confirmBuyNow() {
      this.showSpecPopup = false
      uni.navigateTo({
        url: `/pages/payment/payment?from=product&id=${this.productId}&specId=${this.selectedSpec.id}&quantity=${this.quantity}&type=${this.pageType}`
      })
    },
    
    goToHome() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    },
    
    goToCart() {
      uni.switchTab({
        url: '/pages/cart/cart'
      })
    }
  }
}
</script>

<style scoped>
.product-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  padding-bottom: 120rpx;
}

/* 图片轮播 */
.image-swiper {
  width: 100%;
  height: 600rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

/* 商品信息 */
.product-info-section {
  background-color: #ffffff;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 20rpx;
}

.price-left {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 28rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-value {
  font-size: 48rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-value.points {
  color: #1989fa;
}

.price-unit {
  font-size: 26rpx;
  color: #1989fa;
  margin-left: 8rpx;
}

.original-price {
  font-size: 26rpx;
  color: #909399;
  text-decoration: line-through;
  margin-left: 16rpx;
}

.sales-info {
  font-size: 24rpx;
  color: #909399;
}

.product-name {
  font-size: 32rpx;
  color: #303133;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 16rpx;
}

.product-category {
  display: flex;
  align-items: center;
}

.category-label {
  font-size: 26rpx;
  color: #909399;
}

.category-value {
  font-size: 26rpx;
  color: #606266;
}

/* 规格选择 */
.spec-section {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.spec-header {
  display: flex;
  align-items: center;
  padding: 30rpx;
}

.spec-label {
  font-size: 28rpx;
  color: #909399;
  margin-right: 20rpx;
}

.spec-value {
  flex: 1;
  font-size: 28rpx;
  color: #303133;
}

.spec-arrow {
  font-size: 32rpx;
  color: #909399;
}

/* 商品介绍 */
.description-section {
  background-color: #ffffff;
  padding: 30rpx;
}

.section-title-row {
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #f5f7fa;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 30rpx;
  color: #303133;
  font-weight: bold;
}

.description-content {
  line-height: 1.8;
}

.description-text {
  font-size: 28rpx;
  color: #606266;
  line-height: 1.8;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding: 16rpx 20rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.action-left {
  display: flex;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 24rpx;
  position: relative;
}

.action-icon {
  font-size: 40rpx;
  margin-bottom: 4rpx;
}

.action-text {
  font-size: 22rpx;
  color: #606266;
}

.cart-badge {
  position: absolute;
  top: 0;
  right: 8rpx;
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

.action-right {
  flex: 1;
  display: flex;
  margin-left: 20rpx;
}

.add-cart-btn {
  flex: 1;
  background: linear-gradient(135deg, #e6a23c 0%, #f56c6c 100%);
  margin-right: 16rpx;
  padding: 20rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.buy-btn {
  flex: 1;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 20rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 500;
}

/* 规格选择弹窗 */
.spec-popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: flex-end;
}

.spec-popup {
  width: 100%;
  background-color: #ffffff;
  border-radius: 24rpx 24rpx 0 0;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}

.popup-header {
  display: flex;
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
  position: relative;
}

.popup-product-info {
  display: flex;
  flex: 1;
}

.popup-product-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  margin-right: 24rpx;
}

.popup-product-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.popup-price {
  display: flex;
  align-items: baseline;
  margin-bottom: 12rpx;
}

.popup-stock {
  font-size: 24rpx;
  color: #909399;
  margin-bottom: 8rpx;
}

.popup-selected {
  font-size: 24rpx;
  color: #606266;
}

.popup-close {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-icon {
  font-size: 32rpx;
  color: #909399;
}

.popup-content {
  flex: 1;
  padding: 30rpx;
  overflow-y: auto;
}

.spec-group {
  margin-bottom: 40rpx;
}

.spec-group-label {
  font-size: 28rpx;
  color: #303133;
  font-weight: bold;
  margin-bottom: 20rpx;
  display: block;
}

.spec-options {
  display: flex;
  flex-wrap: wrap;
}

.spec-option {
  padding: 16rpx 32rpx;
  border: 2rpx solid #dcdfe6;
  border-radius: 8rpx;
  margin-right: 20rpx;
  margin-bottom: 20rpx;
}

.spec-option.active {
  border-color: #1989fa;
  background-color: #ecf5ff;
}

.spec-option-text {
  font-size: 26rpx;
  color: #606266;
}

.spec-option.active .spec-option-text {
  color: #1989fa;
}

.quantity-group {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quantity-label {
  font-size: 28rpx;
  color: #303133;
  font-weight: bold;
}

.quantity-selector {
  display: flex;
  align-items: center;
}

.quantity-btn {
  width: 60rpx;
  height: 60rpx;
  background-color: #f5f7fa;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-input {
  width: 100rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 8rpx;
}

.quantity-text {
  font-size: 30rpx;
  color: #303133;
}

.popup-footer {
  display: flex;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  border-top: 1rpx solid #f5f7fa;
}

.popup-add-cart-btn {
  flex: 1;
  background: linear-gradient(135deg, #e6a23c 0%, #f56c6c 100%);
  margin-right: 20rpx;
  padding: 24rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.popup-buy-btn {
  flex: 1;
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 24rpx 0;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
