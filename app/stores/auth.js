// stores/auth.ts
import { defineStore } from 'pinia'
import { login, logout, getMe } from '../services/authService'
import CryptoJS from 'crypto-js'

const SECRET_KEY = import.meta.env.VITE_APP_SECRET_KEY
const TTL = 60 * 60 * 1000 // 1 giờ

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null,         // mã hóa token
    user: null,          // mã hóa user
    isAuthenticated: false,
    isLoading: true,
    userCacheTimestamp: null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    hasRole: (state) => (role: string) => state.user?.roles?.includes(role) || false,
    hasPermission: (state) => (permission: string) =>
      state.user?.permissions?.includes(permission) || false,
  },
  actions: {
    encryptData(data: string) {
      return CryptoJS.AES.encrypt(data, SECRET_KEY).toString()
    },
    decryptData(data: string) {
      try {
        const bytes = CryptoJS.AES.decrypt(data, SECRET_KEY)
        return bytes.toString(CryptoJS.enc.Utf8)
      } catch {
        return null
      }
    },

    async login(credentials: any) {
      try {
        const res = await login(credentials)
        this.token = this.encryptData(res.token)
        const user = await getMe()
        this.user = this.encryptData(JSON.stringify(user))
        this.userCacheTimestamp = Date.now()
        this.isAuthenticated = true
      } catch (err) {
        this.logout()
        throw err
      }
    },

    async fetchUser() {
      this.isLoading = true
      if (!this.token) {
        this.isAuthenticated = false
        this.user = null
        this.isLoading = false
        return
      }

      // Kiểm tra cache TTL
      if (this.user && this.userCacheTimestamp && Date.now() - this.userCacheTimestamp < TTL) {
        this.isAuthenticated = true
        this.isLoading = false
        return
      }

      try {
        const res = await getMe()
        this.user = this.encryptData(JSON.stringify(res))
        this.userCacheTimestamp = Date.now()
        this.isAuthenticated = true
      } catch {
        this.logout()
      } finally {
        this.isLoading = false
      }
    },

    async refreshUserInBackground() {
      try {
        const res = await getMe()
        this.user = this.encryptData(JSON.stringify(res))
        this.userCacheTimestamp = Date.now()
        this.isAuthenticated = true
      } catch (err) {
        console.error('Lỗi refresh user:', err)
      }
    },

    logout() {
      this.token = null
      this.user = null
      this.isAuthenticated = false
      this.userCacheTimestamp = null
      try { logout() } catch {}
    },

    // Hàm lấy user đã giải mã
    getUserDecrypted() {
      if (!this.user) return null
      const decrypted = this.decryptData(this.user)
      return decrypted ? JSON.parse(decrypted) : null
    }
  },
  persist: true, // <- tự động lưu token + user + timestamp vào localStorage
})
