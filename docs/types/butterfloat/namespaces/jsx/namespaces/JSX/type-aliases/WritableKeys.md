---
title: WritableKeys
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../../../../../../index.md)

***

[butterfloat](../../../../../../index.md) / [jsx](../../../index.md) / [JSX](../index.md) / WritableKeys

# Type Alias: WritableKeys\<T\>

> **WritableKeys**\<`T`\> = `{ [P in keyof T]-?: IfEquals<{ [Q in P]: T[P] }, { -readonly [Q in P]: T[P] }, P> }`\[keyof `T`\]

Defined in: [jsx.ts:56](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/jsx.ts#L56)

Collect the writable keys of a type.

## Type Parameters

### T

`T`
