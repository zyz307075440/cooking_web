import axios from 'axios';
import vue from 'vue'
import vuex from 'vuex'

// 创建axios实例
const request = axios.create({
	baseURL: '', // api的base_url
	withCredentials: false,
	timeout: 60000, // 请求超时时间
	headers: {
		'Access-Control-Allow-Origin': '*',
		'Access-Control-Allow-Methods': 'GET, POST, OPTIONS, DELETE, PUT',
		'Access-Control-Allow-Headers': 'Origin,Accept,Content-Type,Authorization',
	},
});

// request拦截器
request.interceptors.request.use(config => {
	// code
	if (config.fileType == 'JSON') {
		config.baseURL = ''
	}
	return config;
}, error => {
	Promise.reject(error);
})
request.interceptors.response.use(
	response => {
		return response.data;
	},
	error => {
		return Promise.reject(error);
	}
);


export default request