---
title: ElementDescription
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

---

[butterfloat](../../index.md) / [testing](../index.md) / ElementDescription

# Interface: ElementDescription\<Bind\>

Defined in: [v2/testing/description.ts:44](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L44)

Description of a DOM element and its bindings

## Extends

- [`ChildrenBindDescription`](ChildrenBindDescription.md)

## Type Parameters

### Bind

`Bind` = [`DefaultBind`](../../index/type-aliases/DefaultBind.md)

## Properties

### attributes

> **attributes**: [`Attributes`](../../index/type-aliases/Attributes.md)

Defined in: [v2/testing/description.ts:57](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L57)

The attributes of the element

---

### bind

> **bind**: `Bind`

Defined in: [v2/testing/description.ts:61](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L61)

Bindings

---

### children

> **children**: [`JsxChildrenDescription`](../type-aliases/JsxChildrenDescription.md)

Defined in: [v2/testing/description.ts:26](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L26)

The static children

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`children`](ChildrenBindDescription.md#children)

---

### childrenBind?

> `optional` **childrenBind?**: `Observable`\<[`Component`](../../index/type-aliases/Component.md)\>

Defined in: [v2/testing/description.ts:34](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L34)

Children bindings

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBind`](ChildrenBindDescription.md#childrenbind)

---

### childrenBindMode?

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../../index/type-aliases/ChildrenBindMode.md)

Defined in: [v2/testing/description.ts:38](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L38)

The mode to bind children

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`childrenBindMode`](ChildrenBindDescription.md#childrenbindmode)

---

### classBind

> **classBind**: [`ClassBind`](../../index/type-aliases/ClassBind.md)

Defined in: [v2/testing/description.ts:73](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L73)

Class bindings

---

### element

> **element**: `string`

Defined in: [v2/testing/description.ts:53](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L53)

The element name/type

---

### events

> **events**: [`DefaultEvents`](../type-aliases/DefaultEvents.md)

Defined in: [v2/testing/description.ts:65](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L65)

Events

---

### routeBind?

> `optional` **routeBind?**: [`ChildRoutes`](../../index/interfaces/ChildRoutes.md)

Defined in: [v2/testing/description.ts:30](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L30)

Route bindings

#### Inherited from

[`ChildrenBindDescription`](ChildrenBindDescription.md).[`routeBind`](ChildrenBindDescription.md#routebind)

---

### styleBind

> **styleBind**: [`DefaultStyleBind`](../../index/type-aliases/DefaultStyleBind.md)

Defined in: [v2/testing/description.ts:69](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L69)

Style bindings

---

### type

> **type**: `"element"`

Defined in: [v2/testing/description.ts:49](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/testing/description.ts#L49)

The type of the description
