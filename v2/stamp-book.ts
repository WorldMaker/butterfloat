import { Component } from './component.js'
import { StampOptions } from './mat.js'
import { StampInspectorMat } from './mats/stamp-inspector.js'

interface StampMeta extends StampOptions {
  dynamicUsage?: boolean
  mainContent?: boolean
}

/**
 * Property filter function for a Stamp alternative
 */
// Want to be forgiving in what we accept
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type StampPropertiesApply<Props = any> = (properties: Props) => boolean
type StampAlternatives = Array<
  [StampPropertiesApply, HTMLTemplateElement, StampMeta]
>

type BookProps = [props: unknown, dynamicUsage?: boolean]

interface BookComponent {
  id: string
  bookProps?: BookProps[]
  stamps: StampAlternatives
  dynamicUsage?: boolean
  // TODO: Cache TTL?
}

/**
 * A book of stamps (templates)
 */
export class StampBook {
  readonly #bookName: string
  #runtime = false
  #componentsSeen = 0
  #registry = new Map<Component, BookComponent>()
  #weakRegistry = new WeakMap<Component, BookComponent>()
  #content: Element[] = []
  #contentBinds = new Map<string, Set<string>>()
  #wings = new Map<string, HTMLTemplateElement[]>()

  /**
   * Main content of the book
   */
  get content() {
    return this.#content
  }

  constructor(bookName: string) {
    this.#bookName = bookName
  }

  /**
   * Templates registered for dynamic stamps in the book
   *
   * > [!WARNING]
   * > Must be done before `runtimeCleanup` is called
   * @returns Templates
   */
  templates() {
    return this.#registry
      .values()
      .flatMap((component) =>
        component.stamps
          .filter(([, , meta]) => meta?.dynamicUsage)
          .map(([, template]) => template),
      )
  }

  /**
   * Main content and all dynamic templates
   *
   * > [!WARNING]
   * > Must be done before `runtimeCleanup` is called
   * @param document Document
   * @returns Document fragment
   */
  html(document: Document) {
    const fragment = document.createDocumentFragment()
    if (this.#content.length > 0) {
      for (const el of this.#content) {
        fragment.appendChild(el.cloneNode(true))
      }
    }
    for (const template of this.templates()) {
      fragment.appendChild(template.content.cloneNode(true))
    }
    return fragment
  }

  /**
   * Components that need stamps
   *
   * > [!WARNING]
   * > Must be done before `runtimeCleanup` is called
   * @returns Components that need stamps
   */
  unstamped() {
    return this.#registry
      .entries()
      .filter(
        ([, info]) =>
          info.bookProps?.some(([, dynamicUsage]) => dynamicUsage) ||
          (info.dynamicUsage && info.stamps.length === 0),
      )
      .map(([component, info]) => ({
        /**
         * Component missing stamps
         */
        component,
        /**
         * Book properties to try to stamp
         */
        bookProps: info.bookProps
          ?.filter(([, dynamicUsage]) => dynamicUsage)
          .map(([props]) => props),
        /**
         * Empty book properties (implies try an empty stamp)
         */
        empty: info.bookProps?.length === 0 || info.dynamicUsage,
      }))
  }

