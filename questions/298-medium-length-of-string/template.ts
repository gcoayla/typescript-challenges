export type LengthOfString<S extends string, Count extends any[] = []> =
  S extends `${infer First}${infer Rest}`
    ? LengthOfString<Rest, [any, ...Count]>
    : Count['length']
