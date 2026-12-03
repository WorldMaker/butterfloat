import { DefaultBind, JsxChildren } from '../component.js'
import { ringType, toBinds, ElementBindDescription } from '../ring.js'

export function collectChildBinds(
  children: JsxChildren | undefined,
): Record<string, ElementBindDescription<DefaultBind>> {
  let binds: Record<string, ElementBindDescription<DefaultBind>> = {}
  if (!children) {
    console.warn('No children found to bind')
    return binds
  }
  for (const child of children) {
    if (typeof child === 'string') {
      continue
    }
    if (child[ringType] !== 'runnable') {
      console.warn('Child is not runnable', child)
      continue
    }
    const childBinds = child[toBinds]()
    binds = Object.assign(binds, childBinds)
  }
  return binds
}
