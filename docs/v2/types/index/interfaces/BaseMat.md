---
title: BaseMat
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [index](../index.md) / BaseMat

# Interface: BaseMat\<Events\>

Defined in: [v2/mat.ts:42](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L42)

Context provider for a Butterfloat Component

## Extended by

- [`BuilderMat`](BuilderMat.md)
- [`InspectorMat`](InspectorMat.md)
- [`TesterMat`](TesterMat.md)
- [`RunnerMat`](RunnerMat.md)

## Type Parameters

### Events

`Events` = `unknown`

## Properties

### bindEffect

> **bindEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:64](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L64)

Bind an effect.

***

### bindImmediateEffect

> **bindImmediateEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:68](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L68)

Bind an effect that should run without scheduled delays.

***

### bindRemoval

> **bindRemoval**: (`observable`) => `void`

Defined in: [v2/mat.ts:74](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L74)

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

Defined in: [v2/mat.ts:56](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L56)

Stamp book for the component tree.

***

### defaultXmlns

> `readonly` **defaultXmlns**: `string` \| `null`

Defined in: [v2/mat.ts:89](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L89)

Registered default namespace for the component.

***

### events

> `readonly` **events**: `Events`

Defined in: [v2/mat.ts:60](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L60)

Events that the component expects to bind.

***

### jsx

> **jsx**: [`JsxFunction`](../type-aliases/JsxFunction.md)

Defined in: [v2/mat.ts:78](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L78)

JSX function to build appropriate Rings for this Mat

***

### mapXmlns

> **mapXmlns**: (`xmlns`, `defaultXmlns?`) => `void`

Defined in: [v2/mat.ts:85](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L85)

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

Defined in: [v2/mat.ts:98](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L98)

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

Defined in: [v2/mat.ts:105](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L105)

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

Defined in: [v2/mat.ts:93](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/mat.ts#L93)

Registered XML namespaces for the component.
