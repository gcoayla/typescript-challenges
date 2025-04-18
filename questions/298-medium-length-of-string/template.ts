type StringToTuple<S extends string> = S extends `${infer First}${infer Rest}`
  ? [First, ...StringToTuple<Rest>]
  : []

export type LengthOfString<S extends string> = StringToTuple<S>['length']
