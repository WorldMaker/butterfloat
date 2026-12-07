---
title: ComponentContext
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / ComponentContext

# Interface: ComponentContext\<Events\>

Defined in: [component.ts:17](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L17)

Context for a component. Dependency injection mechanism for
effect binders and events proxies.

## Type Parameters

### Events

`Events` = [`DefaultEvents`](../type-aliases/DefaultEvents.md)

## Properties

### bindEffect

> **bindEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [component.ts:19](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L19)

***

### ~~bindImmediateEffect~~

> **bindImmediateEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [component.ts:25](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L25)

Bind an effect that runs immediately when the observable emits.

#### Deprecated

Use `bindEffect` with the `immediate()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

***

### events

> **events**: `Events`

Defined in: [component.ts:18](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L18)
