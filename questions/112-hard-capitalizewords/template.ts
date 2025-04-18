type CapitalizeSegment<S extends string, D extends string> =
  S extends `${infer First}${D}${infer Rest}`
    ? `${Capitalize<First>}${D}${CapitalizeSegment<Rest, D>}`
    : Capitalize<S>

export type CapitalizeWords<S extends string> =
  CapitalizeSegment<CapitalizeSegment<CapitalizeSegment<S, " ">,".">,",">

type capitalized = CapitalizeWords<'hello world, my friends'> 
// expected to be 'Hello World, My Friends'
