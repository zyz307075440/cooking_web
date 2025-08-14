export function getUrlParams(key) {
	let url = '?' + window.location.href.split('?')[1]; //获取url中"?"符后的字串
	url = decodeURI(url);
	let strs = [];
	let theRequest = {};
	if (url.indexOf("?") !== -1) {
		let str = url.substr(1);
		strs = str.split("&");
		for (let i = 0; i < strs.length; i++) {
			theRequest[strs[i].split("=")[0]] = unescape(strs[i].split("=")[1]);
		}
	}
	if (key) {
		let result = theRequest[key]
		if (theRequest[key] != undefined) {
			result = theRequest[key].split('#')[0]
		}
		return result;
	} else {
		return theRequest;
	}
}
export const storage = (k, v) => {
	if (v !== undefined && v !== '') {
		localStorage[k] = JSON.stringify(v);
	} else {
		return localStorage[k] ? JSON.parse(localStorage[k]) : ''
	}
}

export const clearStorage = () => {
	localStorage.clear()
}

export const removeStorage = (name) => {
	localStorage.removeItem(name)
}

export function clearAllCookie() {
	var keys = document.cookie.match(/[^ =;]+(?==)/g)
	if (keys) {
		for (var i = keys.length; i--;) {
			document.cookie = keys[i] + '=0;path=/;expires=' + new Date(0).toUTCString()
			document.cookie = keys[i] + '=0;path=/;domain=' + document.domain + ';expires=' + new Date(0)
				.toUTCString()
		}
	}
	return;
}

export function convertSeconds(totalSeconds) {
	const hours = Math.floor(totalSeconds / 3600);
	const minutes = Math.floor((totalSeconds % 3600) / 60);
	const seconds = totalSeconds % 60;

	// return (hours.toString().padStart(2, '0')+"小时"+minutes.toString().padStart(2, '0')+"分钟"+seconds.toString().padStart(2, '0')+"秒") || 0;
	return (hours.toString() + "小时" + minutes.toString() + "分钟" + seconds.toString() + "秒") || 0;
}


/**
 * 密码校验
 */
export function verifyPassword(str_) {
	var pattern =
		/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[\x21-\x2f\x3a-\x40\x5b-\x60\x7B-\x7F])[\da-zA-Z\x21-\x2f\x3a-\x40\x5b-\x60\x7B-\x7F]{8,}$/;
	// console.log(str_);
	return pattern.test(str_);

}

/**
 * 验证邮箱
 */
export function checkEmail(email) {
	const reg = /^([a-zA-Z0-9]+[_|\_|\.]?)*[a-zA-Z0-9]+@([a-zA-Z0-9]+[_|\_|\.]?[a-zA-Z0-9]+\.)+[a-zA-Z]{2,6}$/;
	return reg.test(email);
}

/**
 * 验证手机号码
 */
export function checkPhone(phone) {
	if (!(/^1[23456789]\d{9}$/.test(phone))) {
		return false;
	}
	return true;
}

// 域名配置
let config = {
	picHost: '',
	apiHost: 'https://interapi.beifangdn.cn',
	examHost: ''
}

if (process.env.NODE_ENV == 'development') {
	config.apiHost = ''
	config.examHost = ''
}

console.log('当前环境：', process.env.NODE_ENV)

export const picHost = config.picHost;
export const apiHost = config.apiHost;
export const examHost = config.examHost;