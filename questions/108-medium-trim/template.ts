type TrimLeft<S extends string> = S extends `${' ' | '\n' | '\t'}${infer U}`
  ? TrimLeft<U>
  : S

type TrimRight<S extends string> = S extends `${infer U}${' ' | '\n' | '\t'}`
  ? TrimRight<U>
  : S


export type Trim<S extends string> = TrimLeft<TrimRight<S>>
