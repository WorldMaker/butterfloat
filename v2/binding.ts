import {
  type Observable,
  Subscription,
  animationFrameScheduler,
  bufferTime,
  combineLatest,
  filter,
  map,
  merge,
  scan,
  switchMap,
} from 'rxjs'
import type { ElementBindDescription } from './ring.js'
import type { EventBinder } from '../events.js'
import { isDelayed, isImmediate } from '../bind.js'

type ObservableEntry = [string | number | symbol, Observable<unknown>]
type Entry = [string | number | symbol, unknown]
type Entries = Entry[]

export function bindObjectKey(
  // intentional metaprogramming
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  item: any,
  key: string | number | symbol,
  observable: Observable<unknown>,
  error: (error: unknown) => void,
  complete: () => void,
) {
  return observable.subscribe({
    next: (value) => {
      item[key] = value
    },
    error,
    complete: () => {
      console.debug(`${key.toString()} binding completed`, item)
      complete()
    },
  })
}

export function bindObjectChanges(
  item: object,
  observable: Observable<object>,
  error: (error: unknown) => void,
  complete: () => void,
) {
  return observable.subscribe({
    next: (changes) => {
      Object.assign(item, changes)
    },
    error,
    complete: () => {
      console.debug(`Change binding completed`, item)
      complete()
    },
  })
}

export function bindClassListKey(
  item: Element,
  key: string,
  observable: Observable<boolean>,
  error: (error: unknown) => void,
  complete: () => void,
) {
  return observable.subscribe({
    next: (value) => {
      if (value) {
        item.classList.add(key)
      } else {
        item.classList.remove(key)
      }
    },
    error,
    complete: () => {
      console.debug(`${key.toString()} classList binding completed`, item)
      complete()
    },
  })
}

export function bindClassListChanges(
  item: Element,
  observable: Observable<Record<string, boolean>>,
  error: (error: unknown) => void,
  complete: () => void,
) {
  return observable.subscribe({
    next: (changes) => {
      const adds: string[] = []
      const removes: string[] = []
      for (const [key, add] of Object.entries(changes)) {
        if (add) {
          adds.push(key)
        } else {
          removes.push(key)
        }
      }
      if (adds.length > 0) {
        item.classList.add(...adds)
      }
      if (removes.length > 0) {
        item.classList.remove(...removes)
      }
    },
    error,
    complete: () => {
      console.debug(`classList changes binding completed`, item)
      complete()
    },
  })
}

export function bufferEntries(
  observable: Observable<Entry>,
  suspense?: Observable<boolean>,
) {
  if (suspense) {
    return combineLatest([suspense, observable]).pipe(
      bufferTime(0, animationFrameScheduler),
      map((states) =>
        states.reduce(
          (acc, [suspend, entry]) => ({
            suspend,
            entries: [...acc.entries, entry],
          }),
          { suspend: false, entries: [] as Entries },
        ),
      ),
      scan(
        (acc, cur) => ({
          changes:
            acc.suspend && cur.suspend
              ? Object.assign(acc.changes, Object.fromEntries(cur.entries))
              : Object.fromEntries(cur.entries),
          suspend: cur.suspend,
        }),
        { suspend: false, changes: {} as object },
      ),
      filter(({ suspend }) => !suspend),
      map(({ changes }) => changes),
    )
  }
  return observable.pipe(
    bufferTime(0, animationFrameScheduler),
    map((entries) => Object.fromEntries(entries)),
  )
}

export function schedulable(key: string | number | symbol, immediate: boolean) {
  // value usually means user-interaction surfaces such as HTML input elements, so don't schedule it
  return !(immediate || key === 'value')
}

export function makeEntries(
  key: string | number | symbol,
  observable: Observable<unknown>,
) {
  return observable.pipe(map((value) => [key, value] as Entry))
}

function defaultError(error: unknown) {
  console.error('Unhandled error', error)
}

function defaultComplete() {
  console.error('Unhandled Binding completed')
}

function bindElementBinds(
  element: Element,
  {
    bind,
    onError: error,
    onComplete: complete,
    suspend,
  }: ElementBindDescription,
) {
  const subscription = new Subscription()
  const schedulables: ObservableEntry[] = []
  error ??= defaultError
  complete ??= defaultComplete

  const binds = Object.entries(bind).map(
    ([key, observable]) => [key, observable, isImmediate(observable)] as const,
  )

  for (const [key, observable, immediate] of binds) {
    if (schedulable(key, immediate) || isDelayed(observable)) {
      schedulables.push([key, observable] as ObservableEntry)
    } else {
      subscription.add(bindObjectKey(element, key, observable, error, complete))
    }
  }

  if (schedulables.length) {
    const scheduled = schedulables.map(([key, observable]) =>
      makeEntries(key, observable),
    )
    subscription.add(
      bindObjectChanges(
        element,
        bufferEntries(merge(...scheduled), suspend),
        error,
        complete,
      ),
    )
  }

  return subscription
}

