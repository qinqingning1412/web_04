<template>
  <div style="width: 400px; margin: 30px auto;">
    <h2>图书详情</h2>
    <p><strong>书名：</strong>{{ bookInfo.title }}</p>
    <p><strong>作者：</strong>{{ bookInfo.author }}</p>
    <p><strong>单价：</strong>{{ bookInfo.price }}</p>
    <p><strong>分类：</strong>{{ bookInfo.category }}</p>
    <p><strong>简介：</strong>{{ bookInfo.intro }}</p>
    <button @click="goBack" style="padding: 5px 20px;">返回</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// 从 URL 的 query 参数里把传过来的数据读出来
const bookInfo = computed(() => route.query)

// 返回上一页
const goBack = () => {
  router.push('/')
}
</script>