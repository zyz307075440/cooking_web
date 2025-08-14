<template>
	<div class="page home" v-if="detail">
		<div class="video-layer" v-if="showVideo">
			<video :src="videoSrc" controls="controls" autoplay="true" preload="auto" x5-video-player-type="h5"
				x5-video-orientation="portraint" webkit-playsinline="true" x5-video-player-fullscreen="true"
				airplay="allow" x-webkit-airplay="allow" playsinline="true"></video>
			<div class="close_layer" @click="showVideo = false">
				<img src="/imgs/icon/close.png" alt="">
			</div>
		</div>

		<div class="container">
			<div id="PageMain" class="index">
				<div class="logo">
					<img src="/imgs/home/logo.png" alt="">
				</div>
				<div class="menu-swiper">
					<div class="menu">
						<div class="menu-item" v-for="(item, index) in menus" :key="index" @click="handleMenu(item)">
							{{item.text}}
						</div>
					</div>
				</div>
				<div class="swiper">
					<swiper :options="swiperOptions" ref="mySwiper">
						<!-- 轮播项 -->
						<swiper-slide v-for="(item, index) in detail.banners" :key="index">
							<img :src="item" class="slide-image" alt="轮播图" @click="handleZx" />
						</swiper-slide>
					</swiper>
				</div>

				<!-- 热门专业 -->
				<div class="floor1">
					<div class="floor-title">
						<img src="/imgs/home/hot-course.png" alt="">
					</div>
					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor1List" :key="index"
							@click="handleVideo(item)">
							<div class="img-wrap">
								<img v-lazy="item.img" alt="">
							</div>
							<div class="floor-item-bar">
								<div class="floor-item-title">
									<img class="play" src="/imgs/home/play.png" alt="">
									<div class="floor-item-name">{{item.title}}</div>
								</div>
								<div class="floor-btn ljzx" @click="handleZx">咨询学费</div>
							</div>
						</div>
					</div>
					<div class="floor-btns">
						<div class="btn ljzx" @click="handleZx">查看更多热门专业 &gt;</div>
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}} &gt;</a></div>
					</div>
				</div>
				<!-- 你适合学什么 -->
				<div class="floor2">
					<div class="floor-title">
						<img src="/imgs/home/what-are-you.png" alt="">
					</div>
					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor2List" :key="index"
							@click="handleVideo(item)">
							<div class="floor-content">
								<div class="floor-subtitle">{{item.title}}</div>
								<div class="floor-desc" v-html="item.desc"></div>
								<div class="btn-zx ljzx" @click="handleZx">立即咨询</div>
							</div>
							<div class="img-wrap">
								<img v-lazy="item.img" alt="" />
							</div>
						</div>
					</div>
				</div>
				<!-- 公告消息 -->
				<div class="notice">
					<div class="notice-item" v-for="(item, index) in detail.message" :key="index">
						<div class="notice-content">
							<div class="gg-icon"><img src="/imgs/lb.png" alt="" /></div>
							<div class="notice-text">{{item}}</div>
						</div>
						<div class="ljbm" @click="handleZx">立即报名 ></div>
					</div>
				</div>

				<div class="banner">
					<img src="/imgs/banner1.png" alt="" />
				</div>
				<!-- 实景教学 -->
				<div class="floor3">
					<div class="floor-title">
						<img src="/imgs/home/live-teaching.png" alt="">
					</div>
					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor3List" :key="index"
							@click="handleVideo(item)">
							<div class="img-wrap">
								<img v-lazy="item.img" alt="">
							</div>
							<div class="floor-item-bar">
								<div class="floor-item-title">
									<img class="play" src="/imgs/home/play.png" alt="">
									<div class="floor-item-name">{{item.title}}</div>
								</div>
							</div>
						</div>
					</div>
					<div class="floor-btns">
						<div class="btn ljzx" @click="handleZx">来校报名享千元助学金 &gt;</div>
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}} &gt;</a></div>
					</div>
				</div>
				<!-- 特色教学课堂 -->
				<div class="floor4">
					<div class="floor-title">
						<img src="/imgs/home/featured-teaching.png" alt="">
					</div>
					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor4List" :key="index"
							@click="handleVideo(item)">
							<div class="img-wrap">
								<img v-lazy="item.img" alt="">
							</div>
							<div class="floor-item-bar">
								<div class="floor-item-title">
									<img class="play" src="/imgs/home/play.png" alt="">
									<div class="floor-item-name">{{item.title}}</div>
								</div>
							</div>
						</div>
					</div>
					<div class="floor-btns">
						<div class="btn ljzx" @click="handleZx">查看更多热门专业 &gt;</div>
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}} &gt;</a></div>
					</div>
				</div>
				<!-- 作品锦集 -->
				<div class="floor5">
					<div class="floor-title">
						<img src="/imgs/home/collection.png" alt="">
					</div>
					<div class="tabs">
						<div :class="['tab-item', {'tab-item-active': showZp == item.key}]" data-name="zhongcan"
							@click="handleFloor5(item.key)" v-for="(item, index) in detail.floor5Tabs" :key="index">
							{{item.text}}
						</div>

					</div>
					<div class="floor-list">
						<div class="floor-list">
							<div :class="['leixing', key]" v-show="showZp == key"
								v-for="(item, key) in detail.floor5List" :key="key">
								<div class="floor-item" v-for="(itemj, index) in item" :key="index">
									<div class="img-wrap">
										<img v-lazy="itemj.img" alt="" @click="handleZx">
									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="floor-btns">
						<div class="btn ljzx" @click="handleZx">来校报名享千元助学金 &gt;</div>
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}} &gt;</a></div>
					</div>
				</div>
				<div class="banner">
					<img src="/imgs/banner2.png" alt="" />
				</div>
				<!-- banner视频 -->
				<div class="floor6">
					<div class="img-wrap" @click="handleVideo(detail.floor6List)">
						<img v-lazy="detail.floor6List.img" alt="">
					</div>
				</div>
				<!-- 走进北方 -->
				<div class="floor7">
					<div class="floor-title">
						<img src="/imgs/home/campus.png" alt="">
					</div>

					<div class="floor-list">
						<div class="img-wrap">
							<img v-lazy="detail.floor7List.imgs.img" alt="" @click="handleZx" />
						</div>
						<div class="floor-right">
							<div class="img-wrap" v-for="(item, index) in detail.floor7List.imgs1" :key="index"><img
									v-lazy="item.img" alt="" /></div>
						</div>
					</div>

					<div class="floor7-swiper">
						<div class="floor7-swiper-container">

							<swiper :options="swiperOptions1" ref="mySwiper">
								<!-- 轮播项 -->
								<swiper-slide v-for="(item, index) in detail.floor7List.swiper" :key="index">
									<img v-lazy="item.img" class="slide-image" alt="轮播图" @click="handleZx" />
								</swiper-slide>
							</swiper>
							<div class="swiper-button-next">
								<img src="/imgs/home/7/swiper/right.png" alt="" />
							</div>
							<div class="swiper-button-prev">
								<img src="/imgs/home/7/swiper/left.png" alt="" />
							</div>
						</div>
					</div>
				</div>
				<!-- 就业指导 -->
				<div class="floor8">
					<div class="floor-title">
						<img src="/imgs/home/guidance.png" alt="">
					</div>
					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor8List" :key="index">
							<div class="img-wrap">
								<img v-lazy="item.img" alt="" @click="handleZx">
							</div>
							<div class="floor-item-bar">
								<div class="floor-item-title">
									<div class="floor-item-name" style="text-align: center;">{{item.title}}</div>
								</div>
							</div>
						</div>
					</div>

					<div class="floor-btns">
						<div class="btn ljzx" @click="handleZx">立即咨询就职企业 &gt;</div>
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}} &gt;</a></div>
					</div>
				</div>
				<!-- 新闻咨询 -->
				<div class="floor9">
					<div class="floor-title">
						<img src="/imgs/home/news-info.png" alt="">
					</div>
					<div class="floor-list">

						<div class="floor-list-item" v-for="(item, index) in detail.floor9List" :key="index">
							<div class="img-wrap"><img v-lazy="item.img" alt="" @click="handleZx" /></div>
							<div class="floor9-content">
								<div class="floor9-content-title">{{item.title}}</div>
								<div class="floor9-content-text">{{item.content}}</div>
							</div>
						</div>
					</div>
				</div>

				<div class="banner">
					<img src="/imgs/banner4.png" alt="" />
				</div>

				<div class="footer" id="form">
					<div class="footer-title">热门专业 火热招生中</div>
					<div class="footer-info">
						<div>提交信息后，我们将24小时内给您回电</div>
						<div>信息已加密，该通话对您<span>免费</span></div>
					</div>
					<div class="footer-form">
						<div class="footer-form-item">
							<div class="label">姓名</div>
							<div class="input"><input id="username" type="text" placeholder="请输入您的姓名"
									v-model="form.description" /></div>
						</div>
						<div class="footer-form-item">
							<div class="label">电话</div>
							<div class="input"><input id="mobile" type="text" placeholder="请输入您的电话号码" maxlength="11"
									v-model="form.mobile" /></div>
						</div>
						<div class="footer-btns">
							<div class="footer-btn" id="handleyuyue" @click="handleYuyue">预约体验课</div>
							<div class="footer-btn">来校免费接站</div>
						</div>
					</div>
				</div>
				<FooterVue></FooterVue>


			</div>
		</div>

	</div>
