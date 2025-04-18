type Separator = ' ' | '.' | ','

export type CapitalizeWords<
  S extends string,
  Prev extends string = ' '
> = S extends `${infer First}${infer Rest}`
  ? `${Prev extends Separator ? Capitalize<First> : First}${CapitalizeWords<Rest, First>}`
  : S

