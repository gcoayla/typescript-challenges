export type MyPick<T, K extends keyof T> = {
    [TTypes in K]: T[TTypes]
}
