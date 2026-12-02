---
title: HtmlElementAttributesBind
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../../../../../index.md)

***

[butterfloat](../../../../../../index.md) / [index](../../../../../index.md) / [jsx](../../../index.md) / [JSX](../index.md) / HtmlElementAttributesBind

# Type Alias: HtmlElementAttributesBind\<T\>

> **HtmlElementAttributesBind**\<`T`\> = \{ \[Property in WritableKeys\<T\> as T\[Property\] extends string \| number \| null \| undefined ? Property : never\]?: BindObservable\<T\[Property\]\> \}

Defined in: [v2/jsx/internal.ts:48](https://github.com/WorldMaker/butterfloat/blob/7849bf0bfb700e4893ad8489b042f095d8dec07f/v2/jsx/internal.ts#L48)

Observable bindable attributes of an HTML Element

## Type Parameters

### T

`T`
