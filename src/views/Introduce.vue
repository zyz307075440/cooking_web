<template>
	<div class="page info" v-if="detail">
		<div class="container">
			<div class="logo">
				<img src="/imgs/home/logo.png" alt="">
			</div>

			<div class="menu-swiper">
				<div class="menu">
					<div class="menu-item back" @click="$router.replace('/')">
						<img src="/imgs/back.png" alt="">
					</div>
					<div class="menu-item">简介</div>
					<div class="menu-item"></div>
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
			<div>

				<div class="info-floor1">
					<div class="floor-title-box">
						<div class="floor-title">
							品牌优势
						</div>
						<div class="floor-subtitle">坚持"理实一体化"教学模式，全程实训实战演练</div>
					</div>
					<div class="floor-content" v-html="detail.floor1List.text">

					</div>

					<div class="floor1imglist">
						<div class="floor1img" v-for="(item, index) in detail.floor1List.imgs" :key="index">
							<img v-lazy="item" alt=""  @click="handleZx" />
						</div>
					</div>
					<div class="floor-btns">
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}}</a></div>
					</div>
				</div>

				<div class="info-floor2">
					<div class="floor-title-box">
						<div class="floor-title">
							实践课堂
						</div>
						<div class="floor-subtitle">坚持"理实一体化"教学模式，全程实训实战演练</div>
					</div>
					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor2List" :key="index"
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
				</div>

				<div class="banner-form">
					<img v-lazy="detail.banner1" alt="" />

					<div class="form">
						<div class="form-item">
							<input type="tel" placeholder="请输入您的手机号" maxlength="11" autocomplete="off">
						</div>
						<div class="form-item">
							<input type="text" maxlength="6" placeholder="请输入验证码" />
							<button>获取验证码</button>
						</div>
					</div>
				</div>

				<div class="floor2">

					<div class="floor-title-box">
						<div class="floor-title">就业通道</div>
						<div class="floor-subtitle">坚持"理实一体化"教学模式，全程实训实战演练</div>
					</div>

					<div class="clearfex">
						<div class="floor2-item" v-for="(item, index) in detail.floor3List" :key="index">
							<img v-lazy="item.img" alt="" @click="handleZx" />
							<div>{{item.text}}</div>
						</div>
					</div>
					<div class="floor-btns" style="margin-top: 8px;">
						<div class="btn ljzx" @click="handleZx">在线咨询就业</div>
					</div>
				</div>

				<div class="floor3">
					<div class="floor-title-box">
						<div class="floor-title">学生作品</div>
						<div class="floor-subtitle">学生成长的每一步，我们都用心记录</div>
					</div>

					<div class="clearfex">
						<div class="floor-list">
							<div class="floor-item" v-for="(item, index) in detail.floor4List" :key="index">
								<img v-lazy="item.img" alt="" @click="handleZx">
								<div>{{item.text}}</div>
							</div>
						</div>
					</div>
					<div class="floor-btns" style="margin-top: 8px;">
						<div class="btn"><a :href="`tel:${detail.mobile}`">免费热线：{{detail.mobile}}</a></div>
					</div>
				</div>

				<div class="floor4">
					<div class="floor-title-box">
						<div class="floor-title">我们的优势</div>
						<div class="floor-subtitle">品牌优势、教学优势、设备优势、校企联合培养，校友助力就业</div>
					</div>


					<div class="floor-list">
						<div class="floor-item" v-for="(item, index) in detail.floor4List" :key="index">
							<img v-lazy="item.img" alt="" @click="handleZx">
							<div class="floor4-title">{{item.title}}</div>
							<div class="floor4-desc" v-for="(itemj, indexj) in item.desc" :key="indexj">{{itemj}}</div>
						</div>
					</div>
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
			</div>


		</div>
		<FooterVue></FooterVue>
	</div>
</template>

<script>
	import { getToken, removeToken } from '@/utils/auth.js'
	import { mixin } from '@/mixin/mixin.js'
	import FooterVue from '../components/Footer.vue';

	export default {
		name: 'Introduce',
		mixins: [mixin],
		components: { FooterVue },
		data() {
			return {
				detail: "",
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
			}
		},
		mounted() {
			this.getData();
		},
		methods: {
			getData() {
				this.$fetch({
					url: '/json/info.json',
					fileType: 'JSON'
				}).then(res => {
					this.detail = res;
				});
			},
			handleMenu(item) {

			},
			handleZx() {
				$("html, body").scrollTop($(document).height());
			},
		}
	}
</script>
<style lang="scss">
	@import "./info.scss";
</style>