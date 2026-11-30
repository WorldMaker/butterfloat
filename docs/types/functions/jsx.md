---
title: jsx
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / jsx

# Function: jsx()

> **jsx**(`element`, `attributes`, ...`children`): [`NodeDescription`](../type-aliases/NodeDescription.md)

Defined in: [jsx.ts:269](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/jsx.ts#L269)

Describe a node. Builder for JSX and TSX transformation.

## Parameters

### element

`string` \| [`Component`](../type-aliases/Component.md)

An element to build

### attributes

[`ButterfloatAttributes`](../type-aliases/ButterfloatAttributes.md) \| `null`

Attributes

### children

...[`JsxChildren`](../type-aliases/JsxChildren.md)

Children

## Returns

[`NodeDescription`](../type-aliases/NodeDescription.md)

Node description
