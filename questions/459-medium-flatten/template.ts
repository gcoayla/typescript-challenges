export type Flatten<T> =
  T extends []
  ? []
  : ((T extends any[]
    ? (T extends [infer L, ...infer R]
      ? [...Flatten<L>, ...Flatten<R>]
      : never)
    : [T]))