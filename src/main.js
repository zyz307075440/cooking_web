import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import request from './utils/request'

import VueAwesomeSwiper from 'vue-awesome-swiper';
import'swiper/css/swiper.css'; // 引入 Swiper 样式

import VueLazyload from 'vue-lazyload';



 
Vue.use(VueLazyload, {
  preLoad: 1.3,
  loading: '/imgs/icon/340_240.png',
  attempt: 1
});

Vue.use(VueAwesomeSwiper);

Vue.prototype.$fetch = request;

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
