<template>
  <view class="shop-page">
    <!-- 顶部标签切换 -->
    <view class="tabs-header">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'normal' }"
        @tap="switchTab('normal')"
      >
        <text class="tab-text">商城</text>
        <view class="tab-indicator" v-if="currentTab === 'normal'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'points' }"
        @tap="switchTab('points')"
      >
        <text class="tab-text">积分商城</text>
        <view class="tab-indicator" v-if="currentTab === 'points'"></view>
      </view>
    </view>

    <!-- 分类导航 -->
    <scroll-view class="category-scroll" scroll-x>
      <view class="category-list">
        <view 
          class="category-item" 
          :class="{ active: currentCategory === item.id }"
          v-for="item in categories" 
          :key="item.id"
          @tap="selectCategory(item)"
        >
          <text class="category-name">{{ item.name }}</text>
        </view>
      </view>
    </scroll-view>

    <!-- 商品列表 -->
    <view class="products-section">
      <view 
        class="product-card" 
        v-for="product in filteredProducts" 
        :key="product.id"
        @tap="goToProductDetail(product)"
      >
        <view class="product-image-wrap">
          <image class="product-image" :src="product.image" mode="aspectFill" />
          <view class="product-badge" v-if="currentTab === 'points'">
            <text class="badge-text">积分兑换</text>
          </view>
        </view>
        <view class="product-info">
          <text class="product-name">{{ product.name }}</text>
          <view class="product-price-wrap">
            <view class="price-left">
              <text class="price-symbol" v-if="currentTab === 'normal'">¥</text>
              <text class="price-value">{{ currentTab === 'normal' ? product.price : product.points }}</text>
              <text class="price-unit" v-if="currentTab === 'points'">积分</text>
            </view>
            <text class="original-price" v-if="currentTab === 'normal'">¥{{ product.originalPrice }}</text>
          </view>
          <view class="product-footer">
            <text class="product-sales">已售{{ product.sales }}</text>
            <view class="add-cart-btn" @tap.stop="addToCart(product)">
              <text class="add-cart-text">加入购物车</text>
            </view>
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
      currentTab: 'normal',
      currentCategory: 1,
      categories: [],
      products: []
    }
  },
  onLoad() {
    this.loadData()
  },
  computed: {
    filteredProducts() {
      if (this.currentCategory === 1) {
        return this.products
      }
      const categoryName = this.categories.find(c => c.id === this.currentCategory)?.name
      if (!categoryName) return this.products
      return this.products.filter(p => p.category === categoryName)
    }
  },
  methods: {
    loadData() {
      this.categories = this.$mockData.categories
      this.products = this.$mockData.products
    },
    
    switchTab(tab) {
      this.currentTab = tab
    },
    
    selectCategory(category) {
      this.currentCategory = category.id
    },
    
    goToProductDetail(product) {
      uni.navigateTo({
        url: `/pages/product/product?id=${product.id}&type=${this.currentTab}`
      })
    },
    
    addToCart(product) {
      uni.showToast({
        title: '已加入购物车',
        icon: 'success'
      })
    }
  }
}
</script>

<style scoped>
.shop-page {
  min-height: 100vh;
  background-color: #f5f7fa;
}

/* 顶部标签 */
.tabs-header {
  display: flex;
  background-color: #ffffff;
  padding: 0 40rpx;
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
  padding: 30rpx 0;
  position: relative;
}

.tab-text {
  font-size: 30rpx;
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
  width: 60rpx;
  height: 6rpx;
  background-color: #1989fa;
  border-radius: 3rpx;
}

/* 分类导航 */
.category-scroll {
  white-space: nowrap;
  background-color: #ffffff;
  margin-top: 2rpx;
}

.category-list {
  display: flex;
  padding: 20rpx 0;
}

.category-item {
  padding: 12rpx 32rpx;
  margin: 0 16rpx;
  border-radius: 30rpx;
  background-color: #f5f7fa;
}

.category-item.active {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
}

.category-name {
  font-size: 26rpx;
  color: #606266;
}

.category-item.active .category-name {
  color: #ffffff;
}

/* 商品列表 */
.products-section {
  padding: 20rpx;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.product-card {
  width: calc(50% - 10rpx);
  background-color: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.product-image-wrap {
  position: relative;
  width: 100%;
  height: 350rpx;
}

.product-image {
  width: 100%;
  height: 100%;
}

.product-badge {
  position: absolute;
  top: 16rpx;
  left: 16rpx;
  background: linear-gradient(135deg, #f56c6c 0%, #e6a23c 100%);
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.badge-text {
  font-size: 20rpx;
  color: #ffffff;
}

.product-info {
  padding: 20rpx;
}

.product-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
  line-height: 1.4;
  height: 78rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: 16rpx;
}

.product-price-wrap {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.price-left {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 24rpx;
  color: #f56c6c;
  font-weight: bold;
  margin-right: 4rpx;
}

.price-value {
  font-size: 36rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-unit {
  font-size: 22rpx;
  color: #f56c6c;
  margin-left: 4rpx;
}

.original-price {
  font-size: 24rpx;
  color: #909399;
  text-decoration: line-through;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-sales {
  font-size: 22rpx;
  color: #909399;
}

.add-cart-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
}

.add-cart-text {
  font-size: 22rpx;
  color: #ffffff;
}
</style>
