import { type DefaultEvents } from '../events.js'
import { type Component } from './component.js'
import { type jsx, type JsxFunction, type StampOptions } from './mat.js'
import { Ring } from './ring.js'

/**
 * Creates a simple, stable component.
 * @param component Simple component
 * @returns Component
 */
export function stamp<Props = unknown>(
  component: (jsx: JsxFunction, props: Props) => Ring,
  options?: StampOptions,
): Component<Props, DefaultEvents> {
  return (props, mat) => {
    mat.stamp(options)
    return component(mat.jsx, props)
  }
}

/**
 * Simple, stable component with attached condition for stamp reuse.
 */
export interface StampWhenComponent<Props = unknown> {
  /**
   * Condition to determine if the stamp matches for this component.
   * @param props Props of the component to determine if the stamp matches.
   * @returns True if the stamp matches, false otherwise.
   */
  condition: (props: Props) => boolean
  /**
   * Ring output of the component.
   */
  ring: Ring
  /**
   * JSON serializable "canonical" representation of this stamp when booked.
   */
  bookProps?: Props
  /**
   * Options used for stamping this component.
   */
  options?: StampOptions
}

/**
 * Creates a simple, stable component when a condition is met.
 * @param component Simple props component with condition for stamp reuse
 * @returns Component
 */
export function stampWhen<Props>(
  component: (jsx: JsxFunction, props: Props) => StampWhenComponent<Props>,
): Component<Props, DefaultEvents> {
  return (props: Props, mat: jsx.Mat) => {
    const { condition, ring, bookProps, options } = component(mat.jsx, props)
    mat.stampWhen(condition, bookProps, options)
    return ring
  }
}
