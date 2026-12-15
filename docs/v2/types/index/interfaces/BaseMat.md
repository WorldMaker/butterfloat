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

Defined in: [v2/mat.ts:63](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L63)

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

### bindAllEffects

> **bindAllEffects**: [`EffectMapper`](../type-aliases/EffectMapper.md)

Defined in: [v2/mat.ts:89](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L89)

Bind multiple effects to a view model.

***

### bindEffect

> **bindEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:85](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L85)

Bind an effect.

***

### bindRemoval

> **bindRemoval**: (`observable`) => `void`

Defined in: [v2/mat.ts:95](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L95)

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

Defined in: [v2/mat.ts:77](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L77)

Stamp book for the component tree.

***

### defaultXmlns

> `readonly` **defaultXmlns**: `string` \| `null`

Defined in: [v2/mat.ts:110](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L110)

Registered default namespace for the component.

***

### events

> `readonly` **events**: `Events`

Defined in: [v2/mat.ts:81](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L81)

Events that the component expects to bind.

***

### jsx

> **jsx**: [`JsxFunction`](../type-aliases/JsxFunction.md)

Defined in: [v2/mat.ts:99](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L99)

JSX function to build appropriate Rings for this Mat

***

### mapXmlns

> **mapXmlns**: (`xmlns`, `defaultXmlns?`) => `void`

Defined in: [v2/mat.ts:106](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L106)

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

Defined in: [v2/mat.ts:119](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L119)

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

Defined in: [v2/mat.ts:126](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L126)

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

Defined in: [v2/mat.ts:114](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L114)

Registered XML namespaces for the component.
