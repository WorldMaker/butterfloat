---
title: HtmlElementAttributesBind
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../../../../../../index.md)

***

[butterfloat](../../../../../../index.md) / [jsx](../../../index.md) / [JSX](../index.md) / HtmlElementAttributesBind

# Type Alias: HtmlElementAttributesBind\<T\>

> **HtmlElementAttributesBind**\<`T`\> = \{ \[Property in WritableKeys\<T\> as T\[Property\] extends string \| number \| null \| undefined ? Property : never\]?: Observable\<T\[Property\]\> \}

Defined in: [jsx.ts:79](https://github.com/WorldMaker/butterfloat/blob/b094f0145257c513b9641ededd6b74783827e93a/jsx.ts#L79)

Observable bindable attributes of an HTML Element

## Type Parameters

### T

`T`
