export type LengthOfString<S extends string, A extends string[] = []> = 
    S extends `${infer First}${infer Rest}` ? LengthOfString<Rest, [...A, First]> : A['length'];


type Length = LengthOfString<'hello'> // expected to be 5
