export type If<C extends boolean, T, F> = C extends true ? T : F

// We create type utils If with 3 parameters C, T and F.
// We extends C type as boolean to verify the conditions.
// If C is true then we asing its value as T and if it's false we asing its value to F.
