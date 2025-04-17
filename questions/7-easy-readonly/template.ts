export type MyReadonly<T> = {
  readonly [K in keyof T]: T[K]
}

// We create the type MyReadOnly with generic parameter T.
// It's an object with the modifier readonly that makes it immutable and map the same keys and values as generic T with generic K.
