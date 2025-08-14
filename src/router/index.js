import Vue from 'vue'
import VueRouter from 'vue-router'

import Home from '@/views/Home.vue'
import Introduce from '@/views/Introduce.vue'

Vue.use(VueRouter)

const routes = [{
	path: '',
	name: 'Home',
	component: Home,
	meta: { name: '' }
}, {
	path: '/info',
	name: 'Introduce',
	component: Introduce,
	meta: { name: '' }
}]

let mode = 'hash'

if (process.env.NODE_ENV == 'production') {
	mode = 'history'
}

const router = new VueRouter({
	mode,
	base: process.env.BASE_URL,
	routes
})


router.afterEach((to) => {
	document.body.scrollTo(0, 0)
	// let name = to.meta.name
	// document.title = name
})

export default router