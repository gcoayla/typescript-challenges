export type Permutation<T, P = T> = [P] extends [never]
  ? []
  : P extends T
  ? [P, ...Permutation<Exclude<T, P>>]
  : []

// We start with the generic Pemutation<T>, first I will declare another type parameter P to preserve the original generic type T and have P to handle the recursion: "Permutation<T, P=T>""
// Then I declare a base case: "[P] extends [never] ? []", this checks if P has become never, meaning there are no more elements that can be permuted, and will return an empty empty array.
// Now we handle the recursive case: "P extends T ? [P, ...Permutation<Exclude<T, P>>]".
// We start by extending P to T, this will distribute each element of the union T for each member of P.
// When that condition is met, we start a new array with P as the first element and then recursively call a spread "...Permutation<Exclude<T,P>>".
// We use the Exclude utility type to remove current P from the base T. The resulting spread will effectively have to have the permutation of the reamining elements.
// The recursive case will continue until the check fails to retrieve new permutations, so we finally leave a fallback case.
// If P doesn't have any more elements to permute then it resolves to an empty array and ends the generation of arrays.
