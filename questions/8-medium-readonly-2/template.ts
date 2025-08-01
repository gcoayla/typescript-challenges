export type MyReadonly2<T, K extends keyof T = keyof T> = {
    readonly [TReadonly in keyof T as TReadonly extends K ? TReadonly : never]: T[TReadonly];
}   & {[TType in keyof T as TType extends K ? never : TType]: T[TType]}
//[TType in keyof T as TType extends K ? never : TType]: T[TType] 