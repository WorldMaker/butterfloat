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

Defined in: [component.ts:119](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/component.ts#L119)

Support for delay binding special properties

## Deprecated

Use `bind` with the `delayed()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/

## Properties

### ~~bfDelayValue?~~

> `optional` **bfDelayValue?**: `Observable`\<`unknown`\>

Defined in: [component.ts:131](https://github.com/WorldMaker/butterfloat/blob/4712eecd35289e0cf753a219bf2d6b1410e91ea7/component.ts#L131)

Delay scheduled binding for the "value" property.

Value is bound immediately by default to avoid user interaction
problems. This provides an opt-in for tested interaction patterns
and rare elements that use "value" for things aren't user
interaction such as `<progress />`.

#### Deprecated

Use `bind` with the `delayed()` helper instead
https://worldmaker.net/butterfloat/guides/migration-2/
