// // composables/useApiClient.ts
// import { useAuthStore } from "@/stores/auth"
// // import { useSanctumClient } from '#auth-sanctum'
// export const useApiClient = () => {
//   // @ts-ignore
//   const client = useSanctumClient()
//   const authStore = useAuthStore()

//   // Wrapper call
//   const call = async (url: string, opts: any = {}) => {
//     try {
//       const token =
//         localStorage.getItem("encrypted_token") ||
//         sessionStorage.getItem("encrypted_token")

//       let decryptedToken = null
//       if (token) {
//         try {
//           decryptedToken = authStore.decryptData(token)
//         } catch (e) {
//           console.error("Lỗi giải mã token:", e)
//           localStorage.removeItem("encrypted_token")
//           sessionStorage.removeItem("encrypted_token")
//         }
//       }

//       const res = await client(url, {
//         ...opts,
//         headers: {
//           ...(opts.headers || {}),
//           ...(decryptedToken
//             ? { Authorization: `Bearer ${decryptedToken}` }
//             : {}),
//         },
//       })

//       return res
//     } catch (error: any) {
//       if (error?.response?.status === 401) {
//         // Token hết hạn hoặc không hợp lệ → logout
//         await authStore.logout()
//         return navigateTo("/login")
//       }
//       throw error
//     }
//   }

//   // Shortcut methods
//   return {
//     get: (url: string, opts: any = {}) =>
//       call(url, { ...opts, method: "GET" }),
//     post: (url: string, body?: any, opts: any = {}) =>
//       call(url, { ...opts, method: "POST", body }),
//     put: (url: string, body?: any, opts: any = {}) =>
//       call(url, { ...opts, method: "PUT", body }),
//     delete: (url: string, opts: any = {}) =>
//       call(url, { ...opts, method: "DELETE" }),
//   }
// }
