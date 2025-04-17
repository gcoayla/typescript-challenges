export type MyReturnType<T> = T extends (...args: any) => infer R ? R : T

// We create type MyReturnType<T>, we extend generic parameter T to a function.
// Inside the function we define a spread that can accept any amount of arguments of any type: "...args: any".
// We then conditionally attempt to infer from T the resulting types of the arguments in a type parameter R.
// If T matches the function type then R matches its type, if not it defaults T type to any, we don't use "any[]" to avoid constraining the received arguments as an array.
