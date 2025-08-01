export type MyReadonly<T> = {
    readonly [TTypes in keyof T]: T[TTypes]
}
