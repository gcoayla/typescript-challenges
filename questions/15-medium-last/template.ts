export type Last<T extends any[]> = T extends [...infer Y, infer Z] ? Z : never

// We start with generic type Last<T>, si first of all we extend T to an array "any[]".
// Then we make it extend to an array that  will have as first paramter "...infer Y" that will capture in a spread all values except the last one.
// The other parameter of the array is singl element "infer Z" that would be the last value of the array.
// Then we conditionally state that if it captures properly both parameters then it will return Z as the last element, if T does not match with the parameters (like if the array is empty) then it will return never.
