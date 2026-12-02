---
title: ButterfloatIntrinsicAttributes
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / ButterfloatIntrinsicAttributes

# Interface: ButterfloatIntrinsicAttributes\<Bind, Events, Style\>

Defined in: [component.ts:147](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L147)

JSX attributes for "intrinics" (elements) supported by Butterfloat

## Extends

- [`ButterfloatAttributes`](../type-aliases/ButterfloatAttributes.md)

## Type Parameters

### Bind

`Bind` = [`DefaultBind`](../type-aliases/DefaultBind.md)

### Events

`Events` = [`DefaultEvents`](../type-aliases/DefaultEvents.md) & [`ButterfloatEvents`](ButterfloatEvents.md)

### Style

`Style` = [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### bind?

> `optional` **bind?**: `Bind` & [`DelayBind`](DelayBind.md)

Defined in: [component.ts:157](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L157)

Bind an observable to an DOM property.

May use an non-immediate scheduler. Obvious exception: all "value" bindings are immediate, given their role in user inputs.

***

### childrenBind?

> `optional` **childrenBind?**: [`ChildrenBind`](../type-aliases/ChildrenBind.md)

Defined in: [component.ts:75](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L75)

Bind children as they are observed.

#### Inherited from

`ButterfloatAttributes.childrenBind`

***

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [component.ts:79](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L79)

Mode in which to bind children. Defaults to 'append'.

#### Inherited from

`ButterfloatAttributes.childrenBindMode`

***

### classBind?

> `optional` **classBind?**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:181](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L181)

Bind a boolean observable to the appearance of a class in classList.

***

### events?

> `optional` **events?**: `Events`

Defined in: [component.ts:167](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L167)

Bind an event observable to a DOM event.

***

### ~~immediateBind?~~

> `optional` **immediateBind?**: `Bind`

Defined in: [component.ts:163](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L163)

Immediately bind an observable to a DOM property

#### Deprecated

Use `bind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateClassBind?~~

> `optional` **immediateClassBind?**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:187](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L187)

Immediately bind a boolean observable to the appearance of a class in classList.

#### Deprecated

Use `classBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateStyleBind?~~

> `optional` **immediateStyleBind?**: `Style`

Defined in: [component.ts:177](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L177)

Immediately bind an observable to a style property.

#### Deprecated

Use `styleBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### styleBind?

> `optional` **styleBind?**: `Style`

Defined in: [component.ts:171](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L171)

Bind an observable to a style property.
