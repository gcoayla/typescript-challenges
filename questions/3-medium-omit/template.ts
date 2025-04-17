export type MyOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P]
}

// We use Omit utily type called MyOmit<T,K>.
// First we will look for all existing keys of K inside T by using MyOmit<T, K extends keyof T>.
// In the returning object we will create a mapped type, first stating that type parameter P will inherit each key of T.
// Then will extend P to K to check if some of those keys are present. If keys of P are present in K those keys are remapped to never to exclude them, if some keys are not present in K then they stay in P.
// Finally when the process finishes we return a value type T[P] that holds the keys sorted out previously.
