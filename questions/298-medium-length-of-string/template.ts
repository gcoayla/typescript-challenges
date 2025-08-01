export type LengthOfString<S extends string, Size extends unknown[] = []> 
    = S extends `${infer First}${infer _Rest}`
        ? LengthOfString<_Rest, [unknown, ...Size]>
        : Size['length']