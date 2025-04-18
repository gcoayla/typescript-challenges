export type Absolute<
  T extends number | string | bigint
> = `${T}` extends `-${infer R}` ? R : `${T}`

// type Absolute<T extends number | string | bigint> = any

// We start with "type Absolute<T extends number | string | bigint" as requested.
// We then convert T to a string `${T}` and then extend it to `-${infer R}` to check if T starts with a minus "-".
// Conditionally, if true then we return the string "R" without the minus, if false we caputre T as it is.
// The final result is always a string without the negative sign, so an absolute number.
