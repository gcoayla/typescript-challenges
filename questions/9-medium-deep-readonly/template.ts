export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P]
}
// Ok, so we have a generic type DeepReadOnly<T> that works with deeply nested objects.
// We start inside the main object with the mapped type readonly [P in keyof T], P will inherit all values and types of T as readonly.
// Now, we will conditionally state that the resulting type T[P] will extend to a Record utility type to map the parameters and filter them to just strings keys and unkown value types. This will skip arrays, functions and non plain objects.
// If the conditions are met then we return a plain object DeepReadonly<T[P]> and if not then we will leave the type as is "T[P]".
// This condition will ensure that nested objects are processed entirely as readonly before returning the final T[P].
