---
title: ButterfloatIntrinsicAttributes
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [index](../index.md) / ButterfloatIntrinsicAttributes

# Interface: ButterfloatIntrinsicAttributes\<Bind, Events, Style\>

Defined in: [v2/component.ts:84](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L84)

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

Defined in: [v2/component.ts:94](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L94)

Bind an observable to an DOM property.

May use an non-immediate scheduler. Obvious exception: all "value" bindings are immediate, given their role in user inputs.

***

### ~~childrenBind?~~

> `optional` **childrenBind?**: `Observable`\<[`Component`](../type-aliases/Component.md)\<`any`, `any`\>\>

Defined in: [v2/component.ts:52](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L52)

Bind children as they are observed.

#### Deprecated

Use routeBind instead for more structured routing.
May be removed in a future major version.

#### Inherited from

`ButterfloatAttributes.childrenBind`

***

### ~~childrenBindMode?~~

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [v2/component.ts:58](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L58)

Mode in which to bind children. Defaults to 'append'.

#### Deprecated

Use routeBind instead for more structured routing.
May be removed in a future major version.

#### Inherited from

`ButterfloatAttributes.childrenBindMode`

***

### classBind?

> `optional` **classBind?**: [`ClassBind`](../type-aliases/ClassBind.md)

Defined in: [v2/component.ts:106](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L106)

Bind a boolean observable to the appearance of a class in classList.

***

### events?

> `optional` **events?**: `Events`

Defined in: [v2/component.ts:98](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L98)

Bind an event observable to a DOM event.

***

### routeBind?

> `optional` **routeBind?**: [`ChildRoutes`](ChildRoutes.md)

Defined in: [v2/component.ts:46](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L46)

Bind routes to this container.

#### Inherited from

`ButterfloatAttributes.routeBind`

***

### styleBind?

> `optional` **styleBind?**: `Style`

Defined in: [v2/component.ts:102](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L102)

Bind an observable to a style property.
