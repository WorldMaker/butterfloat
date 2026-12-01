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

Defined in: [v2/stamp-book.ts:32](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L32)

A book of stamps (templates)

## Constructors

### Constructor

> **new StampBook**(`bookName`): `StampBook`

Defined in: [v2/stamp-book.ts:47](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L47)

#### Parameters

##### bookName

`string`

#### Returns

`StampBook`

## Accessors

### content

#### Get Signature

> **get** **content**(): `Element`[]

Defined in: [v2/stamp-book.ts:43](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L43)

Main content of the book

##### Returns

`Element`[]

## Methods

### getStamp()

> **getStamp**(`component`, `props`): `HTMLTemplateElement` \| `undefined`

Defined in: [v2/stamp-book.ts:279](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L279)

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

Defined in: [v2/stamp-book.ts:76](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L76)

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

Defined in: [v2/stamp-book.ts:126](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L126)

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

Defined in: [v2/stamp-book.ts:153](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L153)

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

Defined in: [v2/stamp-book.ts:217](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L217)

Register built content in the stamp book

#### Parameters

##### item

`Element`

Built content

#### Returns

`void`

***

### registerStamp()

> **registerStamp**\<`Props`\>(`component`, `condition`, `bookProps`, `template`, `options`): `void`

Defined in: [v2/stamp-book.ts:230](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L230)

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

Defined in: [v2/stamp-book.ts:259](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L259)

Cleanup runtime state, moving dynamic stamps to the weak registry

#### Returns

`void`

***

### templates()

> **templates**(): `IteratorObject`\<`HTMLTemplateElement`, `undefined`, `unknown`\>

Defined in: [v2/stamp-book.ts:58](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L58)

Templates registered for dynamic stamps in the book

> [!WARNING]
> Must be done before `runtimeCleanup` is called

#### Returns

`IteratorObject`\<`HTMLTemplateElement`, `undefined`, `unknown`\>

Templates

***

### unstamped()

> **unstamped**(): `IteratorObject`\<\{ `bookProps`: `unknown`[] \| `undefined`; `component`: [`Component`](../type-aliases/Component.md); `empty`: `boolean` \| `undefined`; \}, `undefined`, `unknown`\>

Defined in: [v2/stamp-book.ts:96](https://github.com/WorldMaker/butterfloat/blob/429ad445c6ae26bcdd8c97e24b11dd5305a6d6f5/v2/stamp-book.ts#L96)

Components that need stamps

> [!WARNING]
> Must be done before `runtimeCleanup` is called

#### Returns

`IteratorObject`\<\{ `bookProps`: `unknown`[] \| `undefined`; `component`: [`Component`](../type-aliases/Component.md); `empty`: `boolean` \| `undefined`; \}, `undefined`, `unknown`\>

Components that need stamps
