---
title: ChildrenBindable
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [index](../index.md) / ChildrenBindable

# Interface: ChildrenBindable

Defined in: [v2/component.ts:42](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L42)

A JSX node that may produce child Components

## Properties

### ~~childrenBind?~~

> `optional` **childrenBind?**: `Observable`\<[`Component`](../type-aliases/Component.md)\<`any`, `any`\>\>

Defined in: [v2/component.ts:52](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L52)

Bind children as they are observed.

#### Deprecated

Use routeBind instead for more structured routing.
May be removed in a future major version.

***

### ~~childrenBindMode?~~

> `optional` **childrenBindMode?**: [`ChildrenBindMode`](../type-aliases/ChildrenBindMode.md)

Defined in: [v2/component.ts:58](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L58)

Mode in which to bind children. Defaults to 'append'.

#### Deprecated

Use routeBind instead for more structured routing.
May be removed in a future major version.

***

### routeBind?

> `optional` **routeBind?**: [`ChildRoutes`](ChildRoutes.md)

Defined in: [v2/component.ts:46](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/component.ts#L46)

Bind routes to this container.
