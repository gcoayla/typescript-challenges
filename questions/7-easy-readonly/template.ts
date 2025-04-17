export type MyReadonly<T> = {readonly [R in keyof T]:T[R]}
