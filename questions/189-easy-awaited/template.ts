export type Awaited<T> = T extends Promise<infer ExampleType>
  ? Awaited<ExampleType>
  : T

// We start with the Utilty Type Awaited of generic T.
// We extend T to check if its type is asignable to a Promise that will inherit the type of ExampleType.
// Conditionally we continue unwrapping the Promise with a true branch of Awaited<ExampleType> until its type will be applied to T (useful for deep nested Promises).
// If T does not extend to a Promise then the main Awaited<T> will resolve to value of T itself in the false branch.
