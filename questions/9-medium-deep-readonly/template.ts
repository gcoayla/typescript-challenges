export type DeepReadonly<T> = T extends object 
    ?  T extends Function 
        ? T
        : T extends any[]
            ? T
            : { readonly [TObjK in keyof T] : DeepReadonly<T[TObjK]>}
    :  T

// export type MyReadonly2<T, K extends keyof T = keyof T> = {
//     readonly [TReadonly in keyof T as TReadonly extends K ? TReadonly : never]: T[TReadonly];
// }   & {[TType in keyof T as TType extends K ? never : TType]: T[TType]}
////////[TType in keyof T as TType extends K ? never : TType]: T[TType] 

// type X = {
//   a: () => 22
//   b: string
//   c: {
//     d: boolean
//     e: {
//       g: {
//         h: {
//           i: true
//           j: 'string'
//         }
//         k: 'hello'
//       }
//     }
//   }
// }