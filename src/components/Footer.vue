<template>
	<div>
		
		<div class="copy">
			<div v-for="(item, index) in detail.copy" :key="index">{{item}}</div>
			<div class="dh">
				<img src="/imgs/dh.png" alt="" />
				<a :href="`tel:${detail.mobile}`">客服免费热线：{{detail.mobile}}</a>
			</div>
		</div>
		<div class="footer-bar">
			<div class="footer-bar-item">
				<router-link to="/">首页</router-link>
			</div>
			<div class="footer-bar-item">地址</div>
			<div class="footer-bar-item">咨询</div>
			<div class="footer-bar-item">
				<a :href="`tel:${detail.mobile}`">电话</a>
			</div>
			<div class="footer-bar-item">合作</div>
		</div>
	</div>
</template>

<script>
	import { getToken, removeToken } from '@/utils/auth.js'
	import { isDaylight } from '@/utils/utils.js'
	import { mixin } from '@/mixin/mixin.js'
	
	export default {
		name: 'Home',
		mixins: [mixin],
		data() {
			return {
				detail: '',
				form: {
					description: '',
					mobile: '',
				}
			}
		},
		mounted() {
			this.getData()
	
		},
		methods: {
			getData() {
				this.$fetch({
					url: '/json/footer.json',
					fileType: 'JSON'
				}).then(res => {
					this.detail = res;
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	a {
		color: #FFf;
		text-decoration: none;
	}
	.copy {
		width: 750px;
		height: 140px;
		background: #333333;
		position: relative;
		z-index: 99;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		& > div {
			font-family: Microsoft YaHei;
			font-weight: 400;
			font-size: 16px;
			color: #999999;
			line-height: 28px;
			text-align: center;
		}
	
		.dh {
			display: flex;
			align-items: center;
			color: #c7c7c7;
			img {
				width: 17px;
				height: 17px;
				margin-right: 11px;
			}
			a {
				color: #c7c7c7;
				text-decoration: none;
				width: 220px;
			}
		}
	}
	
	.footer-bar {
		width: 750px;
		height: 70px;
		line-height: 70px;
		background: #db5e52;
		opacity: 0.6;
		color: #fff;
		font-family: Microsoft YaHei;
		font-weight: bold;
		font-size: 26px;
		color: #f8f8f8;
		display: flex;
		justify-content: space-between;
		padding: 0 60px;
		box-sizing: border-box;
	}
</style>