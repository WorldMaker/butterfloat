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

Defined in: [component.ts:311](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L311)

A Component Context for Testing purposes

## Type Parameters

### Events

`Events` = [`DefaultEvents`](../type-aliases/DefaultEvents.md)

## Properties

### context

> **context**: [`ComponentContext`](ComponentContext.md)\<`Events`\>

Defined in: [component.ts:312](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L312)

***

### effects

> **effects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [component.ts:315](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L315)

***

### immediateEffects

> **immediateEffects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [component.ts:317](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L317)
