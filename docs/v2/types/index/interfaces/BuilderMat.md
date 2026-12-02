---
title: BuilderMat
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [index](../index.md) / BuilderMat

# Interface: BuilderMat\<Events\>

Defined in: [v2/mat.ts:145](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L145)

Builder Mat for a Butterfloat Component

## Extends

- [`BaseMat`](BaseMat.md)\<`Events`\>

## Type Parameters

### Events

`Events` = `unknown`

## Properties

### bindEffect

> **bindEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:64](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L64)

Bind an effect.

#### Inherited from

[`BaseMat`](BaseMat.md).[`bindEffect`](BaseMat.md#bindeffect)

***

### bindImmediateEffect

> **bindImmediateEffect**: [`EffectHandler`](../type-aliases/EffectHandler.md)

Defined in: [v2/mat.ts:68](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L68)

Bind an effect that should run without scheduled delays.

#### Inherited from

[`BaseMat`](BaseMat.md).[`bindImmediateEffect`](BaseMat.md#bindimmediateeffect)

***

### bindRemoval

> **bindRemoval**: (`observable`) => `void`

Defined in: [v2/mat.ts:74](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L74)

Bind a removal effect.

The component is removed when the observable completes.

#### Parameters

##### observable

`Observable`\<`unknown`\>

#### Returns

`void`

#### Inherited from

[`BaseMat`](BaseMat.md).[`bindRemoval`](BaseMat.md#bindremoval)

***

### book

> `readonly` **book**: [`StampBook`](../classes/StampBook.md)

Defined in: [v2/mat.ts:56](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L56)

Stamp book for the component tree.

#### Inherited from

[`BaseMat`](BaseMat.md).[`book`](BaseMat.md#book)

***

### defaultXmlns

> `readonly` **defaultXmlns**: `string` \| `null`

Defined in: [v2/mat.ts:89](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L89)

Registered default namespace for the component.

#### Inherited from

[`BaseMat`](BaseMat.md).[`defaultXmlns`](BaseMat.md#defaultxmlns)

***

### document

> `readonly` **document**: `Document`

Defined in: [v2/mat.ts:153](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L153)

Document for the current build

***

### events

> `readonly` **events**: `Events`

Defined in: [v2/mat.ts:60](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L60)

Events that the component expects to bind.

#### Inherited from

[`BaseMat`](BaseMat.md).[`events`](BaseMat.md#events-1)

***

### jsx

> **jsx**: [`JsxFunction`](../type-aliases/JsxFunction.md)

Defined in: [v2/mat.ts:78](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L78)

JSX function to build appropriate Rings for this Mat

#### Inherited from

[`BaseMat`](BaseMat.md).[`jsx`](BaseMat.md#jsx)

***

### mapXmlns

> **mapXmlns**: (`xmlns`, `defaultXmlns?`) => `void`

Defined in: [v2/mat.ts:85](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L85)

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

#### Inherited from

[`BaseMat`](BaseMat.md).[`mapXmlns`](BaseMat.md#mapxmlns)

***

### stamp

> **stamp**: (`options?`) => `void`

Defined in: [v2/mat.ts:98](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L98)

Mark the component as stable output regardless of props.

#### Parameters

##### options?

[`StampOptions`](StampOptions.md)

#### Returns

`void`

nothing

#### Inherited from

[`BaseMat`](BaseMat.md).[`stamp`](BaseMat.md#stamp)

***

### stampWhen

> **stampWhen**: \<`Props`\>(`condition`, `bookProps?`, `options?`) => `void`

Defined in: [v2/mat.ts:105](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L105)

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

#### Inherited from

[`BaseMat`](BaseMat.md).[`stampWhen`](BaseMat.md#stampwhen)

***

### xmlns

> `readonly` **xmlns**: `Record`\<`string`, `string`\>

Defined in: [v2/mat.ts:93](https://github.com/WorldMaker/butterfloat/blob/e7adefec7e521bba4fe060817f9033cd22503553/v2/mat.ts#L93)

Registered XML namespaces for the component.

#### Inherited from

[`BaseMat`](BaseMat.md).[`xmlns`](BaseMat.md#xmlns)
