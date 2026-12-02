---
title: TestComponentContext
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / TestComponentContext

# Interface: TestComponentContext\<Events\>

Defined in: [component.ts:306](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/component.ts#L306)

A Component Context for Testing purposes

## Type Parameters

### Events

`Events` = [`DefaultEvents`](../type-aliases/DefaultEvents.md)

## Properties

### context

> **context**: [`ComponentContext`](ComponentContext.md)\<`Events`\>

Defined in: [component.ts:307](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/component.ts#L307)

***

### effects

> **effects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [component.ts:310](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/component.ts#L310)

***

### immediateEffects

> **immediateEffects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [component.ts:312](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/component.ts#L312)
