import { createAlova } from 'alova'
import VueHook from 'alova/vue'
import adapterFetch from 'alova/fetch'
import { getToken } from '@/store/modules/auth/shared'

export const request = createAlova({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  statesHook: VueHook,
  requestAdapter: adapterFetch(),
  responded: {
    async onSuccess(response, method) {
      const meta = method.config.meta as Api.RequestConfig | undefined

      if (!response.ok) {
        const message = response.statusText || `HTTP Error ${response.status}`
        if (!meta?.unErrMsg) {
          window.$message?.error(message)
        }
        throw new Error(message)
      }

      const res = (await response.json()) as Api.CommonResponse<unknown>
      if (res.success) {
        return res.data
      }

      const errorMessage = res.message || 'Request failed'
      if (!meta?.unErrMsg) {
        window.$message?.error(errorMessage)
      }
      throw new Error(errorMessage)
    },
    onError(error, method) {
      const meta = method.config.meta as Api.RequestConfig | undefined
      if (!meta?.unErrMsg) {
        window.$message?.error(error.message)
      }
      throw error
    },
  },
  beforeRequest(method) {
    const token = getToken()
    if (token) {
      method.config.headers.Authorization = `Bearer ${token}`
    }
  },
})
