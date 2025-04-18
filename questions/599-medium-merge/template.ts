export type Merge<F, S> = {
  [K in keyof F as K extends keyof S ? never : K]: F[K]
} &
  {
    [K in keyof S]: S[K]
  } extends infer O
  ? { [K in keyof O]: O[K] }
  : never
type Foo = {
  a: number
  b: string
}
type Bar = {
  b: number
}

type newMerge = Merge<Foo, Bar>
