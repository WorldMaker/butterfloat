---
title: ElementDescription
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / ElementDescription

# Interface: ElementDescription\<Bind\>

Defined in: [component.ts:219](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L219)

Description of a DOM element and its bindings

## Extends

- [`ChildrenBindDescription`](ChildrenBindDescription.md)

## Type Parameters

### Bind

`Bind` = [`DefaultBind`](../type-aliases/DefaultBind.md)

## Properties

### attributes

> **attributes**: [`Attributes`](../type-aliases/Attributes.md)

Defined in: [component.ts:223](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L223)

***

### bind

> **bind**: `Bind`

Defined in: [component.ts:224](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L224)

***

### children

> **children**: [`JsxChildren`](../type-aliases/JsxChildren.md)

Defined in: [component.ts:211](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L211)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`children`](ChildrenBindDescription.md#children)

***

### childrenBind?

> `optional` **childrenBind?**: [`ChildrenBind`](../type-aliases/ChildrenBind.md)

Defined in: [component.ts:212](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L212)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBind`](ChildrenBindDescription.md#childrenbind)

***

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [component.ts:213](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L213)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBindMode`](ChildrenBindDescription.md#childrenbindmode)

***

### classBind

> **classBind**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:239](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L239)

***

### element

> **element**: `string`

Defined in: [component.ts:222](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L222)

***

### events

> **events**: [`DefaultEvents`](../type-aliases/DefaultEvents.md)

Defined in: [component.ts:231](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L231)

***

### ~~immediateBind~~

> **immediateBind**: `Bind`

Defined in: [component.ts:230](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L230)

Immediately bind an observable to a DOM property.

#### Deprecated

Use `bind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateClassBind~~

> **immediateClassBind**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:245](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L245)

Immediately bind a boolean observable to the appearance of a class in classList.

#### Deprecated

Use `classBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateStyleBind~~

> **immediateStyleBind**: [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

Defined in: [component.ts:238](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L238)

Immediately bind an observable to a style property.

#### Deprecated

Use `styleBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### styleBind

> **styleBind**: [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

Defined in: [component.ts:232](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L232)

***

### type

> **type**: `"element"`

Defined in: [component.ts:221](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L221)
