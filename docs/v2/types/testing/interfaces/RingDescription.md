---
title: RingDescription
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [testing](../index.md) / RingDescription

# Interface: RingDescription\<Props\>

Defined in: [v2/testing/mat.ts:130](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L130)

A Component Context for Testing purposes

## Type Parameters

### Props

`Props` = `unknown`

## Properties

### defaultXmlns

> **defaultXmlns**: `string` \| `null`

Defined in: [v2/testing/mat.ts:169](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L169)

The default XML namespace registered for the Component

***

### description

> **description**: `string` \| [`NodeDescription`](../type-aliases/NodeDescription.md)

Defined in: [v2/testing/mat.ts:134](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L134)

The description of the Ring output of the Component

***

### effects

> **effects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [v2/testing/mat.ts:140](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L140)

The effects that were bound during the Component's execution

***

### immediateEffects

> **immediateEffects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [v2/testing/mat.ts:145](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L145)

The immediate effects that were bound during the Component's execution

***

### isStamp

> **isStamp**: `boolean`

Defined in: [v2/testing/mat.ts:153](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L153)

Whether the Component was marked as a stamp

***

### removal

> **removal**: `Observable`\<`unknown`\> \| `null`

Defined in: [v2/testing/mat.ts:149](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L149)

The removal effect that was bound during the Component's execution

***

### stampBookProps

> **stampBookProps**: `Props` \| `null`

Defined in: [v2/testing/mat.ts:161](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L161)

The JSON serializable "canonical" props provided for the stamp

***

### stampCondition

> **stampCondition**: ((`props`) => `boolean`) \| `null`

Defined in: [v2/testing/mat.ts:157](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L157)

The condition used to determine if the Component should be stamped

***

### stampOptions

> **stampOptions**: [`StampOptions`](../../index/interfaces/StampOptions.md) \| `null`

Defined in: [v2/testing/mat.ts:165](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L165)

The options used for stamping this component

***

### xmlns

> **xmlns**: `Record`\<`string`, `string`\>

Defined in: [v2/testing/mat.ts:173](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/testing/mat.ts#L173)

The XML namespaces registered for the Component
