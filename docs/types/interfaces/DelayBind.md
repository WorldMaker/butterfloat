---
title: DelayBind
layout: api-page.vto
order: 200
tags:
  - api
---

[**butterfloat**](../index.md)

***

[butterfloat](../index.md) / DelayBind

# ~~Interface: DelayBind~~

Defined in: [component.ts:124](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L124)

Support for delay binding special properties

## Deprecated

Use `bind` with the `delayed()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

## Properties

### ~~bfDelayValue?~~

> `optional` **bfDelayValue?**: `Observable`\<`unknown`\>

Defined in: [component.ts:136](https://github.com/WorldMaker/butterfloat/blob/4bfb90275c0897a7d4f176f3894e39efc56f5cab/component.ts#L136)

Delay scheduled binding for the "value" property.

Value is bound immediately by default to avoid user interaction
problems. This provides an opt-in for tested interaction patterns
and rare elements that use "value" for things aren't user
interaction such as `<progress />`.

#### Deprecated

Use `bind` with the `delayed()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/
