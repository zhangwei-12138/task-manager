import request from '../request'

export default {
  login(data) {
    return request({
      url: '/user/login',
      method: 'post',
      data,
    })
  },

  refreshToken(data) {
    return request({
      url: '/user/refresh',
      method: 'post',
      data,
    })
  },

  logout() {
    return request({
      url: '/user/logout',
      method: 'post',
    })
  },
}