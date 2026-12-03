import { Observable } from 'rxjs'
import {
  JsxFunction,
  StampOptions,
  getNextElementBindId,
  TesterMat as ITesterMat,
  matType,
  inspect,
} from '../mat.js'
import { FullInspector } from '../mats/full-inspector.js'
import { ButterfloatAttributes, Component, JsxChildren } from '../component.js'
import { Ring, describe as ringDescribe, ringType } from '../ring.js'
import { NodeDescription } from './description.js'
import { ringDescriber } from './rings/describe.js'
import { StampBook } from '../stamp-book.js'

export class TesterMat<Events, Props> implements ITesterMat<Events> {
  [matType] = 'tester' as const;
  [inspect] = new FullInspector();
  // Ring description shouldn't actually use this
  [getNextElementBindId] = () => 'test-bind-id'
  // Ring description shouldn't actually use this
  book: StampBook = new StampBook('test')

  constructor(public readonly events: Events) {}

  // Types here are just for examing test results
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  #effects: Array<[Observable<unknown>, (item: any) => void]> = []
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  #immediateEffects: Array<[Observable<unknown>, (item: any) => void]> = []
  #removal: Observable<unknown> | null = null

  get effects() {
    return this.#effects
  }
  get immediateEffects() {
    return this.#immediateEffects
  }
  get removal() {
    return this.#removal
  }
  get isStamp() {
    return this[inspect].isStamp
  }
  get stampCondition() {
    return this[inspect].stampCondition
  }
  get stampBookProps() {
    return (this[inspect].bookProps ?? null) as Props | null
  }
  get stampOptions() {
    return this[inspect].options ?? null
  }
  get defaultXmlns() {
    return this[inspect].defaultXmlns
  }
  get xmlns() {
    return this[inspect].xmlns
  }

  jsx: JsxFunction = (
    element: string | Component,
    attributes: ButterfloatAttributes | null,
    ...children: JsxChildren
  ) => ringDescriber(this, element, attributes, ...children)

  bindEffect = <T>(observable: Observable<T>, effect: (item: T) => void) => {
    this.#effects.push([observable, effect])
  }

  bindImmediateEffect = <T>(
    observable: Observable<T>,
    effect: (item: T) => void,
  ) => {
    this.#immediateEffects.push([observable, effect])
  }

  bindRemoval = (observable: Observable<unknown>) => {
    if (this.#removal) {
      throw new Error('Cannot bind removal more than once')
    }
    this.#removal = observable
  }

  mapXmlns = (xmlns: Record<string, string>, defaultXmlns?: string) => {
    this[inspect].mapXmlns(xmlns, defaultXmlns ?? null)
  }

  stamp: (options?: StampOptions) => void = (options) => {
    if (this[inspect].isStamp) {
      throw new Error('Cannot mark stamp more than once')
    }
    this[inspect].setStamp(true, () => true, null, options)
  }

  stampWhen: <StampProps = Props>(
    condition: (props: StampProps) => boolean,
    bookProps?: StampProps,
    options?: StampOptions,
  ) => void = (condition, bookProps, options) => {
    if (this[inspect].isStamp) {
      throw new Error('Cannot mark stamp more than once')
    }
    this[inspect].setStamp(
      true,
      condition as unknown as (props: unknown) => boolean,
      (bookProps as Props | undefined) ?? null,
      options,
    )
  }
}

/**
 * Describe a Component's Ring output or a simple function that returns a Ring
 */
export type DescribeRingArgs<Props = unknown, Events = unknown> =
  | [component: (jsx: JsxFunction) => Ring]
  | [props: Props, component: Component<Props, Events>]
  | [props: Props, events: Events, component: Component<Props, Events>]

/**
 * A Component Context for Testing purposes
 */
export interface RingDescription<Props = unknown> {
  /**
   * The description of the Ring output of the Component
   */
  description: NodeDescription | string
  /**
   * The effects that were bound during the Component's execution
   */
  // Types here are just for examing test results
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  effects: Array<[Observable<unknown>, (item: any) => void]>
  /**
   * The immediate effects that were bound during the Component's execution
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  immediateEffects: Array<[Observable<unknown>, (item: any) => void]>
  /**
   * The removal effect that was bound during the Component's execution
   */
  removal: Observable<unknown> | null
  /**
   * Whether the Component was marked as a stamp
   */
  isStamp: boolean
  /**
   * The condition used to determine if the Component should be stamped
   */
  stampCondition: ((props: Props) => boolean) | null
  /**
   * The JSON serializable "canonical" props provided for the stamp
   */
  stampBookProps: Props | null
  /**
   * The options used for stamping this component
   */
  stampOptions: StampOptions | null
  /**
   * The default XML namespace registered for the Component
   */
  defaultXmlns: string | null
  /**
   * The XML namespaces registered for the Component
   */
  xmlns: Record<string, string>
}

/**
 * Describe a Component's output given props and events.
 * @param args Component to test with given events and props
 * @returns A description of the Component's output
 */
export function describeRing<Props, Events>(
  ...args: DescribeRingArgs<Props, Events>
): RingDescription<Props> {
  let ring: Ring | undefined
  let mat: TesterMat<Events, Props> | undefined
  switch (args.length) {
    case 1:
      {
        const [component] = args
        mat = new TesterMat<Events, Props>({} as Events)
        ring = component(mat.jsx)
      }
      break
    case 2:
      {
        const [props, component] = args
        mat = new TesterMat<Events, Props>({} as Events)
        ring = component(props, mat)
      }
      break
    case 3:
      {
        const [props, events, component] = args
        mat = new TesterMat<Events, Props>(events)
        ring = component(props, mat)
      }
      break
  }
  if (!ring) {
    throw new Error('Invalid arguments to describeRing')
  }
  return {
    description:
      ring[ringType] === 'describable'
        ? ring[ringDescribe]()
        : '<non-describable component>',
    effects: mat.effects,
    immediateEffects: mat.immediateEffects,
    removal: mat.removal,
    isStamp: mat.isStamp,
    stampCondition: mat.stampCondition,
    stampBookProps: mat.stampBookProps,
    stampOptions: mat.stampOptions,
    defaultXmlns: mat.defaultXmlns,
    xmlns: mat.xmlns,
  }
}
