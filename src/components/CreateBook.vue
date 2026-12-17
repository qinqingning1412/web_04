<template>
  <div style="width: 400px; margin: 30px auto;">
    <h2>创建图书</h2>
    <div style="margin-bottom: 10px;">
      <label>书名：</label>
      <input type="text" v-model="book.title" style="width: 200px;">
    </div>
    <div style="margin-bottom: 10px;">
      <label>作者：</label>
      <input type="text" v-model="book.author" style="width: 200px;">
    </div>
    <div style="margin-bottom: 10px;">
      <label>单价：</label>
      <input type="number" v-model="book.price" style="width: 200px;">
    </div>
    <div style="margin-bottom: 10px;">
      <label>所属分类：</label>
      <select v-model="book.category" style="width: 208px;">
        <option value="小说">小说</option>
        <option value="科技">科技</option>
        <option value="历史">历史</option>
        <option value="其他">其他</option>
      </select>
    </div>
    <div style="margin-bottom: 10px;">
      <label>简介：</label><br>
      <textarea v-model="book.intro" rows="4" style="width: 100%;"></textarea>
    </div>
    <button @click="submitForm" style="padding: 5px 20px;">创建</button>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 定义表单绑定的数据
const book = reactive({
  title: '',
  author: '',
  price: '',
  category: '小说',
  intro: ''
})

// 点击创建按钮，跳转到详情页，并把数据传过去
const submitForm = () => {
  router.push({
    path: '/detail',
    query: book // 把整个对象通过 query 传过去
  })
}
</script>