import { getToken } from '@/store/modules/auth/shared'
import type { Router } from 'vue-router'

/**
 * create route guard
 *
 * @param router router instance
 */
export function createRouteGuard(router: Router) {
  router.beforeEach((to) => {
    const isLogin = Boolean(getToken())
    const needLogin = !to.meta.unAuth

    if (!to.matched.length) {
      return '/not-found'
    }

    // if it is login route when logged in, then switch to the root page
    if (to.name === 'login' && isLogin) {
      return '/home'
    }

    // if the route does not need login, then it is allowed to access directly
    if (!needLogin) {
      return
    }

    // the route need login but the user is not logged in, then switch to the login page
    if (!isLogin && to.name !== 'login') {
      return {
        name: 'login',
        query: { redirect: to.fullPath },
      }
    }
  })
}
