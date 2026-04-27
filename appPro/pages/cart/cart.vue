<template>
  <view class="cart-page">
    <!-- 空购物车状态 -->
    <view class="empty-cart" v-if="cartList.length === 0">
      <view class="empty-icon-wrap">
        <text class="empty-icon-text">🛒</text>
      </view>
      <text class="empty-text">购物车空空如也</text>
      <view class="go-shopping-btn" @tap="goShopping">
        <text class="btn-text">去逛逛</text>
      </view>
    </view>

    <!-- 购物车列表 -->
    <view class="cart-content" v-else>
      <scroll-view class="cart-scroll" scroll-y>
        <view class="shop-group" v-for="(shop, shopIndex) in cartList" :key="shop.shopId">
          <view class="shop-header">
            <view class="checkbox-wrap" @tap="toggleShopSelect(shopIndex)">
              <view class="checkbox" :class="{ checked: shop.selected }">
                <text class="check-icon" v-if="shop.selected">✓</text>
              </view>
            </view>
            <text class="shop-name">{{ shop.shopName }}</text>
          </view>
          
          <view 
            class="goods-item" 
            v-for="(goods, goodsIndex) in shop.goodsList" 
            :key="goods.id"
          >
            <view class="checkbox-wrap" @tap="toggleGoodsSelect(shopIndex, goodsIndex)">
              <view class="checkbox" :class="{ checked: goods.selected }">
                <text class="check-icon" v-if="goods.selected">✓</text>
              </view>
            </view>
            
            <view class="goods-image-wrap" @tap="goToDetail(goods)">
              <image class="goods-image" :src="goods.image" mode="aspectFill" />
            </view>
            
            <view class="goods-info">
              <text class="goods-name">{{ goods.name }}</text>
              <view class="goods-spec">
                <text class="spec-text">{{ goods.specName }}</text>
              </view>
              <view class="goods-footer">
                <view class="price-wrap">
                  <text class="price-symbol">¥</text>
                  <text class="price-value">{{ goods.price }}</text>
                </view>
                <view class="right-section">
                  <view class="quantity-wrap">
                    <view class="quantity-btn" @tap="decreaseQuantity(shopIndex, goodsIndex)">
                      <text class="btn-text">-</text>
                    </view>
                    <view class="quantity-input">
                      <text class="quantity-text">{{ goods.quantity }}</text>
                    </view>
                    <view class="quantity-btn" @tap="increaseQuantity(shopIndex, goodsIndex)">
                      <text class="btn-text">+</text>
                    </view>
                  </view>
                  <view class="delete-btn" @tap="deleteGoods(shopIndex, goodsIndex)">
                    <text class="delete-icon">🗑️</text>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 底部结算栏 -->
    <view class="bottom-bar" v-if="cartList.length > 0">
      <view class="select-all-wrap" @tap="toggleSelectAll">
        <view class="checkbox" :class="{ checked: isAllSelected }">
          <text class="check-icon" v-if="isAllSelected">✓</text>
        </view>
        <text class="select-text">全选</text>
      </view>
      
      <view class="settlement-wrap">
        <view class="total-wrap">
          <text class="total-text">合计：</text>
          <text class="total-symbol">¥</text>
          <text class="total-value">{{ totalPrice }}</text>
        </view>
        <view class="settlement-btn" @tap="goSettlement">
          <text class="settlement-text">结算({{ selectedCount }})</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      cartList: [
        {
          shopId: 1,
          shopName: '健康医疗器械专营店',
          selected: false,
          goodsList: [
            {
              id: 1,
              name: '智能血压计 精准测量 家用必备',
              image: '/static/images/product1.jpg',
              price: 199.00,
              specName: '标准版',
              quantity: 1,
              selected: false,
              stock: 50
            },
            {
              id: 2,
              name: '天然维生素C 增强免疫力 100片装',
              image: '/static/images/product2.jpg',
              price: 68.00,
              specName: '100片装',
              quantity: 2,
              selected: false,
              stock: 300
            }
          ]
        }
      ]
    }
  },
  computed: {
    // 是否全选
    isAllSelected() {
      if (this.cartList.length === 0) return false
      return this.cartList.every(shop => 
        shop.goodsList.length > 0 && shop.goodsList.every(goods => goods.selected)
      )
    },
    
    // 选中的商品数量
    selectedCount() {
      let count = 0
      this.cartList.forEach(shop => {
        shop.goodsList.forEach(goods => {
          if (goods.selected) {
            count += goods.quantity
          }
        })
      })
      return count
    },
    
    // 总价
    totalPrice() {
      let total = 0
      this.cartList.forEach(shop => {
        shop.goodsList.forEach(goods => {
          if (goods.selected) {
            total += goods.price * goods.quantity
          }
        })
      })
      return total.toFixed(2)
    }
  },
  methods: {
    // 切换店铺选中
    toggleShopSelect(shopIndex) {
      const shop = this.cartList[shopIndex]
      const isSelected = !shop.selected
      shop.selected = isSelected
      shop.goodsList.forEach(goods => {
        goods.selected = isSelected
      })
    },
    
    // 切换商品选中
    toggleGoodsSelect(shopIndex, goodsIndex) {
      const shop = this.cartList[shopIndex]
      const goods = shop.goodsList[goodsIndex]
      goods.selected = !goods.selected
      
      // 更新店铺选中状态
      shop.selected = shop.goodsList.every(g => g.selected)
    },
    
    // 全选/取消全选
    toggleSelectAll() {
      const isAllSelected = !this.isAllSelected
      this.cartList.forEach(shop => {
        shop.selected = isAllSelected
        shop.goodsList.forEach(goods => {
          goods.selected = isAllSelected
        })
      })
    },
    
    // 增加数量
    increaseQuantity(shopIndex, goodsIndex) {
      const goods = this.cartList[shopIndex].goodsList[goodsIndex]
      if (goods.quantity < goods.stock) {
        goods.quantity++
      } else {
        this.$utils.showToast('已达到库存上限')
      }
    },
    
    // 减少数量
    decreaseQuantity(shopIndex, goodsIndex) {
      const goods = this.cartList[shopIndex].goodsList[goodsIndex]
      if (goods.quantity > 1) {
        goods.quantity--
      } else {
        this.$utils.showToast('数量不能少于1')
      }
    },
    
    // 删除商品
    deleteGoods(shopIndex, goodsIndex) {
      uni.showModal({
        title: '提示',
        content: '确定删除该商品吗？',
        success: (res) => {
          if (res.confirm) {
            const shop = this.cartList[shopIndex]
            shop.goodsList.splice(goodsIndex, 1)
            
            // 如果店铺没有商品了，删除店铺
            if (shop.goodsList.length === 0) {
              this.cartList.splice(shopIndex, 1)
            }
            
            this.$utils.showToast('删除成功', 'success')
          }
        }
      })
    },
    
    // 去逛逛
    goShopping() {
      uni.switchTab({
        url: '/pages/shop/shop'
      })
    },
    
    // 去商品详情
    goToDetail(goods) {
      uni.navigateTo({
        url: `/pages/product/product?id=${goods.id}`
      })
    },
    
    // 去结算
    goSettlement() {
      if (this.selectedCount === 0) {
        this.$utils.showToast('请选择要结算的商品')
        return
      }
      uni.navigateTo({
        url: '/pages/payment/payment?from=cart'
      })
    }
  }
}
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  background-color: #f5f7fa;
  display: flex;
  flex-direction: column;
}

