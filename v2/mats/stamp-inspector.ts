import {
  type InspectorMat,
  getNextElementBindId,
  inspect,
  Inspection,
  JsxFunction,
  matType,
  StampOptions,
} from '../mat.js'
import { jsx } from '../jsx/inert.js'
import { StampBook } from '../stamp-book.js'

export class StampInspector implements Inspection {
  #isStamp: boolean = false
  #stampCondition: (props: unknown) => boolean = () => true
  #bookProps: unknown | undefined
  #options: StampOptions | undefined

  get fixing() {
    return false
  }

  get isStamp() {
    return this.#isStamp
  }
  get stampCondition() {
    return this.#stampCondition
  }
  get bookProps() {
    return this.#bookProps
  }
  get options() {
    return this.#options
  }

  get defaultXmlns(): string | null {
    return null
  }
  get xmlns() {
    return {}
  }

  setStamp(
    isStamp: boolean,
    stampCondition: (props: unknown) => boolean,
    bookProps?: unknown,
    options?: StampOptions,
  ) {
    this.#isStamp = isStamp
    this.#stampCondition = stampCondition
    this.#bookProps = bookProps
    this.#options = options
  }
}

export class StampInspectorMat implements InspectorMat {
  [matType] = 'inspector' as const;
  [inspect] = new StampInspector();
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

  get isStamp() {
    return this[inspect].isStamp
  }
  get stampCondition() {
    return this[inspect].stampCondition
  }
  get stampBookProps() {
    return this[inspect].bookProps
  }
  get stampOptions() {
    return this[inspect].options
  }

  stamp: (options?: StampOptions) => void = (options) => {
    if (this[inspect].isStamp) {
      throw new Error('Cannot mark stamp more than once')
    }
    this[inspect].setStamp(true, () => true, null, options)
  }

  stampWhen: <StampProps = unknown>(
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
      (bookProps as unknown) ?? null,
      options,
    )
  }
}
