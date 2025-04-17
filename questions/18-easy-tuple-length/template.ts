export type Length<T extends readonly any[]> = T['length']

// We have a generic type Length with a readonly array T (used as a tuple).
// Then we define Length to access the property "length" of T, that way we return a number representing all the values inside of T.
