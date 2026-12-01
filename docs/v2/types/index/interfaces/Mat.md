---
title: Mat
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [index](../index.md) / Mat

# Interface: Mat\<Events\>

Defined in: [v2/mat.ts:48](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L48)

Context provider for a Butterfloat Component

## Type Parameters

### Events

`Events` = `unknown`

## Properties

### bindEffect

> **bindEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:74](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L74)

Bind an effect.

***

### bindImmediateEffect

> **bindImmediateEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:78](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L78)

Bind an effect that should run without scheduled delays.

***

### bindRemoval

> **bindRemoval**: (`observable`) => `void`

Defined in: [v2/mat.ts:84](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L84)

Bind a removal effect.

The component is removed when the observable completes.

#### Parameters

##### observable

`Observable`\<`unknown`\>

#### Returns

`void`

***

### book

> `readonly` **book**: [`StampBook`](../classes/StampBook.md)

Defined in: [v2/mat.ts:66](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L66)

Stamp book for the component tree.

***

### defaultXmlns

> `readonly` **defaultXmlns**: `string` \| `null`

Defined in: [v2/mat.ts:99](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L99)

Registered default namespace for the component.

***

### events

> `readonly` **events**: `Events`

Defined in: [v2/mat.ts:70](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L70)

Events that the component expects to bind.

***

### jsx

> **jsx**: [`JsxFunction`](../type-aliases/JsxFunction.md)

Defined in: [v2/mat.ts:88](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L88)

JSX function to build appropriate Rings for this Mat

***

### mapXmlns

> **mapXmlns**: (`xmlns`, `defaultXmlns?`) => `void`

Defined in: [v2/mat.ts:95](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L95)

Register a map of XML namespaces for the component.

#### Parameters

##### xmlns

`Record`\<`string`, `string`\>

Map of namespaces for the component

##### defaultXmlns?

`string`

Default namespace for the component

#### Returns

`void`

nothing

***

### stamp

> **stamp**: (`options?`) => `void`

Defined in: [v2/mat.ts:108](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L108)

Mark the component as stable output regardless of props.

#### Parameters

##### options?

[`StampOptions`](StampOptions.md)

#### Returns

`void`

nothing

***

### stampWhen

> **stampWhen**: \<`Props`\>(`condition`, `bookProps?`, `options?`) => `void`

Defined in: [v2/mat.ts:115](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L115)

Mark the component as stable output when a condition is met.

#### Type Parameters

##### Props

`Props` = `unknown`

#### Parameters

##### condition

(`props`) => `boolean`

A function that receives the component props and returns whether the stamp matches.

##### bookProps?

`Props`

Optional JSON serializable "canonical" representation of this stamp when booked.

##### options?

[`StampOptions`](StampOptions.md)

#### Returns

`void`

nothing

***

### xmlns

> `readonly` **xmlns**: `Record`\<`string`, `string`\>

Defined in: [v2/mat.ts:103](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/mat.ts#L103)

Registered XML namespaces for the component.
