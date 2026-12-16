/* eslint-disable @typescript-eslint/no-namespace */ // Reasoning: JSX types are weird and "need" namespaces to operate correctly.
import type { Observable, Subscription } from 'rxjs'
import type {
  ButterfloatAttributes,
  Component,
  JsxChildren,
} from './component.js'
import * as JsxInternal from './jsx/internal.js'
import type { Ring } from './ring.js'
import type { StampBook } from './stamp-book.js'
import type { DefaultEvents } from '../events.js'
import { BindObservable } from '../bind.js'

export const matType = Symbol('matType')
export const getNextElementBindId = Symbol('getNextElementBindId')
export const createBuilder = Symbol('createBuilder')
export const createRunner = Symbol('createRunner')
export const inspect = Symbol('inspect')

/**
 * Handles an effect
 */
export type EffectHandler = <T>(
  observable: BindObservable<T>,
  effect: (item: T) => void | Promise<void>,
) => void

/**
 * Observables that are mappable to view model keys
 */
export type MappableObservables<T> = {
  [P in keyof T]?: T[P] extends (...args: infer R) => void | Promise<void>
    ? R extends [infer U]
      ? BindObservable<U>
      : BindObservable<R>
    : never
}

/**
 * Map multiple effects to a view model
 */
export type EffectMapper = <T>(vm: T, effects: MappableObservables<T>) => void

/**
 * Maps a series of effects
 */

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

export interface Inspection {
  /**
   * If true, the Mat is being used for fixed bindings.
   */
  readonly fixing: boolean

  readonly isStamp: boolean
  readonly stampCondition: (props: unknown) => boolean
  readonly bookProps: unknown | undefined
  readonly options: StampOptions | undefined

  /**
   * Registered default namespace for the component.
   */
  readonly defaultXmlns: string | null
  /**
   * Registered XML namespaces for the component.
   */
  readonly xmlns: Record<string, string>
}

/**
 * Context provider for a Butterfloat Component
 */
export interface BaseMat<Events = DefaultEvents> {
  /**
   * @internal
   */
  [inspect]: Inspection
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
   * Bind multiple effects to a view model.
   */
  bindAllEffects: EffectMapper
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
 * Base interface for Runner and Builder Mats
 */
export interface BaseRunnerMat<Events = DefaultEvents> extends BaseMat<Events> {
  /**
   * @internal
   */
  [createBuilder]: () => BuilderMat
  /**
   * @internal
   */
  [createRunner]: (parentBindId: string) => RunnerMat
  /**
   * Document for the current build
   */
  readonly document: Document
  /**
   * Subscriptions for the current build
   */
  readonly subscription: Subscription
  /**
   * Default error handler for the current build.
   * @param error Error
   */
  onError: (error: unknown) => void
  /**
   * Default completion handler for the current build.
   */
  onComplete: () => void
}

/**
 * Runner Mat for a Butterfloat Component
 */
export interface RunnerMat<Events = DefaultEvents>
  extends BaseRunnerMat<Events> {
  /**
   * @internal
   */
  [matType]: 'runner'
}

/**
 * Tester Mat for a Butterfloat Component
 */
export interface TesterMat<Events = DefaultEvents> extends BaseMat<Events> {
  /**
   * @internal
   */
  [matType]: 'tester'
}

/**
 * Inspector Mat for a Butterfloat Component
 */
export interface InspectorMat<Events = DefaultEvents> extends BaseMat<Events> {
  /**
   * @internal
   */
  [matType]: 'inspector'
}

/**
 * Builder Mat for a Butterfloat Component
 */
export interface BuilderMat<Events = DefaultEvents>
  extends BaseRunnerMat<Events> {
  /**
   * @internal
   */
  [matType]: 'builder'
}

/**
 * Context provider for a Butterfloat Component
 *
 * @see {@link BaseMat}
 */
export type Mat<Events = DefaultEvents> =
  | BuilderMat<Events>
  | InspectorMat<Events>
  | TesterMat<Events>
  | RunnerMat<Events>

export function isBuilder(mat: Mat): mat is BuilderMat {
  return mat[matType] === 'builder'
}

export function isRunner(mat: Mat): mat is RunnerMat | BuilderMat {
  return mat[matType] === 'runner' || mat[matType] === 'builder'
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
