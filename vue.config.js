module.exports = {
	productionSourceMap: false,
	devServer: {
		host: '0.0.0.0',
		port: 8000,
		proxy: {
			// 配置多个跨域
			'/': {
				target: 'https://interapi.beifangdn.cn/',
				changeOrigin: true,
				logLevel: 'debug'
			}
		},
	},

}