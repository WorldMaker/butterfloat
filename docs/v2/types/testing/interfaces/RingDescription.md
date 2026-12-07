---
title: RingDescription
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

---

[butterfloat](../../index.md) / [testing](../index.md) / RingDescription

# Interface: RingDescription\<Props\>

Defined in: [v2/testing/mat.ts:138](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L138)

A Component Context for Testing purposes

## Type Parameters

### Props

`Props` = `unknown`

## Properties

### defaultXmlns

> **defaultXmlns**: `string` \| `null`

Defined in: [v2/testing/mat.ts:172](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L172)

The default XML namespace registered for the Component

---

### description

> **description**: `string` \| [`NodeDescription`](../type-aliases/NodeDescription.md)

Defined in: [v2/testing/mat.ts:142](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L142)

The description of the Ring output of the Component

---

### effects

> **effects**: \[`Observable`\<`unknown`\>, (`item`) => `void`\][]

Defined in: [v2/testing/mat.ts:148](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L148)

The effects that were bound during the Component's execution

---

### isStamp

> **isStamp**: `boolean`

Defined in: [v2/testing/mat.ts:156](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L156)

Whether the Component was marked as a stamp

---

### removal

> **removal**: `Observable`\<`unknown`\> \| `null`

Defined in: [v2/testing/mat.ts:152](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L152)

The removal effect that was bound during the Component's execution

---

### stampBookProps

> **stampBookProps**: `Props` \| `null`

Defined in: [v2/testing/mat.ts:164](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L164)

The JSON serializable "canonical" props provided for the stamp

---

### stampCondition

> **stampCondition**: ((`props`) => `boolean`) \| `null`

Defined in: [v2/testing/mat.ts:160](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L160)

The condition used to determine if the Component should be stamped

---

### stampOptions

> **stampOptions**: [`StampOptions`](../../index/interfaces/StampOptions.md) \| `null`

Defined in: [v2/testing/mat.ts:168](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L168)

The options used for stamping this component

---

### xmlns

> **xmlns**: `Record`\<`string`, `string`\>

Defined in: [v2/testing/mat.ts:176](https://github.com/WorldMaker/butterfloat/blob/b838fd4c52fb07b2f39e06f6c04b5b923f9eb27d/v2/testing/mat.ts#L176)

The XML namespaces registered for the Component
