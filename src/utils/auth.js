export function getToken() {
	return localStorage.getItem('eng_pc_pc_token')
}

export function setToken(token) {
	return localStorage.setItem('eng_pc_pc_token', token)
}

export function removeToken() {
	return localStorage.removeItem('eng_pc_pc_token')
}