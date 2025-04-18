export declare function PromiseAll<T extends readonly unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>

// We start with function PromiseAll(values:any), first we add a type parameter to it making it PromiseAll<T extends readonly unknown[]> sine we will be working with arrays of objects of unknown values and they might be tuples.
// Then we declare the function parameter "values" as "readonly [...T]" to accept the Promises as a spread of the array or tuple T.
// The function will resolve to a Promise that will use a mapped object type of T to check all the items present.
// First we will look for each index of T with a generic property called P: "[P in keyof T]", then for the values we will look for "T[P]".
// We will extend T[P] to check if P is a Promise and if it infers to generic R,conditionally we will check if we returned R to pass its value to T[P], if not the T[P] stays as it is.
// Finally, the test cases were having errors that we couldn't use Promise as a value, this was because our tsconfig.json was using ES5 as target library, updating it in the compiler options to ESNEXT (the latest version) to match the module fixed the issue.
