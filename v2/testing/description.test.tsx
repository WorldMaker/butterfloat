import { JSDOM } from 'jsdom'
import { deepEqual, equal } from 'node:assert/strict'
import { describe, it } from 'node:test'
import { NEVER, type Observable, of } from 'rxjs'
import type { NodeDescription } from './description.js'
import { type ObservableEvent, makeTestEvent } from '../../events.js'
import { Fragment } from '../rings/fragment.js'
import { type jsx } from '../mat.js'
import { Static } from '../rings/static.js'
import { Empty } from '../rings/empty.js'
import { Comment } from '../rings/comment.js'
import { describeRing } from './mat.js'
import { fixed, immediate } from '../index.js'

describe('description', () => {
  it('describes a simple static element', () => {
    const { description: test } = describeRing((jsx) => <h1>Hello</h1>)
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['Hello'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with a static attribute', () => {
    const { description: test } = describeRing((jsx) => (
      <h1 className="header">Hello</h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: { className: 'header' },
      bind: {},
      children: ['Hello'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with a bind', () => {
    const className = of('header')
    const { description: test } = describeRing((jsx) => (
      <h1 bind={{ className }}>Hello</h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: { className },
      children: ['Hello'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with a delayed value bind', () => {
    const percent = of(0.35)
    const { description: test } = describeRing((jsx) => (
      <progress bind={{ bfDelayValue: percent }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'progress',
      attributes: {},
      bind: { bfDelayValue: percent },
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with a class bind', () => {
    const header = of(true)
    const { description: test } = describeRing((jsx) => (
      <h1 classBind={{ header }}>Hello</h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['Hello'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: { header },
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with a style bind', () => {
    const red = of('red')
    const { description: test } = describeRing((jsx) => (
      <h1 styleBind={{ backgroundColor: red }}>Hello</h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['Hello'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: { backgroundColor: red },
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with a children bind', () => {
    const TestComponent = (_props: unknown, { jsx }: jsx.Mat) => <h1>Hello</h1>
    const childrenBind = of(TestComponent)
    const { description: test } = describeRing((jsx) => (
      <h1 childrenBind={childrenBind} childrenBindMode="replace">
        Hello
      </h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['Hello'],
      childrenBind,
      childrenBindMode: 'replace',
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a simple static element with an event bind', () => {
    const click = makeTestEvent(NEVER as Observable<PointerEvent>)
    const { description: test } = describeRing((jsx) => (
      <h1 events={{ click }}>Hello</h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['Hello'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: { click },
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a single dynamic component', () => {
    const TestComponent = (_props: unknown, { jsx }: jsx.Mat) => <h1>Hello</h1>
    const { description: test } = describeRing((jsx) => <TestComponent />)
    const expected: NodeDescription = {
      type: 'component',
      component: TestComponent,
      properties: {},
      children: [],
    }
    deepEqual(test, expected)
  })

  it('describes a single dynamic context component with custom prop', () => {
    const TestComponent = (
      props: { hello: Observable<string> },
      { jsx }: jsx.Mat,
    ) => <h1 bind={{ innerText: props.hello }} />
    const hello = of('Hello')
    const { description: test } = describeRing((jsx) => (
      <TestComponent hello={hello} />
    ))
    const expected: NodeDescription = {
      type: 'component',
      component: TestComponent,
      properties: { hello },
      children: [],
    }
    deepEqual(test, expected)
  })

  it('describes a single dynamic context component with custom prop and events', () => {
    const TestComponent = (
      props: { hello: Observable<string> },
      { events, jsx }: jsx.Mat<{ click: ObservableEvent<PointerEvent> }>,
    ) => (
      <h1 bind={{ innerText: props.hello }} events={{ click: events.click }} />
    )
    const hello = of('Hello')
    const { description: test } = describeRing((jsx) => (
      <TestComponent hello={hello} />
    ))
    const expected: NodeDescription = {
      type: 'component',
      component: TestComponent,
      properties: { hello },
      children: [],
    }
    deepEqual(test, expected)
  })

  it('describes a fragment', () => {
    const { description: test } = describeRing((jsx) => (
      <>
        <h1>Hello</h1>
      </>
    ))
    const expected: NodeDescription = {
      type: 'fragment',
      children: [
        {
          type: 'element',
          element: 'h1',
          attributes: {},
          bind: {},
          children: ['Hello'],
          childrenBind: undefined,
          childrenBindMode: undefined,
          events: {},
          styleBind: {},
          classBind: {},
        },
      ],
    }
    deepEqual(test, expected)
  })

  it('describes a static', () => {
    const { window } = new JSDOM()
    const { document } = window
    const staticElement = document.createElement('div')
    const { description: test } = describeRing((jsx) => (
      <Static element={staticElement} />
    ))
    const expected: NodeDescription = {
      type: 'static',
      element: staticElement,
    }
    deepEqual(test, expected)
  })

  it('describes an empty component', () => {
    const { description: test } = describeRing((jsx) => <Empty />)
    const expected: NodeDescription = {
      type: 'empty',
    }
    deepEqual(test, expected)
  })

  it('describes a comment', () => {
    const { description: test } = describeRing((jsx) => (
      <Comment comment="Hello" />
    ))
    const expected: NodeDescription = {
      type: 'comment',
      comment: 'Hello',
    }
    deepEqual(test, expected)
  })

  it('describes gracefully a numeric child', () => {
    const { description: test } = describeRing((jsx) => <h1>{42}</h1>)
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['42'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes gracefully an array child', () => {
    const { description: test } = describeRing((jsx) => (
      <h1>
        {['Hello', ' ', 'world']}
        {['!']}
      </h1>
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: ['Hello', ' ', 'world', '!'],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a fixed binding', () => {
    const fixedValue = fixed(of('test'))
    const { description: test } = describeRing((jsx) => (
      <h1 bind={{ textContent: fixedValue }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: { textContent: fixedValue },
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a fixed style binding', () => {
    const fixedValue = fixed(of('test'))
    const { description: test } = describeRing((jsx) => (
      <h1 styleBind={{ color: fixedValue }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: { color: fixedValue },
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes a fixed class binding', () => {
    const fixedValue = fixed(of(true))
    const { description: test } = describeRing((jsx) => (
      <h1 classBind={{ myClass: fixedValue }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: { myClass: fixedValue },
    }
    deepEqual(test, expected)
  })

  it('describes an immediate binding', () => {
    const immediateValue = immediate(of('test'))
    const { description: test } = describeRing((jsx) => (
      <h1 bind={{ textContent: immediateValue }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: { textContent: immediateValue },
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes an immediate style binding', () => {
    const immediateValue = immediate(of('test'))
    const { description: test } = describeRing((jsx) => (
      <h1 styleBind={{ color: immediateValue }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: { color: immediateValue },
      classBind: {},
    }
    deepEqual(test, expected)
  })

  it('describes an immediate class binding', () => {
    const immediateValue = immediate(of(true))
    const { description: test } = describeRing((jsx) => (
      <h1 classBind={{ myClass: immediateValue }} />
    ))
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: { myClass: immediateValue },
    }
    deepEqual(test, expected)
  })

  it('describes a complex vm bind', () => {
    const vm = {
      a: (_test: string) => {},
      b: (_test: boolean) => {},
      c: (_test: number, _flag: boolean) => {},
      hello: 'there',
      d: (_test: string) => {},
    }
    function TestComponent(_: unknown, { jsx, bindAllEffects }: jsx.Mat) {
      bindAllEffects(vm, {
        a: of('test'),
        b: immediate(of(true)),
        c: of([1, true]),
      })
      return <h1 />
    }
    const { description: test, effects } = describeRing({}, {}, TestComponent)
    const expected: NodeDescription = {
      type: 'element',
      element: 'h1',
      attributes: {},
      bind: {},
      children: [],
      childrenBind: undefined,
      childrenBindMode: undefined,
      events: {},
      styleBind: {},
      classBind: {},
    }
    deepEqual(test, expected)
    equal(effects.length, 3)
  })
})
