import { Observable } from 'rxjs'
import type {
  ChildrenBindMode,
  ClassBind,
  Component,
  DefaultBind,
  DefaultStyleBind,
} from './component.js'
import type { DefaultEvents } from '../events.js'
import { NodeDescription } from './testing/description.js'

export const ringType = Symbol('ringType')
export const toBinds = Symbol('toBinds')
export const elementBindId = Symbol('elementBindId')
export const elementSelector = Symbol('elementSelector')
export const toElement = Symbol('toElement')
export const addChild = Symbol('addChild')
export const describe = Symbol('describe')
export const canProvideRing = Symbol('canProvideRing')

export interface ElementBindDescription<Bind = DefaultBind> {
  bind: Bind
  events: DefaultEvents
  styleBind: DefaultStyleBind
  classBind: ClassBind
  /**
   * Children bindings
   */
  childrenBind?: Observable<Component>
  /**
   * The mode to bind children
   */
  childrenBindMode?: ChildrenBindMode
  suspendBind?: Observable<Component>
  suspendBindMode?: ChildrenBindMode | 'swap'
  errorBind?: Observable<Component>
  errorBindMode?: ChildrenBindMode
  completeBind?: Observable<Component>
  completeBindMode?: ChildrenBindMode

  onlyFixed?: boolean

  onError?: (error: unknown) => void
  onComplete?: () => void
  suspend?: Observable<boolean>
}

/**
 * Component output state
 */
export type Ring = InertRing | RunnableRing | BuildableRing | DescribableRing

/**
 * @internal
 */
export interface InertRing {
  [ringType]: 'inert'
}

export const inertRing: InertRing = Object.freeze({
  [ringType]: 'inert' as const,
})

/**
 * @internal
 */
export interface RunnableRing {
  [ringType]: 'runnable'
  [elementBindId]?: string
  [elementSelector]?: string
  [toBinds](): Record<string, ElementBindDescription> | null
}

/**
 * @internal
 */
export interface BuildableRing {
  [ringType]: 'buildable'
  [toBinds](): Record<string, ElementBindDescription> | null
  [toElement](): Element
  [elementBindId]?: string
  [elementSelector]?: string
  [addChild](container: Element | DocumentFragment): void
}

/**
 * @internal
 */
export interface DescribableRing {
  [ringType]: 'describable'
  [describe](): NodeDescription
}

export type RingType = Ring[typeof ringType]

export interface RingProvider {
  [canProvideRing]: boolean
}

export function isRingProvider(value: unknown): value is RingProvider {
  return (
    (typeof value === 'function' || typeof value === 'object') &&
    value !== null &&
    canProvideRing in value &&
    Boolean(value[canProvideRing])
  )
}
