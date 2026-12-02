---
title: StampBook
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

***

[butterfloat](../../index.md) / [index](../index.md) / StampBook

# Class: StampBook

Defined in: [v2/stamp-book.ts:32](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L32)

A book of stamps (templates)

## Constructors

### Constructor

> **new StampBook**(`bookName`): `StampBook`

Defined in: [v2/stamp-book.ts:48](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L48)

#### Parameters

##### bookName

`string`

#### Returns

`StampBook`

## Accessors

### content

#### Get Signature

> **get** **content**(): `Element`[]

Defined in: [v2/stamp-book.ts:44](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L44)

Main content of the book

##### Returns

`Element`[]

## Methods

### getStamp()

> **getStamp**(`component`, `props`): `HTMLTemplateElement` \| `undefined`

Defined in: [v2/stamp-book.ts:296](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L296)

Get a specific stamp

#### Parameters

##### component

[`Component`](../type-aliases/Component.md)

Component

##### props

`unknown`

Props

#### Returns

`HTMLTemplateElement` \| `undefined`

Template

***

### html()

> **html**(`document`): `DocumentFragment`

Defined in: [v2/stamp-book.ts:77](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L77)

Main content and all dynamic templates

> [!WARNING]
> Must be done before `runtimeCleanup` is called

#### Parameters

##### document

`Document`

Document

#### Returns

`DocumentFragment`

Document fragment

***

### load()

> **load**(`document`): `void`

Defined in: [v2/stamp-book.ts:127](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L127)

Load stamps from a document

#### Parameters

##### document

`Document`

Document

#### Returns

`void`

***

### register()

> **register**(`component`, `bookProps?`, `dynamicUsage?`): `void`

Defined in: [v2/stamp-book.ts:154](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L154)

Register a component that may have or need stamps in this book

#### Parameters

##### component

[`Component`](../type-aliases/Component.md)

Component function

##### bookProps?

`unknown`[]

Optional book properties

##### dynamicUsage?

`boolean`

Indicates if the stamps are used dynamically

#### Returns

`void`

***

### registerContent()

> **registerContent**(`item`): `void`

Defined in: [v2/stamp-book.ts:231](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L231)

Register built content in the stamp book

#### Parameters

##### item

`HTMLElement`

Built content

#### Returns

`void`

***

### registerStamp()

> **registerStamp**\<`Props`\>(`component`, `condition`, `bookProps`, `template`, `options`): `void`

Defined in: [v2/stamp-book.ts:245](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L245)

Register a stamp for a component in the stamp book

#### Type Parameters

##### Props

`Props` = `any`

#### Parameters

##### component

[`Component`](../type-aliases/Component.md)\<`Props`\>

Component function

##### condition

[`StampPropertiesApply`](../type-aliases/StampPropertiesApply.md)\<`Props`\>

Condition to apply the stamp

##### bookProps

`unknown`

Book props associated with the stamp

##### template

`HTMLTemplateElement`

HTML template element for the stamp

##### options

[`StampOptions`](../interfaces/StampOptions.md)

Stamp options

#### Returns

`void`

***

### runtimeCleanup()

> **runtimeCleanup**(): `void`

Defined in: [v2/stamp-book.ts:275](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L275)

Cleanup runtime state, moving dynamic stamps to the weak registry

#### Returns

`void`

***

### templates()

> **templates**(): `IteratorObject`\<`HTMLTemplateElement`, `undefined`, `unknown`\>

Defined in: [v2/stamp-book.ts:59](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L59)

Templates registered for dynamic stamps in the book

> [!WARNING]
> Must be done before `runtimeCleanup` is called

#### Returns

`IteratorObject`\<`HTMLTemplateElement`, `undefined`, `unknown`\>

Templates

***

### unstamped()

> **unstamped**(): `IteratorObject`\<\{ `bookProps`: `unknown`[] \| `undefined`; `component`: [`Component`](../type-aliases/Component.md); `empty`: `boolean` \| `undefined`; \}, `undefined`, `unknown`\>

Defined in: [v2/stamp-book.ts:97](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/stamp-book.ts#L97)

Components that need stamps

> [!WARNING]
> Must be done before `runtimeCleanup` is called

#### Returns

`IteratorObject`\<\{ `bookProps`: `unknown`[] \| `undefined`; `component`: [`Component`](../type-aliases/Component.md); `empty`: `boolean` \| `undefined`; \}, `undefined`, `unknown`\>

Components that need stamps
