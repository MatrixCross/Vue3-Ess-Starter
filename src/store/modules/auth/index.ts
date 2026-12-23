import { computed, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { useLoading } from '@/hooks'
import { localStg } from '@/utils/storage'
import { SetupStoreId } from '@/const'
import { $t } from '@/locales'
import { router } from '@/router'
import { clearAuthStorage, getToken } from './shared'

function resolveRedirectPath(redirect: unknown) {
  if (typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')) {
    return redirect
  }
  return '/home'
}

export const useAuthStore = defineStore(SetupStoreId.Auth, () => {
  const { loading: loginLoading, startLoading, endLoading } = useLoading()

  const token = ref(getToken())

  const userInfo: Api.User.UserInfo = reactive({
    userId: '',
    username: '',
  })

  /** Is login */
  const isLogin = computed(() => Boolean(token.value))

  /** Reset auth store */
  async function resetStore() {
    clearAuthStorage()
    token.value = ''
    userInfo.userId = ''
    userInfo.username = ''

    if (!router.currentRoute.value.meta.unAuth) {
      await router.push('/login')
    }
  }

  /**
   * Login
   *
   * @param username User name
   * @param password Password
   * @param [redirect] Whether to redirect after login. Default is `true`
   */
  async function login(username: string, password: string, redirect = true) {
    startLoading()

    try {
      // mock login
      const loginToken = await new Promise<Api.User.LoginToken>(res => setTimeout(res, 1000, {
        token: `${username}-${password}`,
      }))

      const pass = await loginByToken(loginToken)

      if (pass) {
        const targetPath = redirect
          ? resolveRedirectPath(router.currentRoute.value.query?.redirect)
          : '/home'

        await router.push(targetPath)

        window.$notification?.success({
          title: $t('page.login.loginSuccess'),
          content: $t('page.login.welcomeBack', { username: userInfo.username }),
          duration: 4500,
        })
      }
      else {
        await resetStore()
      }
    }
    finally {
      endLoading()
    }
  }

  async function loginByToken(loginToken: Api.User.LoginToken) {
    // 1. stored in the localStorage, the later requests need it in headers
    localStg.set('token', loginToken.token)

    // 2. get user info
    const pass = await getUserInfo()

    if (pass) {
      token.value = loginToken.token

      return true
    }

    return false
  }

  async function getUserInfo() {
    const currentToken = getToken()
    if (!currentToken) {
      return false
    }

    // mock user info
    const info = await new Promise<Api.User.UserInfo>(
      res => setTimeout(
        () => res({
          userId: '123',
          username: currentToken.split('-')[0] || '',
        }),
        1000,
      ),
    )

    // update store
    Object.assign(userInfo, info)

    return true
  }

  async function initUserInfo() {
    const hasToken = getToken()

    if (hasToken) {
      const pass = await getUserInfo()

      if (!pass) {
        await resetStore()
      }
    }
  }

  return {
    token,
    userInfo,
    isLogin,
    loginLoading,
    resetStore,
    login,
    initUserInfo,
  }
}, {
  persist: {
    pick: ['userInfo'],
  },
})
