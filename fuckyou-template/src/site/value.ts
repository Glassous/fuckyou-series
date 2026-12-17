import type { MaybeGetter } from './types'

export function resolveMaybe<T>(input: MaybeGetter<T>): T {
  if (typeof input === 'function') return (input as () => T)()
  if (input && typeof input === 'object' && 'value' in input) {
    return (input as { readonly value: T }).value
  }
  return input as T
}