  /**
   * Load stamps from a document
   * @param document Document
   */
  load(document: Document) {
    const items = document.querySelectorAll(
      `[data-bf-book='${this.#bookName}']`,
    )
    for (const item of items) {
      if (item.tagName === 'TEMPLATE') {
        const template = item as HTMLTemplateElement
        const componentId = template.dataset.bfComp
        if (!componentId || componentId === '') {
          continue
        }
        this.#wings.set(componentId, [
          ...(this.#wings.get(componentId) ?? []),
          template,
        ])
      } else {
        this.#content.push(item)
        for (const bound of item.querySelectorAll<HTMLElement>(
          `[data-bf-comp]`,
        )) {
          const compId = bound.dataset.bfComp
          const bindId = bound.dataset.bfCompBind
          if (compId && bindId) {
            const contentBinds =
              this.#contentBinds.get(compId) ?? new Set<string>()
            contentBinds.add(bindId)
            this.#contentBinds.set(compId, contentBinds)
          }
        }
      }
    }
  }

  /**
   * Register a component that may have or need stamps in this book
   * @param component Component function
   * @param bookProps Optional book properties
   * @param dynamicUsage Indicates if the stamps are used dynamically
   */
  register(
    component: Component,
    bookProps?: unknown[],
    dynamicUsage?: boolean,
  ) {
    if (this.#runtime) {
      if (!this.#weakRegistry.has(component)) {
        const id = `⚠️${this.#componentsSeen.toString(36)}.${component.name}`
        this.#weakRegistry.set(component, {
          id,
          bookProps: [], // no late discovery of stamps or auto-registration of templates after runtime
          dynamicUsage: true,
          stamps: [],
        })
        this.#componentsSeen++
      }
      return
    }
    if (this.#registry.has(component)) {
      if (bookProps && bookProps.length > 0) {
        const existing = this.#registry.get(component)
        if (existing) {
          existing.bookProps = [
            ...(existing.bookProps ?? []),
            ...bookProps
              .filter((props) => {
                const existingStamp = existing.stamps.find(([apply]) =>
                  apply(props),
                )
                if (existingStamp) {
                  existingStamp[2].dynamicUsage ||= Boolean(dynamicUsage)
                  return false
                }
                return true
              })
              .map(
                (props) => [props, Boolean(dynamicUsage)] satisfies BookProps,
              ),
          ]
        }
      }
      return
    }
    const id = `${this.#componentsSeen.toString(36)}.${component.name}`
    const stamps: StampAlternatives = []
    for (const template of this.#wings.get(id) ?? []) {
      const inspector = new StampInspectorMat()
      const props = template.dataset.bfProps
        ? JSON.parse(template.dataset.bfProps)
        : {}
      component(props, inspector)
      stamps.push([
        inspector.stampCondition,
        template,
        {
          ...(inspector.stampOptions ?? {}),
          dynamicUsage: Boolean(dynamicUsage),
        },
      ])
    }
    this.#wings.delete(id)
    const bookComponent: BookComponent = {
      id,
      bookProps: bookProps
        ?.filter((props) => !stamps.find(([apply]) => apply(props)))
        .map((props) => [props, dynamicUsage] satisfies BookProps),
      dynamicUsage: (bookProps ?? []).length === 0 && Boolean(dynamicUsage),
      stamps,
    }
    this.#registry.set(component, bookComponent)
    this.#componentsSeen++
  }

  /**
   * Register built content in the stamp book
   * @param item Built content
   */
  registerContent(item: HTMLElement) {
    item.dataset.bfBook = this.#bookName
    this.#content.push(item)
  }

  /**
   * Register a stamp for a component in the stamp book
   * @param component Component function
   * @param condition Condition to apply the stamp
   * @param bookProps Book props associated with the stamp
   * @param template HTML template element for the stamp
   * @param options Stamp options
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  registerStamp<Props = any>(
    component: Component<Props>,
    condition: StampPropertiesApply<Props>,
    bookProps: unknown,
    template: HTMLTemplateElement,
    options: StampOptions,
  ) {
    const existing =
      this.#weakRegistry.get(component) ?? this.#registry.get(component)
    if (!existing) {
      throw new Error(`Component not registered: ${component.name}`)
    }
    template.dataset.bfBook = this.#bookName
    template.dataset.bfComp = existing.id
    if (bookProps) {
      template.dataset.bfProps = JSON.stringify(bookProps)
    }
    const dynamicUsage = existing.bookProps?.some(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ([props, dynamic]) => condition(props as any) && dynamic,
    )
    existing.stamps.push([condition, template, { ...options, dynamicUsage }])
    existing.bookProps =
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      existing.bookProps?.filter(([props]) => !condition(props as any)) ?? []
  }

  /**
   * Cleanup runtime state, moving dynamic stamps to the weak registry
   */
  runtimeCleanup() {
    this.#runtime = true
    this.#content = []
    this.#contentBinds.clear()
    for (const [component, bookComponent] of this.#registry.entries()) {
      bookComponent.stamps = bookComponent.stamps.filter(
        ([, , options]) => options.dynamicUsage,
      )
      if (bookComponent.stamps.length > 0) {
        this.#weakRegistry.set(component, bookComponent)
      }
    }
    this.#registry.clear()
    this.#wings.clear()
  }

  /**
   * Test if a stamp exists for the given component and props
   * @param component Component
   * @param props Props
   * @returns Stamp meta if the stamp is in the book, false otherwise
   */
  hasStamp(
    component: Component,
    props: unknown,
    bindId?: string,
  ): StampMeta | false {
    const bookComponent =
      this.#weakRegistry.get(component) ?? this.#registry.get(component)
    if (!bookComponent) {
      return false
    }
    if (!this.#runtime) {
      const contentBinds =
        this.#contentBinds.get(bookComponent.id) ?? new Set<string>()
      if (bindId && !contentBinds.has(bindId)) {
        return { mainContent: true }
      }
    }
    for (const [condition, , meta] of bookComponent.stamps) {
      if (condition(props)) {
        return meta
      }
    }
    return false
  }

  /**
   * Get a specific stamp
   * @param component Component
   * @param props Props
   * @returns Template
   */
  getStamp(
    component: Component,
    props: unknown,
  ): HTMLTemplateElement | undefined {
    const bookComponent =
      this.#weakRegistry.get(component) ?? this.#registry.get(component)
    if (!bookComponent) {
      return undefined
    }
    for (const [condition, template] of bookComponent.stamps) {
      if (condition(props)) {
        return template
      }
    }
    return undefined
  }
}
