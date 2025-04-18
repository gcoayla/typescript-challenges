export type Last<T extends any[]> =
  T extends [...infer _Rest, infer LastItem]
    ? LastItem
    : never    