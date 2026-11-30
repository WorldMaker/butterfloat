---
title: SuspenseProps
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / SuspenseProps

# Interface: SuspenseProps

Defined in: [suspense.ts:14](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/suspense.ts#L14)

Properties supported by the `<Suspense>` pseudo-component

## Properties

### suspenseView?

> `optional` **suspenseView?**: [`Component`](../type-aliases/Component.md)

Defined in: [suspense.ts:22](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/suspense.ts#L22)

Show an optional component instead when suspended.

***

### when

> **when**: `Observable`\<`boolean`\>

Defined in: [suspense.ts:18](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/suspense.ts#L18)

Suspend children bindings when true.
