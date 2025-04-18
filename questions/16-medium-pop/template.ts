export type Pop<T extends any[]> = T extends [...infer Y, infer Z] ? Y : never

// So we start with generic type Pop<T>, we extend it to an array "any[]".
// Like the previous exercise, we extend T to an array [...infer Y, infer Z].
// The first parameter infers a spread of all the elements except the last one, the other parameter Z infers just the last element.
// Finally we conditionally request that if the array matched both parameters that it returns first parameter, which would be all elements except the last one, and if not that it returns never.
