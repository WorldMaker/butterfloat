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

Defined in: [jsx.ts:80](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/jsx.ts#L80)

Observable bindable attributes of an HTML Element

## Type Parameters

### T

`T`
