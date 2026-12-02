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

Defined in: [component.ts:214](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L214)

Description of a DOM element and its bindings

## Extends

- [`ChildrenBindDescription`](ChildrenBindDescription.md)

## Type Parameters

### Bind

`Bind` = [`DefaultBind`](../type-aliases/DefaultBind.md)

## Properties

### attributes

> **attributes**: [`Attributes`](../type-aliases/Attributes.md)

Defined in: [component.ts:218](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L218)

***

### bind

> **bind**: `Bind`

Defined in: [component.ts:219](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L219)

***

### children

> **children**: [`JsxChildren`](../type-aliases/JsxChildren.md)

Defined in: [component.ts:206](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L206)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`children`](ChildrenBindDescription.md#children)

***

### childrenBind?

> `optional` **childrenBind?**: [`ChildrenBind`](../type-aliases/ChildrenBind.md)

Defined in: [component.ts:207](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L207)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBind`](ChildrenBindDescription.md#childrenbind)

***

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [component.ts:208](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L208)

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBindMode`](ChildrenBindDescription.md#childrenbindmode)

***

### classBind

> **classBind**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:234](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L234)

***

### element

> **element**: `string`

Defined in: [component.ts:217](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L217)

***

### events

> **events**: [`DefaultEvents`](../type-aliases/DefaultEvents.md)

Defined in: [component.ts:226](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L226)

***

### ~~immediateBind~~

> **immediateBind**: `Bind`

Defined in: [component.ts:225](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L225)

Immediately bind an observable to a DOM property.

#### Deprecated

Use `bind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateClassBind~~

> **immediateClassBind**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [component.ts:240](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L240)

Immediately bind a boolean observable to the appearance of a class in classList.

#### Deprecated

Use `classBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### ~~immediateStyleBind~~

> **immediateStyleBind**: [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

Defined in: [component.ts:233](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L233)

Immediately bind an observable to a style property.

#### Deprecated

Use `styleBind` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### styleBind

> **styleBind**: [`DefaultStyleBind`](../type-aliases/DefaultStyleBind.md)

Defined in: [component.ts:227](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L227)

***

### type

> **type**: `"element"`

Defined in: [component.ts:216](https://github.com/WorldMaker/butterfloat/blob/71e7736c10e4633641497e27450d2fb5219b1575/component.ts#L216)
