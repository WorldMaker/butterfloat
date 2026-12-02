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

Defined in: [jsx.ts:80](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/jsx.ts#L80)

Observable bindable attributes of an HTML Element

## Type Parameters

### T

`T`
