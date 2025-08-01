export type MyOmit<T, K> = {
    [TType in keyof T as TType extends K ? never : TType]: T[TType] 
}