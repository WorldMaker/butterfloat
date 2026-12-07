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

Defined in: [component.ts:152](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L152)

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

Defined in: [component.ts:162](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L162)

Bind an observable to an DOM property.

May use an non-immediate scheduler. Obvious exception: all "value" bindings are immediate, given their role in user inputs.

***

### childrenBind?

> `optional` **childrenBind?**: [`ChildrenBind`](../type-aliases/ChildrenBind.md)

Defined in: [component.ts:80](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L80)

Bind children as they are observed.

#### Inherited from

`ButterfloatAttributes.childrenBind`

***

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [component.ts:84](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L84)

Mode in which to bind children. Defaults to 'append'.

#### Inherited from

`ButterfloatAttributes.childrenBindMode`

***

### classBind?

> `optional` **classBind?**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:186](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L186)

Bind a boolean observable to the appearance of a class in classList.

***

### events?

> `optional` **events?**: `Events`

Defined in: [component.ts:172](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L172)

Bind an event observable to a DOM event.

***

### ~~immediateBind?~~

> `optional` **immediateBind?**: `Bind`

Defined in: [component.ts:168](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L168)

Immediately bind an observable to a DOM property

#### Deprecated

Use `bind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateClassBind?~~

> `optional` **immediateClassBind?**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:192](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L192)

Immediately bind a boolean observable to the appearance of a class in classList.

#### Deprecated

Use `classBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateStyleBind?~~

> `optional` **immediateStyleBind?**: `Style`

Defined in: [component.ts:182](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L182)

Immediately bind an observable to a style property.

#### Deprecated

Use `styleBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### styleBind?

> `optional` **styleBind?**: `Style`

Defined in: [component.ts:176](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L176)

Bind an observable to a style property.
