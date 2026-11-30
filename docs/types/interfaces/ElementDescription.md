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

Defined in: [component.ts:193](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L193)

Description of a DOM element and its bindings

## Extends

- [`ChildrenBindDescription`](ChildrenBindDescription.md)

## Type Parameters

### Bind

`Bind` = [`DefaultBind`](../type-aliases/DefaultBind.md)

## Properties

### attributes

> **attributes**: [`Attributes`](../type-aliases/Attributes.md)

Defined in: [component.ts:197](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L197)

***

### bind

> **bind**: `Bind`

Defined in: [component.ts:198](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L198)

***

### children

> **children**: [`JsxChildren`](../type-aliases/JsxChildren.md)

Defined in: [component.ts:185](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L185)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`children`](ChildrenBindDescription.md#children)

***

### childrenBind?

> `optional` **childrenBind?**: [`ChildrenBind`](../type-aliases/ChildrenBind.md)

Defined in: [component.ts:186](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L186)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBind`](ChildrenBindDescription.md#childrenbind)

***

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [component.ts:187](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L187)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBindMode`](ChildrenBindDescription.md#childrenbindmode)

***

### classBind

> **classBind**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:213](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L213)

***

### element

> **element**: `string`

Defined in: [component.ts:196](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L196)

***

### events

> **events**: [`DefaultEvents`](../type-aliases/DefaultEvents.md)

Defined in: [component.ts:205](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L205)

***

### ~~immediateBind~~

> **immediateBind**: `Bind`

Defined in: [component.ts:204](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L204)

Immediately bind an observable to a DOM property.

#### Deprecated

Use `bind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateClassBind~~

> **immediateClassBind**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:219](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L219)

Immediately bind a boolean observable to the appearance of a class in classList.

#### Deprecated

Use `classBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateStyleBind~~

> **immediateStyleBind**: [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

Defined in: [component.ts:212](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L212)

Immediately bind an observable to a style property.

#### Deprecated

Use `styleBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### styleBind

> **styleBind**: [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

Defined in: [component.ts:206](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L206)

***

### type

> **type**: `"element"`

Defined in: [component.ts:195](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L195)
