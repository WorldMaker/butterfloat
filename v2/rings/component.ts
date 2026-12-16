import { type Component, type JsxChildren } from '../component.js'
import {
  type RunnableRing,
  type BuildableRing,
  toBinds,
  elementBindId,
  elementSelector,
} from '../ring.js'
import {
  createBuilder,
  getNextElementBindId,
  isRunner,
  type Mat,
  type RunnerMat,
  type BuilderMat,
  inspect,
  createRunner,
} from '../mat.js'
import { combineLatest, materialize, Subject, Subscription } from 'rxjs'
import { ObservableEvent } from '../../events.js'

const componentAttach = Symbol('componentAttach')

function seal(
  ring: RunnableRing | BuildableRing,
  mat: RunnerMat | BuilderMat,
  bindId: string,
  componentName: string,
) {
  // Component boundary is the final boundary for a component
  const subscription = new Subscription()
  const boundarySubject = new Subject()
  const bindings = ring[toBinds]() ?? {}
  let compSelector: string | undefined // The selector to be added to bindings if necessary
  // Apply the boundary to any unbound bindings that remain
  let anyBoundaryApplied = false
  for (const bind of Object.values(bindings)) {
    bind.subscription ??= subscription
    if (!bind.onComplete) {
      bind.onComplete = boundarySubject.complete.bind(boundarySubject)
      anyBoundaryApplied = true
    }
    if (!bind.onError) {
      bind.onError = boundarySubject.error.bind(boundarySubject)
      anyBoundaryApplied = true
    }
  }
  // Add the final effect to respect the component boundary
  if (anyBoundaryApplied) {
    const selector = ring[elementSelector]
    // We reuse bfDomAttach to track when the component's root element is attached
    const attach = selector
      ? ((bindings[selector]?.events?.bfDomAttach ??
          mat.events[componentAttach]) as ObservableEvent<Element>)
      : (mat.events[componentAttach] as ObservableEvent<Element>)
    if (selector && bindings[selector]) {
      bindings[selector].events = {
        ...bindings[selector].events,
        bfDomAttach: attach,
      }
    } else if (selector && !bindings[selector]) {
      bindings[selector] = {
        bind: {},
        events: {
          bfDomAttach: attach,
        },
        styleBind: {},
        classBind: {},
      }
    } else if (!selector) {
      compSelector = `[data-bf-bind="${bindId}"][data-bf-comp-bind="${bindId}"]`
      bindings[compSelector] = {
        bind: {},
        events: {
          bfDomAttach: attach,
        },
        styleBind: {},
        classBind: {},
      }
    }

    mat.bindEffect(
      combineLatest([
        attach,
        boundarySubject.asObservable().pipe(materialize()),
      ]),
      ([element, notification]) => {
        if (notification.kind === 'C') {
          console.warn(
            `An unexpected completion occurred in component ${componentName}`,
          )
          subscription.unsubscribe()
          element?.remove()
        } else if (notification.kind === 'E') {
          console.error(
            `An error occurred in component ${componentName}`,
            notification.error,
          )
          subscription.unsubscribe()
          element?.remove()
        }
      },
    )
  }
  mat.subscription.add(subscription)
  return {
    ...ring,
    // return if the builder needs to add the final [data-bf-bind] attribute
    [elementBindId]: compSelector ? bindId : undefined,
    [elementSelector]: compSelector,
  }
}

export function componentRunner(
  mat: Mat,
  component: Component,
  props: unknown,
  ...children: JsxChildren
) {
  if (!isRunner(mat)) {
    throw new Error('Mat is not a runner')
  }
  const bindId = mat[getNextElementBindId]()
  mat.book.register(component)

  const meta = mat.book.getStamp(component, props, bindId)

  if (meta) {
    if (meta.type === 'main-content') {
      // best case, we've built everything we just need to run it
      const runner = mat[createRunner](bindId)
      const ring = component(props, runner, ...children)
      return seal(ring as RunnableRing, mat, bindId, component.name)
    }
  }

  if (!meta) {
    const builder = mat[createBuilder]()
    const ring = component(props, builder, ...children)
    if (builder[inspect].isStamp) {
    }
  }
}
