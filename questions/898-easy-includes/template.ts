// kiss
// export type Includes<T extends readonly any[], U> = U extends T[number] ? true : false
// but not too much
export type Includes<T extends readonly any[], U> = 
  T extends [infer First, ...infer Rest]
    ? Equal<First, U> extends true
      ? true
      : Includes<Rest, U>
    : false