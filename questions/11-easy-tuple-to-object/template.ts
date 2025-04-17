export type TupleToObject<T extends readonly PropertyKey[]> = {
  [K in T[number]]: K
}

// We create the type TupleToObject with generic T as a readonly array (that will be asinged as typeof tuple in the test).
// We assign to array T values the types of string, number, or symbol using Property Key.
// Finally, generic K maps the keys and values from the array.
