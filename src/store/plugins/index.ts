import { SetupStoreId } from '@/const'
import type { PiniaPluginContext } from 'pinia'

/**
 * The plugin reset the state of the store which is written by setup syntax
 *
 * @param context
 */
export function resetSetupStore(context: PiniaPluginContext) {
  const setupSyntaxIds = Object.values(SetupStoreId) as string[]

  if (setupSyntaxIds.includes(context.store.$id)) {
    const initialState = JSON.parse(JSON.stringify(context.store.$state))

    context.store.$reset = () => {
      context.store.$patch(JSON.parse(JSON.stringify(initialState)))
    }
  }
}
