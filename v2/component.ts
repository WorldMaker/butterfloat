import type { Observable } from 'rxjs'
import type { ButterfloatEvents, DefaultEvents } from '../events.js'
import { Ring } from './ring.js'
import { type jsx } from './mat.js'
import { ChildRoutes } from './route.js'
import { BindObservable } from '../bind.js'

/**
 * A Butterfloat Component provided properties and additional context-sensitive tools
 */
// Want to be forgiving in what we accept as a "component"
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Component<Props = any, Events = any> = (
  props: Props,
  mat: jsx.Mat<Events>,
  ...children: JsxChildren
) => Ring

/**
 * Possible children to a JSX node
 */
export type JsxChildren = Array<Ring | string>

/**
 * Attributes of a Node Description
 */
export type Attributes = Record<string, unknown>

/**
 * HTML Attributes
 */
export type HtmlAttributes = Record<string, unknown>

/**
 * The mode to bind new children to a container
 */
export type ChildrenBindMode = 'append' | 'prepend' | 'replace'

/**
 * A JSX node that may produce child Components
 */
export interface ChildrenBindable {
  /**
   * Bind routes to this container.
   */
  routeBind?: ChildRoutes
  /**
   * Bind children as they are observed.
   * @deprecated Use routeBind instead for more structured routing.
   * May be removed in a future major version.
   */
  childrenBind?: Observable<Component>
  /**
   * Mode in which to bind children. Defaults to 'append'.
   * @deprecated Use routeBind instead for more structured routing.
   * May be removed in a future major version.
   */
  childrenBindMode?: ChildrenBindMode
}

/**
 * Butterfloat Attributes
 */
export type ButterfloatAttributes = HtmlAttributes & ChildrenBindable

/**
 * Default bind attribute accepted binds
 */
export type DefaultBind = Record<string, BindObservable<unknown>>

/**
 * Default styleBind attribute accepted binds
 */
export type DefaultStyleBind = Record<string, Observable<unknown>>

/**
 * Bind for classBind
 */
export type ClassBind = Record<string, Observable<boolean>>

/**
 * JSX attributes for "intrinics" (elements) supported by Butterfloat
 */
export interface ButterfloatIntrinsicAttributes<
  Bind = DefaultBind,
  Events = DefaultEvents & ButterfloatEvents,
  Style = DefaultStyleBind,
> extends ButterfloatAttributes {
  /**
   * Bind an observable to an DOM property.
   *
   * May use an non-immediate scheduler. Obvious exception: all "value" bindings are immediate, given their role in user inputs.
   */
  bind?: Bind
  /**
   * Bind an event observable to a DOM event.
   */
  events?: Events
  /**
   * Bind an observable to a style property.
   */
  styleBind?: Style
  /**
   * Bind a boolean observable to the appearance of a class in classList.
   */
  classBind?: ClassBind
}
