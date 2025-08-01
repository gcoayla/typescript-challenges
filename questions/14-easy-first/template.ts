export type First<T extends any[]> = T extends [infer TFirst, ...any[]] ? TFirst : never

