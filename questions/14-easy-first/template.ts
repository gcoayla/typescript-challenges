export type First<T extends any[]> = T extends [] ? never : T[0]

// We create a generic type called First, it accepts a generic array called T.
// We check if the array is empty, if so then we return never.
// If values are present then we return the first element of array T.
