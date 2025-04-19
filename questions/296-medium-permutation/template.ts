export type Permutation<T, U = T> = [T] extends [never]
    ? []
    : T extends any
    ? [T, ...Permutation<Exclude<U, T>>]
    : never;
