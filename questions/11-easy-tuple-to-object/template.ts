export type TupleToObject<T extends readonly any[]> = {
    [TTypes in T[number]]: TTypes
}
