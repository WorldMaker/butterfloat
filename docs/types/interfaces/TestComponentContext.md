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

Defined in: [component.ts:285](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L285)

A Component Context for Testing purposes

## Type Parameters

### Events

`Events` = [`DefaultEvents`](../type-aliases/DefaultEvents.md)

## Properties

### context

> **context**: [`ComponentContext`](ComponentContext.md)\<`Events`\>

Defined in: [component.ts:286](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L286)

***

### effects

> **effects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [component.ts:289](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L289)

***

### immediateEffects

> **immediateEffects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [component.ts:291](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/component.ts#L291)
