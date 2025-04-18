export type Merge<F, S> = {
    [P in keyof F as P extends keyof S ? never: P]: F[P]
} & {
    [P in keyof S]: S[P]
} extends infer R
? { [V in keyof R]: R[V] }
: never

type Foo = {
    a: number
    b: string
  }
  type Bar = {
    b: number
  }

type Example = Merge<Foo, Bar>