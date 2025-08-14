import {
	mapGetters,
	mapState,
	mapMutations
} from "vuex";



export const mixin = {
	data() {
		return {
			form: {
				description: '',
				mobile: '',
			}
		}
	},
	mounted() {

	},
	computed: {
		
	},
	methods: {
		handleYuyue() {
			if (!this.form.description) {
				alert('请输入姓名')
				return;
			}
			
			if (this.form.mobile.length < 11) {
				alert('请输入正确的手机号')
				return;
			}
		
			$.ajax({
				url: 'https://api.beifang.net/api/message/save',
				method: 'POST',
				data: this.form,
				success: function(res) {
					if (res.code != 200) {
						alert(res.msg)
						return;
					}
					this.form = {
						description: '',
						mobile: ''
					}
					alert('提交成功')
				},
				error: function(err) {
				
				}
			})
		}
	}
}