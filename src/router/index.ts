import { createRouter, createWebHistory } from 'vue-router'
import ShoppingCart from '../components/ShoppingCart.vue'
import CreateBook from '../components/CreateBook.vue'
import BookDetail from '../components/BookDetail.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: ShoppingCart },
        { path: '/create', component: CreateBook },
        { path: '/detail', component: BookDetail }
    ]
})

export default router