/* 空购物车 */
.empty-cart {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 200rpx;
}

.empty-icon-wrap {
  width: 200rpx;
  height: 200rpx;
  background-color: #f5f7fa;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30rpx;
}

.empty-icon-text {
  font-size: 100rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #909399;
  margin-bottom: 40rpx;
}

.go-shopping-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 20rpx 80rpx;
  border-radius: 40rpx;
}

.btn-text {
  font-size: 30rpx;
  color: #ffffff;
}

/* 购物车内容 */
.cart-content {
  flex: 1;
  padding-bottom: 180rpx;
}

.cart-scroll {
  height: 100%;
}

/* 店铺分组 */
.shop-group {
  background-color: #ffffff;
  margin-bottom: 20rpx;
}

.shop-header {
  display: flex;
  align-items: center;
  padding: 24rpx 30rpx;
  border-bottom: 1rpx solid #f5f7fa;
}

.checkbox-wrap {
  margin-right: 20rpx;
}

.checkbox {
  width: 40rpx;
  height: 40rpx;
  border: 2rpx solid #dcdfe6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
}

.checkbox.checked {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  border-color: #1989fa;
}

.check-icon {
  font-size: 24rpx;
  color: #ffffff;
  font-weight: bold;
}

.shop-name {
  font-size: 28rpx;
  color: #303133;
  font-weight: 500;
}

/* 商品项 */
.goods-item {
  display: flex;
  align-items: center;
  padding: 24rpx 30rpx;
  position: relative;
}

.goods-image-wrap {
  margin-right: 20rpx;
}

.goods-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
}

.goods-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.goods-name {
  font-size: 28rpx;
  color: #303133;
  line-height: 1.4;
  margin-bottom: 12rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.goods-spec {
  background-color: #f5f7fa;
  padding: 6rpx 16rpx;
  border-radius: 8rpx;
  margin-bottom: 20rpx;
  align-self: flex-start;
}

.spec-text {
  font-size: 22rpx;
  color: #909399;
}

.goods-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price-wrap {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  font-size: 24rpx;
  color: #f56c6c;
  font-weight: bold;
}

.price-value {
  font-size: 32rpx;
  color: #f56c6c;
  font-weight: bold;
}

.right-section {
  display: flex;
  align-items: flex-end;
  flex-direction: column;
}

.quantity-wrap {
  display: flex;
  align-items: center;
}

.quantity-btn {
  width: 56rpx;
  height: 56rpx;
  background-color: #f5f7fa;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-input {
  width: 80rpx;
  height: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 4rpx;
}

.quantity-text {
  font-size: 28rpx;
  color: #303133;
}

.delete-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 12rpx;
  padding: 6rpx 16rpx;
  background-color: #fef0f0;
  border-radius: 8rpx;
}

.delete-icon {
  font-size: 28rpx;
  color: #f56c6c;
}

/* 底部结算栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.select-all-wrap {
  display: flex;
  align-items: center;
}

.select-text {
  font-size: 28rpx;
  color: #606266;
  margin-left: 12rpx;
}

.settlement-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.total-wrap {
  display: flex;
  align-items: baseline;
  margin-right: 30rpx;
}

.total-text {
  font-size: 28rpx;
  color: #303133;
}

.total-symbol {
  font-size: 24rpx;
  color: #f56c6c;
  font-weight: bold;
  margin-left: 8rpx;
}

.total-value {
  font-size: 36rpx;
  color: #f56c6c;
  font-weight: bold;
}

.settlement-btn {
  background: linear-gradient(135deg, #1989fa 0%, #007aff 100%);
  padding: 20rpx 50rpx;
  border-radius: 40rpx;
}

.settlement-text {
  font-size: 28rpx;
  color: #ffffff;
  font-weight: 500;
}
</style>
