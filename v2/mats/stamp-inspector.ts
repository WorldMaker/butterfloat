import {
  type InspectorMat,
  getNextElementBindId,
  JsxFunction,
  matType,
} from '../mat.js'
import { jsx } from '../jsx/inert.js'
import { StampBook } from '../stamp-book.js'

export class StampInspectorMat implements InspectorMat {
  [matType] = 'inspector' as const;
  [getNextElementBindId] = () => 'inspector-bind-id'
  bindEffect = () => {}
  bindImmediateEffect = () => {}
  bindRemoval = () => {}
  book = new StampBook('inspector')
  get defaultXmlns() {
    return ''
  }
  events: unknown = {}
  jsx: JsxFunction = jsx
  mapXmlns = () => {}
  get xmlns() {
    return {}
  }

  #isStamp = false
  get isStamp() {
    return this.#isStamp
  }

  #stampCondition: (props: unknown) => boolean = () => true
  get stampCondition() {
    return this.#stampCondition
  }

  #stampBookProps: unknown | null = null
  get stampBookProps() {
    return this.#stampBookProps
  }

  #stampOptions: unknown | null = null
  get stampOptions() {
    return this.#stampOptions
  }

  stamp: (options?: unknown) => void = (options) => {
    if (this.#isStamp) {
      throw new Error('Cannot mark stamp more than once')
    }
    this.#isStamp = true
    this.#stampCondition = () => true
    this.#stampBookProps = null
    this.#stampOptions = options ?? null
  }

  stampWhen: <StampProps = unknown>(
    condition: (props: StampProps) => boolean,
    bookProps?: StampProps,
    options?: unknown,
  ) => void = (condition, bookProps, options) => {
    if (this.#isStamp) {
      throw new Error('Cannot mark stamp more than once')
    }
    this.#isStamp = true
    this.#stampCondition = condition as unknown as (props: unknown) => boolean
    this.#stampBookProps = (bookProps as unknown) ?? null
    this.#stampOptions = options ?? null
  }
}
