export type Absolute<T extends number | string | bigint> 
    = `${T}` extends `${'-'}${infer Rest}`
            ? `${Rest}`
            : `${T}`

// export type Absolute<T extends number | string | bigint> 
//     = T extends string
//         ? T extends `${'-'}${infer Rest}`
//             ? Rest
//             : T
//         : T extends number | bigint
//             ? `${T}` extends `${'-'}${infer Rest}`
//                 ? `${Rest}`
//                 : `${T}`
//             : never