function bindElementEvents(
  element: Element,
  description: ElementBindDescription,
  eventBinder: EventBinder,
) {
  const subscription = new Subscription()
  for (const [key, event] of Object.entries(description.events)) {
    subscription.add(eventBinder.applyEvent(event, element, key))
  }
  return subscription
}

function bindElementChildren(
  element: Element,
  description: ElementBindDescription,
  document = globalThis.document,
) {
  const { complete, componentRunner, componentWirer, error, subscription } =
    context
  if (description.childrenBind) {
    if (description.childrenBindMode === 'replace') {
      const placeholder = document.createComment(`replaceable child component`)
      element.append(placeholder)
      const activeChild = description.childrenBind.pipe(
        switchMap((child) =>
          componentWirer(child, context, undefined, document),
        ),
      )
      const childComponent = activeChild as ObservableComponent
      childComponent.name = `${element.nodeName} replaceable child`
      childComponent.isReplaceAll = true
      subscription.add(
        componentRunner(
          element,
          childComponent,
          context,
          placeholder,
          document,
        ),
      )
    } else {
      subscription.add(
        description.childrenBind.subscribe({
          next(child) {
            const placeholder = document.createComment(
              `${child.name} component`,
            )
            if (description.childrenBindMode === 'prepend') {
              element.prepend(placeholder)
            } else {
              element.append(placeholder)
            }
            subscription.add(
              componentRunner(element, child, context, placeholder, document),
            )
          },
          error,
          complete: () => {
            console.debug(`Children binding completed`, element)
            complete()
          },
        }),
      )
    }
  }
}

function bindElementClasses(
  element: Element,
  {
    classBind,
    onError: error,
    onComplete: complete,
    suspend,
  }: ElementBindDescription,
) {
  const subscription = new Subscription()
  error ??= defaultError
  complete ??= defaultComplete

  const immediateBinds: [string, Observable<boolean>][] = []
  if (Object.keys(classBind).length > 0) {
    const entries: Observable<Entry>[] = []
    for (const [key, observable] of Object.entries(classBind)) {
      if (isImmediate(observable)) {
        immediateBinds.push([key, observable])
        continue
      }
      entries.push(makeEntries(key, observable))
    }
    subscription.add(
      bindClassListChanges(
        element,
        bufferEntries(merge(...entries), suspend) as Observable<
          Record<string, boolean>
        >,
        error,
        complete,
      ),
    )
  }

  for (const [key, observable] of immediateBinds) {
    subscription.add(
      bindClassListKey(element, key, observable, error, complete),
    )
  }

  return subscription
}

function bindElementStyles(
  element: HTMLElement,
  {
    styleBind,
    onError: error,
    onComplete: complete,
    suspend,
  }: ElementBindDescription,
) {
  const subscription = new Subscription()
  error ??= defaultError
  complete ??= defaultComplete

  const immediateBinds: [string, Observable<unknown>][] = []
  if (Object.keys(styleBind).length > 0) {
    const entries: Observable<Entry>[] = []
    for (const [key, observable] of Object.entries(styleBind)) {
      if (isImmediate(observable)) {
        immediateBinds.push([key, observable])
        continue
      }
      entries.push(makeEntries(key, observable))
    }
    subscription.add(
      bindObjectChanges(
        element.style,
        bufferEntries(merge(...entries), suspend),
        error,
        complete,
      ),
    )
  }

  for (const [key, observable] of immediateBinds) {
    subscription.add(
      bindObjectKey(element.style, key, observable, error, complete),
    )
  }
  return subscription
}

export function bindElement(
  element: Element,
  description: ElementBindDescription,
  eventBinder: EventBinder,
  document = globalThis.document,
) {
  const subscription = new Subscription()

  subscription.add(bindElementBinds(element, description))
  subscription.add(bindElementEvents(element, description, eventBinder))
  subscription.add(bindElementChildren(element, description, document))
  subscription.add(bindElementClasses(element, description))
  // TODO: Should we test this assumption somehow that style bindings only apply to HTMLElement and not Element in general?
  subscription.add(bindElementStyles(element as HTMLElement, description))

  return subscription
}
