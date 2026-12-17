<template>
  <div style="width: 600px; margin: 20px auto; border: 1px solid #ccc; border-radius: 8px; padding: 20px;">
    <h3 style="text-align: center;">购物结算</h3>
    <div style="border-top: 1px solid #eee; padding-top: 10px;">
      <ul style="list-style-type: disc;">
        <li v-for="(item, index) in products" :key="index" style="margin-bottom: 15px;">
          <span style="display: inline-block; width: 200px;">
            {{ item.name }} &nbsp; {{ item.price }}/件 &nbsp; {{ item.count }}件
          </span>
          <button @click="add(index)">增加数量</button>
          <button @click="reduce(index)" style="margin-left: 10px;">减少数量</button>
        </li>
      </ul>
    </div>
    <div style="border-top: 1px solid #eee; padding-top: 15px; text-align: center; font-weight: bold;">
      总价格：￥{{ totalPrice }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 定义产品数组
const products = ref([
  { name: '苹果', price: 58.8, count: 2 },
  { name: '香蕉', price: 38.8, count: 5 },
  { name: '葡萄', price: 55.8, count: 3 },
  { name: '梨', price: 40.8, count: 5 }
])

// 增加数量
const add = (index) => {
  products.value[index].count++
}

// 减少数量（不能小于0）
const reduce = (index) => {
  if (products.value[index].count > 0) {
    products.value[index].count--
  }
}

// 计算总价（使用 computed 自动监听变化，保留两位小数）
const totalPrice = computed(() => {
  let total = 0
  for (let i = 0; i < products.value.length; i++) {
    total += products.value[i].price * products.value[i].count
  }
  return total.toFixed(2) // 保留两位小数
})
</script>