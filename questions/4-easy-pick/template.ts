export type MyPick<T, K extends keyof T> = {
  [P in K]: T[P]
}

// We define the type parameters as T, base generic object type, and K is a union that picks the same keys as T.
// Then we create a new mapped type P that only has the properties of K and map it to generic T.
