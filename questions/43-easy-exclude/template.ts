export type MyExclude<T, U> = T extends U ? never : T

// We start with the utility type MyExclude<T,U>, using generic T as the UnionType and generic U as the ExcludedMembers.
// Conditionally we extend the values (and types) of U to T, in case that the same values are present we return them as 'never'.
// In case that the types of T are not present in U then we return them normally as is.
