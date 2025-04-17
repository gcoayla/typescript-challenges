export type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U]

// We create a type called Concat and would want to turn into a single array the values of two arrays that we will call generics T and U.
// We extend both arrays T and U to "unkown[]" since we don't know their type yet and it's safer than using "any[]".
// Then we resolve into a tuple of 2 spreads: [...T, ...U], and thus we will get all elements from T first and then all elements from U, so in left to right order as requested.
