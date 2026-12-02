/* eslint-disable @typescript-eslint/no-namespace */ // Reasoning: JSX types are weird and "need" namespaces to operate correctly.
import type { Observable } from 'rxjs'
import { ButterfloatAttributes, Component, JsxChildren } from './component.js'
import * as JsxInternal from './jsx/internal.js'
import { Ring } from './ring.js'
import type { StampBook } from './stamp-book.js'

export const matType = Symbol('matType')
export const componentChildren = Symbol('componentChildren')
export const getNextElementBindId = Symbol('getNextElementBindId')

/**
 * Handles an effect
 */
export type EffectHandler = <T>(
  observable: Observable<T>,
  effect: (item: T) => void | Promise<void>,
) => void

/**
 * JSX function for a Butterfloat Component
 */
export type JsxFunction = (
  element: string | Component,
  attributes: ButterfloatAttributes | null,
  ...children: JsxChildren
) => Ring

/**
 * Options for stamping a component.
 */
export interface StampOptions {
  /**
   * If true, the stamp is not considered for fixed bindings.
   */
  unfixed?: boolean
}

/**
 * Context provider for a Butterfloat Component
 */
export interface BaseMat<Events = unknown> {
  /**
   * @internal
   */
  [componentChildren]?: JsxChildren
  /**
   * @internal
   * Get the next element bind ID.
   * @returns Element bind ID
   */
  [getNextElementBindId]: () => string
  /**
   * Stamp book for the component tree.
   */
  readonly book: StampBook
  /**
   * Events that the component expects to bind.
   */
  readonly events: Events
  /**
   * Bind an effect.
   */
  bindEffect: EffectHandler
  /**
   * Bind an effect that should run without scheduled delays.
   */
  bindImmediateEffect: EffectHandler
  /**
   * Bind a removal effect.
   *
   * The component is removed when the observable completes.
   */
  bindRemoval: (observable: Observable<unknown>) => void
  /**
   * JSX function to build appropriate Rings for this Mat
   */
  jsx: JsxFunction
  /**
   * Register a map of XML namespaces for the component.
   * @param xmlns Map of namespaces for the component
   * @param defaultXmlns Default namespace for the component
   * @returns nothing
   */
  mapXmlns: (xmlns: Record<string, string>, defaultXmlns?: string) => void
  /**
   * Registered default namespace for the component.
   */
  readonly defaultXmlns: string | null
  /**
   * Registered XML namespaces for the component.
   */
  readonly xmlns: Record<string, string>
  /**
   * Mark the component as stable output regardless of props.
   * @returns nothing
   */
  stamp: (options?: StampOptions) => void
  /**
   * Mark the component as stable output when a condition is met.
   * @param condition A function that receives the component props and returns whether the stamp matches.
   * @param bookProps Optional JSON serializable "canonical" representation of this stamp when booked.
   * @returns nothing
   */
  stampWhen: <Props = unknown>(
    condition: (props: Props) => boolean,
    bookProps?: Props,
    options?: StampOptions,
  ) => void
}

/**
 * Runner Mat for a Butterfloat Component
 */
export interface RunnerMat<Events = unknown> extends BaseMat<Events> {
  /**
   * @internal
   */
  [matType]: 'runner'
}

/**
 * Tester Mat for a Butterfloat Component
 */
export interface TesterMat<Events = unknown> extends BaseMat<Events> {
  /**
   * @internal
   */
  [matType]: 'tester'
}

/**
 * Inspector Mat for a Butterfloat Component
 */
export interface InspectorMat<Events = unknown> extends BaseMat<Events> {
  /**
   * @internal
   */
  [matType]: 'inspector'
}

/**
 * Builder Mat for a Butterfloat Component
 */
export interface BuilderMat<Events = unknown> extends BaseMat<Events> {
  /**
   * @internal
   */
  [matType]: 'builder'
  /**
   * Document for the current build
   */
  readonly document: Document
}

/**
 * Context provider for a Butterfloat Component
 *
 * @see {@link BaseMat}
 */
export type Mat<Events = unknown> =
  | BuilderMat<Events>
  | InspectorMat<Events>
  | TesterMat<Events>
  | RunnerMat<Events>

export function isBuilder(mat: Mat): mat is BuilderMat {
  return mat[matType] === 'builder'
}

/**
 * Builder for JSX and TSX transformation.
 */
export declare namespace jsx {
  export { Mat, JsxChildren as Children }

  /**
   * JSX typing internals
   */
  export import JSX = JsxInternal
}
