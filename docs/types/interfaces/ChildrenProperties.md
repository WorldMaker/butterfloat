---
title: ChildrenProperties
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / ChildrenProperties

# Interface: ChildrenProperties

Defined in: [jsx.ts:160](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/jsx.ts#L160)

Properties supported by the `<Children>` pseudo-component

## Properties

### context?

> `optional` **context?**: [`ComponentContext`](ComponentContext.md)\<`unknown`\>

Defined in: [jsx.ts:168](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/jsx.ts#L168)

Context for the component to bind the children from, for deep binding.

This allows for binding children deeper into the tree, such as passing
your component's children into a "render function" of a deeper component
in the tree.
