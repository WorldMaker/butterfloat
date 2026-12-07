---
title: ButterfloatIntrinsicAttributes
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

---

[butterfloat](../../index.md) / [index](../index.md) / ButterfloatIntrinsicAttributes

# Interface: ButterfloatIntrinsicAttributes\<Bind, Events, Style\>

Defined in: [v2/component.ts:81](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L81)

JSX attributes for "intrinics" (elements) supported by Butterfloat

## Extends

- [`ButterfloatAttributes`](../type-aliases/ButterfloatAttributes.md)

## Type Parameters

### Bind

`Bind` = [`DefaultBind`](../type-aliases/DefaultBind.md)

### Events

`Events` = [`DefaultEvents`](../../testing/type-aliases/DefaultEvents.md) & [`ButterfloatEvents`](ButterfloatEvents.md)

### Style

`Style` = [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### bind?

> `optional` **bind?**: `Bind`

Defined in: [v2/component.ts:91](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L91)

Bind an observable to an DOM property.

May use an non-immediate scheduler. Obvious exception: all "value" bindings are immediate, given their role in user inputs.

---

### childrenBind?

> `optional` **childrenBind?**: [`ChildrenBind`](../type-aliases/ChildrenBind.md)

Defined in: [v2/component.ts:51](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L51)

Bind children as they are observed.

#### Inherited from

`ButterfloatAttributes.childrenBind`

---

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [v2/component.ts:55](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L55)

Mode in which to bind children. Defaults to 'append'.

#### Inherited from

`ButterfloatAttributes.childrenBindMode`

---

### classBind?

> `optional` **classBind?**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [v2/component.ts:103](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L103)

Bind a boolean observable to the appearance of a class in classList.

---

### events?

> `optional` **events?**: `Events`

Defined in: [v2/component.ts:95](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L95)

Bind an event observable to a DOM event.

---

### styleBind?

> `optional` **styleBind?**: `Style`

Defined in: [v2/component.ts:99](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/component.ts#L99)

Bind an observable to a style property.
