type Whitespace = ' ' | '\n' | '\t'

export type Trim<S extends string> = TrimLeft<TrimRight<S>>

type TrimLeft<S extends string> =
  S extends `${Whitespace}${infer Rest}` ? TrimLeft<Rest> : S

type TrimRight<S extends string> =
  S extends `${infer Rest}${Whitespace}` ? TrimRight<Rest> : S
