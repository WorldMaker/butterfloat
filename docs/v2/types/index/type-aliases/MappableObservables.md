---
title: MappableObservables
layout: preview-page.vto
order: 200
tags:
  - preview
---

[**butterfloat**](../../index.md)

---

[butterfloat](../../index.md) / [index](../index.md) / MappableObservables

# Type Alias: MappableObservables\<T\>

> **MappableObservables**\<`T`\> = \{ \[P in keyof T\]?: T\[P\] extends (args: infer R) =\> void \| Promise\<void\> ? R extends \[infer U\] ? BindObservable\<U\> : BindObservable\<R\> : never \}

Defined in: [v2/mat.ts:24](https://github.com/WorldMaker/butterfloat/blob/eb7619a016b3c489a4a48bfad8f855ec53c40961/v2/mat.ts#L24)

Observables that are mappable to view model keys

## Type Parameters

### T

`T`
