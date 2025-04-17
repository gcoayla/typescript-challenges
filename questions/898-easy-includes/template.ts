export type Includes<T extends readonly any[], U> = U extends T[number]
  ? true
  : false

// We create type Includes with generic T that will be a tuple by extending a readonly array "any[]" and gneric U that will be the value we are searching for.
// We extneds U to array T[number] in order to access all the values with their indexes, like an union.
// If U matches to one of the values within the array T[number] then it will return as true. If not it will return false.