</template>

<script>
	import { getToken, removeToken } from '@/utils/auth.js'
	import { mixin } from '@/mixin/mixin.js'
	import FooterVue from '../components/Footer.vue';

	export default {
		name: 'Home',
		mixins: [mixin],
		components: { FooterVue },
		data() {
			return {
				detail: '',
				showVideo: false,
				videoSrc: 'https://static.beifang.net/bf/main/video/20221228_161525_93989.mp4',
				menus: [
					{ 'url': '/', 'text': '首页' },
					{ 'url': '/info', 'text': '简介' },
					{ 'url': '', 'text': '专业' },
					{ 'url': '', 'text': '实训' },
					{ 'url': '', 'text': '就业' },
					{ 'url': '', 'text': '新闻' },
					{ 'url': '', 'text': '校园' },
					{ 'url': '', 'text': '本科3+1' },
					{ 'url': '', 'text': '在线报名' },
				],
				showZp: '',
				// Swiper 配置项
				swiperOptions: {
					slidesPerView: 1,
					spaceBetween: 30,
					loop: true,
					pagination: {
						el: '.swiper-pagination',
						clickable: true
					},
					navigation: {
						nextEl: '.swiper-button-next',
						prevEl: '.swiper-button-prev'
					},
					autoplay: {
						delay: 3000
					}
				},
				swiperOptions1: {
					slidesPerView: 3,
					spaceBetween: 20,
					pagination: {
						el: '.swiper-pagination',
						clickable: true
					},
					navigation: {
						nextEl: '.swiper-button-next',
						prevEl: '.swiper-button-prev'
					},
					autoplay: {
						delay: 3000
					}
				},

			}
		},
		mounted() {
			this.getData()

		},
		methods: {
			getData() {
				this.$fetch({
					url: '/json/home.json',
					fileType: 'JSON'
				}).then(res => {
					this.detail = res;
					this.showZp = res.floor5Tabs[0].key;
				})
			},
			handleZx() {
				$("html, body").scrollTop($(document).height());
			},
			handleMenu(item) {
				this.$router.push(item.url)
			},
			handleVideo(item) {
				this.videoSrc = item.video;
				this.showVideo = true;
			},
			handleFloor5(key) {
				this.showZp = key
			},

		}
	}
</script>
<style lang="scss">
	@import "./home.scss";
</style>