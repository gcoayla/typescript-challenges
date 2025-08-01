export type UnionToIntersection<T> = 
    (T extends any 
        ? (something: T) => any 
        : never
    ) extends (something: infer Args) => any
        ? Args
        : never

// type example = UnionToIntersection<'foo' | 42 | true> //no lint errors(neither tsc), but on hover this shows never type WEIRD